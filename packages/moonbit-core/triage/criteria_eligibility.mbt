// Shared editor and parser logic.
// Preserve manual subtrees and source-line IDs when changing inclusion, exclusion or background roles.

///|
// Shared by the offline parser and the editor. Keep the entire clause as
// evidence. Only group siblings whose scope comes from the same list header.
let criteria_eligibility_any : Wire = pattern(
  "至少(?:符合|满足|报告|包含)?(?:以下|下列|其中)?[一1]项|任[一意]|任选|其中之一|二选一|至少一个|any (?:one )?of|at least one",
  "i",
)

///|
let criteria_eligibility_every : Wire = pattern(
  "均需|同时|所有|全部|均须|须全部|all of|both of", "i",
)

///|
let criteria_eligibility_bullet : Wire = pattern(
  "^\\s*(?:[-*•·]|[a-zA-Z][.)、]|\\(\\d+\\)|（\\d+）)", "",
)

///|
let legacy_conflict : Wire = text(
  "旧版将原文中的筛选条件标为背景。如何处理这些条目？",
)

///|
let legacy_choices : Wire = list([
  text("按原文纳排方向使用这些条件"),
  text("沿用旧版选择，仅作背景"),
])

///|
let grouping : Wire = text(
  "下列条目是满足任意一项，还是必须全部满足？",
)

///|
let grouping_choices : Wire = list([
  text("任意一项即可"),
  text("全部必须满足"),
])

///|
#export_name("direction")
pub fn direction(block : Wire) -> Wire {
  let text_ = block
    .present(fn(available_1) {
      available_1
      .field("text")
      .trim()
      .replace(pattern("^[\\d.、)\\s*-]+", ""), text(""))
    })
    .fallback(fn() { text("") })
  if pattern(
      "^(?:排除标准[:：]|排除(?!标准)|不纳入|exclude\\b|exclusion criteria:)",
      "i",
    ).pattern_test(text_) {
    return text("exclude")
  }
  if pattern(
      "^(?:纳入标准[:：]|仅纳入|纳入(?!标准)|include\\b|inclusion criteria:)",
      "i",
    ).pattern_test(text_) {
    return text("include")
  }
  let section = block
    .present(fn(available_2) { available_2.field("section") })
    .fallback(fn() { text("") })
  if pattern("^(?:排除标准|exclusion(?: criteria)?)$", "i").pattern_test(
      section,
    ) {
    return text("exclude")
  }
  if pattern("^(?:纳入标准|inclusion(?: criteria)?)$", "i").pattern_test(
      section,
    ) {
    return text("include")
  }
  return text("context")
}

///|
fn criteria_eligibility_category(text_ : Wire) -> Wire {
  for
    pair_3 in list([
      list([
        text("duplicate"),
        pattern(
          "数据重复发表|重复出版|重复发表|duplicate publication", "i",
        ),
      ]),
      list([
        text("comparator"),
        pattern("对照设置|比较方案|对照组|comparators?", "i"),
      ]),
      list([
        text("design"),
        pattern(
          "研究类型|研究设计|病例报告|综述|study design|randomi[sz]ed|cohort studies",
          "i",
        ),
      ]),
      list([text("outcome"), pattern("结局|终点|outcome", "i")]),
      list([
        text("intervention"),
        pattern("干预|治疗方案|预处理|intervention", "i"),
      ]),
      list([
        text("population"),
        pattern(
          "人群|研究对象|受试者|年龄|成人|儿童|population|participants?",
          "i",
        ),
      ]),
      list([text("followup"), pattern("随访|follow.up", "i")]),
      list([text("language"), pattern("语种|非英文|语言|language", "i")]),
      list([text("sample"), pattern("样本量|sample size", "i")]),
    ]).items() {
    let key = pair_3.at_index(0)
    let pattern_ = pair_3.at_index(1)
    if pattern_.pattern_test(text_) {
      return key
    }
  }
  return text("other")
}

///|
fn criteria_eligibility_combine(op : Wire, children : Wire) -> Wire {
  if children.field("length").gt(num(1)) {
    object([("op", op), ("children", children)])
  } else {
    children.at_index(0).fallback(fn() { empty() })
  }
}

