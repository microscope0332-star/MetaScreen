// Require complete study-design terms and explicit rule scope.
// Partial string matches must not promote a design to a hard gate.

///|
// Exact, complete design lists only. No substring or disease matching.
let schema_design_terms : Wire = pattern(
  "^(?:(?:parallel )?randomi[sz]ed controlled trials?|non[- ]randomi[sz]ed comparative cohort studies|comparative non[- ]randomi[sz]ed observational studies|controlled clinical trials?|comparative cohort studies)$",
  "i",
)

///|
#export_name("comparisonList")
pub fn comparison_list(text_ : Wire) -> Wire {
  let parts = text_.split(pattern("\\s+(?:and|or)\\s+", "i"))
  return if parts.field("length").lte(num(8)) &&
    parts.all(fn(x, _) { schema_design_terms.pattern_test(x) }) {
    parts
  } else {
    empty()
  }
}

///|
#export_name("isComparisonRule")
pub fn is_comparison_rule(rule : Wire) -> Wire {
  if rule.field("field") != text("design") ||
    rule.field("category") != text("design") ||
    rule.field("type") != text("include") ||
    rule.field("stage") != text("abstract") ||
    !rule.field("required").truth() ||
    rule.field("mode") == text("semantic") ||
    rule.field("op") != text("in_set") ||
    rule.field("unit") != text("") {
    return flag(false)
  }
  let parts = comparison_list(rule.field("quote"))
  return flag(!(!parts.truth())).and_then(fn() {
    flag(stringify(parts) == stringify(rule.field("value")))
  })
}

///|
// A study-design requirement is distinct from any date, population or
// measurement qualifiers on the same bullet. They remain separate gates.
let observational : Wire = pattern(
  "^primary (?:cross-sectional or longitudinal|longitudinal or cross-sectional|cross-sectional|longitudinal|observational|cohort) studies$",
  "i",
)

///|
#export_name("populationDesign")
pub fn population_design(r : Wire) -> Wire {
  if is_comparison_rule(r).truth() {
    return text("comparison")
  }
  if r.field("required").truth() &&
    r.field("type") == text("include") &&
    r.field("stage") == text("abstract") &&
    r.field("mode") == text("hybrid") &&
    r.field("op") == text("equals") &&
    r.field("field") == text("design") &&
    r.field("category") == text("design") &&
    r.field("value") == r.field("quote") &&
    observational.pattern_test(r.field("quote")) {
    return text("observational")
  }
  return empty()
}

///|
let surgery : Wire = pattern(
  "^(?:cardiac|orthop(?:a)?edic|dental|abdominal|ophthalmic|bariatric|spinal|colorectal|urological) surgery$",
  "i",
)

///|
#export_name("procedureRule")
pub fn procedure_rule(r : Wire) -> Wire {
  return r
    .field("required")
    .and_then(fn() { flag(r.field("type") == text("include")) })
    .and_then(fn() { flag(r.field("stage") == text("abstract")) })
    .and_then(fn() { flag(r.field("mode") == text("hybrid")) })
    .and_then(fn() { flag(r.field("op") == text("equals")) })
    .and_then(fn() { flag(r.field("field") == text("other")) })
    .and_then(fn() { flag(r.field("category") == text("population")) })
    .and_then(fn() { flag(r.field("value") == r.field("quote")) })
    .and_then(fn() { flag(surgery.pattern_test(r.field("quote"))) })
}

///|
#export_name("get_observational")
pub fn get_observational() -> Wire {
  observational
}

///|
#export_name("get_surgery")
pub fn get_surgery() -> Wire {
  surgery
}
