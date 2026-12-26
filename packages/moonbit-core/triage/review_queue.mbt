// Triage only assigns the next work queue. It cannot change a decision.

///|
fn conflicting_reads(reads : Wire) -> Bool {
  if reads.size() < 2 || !reads.at_index(1).truth() {
    return false
  }
  let first = reads.at_index(0)
  let second = reads.at_index(1)
  keys(first).any(fn(k, _) {
    disagree(vote(first.item(k).as_int()), vote(second.item(k).as_int()))
  })
}

///|
fn next_queue(
  decision : Wire,
  validation : Wire,
  skip : Wire,
  conflict : Bool,
) -> String {
  match decision.field("status").as_string() {
    "EXCLUDE_SUGGESTED" => return "exclude"
    "KEEP" => return "fulltext"
    _ => ()
  }
  let incomplete = validation == text("insufficient_evidence") ||
    validation == text("unverified_contrast") ||
    validation == text("no_explicit_exclusion") ||
    validation == text("possible_eligibility") ||
    skip == text("fulltext_required") ||
    skip == text("missing_abstract")
  if !incomplete || conflict || decision.field("evidenceErrors").size() > 0 {
    return "review"
  }
  let unresolved = pattern("conflicting_facts|unparseable_fact|untrusted", "")
  if decision
    .field("reviewReasons")
    .any(fn(r, _) { unresolved.pattern_test(r) }) {
    "review"
  } else {
    "fulltext"
  }
}

///|
#export_name("reviewQueue")
pub fn review_queue(
  decision : Wire,
  validation : Wire,
  skip : Wire,
  rules : Wire,
  reads : Wire,
) -> Wire {
  let conflict = conflicting_reads(reads)
  let pending = list([])
  let cross = list([])
  for rule in rules.items() {
    match rule.field("stage").as_string() {
      "fulltext" =>
        if rule.field("required").truth() {
          ignore(pending.append(rule.field("id")))
        }
      "cross_record" => ignore(cross.append(rule.field("id")))
      _ => ()
    }
  }
  object([
    ("disagreement", flag(conflict)),
    ("action", text(next_queue(decision, validation, skip, conflict))),
    ("pending", pending),
    ("crossRecord", cross),
  ])
}