///|
fn criteria_eligibility_leaf(r : Wire) -> Wire {
  if r.field("type") == text("exclude") {
    object([("op", text("NOT")), ("child", object([("atom", r.field("id"))]))])
  } else {
    object([("atom", r.field("id"))])
  }
}

///|
#export_name("autoTree")
pub fn auto_tree(rules : Wire, input_questions : Wire) -> Wire {
  let questions = input_questions.default_to(list([]))
  let branches = list([])
  let groups = new_map()
  for r in rules.select(fn(r, _) { r.field("required").truth() }).items() {
    let group = pattern("^list_(\\d+)_(or|and)_", "").exec(r.field("id"))
    if !group.truth() {
      ignore(branches.append(criteria_eligibility_leaf(r)))
      continue
    }
    let key = group.at_index(1) + text("_") + r.field("type")
    if !groups.has(key) {
      ignore(
        groups.set_item(key, object([("group", group), ("rows", list([]))])),
      )
      ignore(branches.append(key))
    }
    ignore(groups.lookup(key).field("rows").append(r))
  }
  return criteria_eligibility_combine(
    text("AND"),
    branches.each(fn(b, _) {
      if b.kind() != text("string") {
        return b
      }
      let entry_4 = groups.lookup(b)
      let group = entry_4.field("group")
      let rows = entry_4.field("rows")
      let answer = questions
        .find(fn(q, _) {
          q.field("p") == group.at_index(1).as_number() &&
          q.field("text") == grouping
        })
        .present(fn(available_5) { available_5.field("answer") })
      let is_any = if grouping_choices.includes(answer) {
        answer == grouping_choices.at_index(0)
      } else {
        group.at_index(2) == text("or")
      }
      // Each exclusion leaf is already negated. Apply De Morgan's law once.
      let op = if (rows.at_index(0).field("type") == text("exclude")) != is_any {
        text("OR")
      } else {
        text("AND")
      }
      let nodes = rows.each(fn(x, _) { criteria_eligibility_leaf(x) })
      return criteria_eligibility_combine(op, nodes)
    }),
  )
}

