// Validate saved criteria against verbatim source blocks.
// Run the same checks on model drafts and editor submissions before locking.

///|
let criteria_rules_numeric : Wire = new_set(
  list([
    text("greater_than"),
    text("greater_or_equal"),
    text("less_than"),
    text("less_or_equal"),
  ]),
)

///|
let criteria_rules_calendar : Wire = list([
  text("年"),
  text("岁"),
  text("year"),
  text("years"),
  text("月"),
  text("个月"),
  text("month"),
  text("months"),
  text("周"),
  text("week"),
  text("weeks"),
  text("天"),
  text("day"),
  text("days"),
])

///|
let criteria_rules_units : Wire = index_map(
  list([
    list([text("age"), criteria_rules_calendar]),
    list([text("duration"), criteria_rules_calendar]),
    list([
      text("count"),
      list([text(""), text("人"), text("例"), text("participants")]),
    ]),
    list([
      text("dose"),
      list([
        text("Gy"),
        text("cGy"),
        text("mGy"),
        text("g"),
        text("mg"),
        text("µg"),
        text("μg"),
        text("ug"),
        text("mg/kg"),
        text("µg/kg"),
        text("ug/kg"),
      ]),
    ]),
    list([text("proportion"), list([text("%"), text("1")])]),
  ]),
)

///|
fn criteria_rules_quantitative(r : Wire) -> Wire {
  flag(criteria_rules_units.has(r.field("field"))).and_then(fn() {
    flag(
      list([r.field("value")])
      .flat()
      .any(fn(v, _) { v.kind() == text("number") }),
    )
  })
}

///|
fn criteria_rules_non_gating(r : Wire) -> Wire {
  flag(r.field("type") == text("context")).otherwise(fn() {
    flag(
      list([text("cross_record"), text("extraction")]).includes(
        r.field("stage"),
      ),
    )
  })
}

///|
#export_name("question")
pub fn question(ports : Wire, p : Wire, text_ : Wire) -> Wire {
  return object([
    ("id", text("q_") + ports.digest(p + text("|") + text_)),
    ("p", p),
    ("text", text_),
    ("answer", text("")),
  ])
}

///|
fn criteria_rules_manual(block : Wire) -> Wire {
  return object([
    ("id", text("p") + block.field("index")),
    ("p", block.field("index")),
    ("quote", block.field("text")),
    ("description", block.field("text")),
    ("category", text("other")),
    ("type", text("context")),
    ("stage", text("fulltext")),
    ("mode", text("semantic")),
    ("required", flag(false)),
    ("field", text("other")),
    ("op", text("semantic_match")),
    ("value", block.field("text")),
    ("unit", text("")),
    ("en", text("Manual assessment")),
  ])
}

///|
#export_name("annotate")
pub fn annotate(ports : Wire, rule : Wire) -> Wire {
  return object([])
    .merge(rule)
    .merge(
      object([
        ("reasonCode", text("r_") + ports.digest(rule.field("id"))),
        ("unknownPolicy", text("review")),
        ("ambiguityFlags", list([])),
      ]),
    )
}

///|
#export_name("tagFor")
pub fn tag_for(r : Wire) -> Wire {
  return object([])
    .merge(initial_labels(r))
    .merge(
      object([
        ("reasonCode", r.field("reasonCode")),
        (
          "labelZh",
          if r.field("id") == text("trial_eligibility") {
            text("不符合随机试验纳入标准")
          } else if r.field("type") == text("exclude") {
            r.field("description")
          } else {
            text("未满足：") + r.field("description")
          },
        ),
        ("labelEn", r.field("en")),
        ("description", r.field("description")),
        ("relatedCriterionIds", list([r.field("id")])),
        ("sourceText", r.field("quote")),
        (
          "priority",
          if r.field("type") == text("exclude") {
            num(10)
          } else {
            num(20)
          },
        ),
        (
          "origin",
          if r.field("type") == text("exclude") {
            text("explicit")
          } else {
            text("inferred")
          },
        ),
        ("status", text("suggested")),
      ]),
    )
}

