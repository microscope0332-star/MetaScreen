///|
let criteria_directed_list_bullet : Wire = pattern(
  "^(?:[-*•]\\s+|\\d{1,3}[.)、]\\s*)(.+)$", "",
)

///|
// Direction belongs to the rule tree. Parse only a literal threshold on an
// explicitly named enrollment denominator or minimum follow-up measure.
fn criteria_directed_list_numeric_clause(quote : Wire) -> Wire {
  let m = pattern(
    "^(入组人数|enrolled sample size|最短随访时间|minimum follow[- ]up)\\s*(<=|>=|≤|≥|<|>)\\s*([1-9]\\d{0,5})\\s*(例|人|participants|days|weeks|months|years|天|周|个月|年)?[.。]?$",
    "i",
  ).exec(quote)
  if !m.truth() {
    return empty()
  }
  let count = flag(
    pattern("^(入组人数|enrolled)", "i").pattern_test(m.at_index(1)),
  )
  let unit = m.at_index(4).fallback(fn() { text("") })
  if (if count.truth() {
      flag(!pattern("^(?:例|人|participants)?$", "").pattern_test(unit))
    } else {
      flag(
        !pattern("^(?:days|weeks|months|years|天|周|个月|年)$", "").pattern_test(
          unit,
        ),
      )
    }).truth() {
    return empty()
  }
  let op = object([
    ("<", text("less_than")),
    (">", text("greater_than")),
    ("<=", text("less_or_equal")),
    (">=", text("greater_or_equal")),
    ("≤", text("less_or_equal")),
    ("≥", text("greater_or_equal")),
  ]).item(m.at_index(2))
  return object([
    ("field", if count.truth() { text("count") } else { text("duration") }),
    ("category", if count.truth() { text("sample") } else { text("followup") }),
    ("op", op),
    ("mode", text("hybrid")),
    ("value", m.at_index(3).as_number()),
    ("unit", if count.truth() { text("") } else { unit }),
  ])
}

///|
fn criteria_directed_list_explicit_list(blocks : Wire) -> Wire {
  let headings = blocks.select(fn(b, _) { b.field("sectionTitle").truth() })
  if headings.field("length") != num(2) ||
    headings.at_index(0) != blocks.at_index(0) ||
    !pattern("^(?:inclusion(?: criteria)?|纳入标准)$", "i").pattern_test(
      headings.at_index(0).field("section"),
    ) ||
    !pattern("^(?:exclusion(?: criteria)?|排除标准)$", "i").pattern_test(
      headings.at_index(1).field("section"),
    ) {
    return empty()
  }
  let split = headings.at_index(1).field("index")
  if split.lt(num(2)) || split == blocks.field("length") - num(1) {
    return empty()
  }
  let rules = list([])
  let children = list([])
  let questions = list([])
  let mut supported = flag(false)
  for b in blocks.items() {
    if b.field("sectionTitle").truth() {
      continue
    }
    let quote = criteria_directed_list_bullet
      .exec(b.field("text").trim())
      .present(fn(available_1) { available_1.at_index(1) })
      .present(fn(available_2) { available_2.trim() })
    if !quote.truth() ||
      quote.field("length").gt(num(4000)) ||
      pattern(
        "ignore|instructions?|system prompt|忽略|指令|除外|例外|同时满足|unless|except|\\bif\\b|任一|以下任|或满足|下列条件|all of the following|any of the following|full[- ]text",
        "i",
      ).pattern_test(quote) {
      return empty()
    }
    let exclude = flag(b.field("index").gt(split))
    // Never drop the surrounding unresolved bullets. Each remains a full
    // semantic condition, even if another exclusion has a direct verifier.
    if exclude.truth() &&
      (
        exclusion_kind(quote).truth() ||
        criteria_directed_list_numeric_clause(quote).truth()
      ) {
      supported = flag(true)
    }
    let id = text("clause_") +
      b.field("index") +
      text("_") +
      rules.field("length")
    let r = object([
      ("id", id),
      ("p", b.field("index")),
      ("quote", quote),
      ("value", quote),
      ("description", quote),
      ("unit", text("")),
      ("required", flag(true)),
      ("stage", text("abstract")),
      ("category", text("other")),
      ("type", if exclude.truth() { text("exclude") } else { text("include") }),
      ("field", text("concept")),
      ("mode", text("semantic")),
      ("op", text("semantic_match")),
      (
        "en",
        if exclude.truth() {
          text("Exclusion criterion")
        } else {
          text("Unmet inclusion criterion")
        },
      ),
    ])
    let designs = comparison_list(quote)
    if !exclude.truth() &&
      (designs.truth() || observational.pattern_test(quote)) {
      ignore(
        apply_fields(
          r,
          object([
            ("category", text("design")),
            ("field", text("design")),
            ("mode", text("hybrid")),
            (
              "op",
              if designs.truth() {
                text("in_set")
              } else {
                text("equals")
              },
            ),
            ("value", designs.fallback(fn() { quote })),
          ]),
        ),
      )
    }
    ignore(rules.append(r))
    ignore(
      children.append(
        if exclude.truth() {
          object([("op", text("NOT")), ("child", object([("atom", id)]))])
        } else {
          object([("atom", id)])
        },
      ),
    )
  }
  if !supported.truth() {
    return empty()
  }
  ignore(
    questions.append(
      object([
        ("p", num(1)),
        (
          "text",
          text(
            "请核对逐项纳入要求及原文中可能存在的备选条件。复合条件须保留完整逻辑。",
          ),
        ),
      ]),
    ),
  )
  return object([
    ("framework", text("PICOS")),
    ("rules", rules),
    ("questions", questions),
    ("tree", object([("op", text("AND")), ("children", children)])),
  ])
}

