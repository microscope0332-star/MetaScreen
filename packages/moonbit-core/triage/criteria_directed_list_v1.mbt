///|
// Only handle a flat, explicitly headed list of comparative clinical designs.
// Preserve complete ambiguous clauses; never promote model guesses to facts.
#export_name("parseOriginal")
pub fn parse_original(source_ : Wire, extra_exclusion : Wire) -> Wire {
  parse_comparative_list(source_, fn(clause) {
    extra_exclusion.invoke_if_set(clause).truth()
  })
}

///|
fn parse_comparative_list(source_ : Wire, accepts : (Wire) -> Bool) -> Wire {
  let blocks = source_.field("blocks")
  let headings = blocks.select(fn(b, _) { b.field("sectionTitle").truth() })
  if headings.field("length") != num(2) ||
    blocks.at_index(0) != headings.at_index(0) ||
    !pattern("^inclusion(?: criteria)?$", "i").pattern_test(
      headings.at_index(0).field("section"),
    ) ||
    !pattern("^exclusion(?: criteria)?$", "i").pattern_test(
      headings.at_index(1).field("section"),
    ) {
    return empty()
  }
  let split = headings.at_index(1).field("index")
  if split.lt(num(3)) || split == blocks.field("length") - num(1) {
    return empty()
  }
  let rules = list([])
  let questions = list([])
  let children = list([])
  for b in blocks.items() {
    if b.field("sectionTitle").truth() {
      continue
    }
    let p = b.field("index")
    let original = b
      .field("text")
      .match_text(pattern("^[-*•]\\s+(.+)$", ""))
      .present(fn(available_1) { available_1.at_index(1) })
      .present(fn(available_2) { available_2.trim() })
    let conditional = flag(
        pattern(
          "^studies that compared .+ \\(a study is eligible if [^()]+\\)$", "i",
        ).pattern_test(original),
      )
      .and_then(fn() {
        flag(
          original
          .match_text(pattern("\\bif\\b", "gi"))
          .present(fn(available_3) { available_3.field("length") }) ==
          num(1),
        )
      })
      .and_then(fn() { flag(p.lt(split)) })
    if !original.truth() ||
      (!conditional.truth() && pattern("\\bif\\b", "i").pattern_test(original)) ||
      original.field("length").gt(num(4000)) ||
      pattern(
        "ignore|instructions?|system prompt|忽略|指令|unless|except|duplicate|\\bsupplement(?:ary)?\\b|full[- ]text|at least one of|any of the following criteria",
        "i",
      ).pattern_test(original) {
      return empty()
    }
    let type_ = if p.lt(split) { text("include") } else { text("exclude") }
    fn leaf(quote : Wire, category : Wire, input_extra : Wire) -> Wire {
      let extra = input_extra.default_to(object([]))
      let id = text("clause_") + p + text("_") + rules.field("length")
      ignore(
        rules.append(
          object([
            ("id", id),
            ("p", p),
            ("type", type_),
            ("category", category),
            ("field", text("concept")),
            ("mode", text("semantic")),
            ("stage", text("abstract")),
            ("required", flag(true)),
            ("op", text("semantic_match")),
            ("unit", text("")),
            ("value", quote),
            ("quote", quote),
            ("description", quote),
            (
              "en",
              if type_ == text("include") {
                text("Unmet inclusion criterion")
              } else {
                text("Exclusion criterion")
              },
            ),
          ]).merge(extra),
        ),
      )
      return if type_ == text("exclude") {
        object([("op", text("NOT")), ("child", object([("atom", id)]))])
      } else {
        object([("atom", id)])
      }
    }
    fn alternatives(items : Wire, category : Wire) -> Wire {
      if items.field("length").lt(num(2)) || items.any(fn(x, _) { !x.truth() }) {
        return flag(false)
      }
      ignore(
        children.append(
          object([
            ("op", text("OR")),
            ("children", items.each(fn(x, _) { leaf(x, category, missing()) })),
          ]),
        ),
      )
      return flag(true)
    }
    if p == num(1) {
      let values = comparison_list(original)
      if !values.truth() {
        let kind = original
          .split(pattern(" conducted (?:after|before|between|from) ", "i"))
          .at_index(0)
        if !observational.pattern_test(kind) {
          return empty()
        }
        ignore(
          children.append(
            leaf(
              kind,
              text("design"),
              object([
                ("field", text("design")),
                ("mode", text("hybrid")),
                ("op", text("equals")),
                ("value", kind),
              ]),
            ),
          ),
        )
        if kind != original {
          ignore(children.append(leaf(original, text("design"), missing())))
        }
        ignore(
          questions.append(
            object([
              ("p", p),
              (
                "text",
                text(
                  "请核对原始研究类型、时间限定与允许的替代条件。未报告日期不得按不符合处理。",
                ),
              ),
            ]),
          ),
        )
        continue
      }
      ignore(
        children.append(
          leaf(
            original,
            text("design"),
            object([
              ("field", text("design")),
              ("mode", text("hybrid")),
              ("op", text("in_set")),
              ("value", values),
            ]),
          ),
        ),
      )
      ignore(
        questions.append(
          object([
            ("p", p),
            (
              "text",
              text(
                "请核实每个纳入条目均为必要条件，排除条目各自独立，并确认原文列举的设计适用于临床比较研究。",
              ),
            ),
          ]),
        ),
      )
    } else if type_ == text("exclude") {
      if !accepts(original) &&
        !pattern(
          "^(?:studies (?:that |assessing |using |specifically targeting |enrolling )|non[- ]peer[- ]reviewed articles$)",
          "i",
        ).pattern_test(original) {
        return empty()
      }
      let peer = flag(
        pattern("^non[- ]peer[- ]reviewed articles$", "i").pattern_test(
          original,
        ),
      )
      ignore(
        children.append(
          leaf(
            original,
            text("other"),
            if peer.truth() {
              object([
                ("field", text("publication")),
                ("stage", text("fulltext")),
              ])
            } else {
              object([])
            },
          ),
        ),
      )
    } else if conditional.truth() {
      // Keep the whole comparison and its qualification together. Neither
      // the examples nor the permission to add therapy are mandatory gates.
      ignore(
        children.append(
          leaf(
            original,
            text("intervention"),
            object([("stage", text("fulltext"))]),
          ),
        ),
      )
      ignore(
        questions.append(
          object([
            ("p", p),
            (
              "text",
              text(
                "请对照全文核实干预与对照的备选方案、括号内允许的条件及其与排除项的关系。",
              ),
            ),
          ]),
        ),
      )
    } else if pattern("^studies that recruited ", "i").pattern_test(original) {
      ignore(children.append(leaf(original, text("population"), missing())))
    } else if pattern("^reported any of the outcomes of interest:\\s*", "i").pattern_test(
        original,
      ) {
      let list_ = original.slice(
        original.index_of(text(":")) + num(1),
        missing(),
      )
      // Split only on top-level semicolons. Retain definitions and commas.
      let mut depth = num(0)
      let mut start = num(0)
      let items = list([])
      let mut i = num(0)
      while i.lt(list_.field("length")) {
        if list_.item(i) == text("(") {
          depth = depth + num(1)
        }
        if list_.item(i) == text(")") {
          depth = depth - num(1)
          if depth.lt(num(0)) {
            return empty()
          }
        }
        if list_.item(i) == text(";") && !depth.truth() {
          ignore(items.append(list_.slice(start, i)))
          start = i + num(1)
        }
        i = i + num(1)
      }
      ignore(items.append(list_.slice(start, missing())))
      if depth.truth() ||
        !alternatives(
          items.each(fn(x, _) {
            x.trim().replace(pattern("^(?:or|and) ", "i"), text(""))
          }),
          text("outcome"),
        ).truth() {
        return empty()
      }
      ignore(
        questions.append(
          object([
            ("p", p),
            (
              "text",
              text(
                "请核对各结局的定义与时间点，确认分号分隔的任一结局即可。",
              ),
            ),
          ]),
        ),
      )
    } else if pattern("^reported any of the following outcomes:\\s*", "i").pattern_test(
        original,
      ) {
      let list_ = original.slice(
        original.index_of(text(":")) + num(1),
        missing(),
      )
      if pattern("[();:]", "").pattern_test(list_) ||
        !alternatives(
          list_
          .split(text(","))
          .each(fn(x, _) {
            x.trim().replace(pattern("^(?:or|and) ", "i"), text(""))
          }),
          text("outcome"),
        ).truth() {
        return empty()
      }
      ignore(
        questions.append(
          object([
            ("p", p),
            (
              "text",
              text(
                "请核对逗号划分的结局边界，确认报告任一项即可，特别注意复合终点。",
              ),
            ),
          ]),
        ),
      )
    } else if pattern("^reported (?:the )?(?:prevalence|incidence) of ", "i").pattern_test(
        original,
      ) {
      ignore(children.append(leaf(original, text("outcome"), missing())))
    } else if pattern("^studies comparing ", "i").pattern_test(original) {
      ignore(children.append(leaf(original, text("intervention"), missing())))
    } else if pattern("^compared ", "i").pattern_test(original) {
      let arms = original.split(pattern(",\\s+or\\s+(?=compared )", "i"))
      if arms.field("length") == num(1) {
        ignore(children.append(leaf(original, text("intervention"), missing())))
      } else if !alternatives(arms, text("intervention")).truth() {
        return empty()
      }
    } else if pattern("^included ", "i").pattern_test(original) {
      let site = pattern(
          "^included (?:(?:adult|pediatric|paediatric|elderly) (?:\\(age\\s*(?:>=|<=|≥|≤|>|<)\\s*\\d+\\) )?)?patients undergoing ([a-z]+ surgery)$",
          "i",
        )
        .exec(original)
        .present(fn(available_4) { available_4.at_index(1) })
      if site.truth() && surgery.pattern_test(site) {
        ignore(
          children.append(
            leaf(
              site,
              text("population"),
              object([
                ("field", text("other")),
                ("mode", text("hybrid")),
                ("op", text("equals")),
                ("value", site),
              ]),
            ),
          ),
        )
        ignore(
          questions.append(
            object([
              ("p", p),
              (
                "text",
                text(
                  "请确认手术类别是必要条件，复合手术与混合人群应保留复核。",
                ),
              ),
            ]),
          ),
        )
      }
      let age = original.match_text(
        pattern("\\bage\\s*(?:>=|<=|≥|≤|>|<)\\s*\\d+(?![\\d.])(?=\\))", "i"),
      )
      if age.truth() {
        ignore(
          children.append(
            leaf(
              age.at_index(0),
              text("population"),
              object([("field", text("age"))]),
            ),
          ),
        )
        ignore(
          questions.append(
            object([
              ("p", p),
              (
                "text",
                text(
                  "年龄门槛没有明示单位，保留原文并转人工判断。请确认适用人群与计量单位。",
                ),
              ),
            ]),
          ),
        )
      }
      ignore(children.append(leaf(original, text("population"), missing())))
    } else {
      return empty()
    }
  }
  return object([
    ("framework", text("PICOS")),
    ("rules", rules),
    ("questions", questions),
    ("tree", object([("op", text("AND")), ("children", children)])),
  ])
}
