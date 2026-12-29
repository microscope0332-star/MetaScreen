///|
/// Two reference classes and three distinct actions. Review is never
/// silently folded into KEEP. Counts can be pooled across reviews.
#derive(ToJson, Eq, Debug)
pub struct TriageAudit {
  records : Int32
  kept : Int32
  excluded : Int32
  pending : Int32
  positives : Int32
  positive_kept : Int32
  positive_excluded : Int32
  positive_pending : Int32
}

///|
/// Rows: reference excluded, reference included.
/// Columns: KEEP, EXCLUDE_SUGGESTED, REVIEW_REQUIRED.
/// Reject negative counts, ragged matrices and totals beyond Int range.
pub fn triage_audit(matrices : Array[Array[Array[Int32]]]) -> TriageAudit? {
  let cells = Array::make(6, 0)
  let mut total = 0
  for matrix in matrices {
    if matrix.length() != 2 {
      return None
    }
    for row, values in matrix {
      if values.length() != 3 {
        return None
      }
      for col, count in values {
        if count < 0 || count > 2147483647 - total {
          return None
        }
        total += count
        cells[row * 3 + col] += count
      }
    }
  }
  Some({
    records: total,
    kept: cells[0] + cells[3],
    excluded: cells[1] + cells[4],
    pending: cells[2] + cells[5],
    positives: cells[3] + cells[4] + cells[5],
    positive_kept: cells[3],
    positive_excluded: cells[4],
    positive_pending: cells[5],
  })
}

///|
/// Undefined rates are different from zero observed errors.
pub fn TriageAudit::miss_rate(self : TriageAudit) -> Double? {
  if self.positives == 0 {
    None
  } else {
    Some(self.positive_excluded.to_double() / self.positives.to_double())
  }
}

///|
pub fn TriageAudit::review_rate(self : TriageAudit) -> Double? {
  if self.records == 0 {
    None
  } else {
    Some(self.pending.to_double() / self.records.to_double())
  }
}

///|
#export_name("poolTriage")
pub fn pool_triage(text : String) -> String {
  let matrices : Array[Array[Array[Int32]]] = @json.from_json(@json.parse(text)) catch {
    _ => return "null"
  }
  match triage_audit(matrices) {
    None => "null"
    Some(audit) => @json.to_json(audit).stringify()
  }
}