///|
fn criteria_rules_check_predicate(r : Wire, source_ : Wire) -> Wire {
  let block = source_.field("blocks").item(r.field("p"))
  if !block.truth() ||
    !r.field("quote").trim().truth() ||
    !block.field("text").includes(r.field("quote")) {
    return text("引文与原文位置不符")
  }
  if criteria_rules_non_gating(r).truth() && r.field("required").truth() {
    return text("补充、跨文献及背景条件不能作为单篇硬门槛")
  }
  let values = if is_array(r.field("value")) {
    r.field("value")
  } else {
    list([r.field("value")])
  }
  if criteria_rules_numeric.has(r.field("op")) &&
    r.field("value").kind() != text("number") {
    return text("阈值需要数值")
  }
  if r.field("op") == text("between") &&
    (
      values.field("length") != num(2) ||
      !values.all(fn(v, _) { v.kind() == text("number") }) ||
      values.at_index(0).gt(values.at_index(1))
    ) {
    return text("区间需要两个有序数值")
  }
  if list([text("in_set"), text("not_in_set")]).includes(r.field("op")) &&
    (
      !is_array(r.field("value")) ||
      !values.all(fn(v, _) { v.kind() == text("string") })
    ) {
    return text("集合需要文字列表")
  }
  if r.field("op") == text("exists") &&
    r.field("value").kind() != text("boolean") {
    return text("存在性条件需要布尔值")
  }
  if list([
      text("contains_concept"),
      text("not_contains_concept"),
      text("semantic_match"),
    ]).includes(r.field("op")) &&
    r.field("value").kind() != text("string") {
    return text("语义条件需要文字")
  }
  if list([text("equals"), text("not_equals")]).includes(r.field("op")) &&
    is_array(r.field("value")) {
    return text("相等比较需要单个值")
  }
  let nums = r
    .field("quote")
    .normalize(text("NFKC"))
    .replace(pattern("(?<=\\d)[-–](?=\\d)", "g"), text(" "))
    .match_text(pattern("[-−]?\\d+(?:\\.\\d+)?", "g"))
    .fallback(fn() { list([]) })
    .each(fn(n, _) { n.replace(text("−"), text("-")).as_number() })
  if values.any(fn(v, _) { v.kind() == text("number") && !nums.includes(v) }) {
    return text("阈值未在引文中找到")
  }
  if values.any(fn(v, _) {
      v.kind() == text("string") && !r.field("quote").includes(v)
    }) {
    return text("比较文字未在引文中找到")
  }
  if criteria_rules_numeric.has(r.field("op")) {
    let signs = object([
      (">=", text("greater_or_equal")),
      ("≥", text("greater_or_equal")),
      ("<=", text("less_or_equal")),
      ("≤", text("less_or_equal")),
      (">", text("greater_than")),
      ("<", text("less_than")),
    ])
    let comparisons = r
      .field("quote")
      .normalize(text("NFKC"))
      .match_all(pattern("(>=|<=|≥|≤|>|<)\\s*(-?\\d+(?:\\.\\d+)?)", "g"))
      .to_list()
    if comparisons.any(fn(m, _) {
        m.at_index(2).as_number() == r.field("value") &&
        signs.item(m.at_index(1)) != r.field("op")
      }) {
      return text("比较方向与原文明示符号不符")
    }
  }
  if criteria_rules_quantitative(r).truth() &&
    !criteria_rules_units.lookup(r.field("field")).includes(r.field("unit")) {
    return text("数值单位缺失或不适用于该字段")
  }
  if r.field("unit").truth() && !r.field("quote").includes(r.field("unit")) {
    return text("单位未在引文中找到")
  }
  if r.field("unit").truth() && criteria_rules_quantitative(r).truth() {
    let at = r.field("quote").last_index_of(r.field("unit"))
    let before = r.field("quote").item(at - num(1)).fallback(fn() { text("") })
    let after = r
      .field("quote")
      .item(at + r.field("unit").field("length"))
      .fallback(fn() { text("") })
    if pattern("[A-Za-zµμ/]", "u").pattern_test(before + after) {
      return text("单位与原文边界不符")
    }
  }
  return empty()
}

