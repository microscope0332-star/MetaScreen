///|
/// Counts always represent unique decisions, never API requests.
/// A cached decision is counted in the overall workload, not as a live result.
#derive(Eq, Debug, ToJson, FromJson)
pub(all) struct DecisionCounts {
  keep : Int32
  exclude : Int32
  review : Int32
}

///|
fn DecisionCounts::fits(self : DecisionCounts, upper : Int32) -> Bool {
  self.keep >= 0 &&
  self.keep <= upper &&
  self.exclude >= 0 &&
  self.exclude <= upper - self.keep &&
  self.review >= 0 &&
  self.review <= upper - self.keep - self.exclude
}

///|
fn DecisionCounts::within(self : DecisionCounts, pool : DecisionCounts) -> Bool {
  self.keep >= 0 &&
  self.keep <= pool.keep &&
  self.exclude >= 0 &&
  self.exclude <= pool.exclude &&
  self.review >= 0 &&
  self.review <= pool.review
}

///|
fn DecisionCounts::sum(self : DecisionCounts) -> Int32 {
  self.keep + self.exclude + self.review
}

///|
fn DecisionCounts::minus(
  self : DecisionCounts,
  other : DecisionCounts,
) -> DecisionCounts {
  {
    keep: self.keep - other.keep,
    exclude: self.exclude - other.exclude,
    review: self.review - other.review,
  }
}

///|
fn proportion(numerator : Int32, denominator : Int32) -> Double? {
  if denominator == 0 {
    None
  } else {
    Some(numerator.to_double() / denominator.to_double())
  }
}

///|
/// Summary of a single job at one instant. Invalid model returns and jobs
/// without API use have no live rate unless a validated response exists.
/// "remaining" includes cancelled records, but excludes recorded failures.
#derive(ToJson, Debug, Eq)
pub struct Workload {
  total : Int32
  completed : Int32
  failed : Int32
  remaining : Int32
  live : Int32
  live_decisions : DecisionCounts
  other_decisions : DecisionCounts
  review_rate : Double?
  live_review_rate : Double?
  live_exclusion_rate : Double?
  coverage : Double?
  unresolved_rate : Double?
}

///|
/// Supply a subset of completed decisions with at least one valid model
/// response in this run. Include each item only once, even on retry.
/// Pending full-text checks belong in "review". A failed job item is not
/// a decision. Both unresolved and unprocessed items still need attention.
pub fn workload(
  total : Int32,
  failed : Int32,
  decisions : DecisionCounts,
  live : DecisionCounts,
) -> Workload? {
  guard total >= 0 &&
    failed >= 0 &&
    failed <= total &&
    decisions.fits(total - failed) &&
    live.within(decisions) else {
    return None
  }
  let completed = decisions.sum()
  let valid = live.sum()
  Some({
    total,
    completed,
    failed,
    remaining: total - failed - completed,
    live: valid,
    live_decisions: live,
    other_decisions: decisions.minus(live),
    review_rate: proportion(decisions.review, completed),
    live_review_rate: proportion(live.review, valid),
    live_exclusion_rate: proportion(live.exclude, valid),
    coverage: proportion(valid, completed),
    unresolved_rate: proportion(
      total - decisions.keep - decisions.exclude,
      total,
    ),
  })
}

///|
#derive(FromJson)
priv struct WorkloadInput {
  total : Int32
  failed : Int32
  decisions : DecisionCounts
  live : DecisionCounts
}

///|
#export_name("summarizeWorkload")
pub fn summarize_workload(payload : String) -> String {
  let args : WorkloadInput = @json.from_json(@json.parse(payload)) catch {
    _ => return "null"
  }
  match workload(args.total, args.failed, args.decisions, args.live) {
    None => "null"
    Some(result) => @json.to_json(result).stringify()
  }
}

///|
/// Compare two systems on *paired* records. Every input row holds one
/// reference label and two actions. A false exclusion is not cancelled out
/// by rescuing a different reference-positive item.
#derive(Debug, Eq)
pub(all) enum TriageAction {
  Advance
  SuggestExclusion
  NeedsReview
}

///|
pub(all) struct PairedDecision {
  included : Bool
  before : TriageAction
  after : TriageAction
}

///|
#derive(Debug, Eq, ToJson)
pub struct PairedAudit {
  records : Int32
  changed : Int32
  reference_included : Int32
  newly_missed : Int32
  recovered : Int32
  missed_by_both : Int32
  review_resolved : Int32
  review_added : Int32
  before_retention : Double?
  after_retention : Double?
  after_automatic_recall : Double?
}

///|
/// Retention = fraction of positive references kept OR sent to review.
/// Automatic recall only counts positive references advanced without review.
pub fn compare_triage(rows : Array[PairedDecision]) -> PairedAudit {
  let mut changed = 0
  let mut positives = 0
  let mut lost = 0
  let mut recovered = 0
  let mut shared = 0
  let mut resolved = 0
  let mut added = 0
  let mut advanced = 0
  for row in rows {
    if row.before != row.after {
      changed += 1
      if row.before is NeedsReview {
        resolved += 1
      }
      if row.after is NeedsReview {
        added += 1
      }
    }
    if row.included {
      positives += 1
      if row.after is Advance {
        advanced += 1
      }
      match (row.before, row.after) {
        (SuggestExclusion, SuggestExclusion) => shared += 1
        (SuggestExclusion, _) => recovered += 1
        (_, SuggestExclusion) => lost += 1
        _ => ()
      }
    }
  }
  {
    records: rows.length(),
    changed,
    reference_included: positives,
    newly_missed: lost,
    recovered,
    missed_by_both: shared,
    review_resolved: resolved,
    review_added: added,
    before_retention: proportion(positives - shared - recovered, positives),
    after_retention: proportion(positives - shared - lost, positives),
    after_automatic_recall: proportion(advanced, positives),
  }
}

///|
fn triage_action(code : Char) -> TriageAction? {
  match code {
    'K' => Some(Advance)
    'E' => Some(SuggestExclusion)
    'R' => Some(NeedsReview)
    _ => None
  }
}

///|
/// Wire format for compact, identically ordered snapshots. Reject an
/// unmatched length or unknown action rather than truncating a study.
#export_name("compareTriage")
pub fn compare_triage_codes(
  labels : String,
  before : String,
  after : String,
) -> String {
  let rows : Array[PairedDecision] = []
  let a = before.iter()
  let b = after.iter()
  for label in labels {
    guard label == '0' || label == '1' else { return "null" }
    guard a.next() is Some(left) && b.next() is Some(right) else {
      return "null"
    }
    guard triage_action(left) is Some(first) &&
      triage_action(right) is Some(second) else {
      return "null"
    }
    rows.push({ included: label == '1', before: first, after: second, })
  }
  if a.next() is Some(_) || b.next() is Some(_) {
    return "null"
  }
  @json.to_json(compare_triage(rows)).stringify()
}