///|
#export_name("structuredDraft")
pub fn structured_draft(document : Wire) -> Wire {
  let blocks = document.field("blocks")
  let rules = list([])
  let questions = list([])
  let mut header = missing()
  for b in blocks.items() {
    if b.field("sectionTitle").truth() {
      header = missing()
      continue
    }
    let p = b.field("index")
    let quote = b.field("text").trim()
    let next = blocks.item(p + num(1))
    let lead = flag(pattern("[:：]$", "").pattern_test(quote))
      .and_then(fn() { next })
      .and_then(fn() { flag(!next.field("sectionTitle").truth()) })
      .and_then(fn() {
        flag(criteria_eligibility_bullet.pattern_test(next.field("text")))
        .otherwise(fn() {
          flag(
            pattern("^\\d+[.)、]", "").pattern_test(next.field("text").trim()),
          )
        })
        .otherwise(fn() { flag(criteria_eligibility_any.pattern_test(quote)) })
        .otherwise(fn() { flag(criteria_eligibility_every.pattern_test(quote)) })
        .otherwise(fn() { flag(!next.field("listId").absent()) })
      })
    if header.truth() &&
      (
        lead.truth() ||
        (
          !criteria_eligibility_bullet.pattern_test(quote) &&
          b.field("listId").absent() &&
          !(header.field("numbered").truth() &&
          pattern("^\\d+[.)、]", "").pattern_test(quote))
        )
      ) {
      header = missing()
    }
    let parent = header
    let type_ = parent
      .present(fn(available_7) { available_7.field("type") })
      .fallback(fn() { direction(b) })
    let section = b.field("section").fallback(fn() { text("") })
    let supplementary = flag(
      pattern("^补充|^supplement", "i").pattern_test(section),
    )
    let kind = parent
      .present(fn(available_8) { available_8.field("category") })
      .fallback(fn() { criteria_eligibility_category(quote) })
    let unsafe_ = flag(
      pattern(
        "忽略.{0,12}指令|ignore.{0,30}instructions|system prompt", "i",
      ).pattern_test(quote),
    )
    let cross = flag(kind == text("duplicate"))
    let background = lead
      .otherwise(fn() { unsafe_ })
      .otherwise(fn() { cross })
      .otherwise(fn() { supplementary })
      .otherwise(fn() { flag(type_ == text("context")) })
    let stage = if cross.truth() {
      text("cross_record")
    } else if supplementary.truth() {
      text("extraction")
    } else if pattern("全文|full.text", "i").pattern_test(quote) {
      text("fulltext")
    } else {
      text("abstract")
    }
    let id = if parent.truth() {
      text("list_") +
      parent.field("p") +
      text("_") +
      parent.field("logic") +
      text("_") +
      p
    } else {
      text("line_") + p
    }
    ignore(
      rules.append(
        object([
          ("id", id),
          ("p", p),
          ("quote", quote),
          ("description", quote),
          ("category", if lead.truth() { text("other") } else { kind }),
          ("type", if background.truth() { text("context") } else { type_ }),
          ("field", text("concept")),
          ("mode", text("semantic")),
          ("stage", stage),
          ("required", flag(!background.truth())),
          ("op", text("semantic_match")),
          ("value", quote),
          ("unit", text("")),
          (
            "en",
            if type_ == text("exclude") {
              text("Exclusion criterion")
            } else {
              text("Eligibility criterion")
            },
          ),
        ]),
      ),
    )
    if lead.truth() {
      let logic = if criteria_eligibility_every.pattern_test(quote) &&
        !criteria_eligibility_any.pattern_test(quote) {
        text("and")
      } else {
        text("or")
      }
      header = object([
        ("p", p),
        ("logic", logic),
        ("type", type_),
        ("category", criteria_eligibility_category(quote)),
        (
          "numbered",
          flag(
            pattern("^\\d+[.)、]", "").pattern_test(next.field("text").trim()),
          ),
        ),
      ])
      if type_ != text("context") &&
        flag(criteria_eligibility_any.pattern_test(quote)) ==
        flag(criteria_eligibility_every.pattern_test(quote)) {
        ignore(questions.append(object([("p", p), ("text", grouping)])))
      }
    } else if type_ == text("context") &&
      !supplementary.truth() &&
      !cross.truth() &&
      !unsafe_.truth() {
      ignore(
        questions.append(
          object([
            ("p", p),
            (
              "text",
              text(
                "请人工拆解本段，或确认它仅提供背景信息。",
              ),
            ),
          ]),
        ),
      )
    }
  }
  if !rules.field("length").truth() {
    return empty()
  }
  let mut i = questions.field("length") - num(1)
  while i.gte(num(0)) {
    let q = questions.item(i)
    if q.field("text") == grouping &&
      rules
      .select(fn(r, _) {
        r.field("required").truth() &&
        r.field("id").starts_with(text("list_") + q.field("p") + text("_"))
      })
      .field("length")
      .lt(num(2)) {
      ignore(questions.splice(i, num(1)))
    }
    i = i - num(1)
  }
  return object([
    ("framework", text("PICOS")),
    ("rules", rules),
    ("questions", questions),
    ("tree", auto_tree(rules, questions)),
  ])
}

///|
// Preserve manually edited/model-supplied subtrees on ordinary rule changes.
#export_name("reconcile")
pub fn reconcile(tree : Wire, rules : Wire) -> Wire {
  let remaining = index_map(
    rules
    .select(fn(r, _) { r.field("required").truth() })
    .each(fn(r, _) { list([r.field("id"), r]) }),
  )
  let original = index_map(remaining)
  fn visit(n : Wire, input_negative : Wire) -> Wire {
    let negative = input_negative.default_to(flag(false))
    if !n.truth() {
      return empty()
    }
    if n.field("atom").truth() {
      let r = original.lookup(n.field("atom"))
      if !r.truth() {
        return empty()
      }
      ignore(remaining.delete(n.field("atom")))
      return if flag(r.field("type") == text("exclude")) == negative {
        n
      } else {
        object([("op", text("NOT")), ("child", n)])
      }
    }
    if n.field("op") == text("NOT") {
      let child = visit(n.field("child"), flag(!negative.truth()))
      if child.present(fn(available_9) { available_9.field("op") }) ==
        text("NOT") {
        return child.field("child")
      }
      return if child.truth() {
        object([("op", text("NOT")), ("child", child)])
      } else {
        empty()
      }
    }
    return criteria_eligibility_combine(
      n.field("op"),
      n
      .field("children")
      .each(fn(c, _) { visit(c, negative) })
      .select(fn(x, _) { x.truth() }),
    )
  }
  let kept = visit(tree, missing())
  if !kept.truth() {
    return auto_tree(rules, missing())
  }
  if !remaining.field("size").truth() {
    return kept
  }
  return criteria_eligibility_combine(
    text("AND"),
    (if kept.field("op") == text("AND") {
      kept.field("children")
    } else {
      list([kept])
    })
    .to_list()
    .concat(
      remaining
      .values()
      .to_list()
      .each(fn(x, _) { criteria_eligibility_leaf(x) })
      .to_list(),
    ),
  )
}