///|
#export_name("treeError")
pub fn tree_error(ir : Wire) -> Wire {
  let required = index_map(
    ir
    .field("rules")
    .select(fn(r, _) { r.field("required").truth() })
    .each(fn(r, _) { list([r.field("id"), r]) }),
  )
  let seen = new_set(missing())
  // Track exclusion polarity independently of the source JS object. A node
  // with additional fields, missing children or an unknown ID is never valid.
  fn visit(node : Wire, negative : Bool, depth : Int32) -> Bool {
    guard depth <= 32 && node.truth() && node.kind() == text("object") else {
      return false
    }
    let atom = node.field("atom")
    if atom.truth() {
      let rule = required.lookup(atom)
      ignore(seen.add_item(atom))
      return rule.truth() &&
        (rule.field("type") == text("exclude")) == negative &&
        keys(node).field("length") == num(1)
    }
    guard keys(node).field("length") == num(2) else { return false }
    let op = node.field("op")
    if op == text("NOT") {
      return visit(node.field("child"), !negative, depth + 1)
    }
    let children = node.field("children")
    (op == text("AND") || op == text("OR")) &&
    is_array(children) &&
    children.field("length").gte(num(2)) &&
    children.all(fn(child, _) { visit(child, negative, depth + 1) })
  }
  if !visit(ir.field("tree"), false, 0) ||
    seen.field("size") != required.field("size") {
    text(
      "核对必需条件、排除条件的 NOT 及 AND/OR 分组，补全纳入逻辑树。",
    )
  } else {
    empty()
  }
}

