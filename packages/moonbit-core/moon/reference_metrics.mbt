///|
/// A Wilson score interval for an observed proportion. These descriptive
/// intervals do not account for clustering within reviews or repeated
/// studies, changes in model version, or errors in the reference labels.
#derive(Debug, Eq, ToJson)
pub struct ObservedRate {
  numerator : Int32
  denominator : Int32
  estimate : Double
  lower : Double
  upper : Double
}

///|
/// Two-sided 95% interval. Input counts must refer to the same population.
/// An absent denominator has no estimate. Preserve exact boundary values
/// for a sample containing zero events or entirely composed of events.
pub fn observed_rate(events : Int32, total : Int32) -> ObservedRate? {
  guard total > 0 && events >= 0 && events <= total else { return None }
  let n = total.to_double()
  let p = events.to_double() / n
  let z = 1.959963984540054
  let z2 = z * z
  let scale = 1.0 + z2 / n
  let center = (p + z2 / (2.0 * n)) / scale
  let width = z * (p * (1.0 - p) / n + z2 / (4.0 * n * n)).sqrt() / scale
  Some({
    numerator: events,
    denominator: total,
    estimate: p,
    lower: if events == 0 {
      0.0
    } else {
      center - width
    },
    upper: if events == total {
      1.0
    } else {
      center + width
    },
  })
}

///|
/// The reference outcome (often final full-text inclusion) and the action
/// at abstract screening are distinct. A referral preserves the record but
/// cannot count as an automatic positive.
#derive(ToJson, Debug, Eq)
pub struct ReferenceMetrics {
  counts : TriageAudit
  review : ObservedRate?
  exclusion : ObservedRate?
  retention : ObservedRate?
  automatic_recall : ObservedRate?
  automatic_precision : ObservedRate?
  false_omission : ObservedRate?
  eligible_referrals : ObservedRate?
  excluded_negatives : ObservedRate?
}

///|
/// Retention is defined on positive references. False omission is defined
/// on suggested exclusions. Do not confuse either with the review rate.
pub fn TriageAudit::metrics(self : TriageAudit) -> ReferenceMetrics {
  {
    counts: self,
    review: observed_rate(self.pending, self.records),
    exclusion: observed_rate(self.excluded, self.records),
    retention: observed_rate(
      self.positives - self.positive_excluded,
      self.positives,
    ),
    automatic_recall: observed_rate(self.positive_kept, self.positives),
    automatic_precision: observed_rate(self.positive_kept, self.kept),
    false_omission: observed_rate(self.positive_excluded, self.excluded),
    eligible_referrals: observed_rate(self.positive_pending, self.positives),
    excluded_negatives: observed_rate(
      self.excluded - self.positive_excluded,
      self.records - self.positives,
    ),
  }
}

///|
/// Compare strata using the same reference labels. Subtract cell by cell,
/// never by averaging review-level percentages. Reject incompatible input.
pub fn TriageAudit::without(
  self : TriageAudit,
  subset : TriageAudit,
) -> TriageAudit? {
  let delta = [
    self.kept - subset.kept,
    self.excluded - subset.excluded,
    self.pending - subset.pending,
  ]
  let included = [
    self.positive_kept - subset.positive_kept,
    self.positive_excluded - subset.positive_excluded,
    self.positive_pending - subset.positive_pending,
  ]
  for i in 0..<3 {
    if included[i] < 0 || delta[i] < included[i] {
      return None
    }
  }
  let negatives = [
    delta[0] - included[0],
    delta[1] - included[1],
    delta[2] - included[2],
  ]
  triage_audit([[negatives, included]])
}

///|
#export_name("referenceMetrics")
pub fn reference_metrics(input : String, subtract : String) -> String {
  let tables : Array[Array[Array[Int32]]] = @json.from_json(@json.parse(input)) catch {
    _ => return "null"
  }
  let parts : Array[Array[Array[Int32]]] = @json.from_json(
    @json.parse(subtract),
  ) catch {
    _ => return "null"
  }
  guard tables.length() == parts.length() else { return "null" }
  // Check each contributing review before pooling. Opposite data errors
  // could otherwise cancel each other out in aggregate counts.
  for i, table in tables {
    guard triage_audit([table]) is Some(base) &&
      triage_audit([parts[i]]) is Some(group) &&
      base.without(group) is Some(_) else {
      return "null"
    }
  }
  guard triage_audit(tables) is Some(base) &&
    triage_audit(parts) is Some(group) &&
    base.without(group) is Some(cohort) else {
    return "null"
  }
  @json.to_json(cohort.metrics()).stringify()
}
