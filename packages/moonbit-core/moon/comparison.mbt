///|
fn quantity(field : String) -> Bool {
  ["age", "count", "duration", "dose", "proportion"].contains(field)
}

// Each dimension has an integer base unit. Calendar months and elapsed days
// deliberately form different dimensions.

///|
fn scale(field : String, unit : String) -> (String, Int32)? {
  match (field, unit) {
    ("count", "" | "人" | "例" | "participants") => Some(("persons", 1))
    ("dose", "Gy") => Some(("radiation", 1000))
    ("dose", "cGy") => Some(("radiation", 10))
    ("dose", "mGy") => Some(("radiation", 1))
    ("dose", "g") => Some(("mass", 1000000))
    ("dose", "mg") => Some(("mass", 1000))
    ("dose", "µg" | "μg" | "ug") => Some(("mass", 1))
    ("dose", "mg/kg") => Some(("mass_per_kg", 1000))
    ("dose", "µg/kg" | "ug/kg") => Some(("mass_per_kg", 1))
    ("age" | "duration", "年" | "岁" | "year" | "years") =>
      Some(("calendar", 12))
    ("age" | "duration", "月" | "个月" | "month" | "months") =>
      Some(("calendar", 1))
    ("age" | "duration", "周" | "week" | "weeks") => Some(("days", 7))
    ("age" | "duration", "天" | "day" | "days") => Some(("days", 1))
    ("proportion", "%") => Some(("percent", 1))
    ("proportion", "1") => Some(("percent", 100))
    _ => None
  }
}

///|
fn scaled(field : String, unit : String, x : Double) -> Double? {
  guard x.is_finite() && x >= 0.0 else { return None }
  guard scale(field, unit) is Some((_, factor)) else { return None }
  if field == "count" && x.floor() != x {
    return None
  }
  if field == "proportion" && x * factor.to_double() > 100.0 {
    return None
  }
  let micro = (x * 1000000.0).round()
  let base = micro * factor.to_double()
  if base > 9007199254740991.0 || micro / 1000000.0 != x {
    None
  } else {
    Some(base)
  }
}

///|
fn value_range(
  field : String,
  unit : String,
  value : Json,
) -> (Double, Double)? {
  let (low, high) = match value {
    Number(n, ..) => (n, n)
    Array([Number(a, ..), Number(b, ..)]) if a <= b => (a, b)
    _ => return None
  }
  match (scaled(field, unit, low), scaled(field, unit, high)) {
    (Some(a), Some(b)) => Some((a, b))
    _ => None
  }
}

///|
fn digits(s : String, start : Int32, len : Int32) -> Int32 {
  let mut n = 0
  for i = start; i < start + len; i = i + 1 {
    let c = s[i].to_int()
    if c < 48 || c > 57 {
      return -1
    }
    n = n * 10 + c - 48
  }
  n
}

///|
fn temporal(measure : String, s : String) -> Bool {
  if measure == "time" {
    guard s.length() == 8 && s[2] == ':' && s[5] == ':' else { return false }
    let h = digits(s, 0, 2)
    let m = digits(s, 3, 2)
    let sec = digits(s, 6, 2)
    return h >= 0 && h < 24 && m >= 0 && m < 60 && sec >= 0 && sec < 60
  }
  guard measure == "date" && s.length() == 10 && s[4] == '-' && s[7] == '-' else {
    return false
  }
  let y = digits(s, 0, 4)
  let m = digits(s, 5, 2)
  let d = digits(s, 8, 2)
  let last = match m {
    2 => if y % 4 == 0 && (y % 100 != 0 || y % 400 == 0) { 29 } else { 28 }
    4 | 6 | 9 | 11 => 30
    _ => 31
  }
  y > 0 && m >= 1 && m <= 12 && d >= 1 && d <= last
}

///|
fn measure_ok(field : String, m : String) -> Bool {
  match field {
    "age" => ["age_range", "mean_age", "minimum_age", "maximum_age"].contains(m)
    "dose" => ["total_dose", "fraction_dose", "single_dose"].contains(m)
    "count" => ["sample_size"].contains(m)
    "duration" =>
      [
        "median_followup", "minimum_followup", "mean_followup", "elapsed_duration",
      ].contains(m)
    "proportion" => m == "proportion"
    "other" => ["date", "time", "category", "concept"].contains(m)
    _ => ["category", "concept"].contains(m)
  }
}

///|
fn temporal_scope(s : Scope?) -> String? {
  match s {
    Some({ measure: "date" | "time" as m, .. }) => Some(m)
    _ => None
  }
}