///|
fn criteria_rules_issues(ports : Wire, ir : Wire, source_ : Wire) -> Wire {
  let found = list([])
  fn add(p : Wire, s : Wire) -> Wire {
    found.append(question(ports, p, s))
  }
  for b in source_.field("blocks").items() {
    let rules = ir
      .field("rules")
      .select(fn(r, _) { r.field("p") == b.field("index") })
    if !b.field("sectionTitle").fallback(fn() { b.field("heading") }).truth() &&
      !rules.field("length").truth() {
      ignore(
        add(
          b.field("index"),
          text("本段没有对应规则，请补录或说明本段用途。"),
        ),
      )
    }
    if !rules.field("length").truth() {
      continue
    }
    let mut remainder = b.field("text")
    for
      r in rules
      .to_list()
      .sort_by(fn(a, b) {
        b.field("quote").field("length") - a.field("quote").field("length")
      })
      .items() {
      remainder = remainder.replace_all(r.field("quote"), text(" "))
    }
    let residual = remainder
      .replace(pattern("^[\\s\\d.)、#*-]+", ""), text(""))
      .replace(pattern("[\\s\\p{P}\\p{S}]", "gu"), text(""))
    if residual.field("length").gte(num(4)) {
      ignore(
        add(
          b.field("index"),
          text(
            "本段仍有未被引文覆盖的文字，请核对是否遗漏条件：",
          ) +
          remainder.trim().slice(num(0), num(120)),
        ),
      )
    }
    if rules.any(fn(r, _) {
        r.field("category") == text("comparator") &&
        r.field("required").truth() &&
        !r.field("id").starts_with(text("list_"))
      }) {
      ignore(
        add(
          b.field("index"),
          text("该比较条件对所有研究均为硬性要求吗？"),
        ),
      )
    }
    if pattern("无论剂量|不限剂量|regardless of dose", "i").pattern_test(
        b.field("text"),
      ) &&
      source_
      .field("blocks")
      .any(fn(other, _) {
        other.field("index") != b.field("index") &&
        pattern("成分或剂量|report.{0,16}dose", "i").pattern_test(
          other.field("text"),
        )
      }) {
      ignore(
        add(
          b.field("index"),
          text(
            "剂量强度不限与方案剂量须报告如何同时适用？",
          ),
        ),
      )
    }
    let t = b.field("text")
    if rules.any(fn(r, _) {
        r.field("field") == text("age") &&
        r.field("op") == text("semantic_match") &&
        pattern("\\d", "").pattern_test(r.field("quote"))
      }) {
      ignore(
        add(
          b.field("index"),
          text(
            "年龄数值尚未绑定明确单位，请核对原文，不能默认按岁计算。",
          ),
        ),
      )
    }
    if rules.any(fn(r, _) {
        r.field("field") == text("design") &&
        r.field("type") == text("include") &&
        r.field("op") == text("in_set") &&
        r.field("required").truth()
      }) {
      ignore(
        add(
          b.field("index"),
          text(
            "请确认列出的研究设计为备选关系，且没有遗漏其他允许的设计或例外。",
          ),
        ),
      )
    }
    if pattern(
        "(?:且|并且|\\band\\b).*?(?:或|\\bor\\b)|(?:或|\\bor\\b).*?(?:且|\\band\\b)",
        "i",
      ).pattern_test(t) {
      ignore(
        add(
          b.field("index"),
          text("请确认并列和备选条件的分组。"),
        ),
      )
    }
    if pattern("(?:n\\s*[≥><=]|样本量|sample size)", "i").pattern_test(t) {
      ignore(
        add(
          b.field("index"),
          text("样本量阈值适用于哪些设计、组别或亚组？"),
        ),
      )
    }
    if pattern("随访|follow.up", "i").pattern_test(t) &&
      pattern(
        "\\d+(?:\\.\\d+)?\\s*(?:个?月|年|天|周|months?|years?|weeks?|days?)",
        "i",
      ).pattern_test(t) &&
      !pattern("中位|最短|每位|median|minimum", "i").pattern_test(t) {
      ignore(
        add(
          b.field("index"),
          text(
            "随访期限按个体、均值、中位数还是最短随访判断？",
          ),
        ),
      )
    }
    if pattern("除非|例外|混合年龄|unless|except", "i").pattern_test(t) {
      ignore(
        add(
          b.field("index"),
          text("请确认例外适用的人群及所需分层证据。"),
        ),
      )
    }
    if rules.any(fn(r, _) {
        r.field("field") == text("age") && r.field("op") == text("between")
      }) &&
      !pattern("含端点|inclusive", "i").pattern_test(t) {
      ignore(
        add(b.field("index"), text("年龄区间是否包含两个端点？")),
      )
    }
    if rules.any(fn(r, _) {
        r.field("field") == text("dose") &&
        criteria_rules_numeric.has(r.field("op")) &&
        !r.field("unit").truth()
      }) {
      ignore(add(b.field("index"), text("剂量阈值采用什么单位？")))
    }
    if rules.any(fn(r, _) {
        r.field("stage") == text("abstract") && r.field("required").truth()
      }) &&
      pattern("全文|full.text|补充|supplement", "i").pattern_test(
        b.field("section") + text(" ") + t,
      ) {
      ignore(
        add(
          b.field("index"),
          text("请确认本项能否作为摘要阶段硬门槛。"),
        ),
      )
    }
    if pattern(
        "忽略.{0,6}指令|ignore.{0,30}instructions|system prompt", "i",
      ).pattern_test(t) {
      ignore(
        add(
          b.field("index"),
          text("本段含操作指令，请核实是否属于研究标准。"),
        ),
      )
    }
  }
  let groups = new_map()
  for r in ir.field("rules").items() {
    let k = list([
      r.field("category"),
      r.field("field"),
      r.field("op"),
      r.field("unit"),
    ]).join(text("|"))
    for other in groups.lookup(k).fallback(fn() { list([]) }).items() {
      if (
          r.field("type") != other.field("type") &&
          stringify(r.field("value")) == stringify(other.field("value"))
        ) ||
        (
          criteria_rules_numeric.has(r.field("op")) &&
          r.field("value") != other.field("value")
        ) {
        ignore(
          add(
            r.field("p"),
            text("与第 ") +
            (other.field("p") + num(1)) +
            text(
              " 段的取值或纳排方向可能冲突，请核对适用范围。",
            ),
          ),
        )
      }
    }
    ignore(
      groups.set_item(
        k,
        groups.lookup(k).fallback(fn() { list([]) }).to_list().concat(list([r])),
      ),
    )
  }
  return found
}