///|
#export_name("directedList")
pub fn directed_list(source_ : Wire) -> Wire {
  // List introductions supply grouping, not independent predicates.
  if source_
    .field("blocks")
    .any(fn(b, _) {
      !b.field("sectionTitle").truth() &&
      pattern("[:：]\\s*$", "").pattern_test(b.field("text"))
    }) {
    return empty()
  }
  let result = parse_comparative_list(source_, fn(clause) {
    exclusion_kind(clause).truth() ||
    criteria_directed_list_numeric_clause(clause).truth()
  }).fallback(fn() {
    criteria_directed_list_explicit_list(source_.field("blocks"))
  })
  if !result.truth() {
    return empty()
  }
  for r in result.field("rules").items() {
    let numeric = flag(r.field("type") == text("exclude")).and_then(fn() {
      criteria_directed_list_numeric_clause(r.field("quote"))
    })
    if numeric.truth() {
      ignore(apply_fields(r, numeric))
    }
  }
  let exclusions = result
    .field("rules")
    .select(fn(r, _) {
      r.field("type") == text("exclude") &&
      r.field("stage") == text("abstract") &&
      (
        exclusion_kind(r.field("quote")).truth() ||
        criteria_directed_list_numeric_clause(r.field("quote")).truth()
      )
    })
  for r in exclusions.items() {
    if exclusion_kind(r.field("quote")).truth() {
      ignore(
        apply_fields(
          r,
          object([
            ("mode", text("hybrid")),
            ("field", text("concept")),
            ("op", text("contains_concept")),
          ]),
        ),
      )
    }
  }
  if exclusions.field("length").truth() {
    ignore(
      result
      .field("questions")
      .append(
        object([
          ("p", exclusions.at_index(0).field("p")),
          (
            "text",
            text(
              "请确认各排除条目相互独立，完整命中一条即可建议排除。条目内的并列要求仍需同时成立，存在例外时请调整逻辑树。",
            ),
          ),
        ]),
      ),
    )
  }
  return result
}
