///|
fn both(a : Int32, b : Int32) -> Int32 {
  if a < b {
    a
  } else {
    b
  }
}

///|
fn either(a : Int32, b : Int32) -> Int32 {
  if a > b {
    a
  } else {
    b
  }
}

///|
#derive(FromJson)
struct Input {
  minimum_age : Double?
  maximum_age : Double?
  child_data : Int32
  hsct : Int32
  tbi : Double?
  busulfan : Int32
  outcome : Int32
  design : Int32
  case_control : Int32
  n : Double?
  months : Double?
  comparator : Int32
  sample_policy : String
  comparison_policy : String
  components : Int32
  translation : Int32
  original : Int32
  duplicate_clear : Int32
  supplementary : Int32
}

///|
fn at_least(value : Double?, minimum : Double) -> Int32 {
  match value {
    Some(x) => if x < 0.0 { 1 } else if x >= minimum { 2 } else { 0 }
    None => 1
  }
}

///|
fn population(r : Input) -> Int32 {
  match (r.minimum_age, r.maximum_age) {
    (Some(low), Some(high)) =>
      if low < 0.0 || high < low {
        1
      } else if low >= 22.0 {
        0
      } else if high <= 21.0 {
        2
      } else if high >= 22.0 && low <= 21.0 {
        r.child_data
      } else {
        1
      }
    _ => 1
  }
}

// Dose-clause diagnostic exposed by the workbench. Other eligibility conditions remain independent.

///|
#export_name("tbiDose")
pub fn tbi_dose(reported : Bool, dose : Double) -> Int32 {
  at_least(if reported { Some(dose) } else { None }, 12.0)
}

///|
fn sample(r : Input) -> Int32 {
  let size = at_least(r.n, 10.0)
  if size == 2 || (r.sample_policy == "case_only" && r.case_control == 0) {
    return 2
  }
  if r.case_control == 2 || r.sample_policy == "all" {
    return size
  }
  1
}

///|
#derive(ToJson)
struct Decision {
  truth : Int32
  checks : Map[String, Int32]
}

///|
#export_name("evaluate")
pub fn evaluate(json : String) -> String {
  try {
    let r : Input = @json.from_json(@json.parse(json))
    let checks : Map[String, Int32] = {
      "population": population(r),
      "hsct": r.hsct,
      "intervention": either(at_least(r.tbi, 12.0), r.busulfan),
      "outcomes": r.outcome,
      "design": r.design,
      "original": r.original,
      "followup": at_least(r.months, 6.0),
      "sample": sample(r),
      "comparison": if r.comparison_policy == "optional" {
        2
      } else if r.comparison_policy == "required" || r.comparator == 2 {
        r.comparator
      } else {
        1
      },
      "components": r.components,
      "translation": r.translation,
      "duplicate": r.duplicate_clear,
      "supplement": r.supplementary,
    }
    let mut truth = 2
    for _, v in checks {
      truth = both(truth, v)
    }
    @json.to_json(Decision::{ truth, checks, }).stringify()
  } catch {
    _ => "{\"error\":\"invalid_input\"}"
  }
}