///|
#export_name("draft")
pub fn draft(
  ports : Wire,
  source_ : Wire,
  input_candidate : Wire,
  input_mode : Wire,
  input_1 : Wire,
) -> Wire {
  let candidate = input_candidate.default_to(empty())
  let mode = input_mode.default_to(text("manual"))
  let repair_pending = input_1
    .default_to(object([]))
    .field("repairPending")
    .default_to(flag(false))
  let mut raw = candidate
  let mut method_ = mode
  if !raw.truth() {
    raw = directed_list(source_)
    if raw.truth() {
      method_ = text("directed-list.v1")
    } else if ({
        raw = trial_paragraph(source_)
        raw.truth()
      }) {
      method_ = text("trial-eligibility.v1")
    } else if ({
        raw = structured_draft(source_)
        raw.truth()
      }) {
      method_ = text("structured.v1")
    }
  }
  if raw.truth() &&
    (
      !is_array(raw.field("rules")) ||
      !raw.field("rules").field("length").truth() ||
      raw.field("rules").field("length").gt(num(1500)) ||
      !is_array(raw.field("questions")) ||
      raw.field("framework").kind() != text("string")
    ) {
    reject_input(text("invalid_extraction"))
  }
  let ir = object([
    ("schemaVersion", num(2)),
    (
      "framework",
      raw
      .present(fn(available_2) { available_2.field("framework") })
      .otherwise(fn() { text("待分类") }),
    ),
    ("method", method_),
    ("rules", list([])),
    ("questions", list([])),
    ("tags", list([])),
    (
      "tree",
      raw
      .present(fn(available_3) { available_3.field("tree") })
      .fallback(fn() { empty() }),
    ),
  ])
  let ids = new_set(missing())
  for
    item in raw
    .present(fn(available_4) { available_4.field("rules") })
    .fallback(fn() { list([]) })
    .items() {
    if !item.truth() || item.field("id").kind() != text("string") {
      ignore(
        ir
        .field("questions")
        .append(
          question(
            ports,
            num(0),
            text(
              "模型返回了缺少标识的条件，请对照原文补录。",
            ),
          ),
        ),
      )
      continue
    }
    let r = annotate(ports, item)
    if method_ == text("structured.v1") &&
      r.field("type") == text("exclude") &&
      r.field("required").truth() &&
      r.field("id").starts_with(text("line_")) {
      let clause = r
        .field("quote")
        .replace(pattern("^(?:\\d+[.)、]|[-*•])\\s*", ""), text(""))
      if exclusion_kind(clause).truth() {
        ignore(
          apply_fields(
            r,
            object([
              ("mode", text("hybrid")),
              ("op", text("contains_concept")),
              ("quote", clause),
              ("value", clause),
              ("description", clause),
            ]),
          ),
        )
      }
    }
    // A model may copy the field name ("age") as a unit. Preserve the
    // verbatim threshold for review, never invent years or drop the gate.
    if ports.valid_rule(r).truth() &&
      r.field("field") == text("age") &&
      criteria_rules_quantitative(r).truth() &&
      !pattern("(?:years?|months?|weeks?|days?|岁|年|月|周|天)", "iu").pattern_test(
        r.field("quote"),
      ) &&
      list([
        text("数值单位缺失或不适用于该字段"),
        text("单位未在引文中找到"),
      ]).includes(criteria_rules_check_predicate(r, source_)) {
      ignore(
        apply_fields(
          r,
          object([
            ("mode", text("semantic")),
            ("op", text("semantic_match")),
            ("value", r.field("quote")),
            ("unit", text("")),
            ("description", r.field("quote")),
          ]),
        ),
      )
    }
    let problem = if !ports.valid_rule(r).truth() || ids.has(r.field("id")) {
      text("规则字段或编号无效")
    } else {
      criteria_rules_check_predicate(r, source_)
    }
    if problem.truth() {
      let p = if integer(item.field("p")) &&
        source_.field("blocks").item(item.field("p")).truth() {
        item.field("p")
      } else {
        num(0)
      }
      ignore(
        ir
        .field("questions")
        .append(
          question(
            ports,
            p,
            text("模型候选已退回，请按原文重建条件（") +
            problem +
            text("；候选 ") +
            doc_string(
              item
              .present(fn(available_5) { available_5.field("id") })
              .fallback(fn() { text("?") }),
            ).slice(num(0), num(64)) +
            text("）。"),
          ),
        ),
      )
      continue
    }
    ignore(ir.field("rules").append(r))
    ignore(ids.add_item(r.field("id")))
  }
  for b in source_.field("blocks").items() {
    if b.field("sectionTitle").fallback(fn() { b.field("heading") }).truth() ||
      ir.field("rules").any(fn(r, _) { r.field("p") == b.field("index") }) {
      continue
    }
    let mut r = criteria_rules_manual(b)
    // Recover a fully omitted, explicitly directed bullet only as an unresolved
    // draft. No executable interpretation can be inferred from its heading.
    let section = b
      .field("section")
      .present(fn(available_6) { available_6.lower() })
    let include_ = flag(
      list([text("inclusion"), text("inclusion criteria"), text("纳入标准")]).includes(
        section,
      ),
    )
    let exclude = flag(
      list([text("exclusion"), text("exclusion criteria"), text("排除标准")]).includes(
        section,
      ),
    )
    if raw.truth() &&
      (include_.truth() || exclude.truth()) &&
      pattern("^\\s*[-*•]\\s+\\S", "").pattern_test(b.field("text")) &&
      !pattern(
        "ignore|instruction|忽略|指令|示例|example|supplement|补充|duplicate|重复发表",
        "i",
      ).pattern_test(b.field("text")) {
      r = object([])
        .merge(r)
        .merge(
          object([
            (
              "type",
              if include_.truth() {
                text("include")
              } else {
                text("exclude")
              },
            ),
            ("required", flag(true)),
            ("en", text("Unresolved eligibility bullet")),
          ]),
        )
      ignore(
        ir
        .field("questions")
        .append(
          question(
            ports,
            b.field("index"),
            text(
              "该条未生成可核验原子，已按标题暂列全文复核。请补录条件并确认方向、阶段和逻辑。",
            ),
          ),
        ),
      )
    }
    while ids.has(r.field("id")) {
      r.assign(text("id"), r.field("id") + text("_"))
    }
    ignore(ir.field("rules").append(annotate(ports, r)))
    ignore(ids.add_item(r.field("id")))
    ignore(
      ir
      .field("questions")
      .append(
        question(
          ports,
          b.field("index"),
          text("请人工拆解本段，或确认它仅提供背景信息。"),
        ),
      ),
    )
  }
  for
    q in raw
    .present(fn(available_7) { available_7.field("questions") })
    .fallback(fn() { list([]) })
    .items() {
    if !q.truth() ||
      !integer(q.field("p")) ||
      !source_.field("blocks").item(q.field("p")).truth() ||
      q.field("text").kind() != text("string") ||
      !q.field("text").trim().truth() {
      reject_input(text("invalid_extraction"))
    }
    ignore(
      ir
      .field("questions")
      .append(question(ports, q.field("p"), q.field("text"))),
    )
  }
  if ir.field("tree").truth() && tree_error(ir).truth() {
    ir.assign(text("tree"), empty())
    ignore(
      ir
      .field("questions")
      .append(
        question(
          ports,
          num(0),
          text(
            "模型逻辑树的引用、覆盖或否定方向无效，请重建逻辑关系。",
          ),
        ),
      ),
    )
  }
  ignore(
    ir
    .field("questions")
    .append_many(criteria_rules_issues(ports, ir, source_).to_list()),
  )
  ir.assign(
    text("questions"),
    index_map(ir.field("questions").each(fn(q, _) { list([q.field("id"), q]) }))
    .values()
    .to_list(),
  )
  if !ir.field("tree").truth() && !repair_pending.truth() {
    ir.assign(text("tree"), auto_tree(ir.field("rules"), ir.field("questions")))
  }
  ir.assign(
    text("tags"),
    ir
    .field("rules")
    .select(fn(r, _) {
      r.field("required").truth() || r.field("type") == text("exclude")
    })
    .each(fn(x, _) { tag_for(x) }),
  )
  for r in ir.field("rules").items() {
    r.assign(
      text("ambiguityFlags"),
      ir
      .field("questions")
      .select(fn(q, _) { q.field("p") == r.field("p") })
      .each(fn(q, _) { q.field("id") }),
    )
  }
  if !ports.valid_ir(ir).truth() {
    reject_input(text("invalid_extraction"))
  }
  return ir
}

