///|
fn editor_rule(id : String, direction : String, required : Bool) -> Wire {
  object([
    ("id", text(id)),
    ("type", text(direction)),
    ("required", flag(required)),
  ])
}

///|
fn editor_rules(direction : String) -> Wire {
  list([
    editor_rule("list_2_or_3", direction, true),
    editor_rule("list_2_or_4", direction, true),
    editor_rule("line_5", "context", false),
  ])
}

///|
fn check_editor_tree(rules : Wire, tree : Wire) -> Wire {
  tree_error(object([("rules", rules), ("tree", tree)]))
}

///|
test "grouping answers reverse De Morgan only for excluded branches" {
  let answer = object([
    ("p", num(2)),
    ("text", grouping),
    ("answer", grouping_choices.at_index(1)),
  ])
  for direction in ["include", "exclude"] {
    let rules = editor_rules(direction)
    let original = auto_tree(rules, missing())
    let edited = auto_tree(rules, list([answer]))
    let excluding = direction == "exclude"
    assert_eq(original.field("op") == text("AND"), excluding)
    assert_eq(edited.field("op") == text("OR"), excluding)
    for branch in [original, edited] {
      assert_false(check_editor_tree(rules, branch).truth())
      let children = branch.field("children")
      assert_true(children.field("length") == num(2))
      let first = children.at_index(0)
      assert_eq(first.field("op") == text("NOT"), excluding)
      let atom = if excluding { first.field("child") } else { first }
      assert_true(atom.field("atom") == text("list_2_or_3"))
    }
  }
}

///|
test "locking requires exact atom polarity, full coverage and a bounded tree" {
  let rules = list([editor_rule("x", "exclude", true)])
  let leaf = object([("atom", text("x"))])
  let negated = object([("op", text("NOT")), ("child", leaf)])
  assert_true(check_editor_tree(rules, leaf).truth())
  assert_false(check_editor_tree(rules, negated).truth())
  assert_true(
    check_editor_tree(rules, negated.merge(object([("extra", flag(true))]))).truth(),
  )
  assert_true(check_editor_tree(editor_rules("include"), negated).truth())
  let mut chain = negated
  for _ in 0..<16 {
    chain = object([
      ("op", text("NOT")),
      ("child", object([("op", text("NOT")), ("child", chain)])),
    ])
  }
  assert_true(check_editor_tree(rules, chain).truth())
  let both = editor_rules("include")
  let partial = object([("atom", text("list_2_or_3"))])
  assert_true(check_editor_tree(both, partial).truth())
  let repaired = reconcile(partial, both)
  assert_false(check_editor_tree(both, repaired).truth())
  assert_true(repaired.field("children").at_index(0) == partial)
}

///|
test "standalone exclusion labels never expand to an exception or disabled rule" {
  let quote = text("病例报告")
  let rule = object([
    ("type", text("exclude")),
    ("stage", text("abstract")),
    ("mode", text("hybrid")),
    ("field", text("concept")),
    ("op", text("contains_concept")),
    ("required", flag(true)),
    ("unit", text("")),
    ("quote", quote),
    ("value", quote),
    ("description", quote),
  ])
  assert_true(independent_exclusion(rule) == text("case"))
  let labels = initial_labels(rule).field("initialLabels")
  assert_true(labels.field("length") == num(1))
  assert_true(labels.at_index(0).field("key") == text("case"))
  assert_false(
    exclusion_kind(text("病例报告，但有对照组者除外")).truth(),
  )
  for
    change in [
      object([("stage", text("fulltext"))]),
      object([("required", flag(false))]),
      object([("value", text("综述"))]),
      object([("type", text("include"))]),
    ] {
    assert_false(independent_exclusion(rule.merge(change)).truth())
  }
}

///|
test "directed numeric clauses retain their operator, measure and unit" {
  let size = criteria_directed_list_numeric_clause(
    text("入组人数 < 10 例"),
  )
  assert_true(size.field("field") == text("count"))
  assert_true(size.field("op") == text("less_than"))
  assert_true(size.field("value") == num(10))
  let duration = criteria_directed_list_numeric_clause(
    text("minimum follow-up >= 3 months"),
  )
  assert_true(duration.field("unit") == text("months"))
  assert_true(duration.field("op") == text("greater_or_equal"))
  for
    clause in [
      "入组人数 < 10 年", "最短随访时间 ≥ 2 人", "样本量可能少于10例",
      "入组人数 < 0 人",
    ] {
    assert_false(criteria_directed_list_numeric_clause(text(clause)).truth())
  }
}

///|
test "a locally ambiguous list asks once and preserves original paragraph positions" {
  fn line(i : Int32, value : String) -> Wire {
    object([
      ("index", num(i)),
      ("section", text("纳入标准")),
      ("text", text(value)),
    ])
  }
  let blocks = list([
    line(0, "人群："),
    line(1, "- 儿童"),
    line(2, "- 青少年"),
    line(3, "全文核实结局"),
  ])
  let plan = structured_draft(object([("blocks", blocks)]))
  assert_true(plan.field("questions").field("length") == num(1))
  let q = plan.field("questions").at_index(0)
  assert_true(q.field("p") == num(0))
  assert_true(q.field("text") == grouping)
  assert_false(plan.field("rules").at_index(0).field("required").truth())
  assert_true(
    plan.field("rules").at_index(2).field("quote") == text("- 青少年"),
  )
  assert_true(
    plan.field("rules").at_index(3).field("stage") == text("fulltext"),
  )
  assert_false(tree_error(plan).truth())
}

///|
test "two reads must agree on reason, clause, evidence line and quote" {
  let record = object([("title", text("Cohort study"))])
  let rule = object([
    ("id", text("design")),
    ("type", text("exclude")),
    ("field", text("design")),
  ])
  let items = list([object([("r", rule), ("values", object([]))])])
  let lines = list([
    empty(),
    object([("text", text("Retrospective study")), ("start", num(42))]),
  ])
  let first = object([
    ("rule", num(1)),
    ("reason", text("retrospective")),
    ("line", num(1)),
    ("target", text("retrospective")),
    ("quote", text("Retrospective study")),
  ])
  fn verify(delta : Wire) -> Wire {
    confirm_abstract_proof(record, items, lines, first, first.merge(delta))
  }
  for delta in [object([("rule", num(2))]), object([("reason", text("case"))])] {
    assert_true(
      verify(delta).field("validation") == text("reviewer_disagreement"),
    )
  }
  for
    delta in [
      object([("line", num(0))]),
      object([("quote", text("Experimental"))]),
      object([("target", text("animals"))]),
    ] {
    let result = verify(delta)
    assert_true(result.field("validation") == text("evidence_disagreement"))
    assert_true(result.field("fact").absent())
  }
  let confirmed = verify(object([("quote", text("retrospective"))]))
  assert_true(confirmed.field("validation") == text("verified"))
  let fact = confirmed.field("fact")
  assert_true(fact.field("status") == text("reported"))
  assert_true(fact.field("proof").at_index(1).at_index(2) == num(42))
}
