///|
pub fn valid_id(s : String) -> Bool {
  if s.length() == 0 || s.length() > 64 {
    return false
  }
  for i = 0; i < s.length(); i = i + 1 {
    let c = s[i]
    let alpha = (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')
    if !alpha && !(i > 0 && ((c >= '0' && c <= '9') || c == '_' || c == '-')) {
      return false
    }
  }
  true
}

///|
fn read_rule(
  raw : Json,
  scopes : Map[String, Scope],
  cases : Map[String, Bool],
) -> AtomicCriterion raise {
  guard raw is Object(m) else {
    raise Invalid({ code: "invalid_rule", path: "ir.rules", })
  }
  let id : String = @json.from_json(m.get("id").unwrap_or_default())
  let direction : String = @json.from_json(m.get("type").unwrap_or_default())
  {
    id,
    direction,
    field: @json.from_json(m.get("field").unwrap_or_default()),
    stage: @json.from_json(m.get("stage").unwrap_or_default()),
    mode: @json.from_json(m.get("mode").unwrap_or_default()),
    required: @json.from_json(m.get("required").unwrap_or_default()),
    op: @json.from_json(m.get("op").unwrap_or_default()),
    value: m.get("value").unwrap_or_default(),
    unit: @json.from_json(m.get("unit").unwrap_or_default()),
    reasonCode: @json.from_json(m.get("reasonCode").unwrap_or_default()),
    scope: scopes.get(id),
    caseReview: cases.contains(id),
  }
}

///|
fn build_tree(
  node : Json,
  rules : Array[AtomicCriterion],
  ids : Map[String, Int32],
  seen : Map[Int32, Bool],
  budget : Ref[Int32],
  depth : Int32,
  neg : Bool,
) -> RuleExpression raise CompileError {
  budget.val -= 1
  if depth > 32 || budget.val < 0 {
    reject("tree_limit", "ir.tree")
  }
  guard node is Object(properties) else {
    raise Invalid({ code: "invalid_tree", path: "ir.tree", })
  }
  match node {
    { "atom": String(id), .. } if properties.length() == 1 => {
      guard ids.get(id) is Some(i) else {
        raise Invalid({ code: "unknown_rule", path: id, })
      }
      let r = rules[i]
      if !r.required || (r.direction == "exclude") != neg {
        reject("invalid_polarity_or_membership", id)
      }
      seen[i] = true
      Atom(i)
    }
    { "op": "NOT", "child": child, .. } if properties.length() == 2 =>
      Composite(
        Not(build_tree(child, rules, ids, seen, budget, depth + 1, !neg)),
      )
    { "op": String("AND" | "OR" as op), "children": Array(children), .. } if properties.length() ==
      2 &&
      children.length() >= 2 => {
      let compiled = []
      for child in children {
        compiled.push(
          build_tree(child, rules, ids, seen, budget, depth + 1, neg),
        )
      }
      Composite(if op == "AND" { And(compiled) } else { Or(compiled) })
    }
    _ => raise Invalid({ code: "invalid_tree", path: "ir.tree", })
  }
}

///|
fn mandatory(
  tree : RuleExpression,
  neg : Bool,
  into : Map[Int32, Bool],
) -> Unit {
  match tree {
    Atom(i) => into[i] = neg
    Composite(Not(child)) => mandatory(child, !neg, into)
    Composite(And(xs)) if !neg =>
      for x in xs {
        mandatory(x, neg, into)
      }
    Composite(Or(xs)) if neg =>
      for x in xs {
        mandatory(x, neg, into)
      }
    _ => ()
  }
}

///|
fn numeric_constraint(
  r : AtomicCriterion,
  neg : Bool,
) -> (Double, Bool, Double, Bool)? {
  guard value_range(r.field, r.unit, r.value) is Some((a, b)) else {
    return None
  }
  let op = if neg {
    match r.op {
      "greater_than" => "less_or_equal"
      "greater_or_equal" => "less_than"
      "less_than" => "greater_or_equal"
      "less_or_equal" => "greater_than"
      "not_equals" => "equals"
      _ => ""
    }
  } else {
    r.op
  }
  let infinity = 1.0e20
  match op {
    "greater_than" => Some((a, false, infinity, true))
    "greater_or_equal" => Some((a, true, infinity, true))
    "less_than" => Some((-infinity, true, a, false))
    "less_or_equal" => Some((-infinity, true, a, true))
    "equals" | "between" => Some((a, true, b, true))
    _ => None
  }
}

///|
fn allowed_text(r : AtomicCriterion, neg : Bool) -> Array[Json]? {
  match (r.op, neg, r.value) {
    ("equals", false, v) | ("not_equals", true, v) => Some([v])
    ("in_set", false, Array(v)) | ("not_in_set", true, Array(v)) => Some(v)
    _ => None
  }
}

///|
fn rule_conflict(
  a : AtomicCriterion,
  na : Bool,
  b : AtomicCriterion,
  nb : Bool,
) -> Bool {
  if a.scope is None ||
    a.scope != b.scope ||
    a.field != b.field ||
    a.stage != b.stage ||
    a.caseReview ||
    b.caseReview ||
    a.mode == "semantic" ||
    b.mode == "semantic" ||
    a.op == "semantic_match" ||
    b.op == "semantic_match" {
    return false
  }
  if a.op == b.op && a.unit == b.unit && a.value == b.value && na != nb {
    return true
  }
  if quantity(a.field) &&
    scale(a.field, a.unit).map(fn(x) { x.0 }) ==
    scale(b.field, b.unit).map(fn(x) { x.0 }) {
    if (numeric_constraint(a, na), numeric_constraint(b, nb))
      is (Some((al, alc, ah, ahc)), Some((bl, blc, bh, bhc))) {
      return ah < bl ||
        bh < al ||
        (ah == bl && !(ahc && blc)) ||
        (bh == al && !(bhc && alc))
    }
  }
  if !quantity(a.field) {
    if (allowed_text(a, na), allowed_text(b, nb)) is (Some(xs), Some(ys)) {
      return !xs.iter().any(fn(x) { ys.contains(x) })
    }
  }
  false
}

///|
pub fn compile(
  ir : CriteriaIR,
  scopes : Map[String, Scope],
  cases : Map[String, Bool],
) -> Program raise {
  if ir.schemaVersion != 2 ||
    ir.rules.length() == 0 ||
    ir.rules.length() > 512 ||
    ir.tags.length() > 512 {
    reject("criteria_limit_or_version", "ir")
  }
  let rules : Array[AtomicCriterion] = []
  let ids : Map[String, Int32] = Map([])
  let codes : Map[String, Int32] = Map([])
  for raw in ir.rules {
    let r = read_rule(raw, scopes, cases)
    register_rule(r, rules, ids, codes)
  }
  for id, _ in scopes {
    if !ids.contains(id) {
      reject("unknown_scope_rule", id)
    }
  }
  for id, _ in cases {
    if !ids.contains(id) {
      reject("unknown_review_rule", id)
    }
  }
  finish_program(rules, ids, codes, ir.tags, ir.tree)
}

///|
fn register_rule(
  r : AtomicCriterion,
  rules : Array[AtomicCriterion],
  ids : Map[String, Int32],
  codes : Map[String, Int32],
) -> Unit raise CompileError {
  if !valid_id(r.id) || ids.contains(r.id) {
    reject("invalid_rule_id", r.id)
  }
  if !valid_id(r.reasonCode) || codes.contains(r.reasonCode) {
    reject("invalid_reason_code", r.id)
  }
  if ![
      "age", "dose", "count", "duration", "proportion", "concept", "design", "language",
      "publication", "subgroup", "reporting", "other",
    ].contains(r.field) ||
    !["include", "exclude", "context"].contains(r.direction) ||
    !["deterministic", "hybrid", "semantic"].contains(r.mode) ||
    !["abstract", "fulltext", "cross_record", "extraction"].contains(r.stage) {
    reject("invalid_rule_field", r.id)
  }
  if r.required &&
    (
      r.direction == "context" ||
      r.stage == "cross_record" ||
      r.stage == "extraction"
    ) {
    reject("invalid_required_rule", r.id)
  }
  if !legal_predicate(r) {
    reject("invalid_operator_value_unit_or_scope", r.id)
  }
  ids[r.id] = rules.length()
  codes[r.reasonCode] = rules.length()
  rules.push(r)
}

///|
fn finish_program(
  rules : Array[AtomicCriterion],
  ids : Map[String, Int32],
  codes : Map[String, Int32],
  labels : Array[Tag],
  expression : Json,
) -> Program raise CompileError {
  let tags : Map[String, Tag] = Map([])
  for t in labels {
    if tags.contains(t.reasonCode) ||
      !valid_id(t.reasonCode) ||
      !["enabled", "disabled", "suggested"].contains(t.status) ||
      t.priority < 1 ||
      t.priority > 9999 ||
      t.relatedCriterionIds.length() == 0 ||
      !t.relatedCriterionIds.iter().all(fn(id) { ids.contains(id) }) {
      reject("invalid_tag", t.reasonCode)
    }
    guard codes.get(t.reasonCode) is Some(owner) else {
      raise Invalid({ code: "invalid_tag", path: t.reasonCode, })
    }
    if !t.relatedCriterionIds.contains(rules[owner].id) {
      reject("invalid_tag_link", t.reasonCode)
    }
    let distinct : Map[String, Bool] = Map([])
    for id in t.relatedCriterionIds {
      if distinct.contains(id) {
        reject("invalid_tag_link", t.reasonCode)
      }
      distinct[id] = true
    }
    tags[t.reasonCode] = t
  }
  let seen : Map[Int32, Bool] = Map([])
  let tree = build_tree(expression, rules, ids, seen, Ref(2048), 0, false)
  for i, r in rules {
    if r.required && !seen.contains(i) {
      reject("missing_required_rule", r.id)
    }
  }
  let forced : Map[Int32, Bool] = Map([])
  mandatory(tree, false, forced)
  for i, ni in forced {
    for j, nj in forced {
      if j > i && rule_conflict(rules[i], ni, rules[j], nj) {
        reject("rule_conflict", rules[i].id + "/" + rules[j].id)
      }
    }
  }
  { rules, tree, tags, }
}