///|
#export_name("answerDecision")
pub fn answer_decision(
  ir : Wire,
  source_ : Wire,
  q : Wire,
  value : Wire,
) -> Wire {
  let is_conflict = flag(q.field("text") == legacy_conflict)
  let questions = ir
    .field("questions")
    .each(fn(x, _) {
      if x.field("id") == q.field("id") ||
        (is_conflict.truth() && x.field("text") == legacy_conflict) {
        object([]).merge(x).merge(object([("answer", value)]))
      } else {
        x
      }
    })
  if is_conflict.truth() && legacy_choices.includes(value) {
    let positions = new_set(
      questions
      .select(fn(x, _) { x.field("text") == legacy_conflict })
      .each(fn(x, _) { x.field("p") }),
    )
    let include_ = flag(value == legacy_choices.at_index(0))
    let rules = ir
      .field("rules")
      .each(fn(r, _) {
        if !positions.has(r.field("p")) {
          return r
        }
        let type_ = if include_.truth() {
          direction(source_.field("blocks").item(r.field("p")))
        } else {
          text("context")
        }
        return object([])
          .merge(r)
          .merge(
            object([
              ("type", type_),
              ("required", flag(type_ != text("context"))),
            ]),
          )
      })
    return object([])
      .merge(ir)
      .merge(
        object([
          ("questions", questions),
          ("rules", rules),
          ("tree", auto_tree(rules, questions)),
        ]),
      )
  }
  let mut rules = ir.field("rules")
  let mut tree = ir.field("tree")
  if q.field("text") == grouping {
    tree = auto_tree(rules, questions)
  } else {
    let manual = flag(
      pattern("^请人工拆解本段|^本段没有对应规则", "").pattern_test(
        q.field("text"),
      ),
    )
    let compare = flag(
      q.field("text") ==
      text("该比较条件对所有研究均为硬性要求吗？"),
    )
    if manual.truth() || compare.truth() {
      let type_ = if value == text("仅作背景或后续提取") ||
        value == text("可以，比较仅用于后续分析") {
        text("context")
      } else if value == text("用作排除条件") {
        text("exclude")
      } else if value == text("用作纳入条件") ||
        value == text("不可以，纳入必须具备该比较") {
        text("include")
      } else if value == text("用作筛选条件") {
        direction(source_.field("blocks").item(q.field("p")))
      } else {
        empty()
      }
      if type_.truth() {
        rules = rules.each(fn(r, _) {
          if r.field("p") != q.field("p") ||
            (compare.truth() && r.field("category") != text("comparator")) {
            return r
          }
          return object([])
            .merge(r)
            .merge(
              object([
                ("type", type_),
                ("required", flag(type_ != text("context"))),
                (
                  "stage",
                  if type_ == text("context") {
                    text("extraction")
                  } else {
                    text("abstract")
                  },
                ),
              ]),
            )
        })
        tree = reconcile(tree, rules)
      }
    }
  }
  return object([])
    .merge(ir)
    .merge(object([("questions", questions), ("rules", rules), ("tree", tree)]))
}

///|
#export_name("get_legacyConflict")
pub fn get_legacy_conflict() -> Wire {
  legacy_conflict
}

///|
#export_name("get_legacyChoices")
pub fn get_legacy_choices() -> Wire {
  legacy_choices
}

///|
#export_name("get_grouping")
pub fn get_grouping() -> Wire {
  grouping
}

///|
#export_name("get_groupingChoices")
pub fn get_grouping_choices() -> Wire {
  grouping_choices
}