///|
fn legal_predicate(r : AtomicCriterion) -> Bool {
  if r.scope is Some(s) {
    if !measure_ok(r.field, s.measure) {
      return false
    }
    if ["contains_concept", "not_contains_concept"].contains(r.op) &&
      s.measure != "concept" {
      return false
    }
    if ["equals", "not_equals", "in_set", "not_in_set"].contains(r.op) &&
      s.measure == "concept" {
      return false
    }
  }
  if r.unit != "" && scale(r.field, r.unit) is None {
    return false
  }
  match r.op {
    "semantic_match" => r.value is String(_)
    "exists" => r.value is (True | False)
    "contains_concept" | "not_contains_concept" =>
      // A qualitative criterion can describe a quantity without setting a threshold.
      (r.mode == "semantic" || !quantity(r.field)) && r.value is String(_)
    "in_set" | "not_in_set" =>
      !quantity(r.field) &&
      r.value is Array(a) &&
      a.length() > 0 &&
      a.iter().all(fn(x) { x is String(_) })
    "equals"
    | "not_equals"
    | "between"
    | "greater_than"
    | "less_than"
    | "less_or_equal"
    | "greater_or_equal" => {
      if quantity(r.field) {
        return value_range(r.field, r.unit, r.value) is Some(_) &&
          (if r.op == "between" {
            r.value is Array(_)
          } else {
            r.value is Number(_, ..)
          })
      }
      if temporal_scope(r.scope) is Some(m) {
        return match r.value {
          String(s) => r.op != "between" && temporal(m, s)
          Array([String(a), String(b)]) =>
            r.op == "between" && temporal(m, a) && temporal(m, b) && a <= b
          _ => false
        }
      }
      (r.op == "equals" || r.op == "not_equals") &&
      r.value is (String(_) | True | False)
    }
    _ => false
  }
}

// An observed interval entirely satisfying a predicate is TRUE, disjoint is
// FALSE. Partial overlap is insufficient to resolve subgroup eligibility.

///|
fn interval(
  op : String,
  low : Double,
  high : Double,
  a : Double,
  b : Double,
) -> TruthValue {
  let (all, none) = match op {
    "between" | "equals" | "not_equals" =>
      (low >= a && high <= b, high < a || low > b)
    "greater_than" => (low > a, high <= a)
    "greater_or_equal" => (low >= a, high < a)
    "less_than" => (high < a, low >= a)
    "less_or_equal" => (high <= a, low > a)
    _ => return Unknown
  }
  let v : TruthValue = if all { True } else if none { False } else { Unknown }
  if op == "not_equals" {
    not3(v)
  } else {
    v
  }
}

///|
fn valid_quantity_observation(
  r : AtomicCriterion,
  v : Json,
  unit : String,
) -> Bool {
  if r.scope is Some({ measure: "age_range", .. }) {
    return v is Array(_) && value_range(r.field, unit, v) is Some(_)
  }
  v is Number(_, ..) && value_range(r.field, unit, v) is Some(_)
}

///|
fn compare_report(r : AtomicCriterion, v : Json, unit : String) -> TruthValue {
  if r.op == "exists" {
    if quantity(r.field) {
      guard valid_quantity_observation(r, v, unit) else { return Unknown }
    } else if temporal_scope(r.scope) is Some(m) {
      guard v is String(s) && temporal(m, s) && unit == "" else {
        return Unknown
      }
    } else {
      guard unit == "" && v is (String(_) | True | False) else {
        return Unknown
      }
    }
    return truth(r.value == Json::boolean(true))
  }
  if quantity(r.field) {
    guard valid_quantity_observation(r, v, unit) else { return Unknown }
    guard scale(r.field, unit) is Some((dim, _)) else { return Unknown }
    guard scale(r.field, r.unit) is Some((target, _)) else { return Unknown }
    if dim != target {
      return Unknown
    }
    guard value_range(r.field, unit, v) is Some((lo, hi)) else {
      return Unknown
    }
    guard value_range(r.field, r.unit, r.value) is Some((a, b)) else {
      return Unknown
    }
    return interval(r.op, lo, hi, a, b)
  }
  if unit != "" {
    return Unknown
  }
  if temporal_scope(r.scope) is Some(m) {
    guard v is String(s) && temporal(m, s) else { return Unknown }
    match r.value {
      Array([String(a), String(b)]) => return truth(a <= s && s <= b)
      String(a) => {
        let cmp = s.compare(a).to_double()
        return interval(r.op, cmp, cmp, 0, 0)
      }
      _ => return Unknown
    }
  }
  match r.op {
    // A different reported concept does not establish absence.
    "contains_concept" | "not_contains_concept" =>
      if r.value == v {
        truth(r.op == "contains_concept")
      } else {
        Unknown
      }
    "equals" | "not_equals" =>
      if (v is String(_) && r.value is String(_)) ||
        (v is (True | False) && r.value is (True | False)) {
        truth((v == r.value) == (r.op == "equals"))
      } else {
        Unknown
      }
    "in_set" | "not_in_set" =>
      if r.value is Array(xs) && v is String(_) {
        truth(xs.contains(v) == (r.op == "in_set"))
      } else {
        Unknown
      }
    _ => Unknown
  }
}