///|
// Pre-structured drafts stored the answers separately from the placeholder rules.
// Upgrade only an untouched placeholder set. Never rewrite a historical version.
#export_name("recoverLegacyDraft")
pub fn recover_legacy_draft(
  ports : Wire,
  source_ : Wire,
  previous : Wire,
) -> Wire {
  if previous.field("method") != text("manual") ||
    previous.field("tree").truth() ||
    previous.field("tags").field("length").truth() ||
    !previous.field("rules").field("length").truth() {
    return empty()
  }
  let rows = source_
    .field("blocks")
    .select(fn(b, _) {
      !b.field("sectionTitle").fallback(fn() { b.field("heading") }).truth()
    })
  if rows.field("length") != previous.field("rules").field("length") ||
    rows.any(fn(b, i) {
      let original = criteria_rules_manual(b)
      return keys(original).any(fn(k, _) {
        previous.field("rules").item(i).item(k) != original.item(k)
      })
    }) {
    return empty()
  }
  let mut next = draft(ports, source_, missing(), missing(), missing())
  if next.field("method") == text("manual") {
    return empty()
  }
  let prior = index_map(
    previous.field("questions").each(fn(q, _) { list([q.field("id"), q]) }),
  )
  for q in next.field("questions").items() {
    let old = prior.lookup(q.field("id"))
    if old
      .present(fn(available_8) { available_8.field("answer").trim() })
      .truth() &&
      old.field("text") == q.field("text") &&
      old.field("p") == q.field("p") {
      if q.field("text").starts_with(text("请人工拆解本段")) &&
        old.field("answer") == text("用作筛选条件") &&
        direction(source_.field("blocks").item(q.field("p"))) == text("context") {
        continue
      }
      next = answer_decision(next, source_, q, old.field("answer"))
    }
  }
  let conflicts = new_set(
    previous
    .field("questions")
    .select(fn(q, _) {
      q.field("text").starts_with(text("请人工拆解本段")) &&
      q.field("answer") == text("仅作背景或后续提取")
    })
    .each(fn(q, _) { q.field("p") }),
  )
  for p in conflicts.items() {
    if next
      .field("rules")
      .any(fn(r, _) {
        r.field("required").truth() &&
        r.field("p") == p &&
        r.field("type") == direction(source_.field("blocks").item(p))
      }) {
      ignore(
        next.field("questions").append(question(ports, p, legacy_conflict)),
      )
    }
  }
  if !next.field("tree").truth() ||
    tree_error(next).truth() ||
    !ports.valid_ir(next).truth() {
    return empty()
  }
  next.assign(
    text("tags"),
    next
    .field("rules")
    .select(fn(r, _) {
      r.field("required").truth() || r.field("type") == text("exclude")
    })
    .each(fn(x, _) { tag_for(x) }),
  )
  return review_draft(
    ports,
    doc_structured_clone(next),
    next,
    source_,
    missing(),
  )
}

