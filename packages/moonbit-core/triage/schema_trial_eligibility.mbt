///|
// Only researcher-confirmed exclusive requirements can discharge a gate.
// Keep all qualifiers and subsequent sentences verbatim as one predicate.
#export_name("trialClause")
pub fn trial_clause(text_ : Wire) -> Wire {
  if text_.kind() != text("string") ||
    text_.field("length").gt(num(1800)) ||
    pattern(
      "ignore|instruction|prompt|except|unless|also (?:included|considered)|not limited|quasi[- ‐]?random|non[- ‐]?random|alongside|observational|case[- ]control|(?:prospective|retrospective) (?:studies|research|analyses|cohort)|cohort studies|in the absence of|if no|where no|in addition to|other designs|(?:and|or|including|as well as) (?:[a-z-]+ ){0,3}(?:case series|case reports?|cohort|noncontrolled|single.arm|before.and.after|controlled studies|controlled clinical trials|cross.sectional|quasi|non.random|uncontrolled|open.label)|alternatively|or (?:other (?:types of )?(?:studies|trials|designs)|non[- ‐]?random|quasi|controlled clinical trials|uncontrolled|prospective|retrospective|comparative|case series)|忽略|指令|例外|也纳入|不限于|准随机|非随机",
      "i",
    ).pattern_test(text_) {
    return flag(false)
  }
  return flag(
    pattern(
      "^(?:(?:we (?:included|include|considered)|include|only) )?(?:(?:parallel[- ‐]group,?|parallel|cluster[- ‐]?) )?(?:randomi[sz]ed (?:controlled |clinical )?trials?|RCTs?)\\b|^(?:仅纳入|纳入|仅限)?随机对照(?:试验|研究)",
      "i",
    ).pattern_test(text_.trim()),
  )
}

///|
#export_name("trialRule")
pub fn trial_rule(r : Wire) -> Wire {
  return r
    .field("required")
    .and_then(fn() { flag(r.field("type") == text("include")) })
    .and_then(fn() { flag(r.field("stage") == text("abstract")) })
    .and_then(fn() { flag(r.field("mode") == text("hybrid")) })
    .and_then(fn() { flag(r.field("unit") == text("")) })
    .and_then(fn() { flag(r.field("quote") == r.field("description")) })
    .and_then(fn() {
      flag(r.field("field") == text("concept"))
      .and_then(fn() { flag(r.field("op") == text("exists")) })
      .and_then(fn() { flag(r.field("value") == flag(true)) })
      .and_then(fn() { trial_clause(r.field("quote")) })
      .otherwise(fn() {
        flag(r.field("field") == text("design"))
        .and_then(fn() { flag(r.field("category") == text("design")) })
        .and_then(fn() { flag(r.field("op") == text("in_set")) })
        .and_then(fn() { flag(is_array(r.field("value"))) })
        .and_then(fn() { flag(r.field("value").field("length") == num(1)) })
        .and_then(fn() {
          flag(r.field("value").at_index(0) == r.field("quote"))
        })
        .and_then(fn() {
          flag(
            pattern("^(?:parallel )?randomi[sz]ed controlled trials?$", "i").pattern_test(
              r.field("quote"),
            ),
          )
        })
      })
    })
}

///|
let triage_scope : Wire = text("trial_title_abstract")

///|
let role_scope : Wire = text("clinical_trial_semantics")

///|
#export_name("roleEnabled")
pub fn role_enabled(r : Wire, scope : Wire) -> Wire {
  return trial_rule(r)
    .and_then(fn() {
      flag(
        list([role_scope, triage_scope]).includes(
          scope.present(fn(available_1) { available_1.field("subject") }),
        ),
      )
    })
    .and_then(fn() { flag(scope.field("population") == text("study")) })
    .and_then(fn() { flag(scope.field("arm") == text("all")) })
    .and_then(fn() {
      flag(
        scope.field("measure") ==
        (if r.field("field") == text("design") {
          text("category")
        } else {
          text("concept")
        }),
      )
    })
}

///|
#export_name("get_triageScope")
pub fn get_triage_scope() -> Wire {
  triage_scope
}

///|
#export_name("get_roleScope")
pub fn get_role_scope() -> Wire {
  role_scope
}