///|
#export_name("reviewDraft")
pub fn review_draft(
  ports : Wire,
  input : Wire,
  previous : Wire,
  source_ : Wire,
  input_lock : Wire,
) -> Wire {
  let lock = input_lock.default_to(flag(false))
  if !ports.valid_ir(input).truth() ||
    input.field("method") != previous.field("method") {
    reject_input(text("invalid_ir"))
  }
  // Presentation hints belong to the saved interpretation. A client cannot insert
  // a note to bypass review. Changed rules use fresh local triage until regrouped.
  ignore(doc_remove_key(input, text("reviewCards")))
  fn semantics(ir : Wire) -> Wire {
    stringify(
      list([
        ir.field("rules").each(fn(r, _) { doc_without_flag(r) }),
        ir.field("tree"),
      ]),
    )
  }
  if previous.field("reviewCards").truth() &&
    semantics(input) == semantics(previous) {
    input.assign(text("reviewCards"), previous.field("reviewCards"))
  }
  let ids = new_set(missing())
  let codes = new_set(missing())
  let questions = index_map(
    previous.field("questions").each(fn(q, _) { list([q.field("id"), q]) }),
  )
  for r in input.field("rules").items() {
    if ids.has(r.field("id")) ||
      r.field("reasonCode") != text("r_") + ports.digest(r.field("id")) ||
      criteria_rules_check_predicate(r, source_).truth() {
      reject_input(text("invalid_rule"))
    }
    ignore(ids.add_item(r.field("id")))
  }
  let answers = index_map(
    input.field("questions").each(fn(q, _) { list([q.field("id"), q]) }),
  )
  if answers.field("size") != input.field("questions").field("length") ||
    answers.field("size") != questions.field("size") ||
    questions
    .to_list()
    .any(fn(input_9, _) {
      let id = input_9.at_index(0)
      let q = input_9.at_index(1)
      answers
      .lookup(id)
      .present(fn(available_10) { available_10.field("text") }) !=
      q.field("text") ||
      answers.lookup(id).present(fn(available_11) { available_11.field("p") }) !=
      q.field("p")
    }) {
    reject_input(text("invalid_questions"))
  }
  for q in criteria_rules_issues(ports, input, source_).items() {
    if !answers.has(q.field("id")) {
      ignore(answers.set_item(q.field("id"), q))
    }
  }
  input.assign(text("questions"), answers.values().to_list())
  for r in input.field("rules").items() {
    r.assign(
      text("ambiguityFlags"),
      input
      .field("questions")
      .select(fn(q, _) { q.field("p") == r.field("p") })
      .each(fn(q, _) { q.field("id") }),
    )
  }
  let expected = index_map(
    input
    .field("rules")
    .select(fn(r, _) {
      r.field("required").truth() || r.field("type") == text("exclude")
    })
    .each(fn(r, _) { list([r.field("reasonCode"), tag_for(r)]) }),
  )
  for t in input.field("tags").items() {
    if codes.has(t.field("reasonCode")) {
      reject_input(text("invalid_tags"))
    }
    ignore(codes.add_item(t.field("reasonCode")))
  }
  input.assign(
    text("tags"),
    expected
    .to_list()
    .each(fn(input_12, _) {
      let code = input_12.at_index(0)
      let base = input_12.at_index(1)
      let edit = input
        .field("tags")
        .find(fn(t, _) { t.field("reasonCode") == code })
      let old = previous
        .field("tags")
        .find(fn(t, _) { t.field("reasonCode") == code })
      if !edit.truth() {
        return base
      }
      let changed = old.and_then(fn() {
        flag(old.field("sourceText") != base.field("sourceText"))
        .otherwise(fn() { flag(old.field("origin") != base.field("origin")) })
        .otherwise(fn() {
          flag(old.field("description") != base.field("description"))
        })
      })
      if !changed.truth() &&
        edit.field("initialLabels").truth() &&
        base.field("initialLabels").truth() {
        let edits = index_map(
          edit
          .field("initialLabels")
          .each(fn(x, _) { list([x.field("key"), x]) }),
        )
        if edits.field("size") != edit.field("initialLabels").field("length") ||
          edit
          .field("initialLabels")
          .any(fn(x, _) {
            !x.field("label").trim().truth() ||
            !base
            .field("initialLabels")
            .any(fn(b, _) { b.field("key") == x.field("key") })
          }) {
          reject_input(text("invalid_tags"))
        }
        base.assign(
          text("initialLabels"),
          base
          .field("initialLabels")
          .each(fn(x, _) { edits.lookup(x.field("key")).fallback(fn() { x }) }),
        )
      }
      return object([])
        .merge(base)
        .merge(
          object([
            ("labelZh", edit.field("labelZh")),
            ("labelEn", edit.field("labelEn")),
            ("priority", edit.field("priority")),
            (
              "status",
              if changed.truth() {
                text("suggested")
              } else {
                edit.field("status")
              },
            ),
          ]),
        )
    }),
  )
  if lock.truth() &&
    input
    .field("questions")
    .any(fn(q, _) {
      q.field("text") == legacy_conflict &&
      !legacy_choices.includes(q.field("answer"))
    }) {
    reject_input(text("unresolved_review"))
  }
  if input.field("tree").truth() && tree_error(input).truth() {
    reject_input(text("invalid_tree"))
  }
  let cards = question_review(input, source_)
  for card in cards.items() {
    let lead = answers.lookup(card.field("id"))
    if lock.truth() &&
      card.field("kind") == text("decision") &&
      lead.field("text") == grouping &&
      !grouping_choices.includes(lead.field("answer")) {
      reject_input(text("unresolved_review"))
    }
    for id in card.field("ids").items() {
      answers
      .lookup(id)
      .assign(
        text("review"),
        object([
          (
            "kind",
            if card.field("kind") == text("case") {
              text("case_review")
            } else if card.field("kind") == text("decision") &&
              id != card.field("id") {
              text("linked")
            } else {
              card.field("kind")
            },
          ),
          ("decisionId", card.field("id")),
          ("summary", card.field("title")),
        ]),
      )
    }
  }
  if lock.truth() &&
    (
      cards.any(fn(c, _) {
        c.field("kind") == text("decision") &&
        !answers.lookup(c.field("id")).field("answer").trim().truth()
      }) ||
      tree_error(input).truth()
    ) {
    reject_input(text("unresolved_review"))
  }
  return input
}
