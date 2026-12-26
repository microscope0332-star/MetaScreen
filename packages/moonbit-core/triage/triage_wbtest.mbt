///|
fn answer(a : Int32, b : Int32) -> Wire {
  object([("G1", num(a)), ("G2", num(b))])
}

///|
test "exact reply keys, no string or out-of-bounds evidence" {
  let fields : FixedArray[Wire] = [text("G1"), text("G2")]
  assert_true(check_reply(answer(-2, 0), fields, 2, false) is None)
  assert_true(check_reply(answer(-3, 0), fields, 2, false) is Some(Line))
  let reply = answer(1, 2)
  reply.assign(text("G1"), text("1"))
  assert_true(check_reply(reply, fields, 2, false) is Some(Line))
  reply.assign(text("extra"), num(1))
  assert_true(check_reply(reply, fields, 2, false) is Some(Shape))
  assert_true(check_reply(list([]), fields, 2, false) is Some(Shape))
}

///|
test "eligible citations and exclusions cannot coexist" {
  let reply = answer(1, 0)
  let fields : FixedArray[Wire] = [text("G1"), text("G2")]
  reply.assign(text("eligible"), list([num(1), num(2)]))
  assert_true(check_reply(reply, fields, 2, true) is Some(Conflict))
  reply.assign(text("G1"), num(0))
  assert_true(check_reply(reply, fields, 2, true) is None)
  reply.assign(text("eligible"), list([num(1)]))
  assert_true(check_reply(reply, fields, 2, true) is Some(Conflict))
}

///|
fn assess_fixture(reads : Wire, direct : Bool, can_keep : Bool) -> Wire {
  let plan = object([
    ("generic", flag(true)),
    ("canKeep", flag(can_keep)),
    ("ids", answer(1, 2)),
    ("reasons", object([("G1", text("first")), ("G2", text("second"))])),
  ])
  assess_read(new_object(), new_object(), plan, reads, direct)
}

///|
test "direct exclusion uses one failed gate and the original line index" {
  let result = assess_fixture(list([answer(0, -2)]), true, false)
  assert_true(result.field("validation") == text("model_direct"))
  let findings = result.field("findings")
  assert_true(findings.size() == 1)
  assert_true(findings.at_index(0).field("key") == text("G2"))
  assert_true(findings.at_index(0).field("indices").at_index(0) == num(1))
}

///|
test "partial evidence and incomplete plans do not support retention" {
  for pair in [(answer(1, 0), true), (answer(1, 2), false)] {
    let result = assess_fixture(list([pair.0]), true, pair.1)
    assert_false(result.field("decide").truth())
    assert_true(result.field("findings").size() == 0)
  }
  let complete = assess_fixture(list([answer(1, 2)]), true, true)
  assert_true(complete.field("validation") == text("model_support"))
  assert_true(complete.field("findings").size() == 2)
}

///|
test "verified mode requests corroboration and rejects opposite readings" {
  let first = answer(1, -2)
  let second = answer(1, 2)
  let step = assess_fixture(list([first]), false, true)
  assert_true(step.field("validation") == text("read_again"))
  let result = assess_fixture(list([first, second]), false, true)
  assert_true(result.field("validation") == text("reviewer_disagreement"))
  assert_false(result.field("decide").truth())
  assert_false(conflicting_reads(list([first, answer(1, 0)])))
}

///|
test "review reasons and conflicts take priority over missing abstracts" {
  let reasons = list([])
  let decision = object([
    ("status", text("REVIEW_REQUIRED")),
    ("reviewReasons", reasons),
    ("evidenceErrors", list([])),
  ])
  let skip = text("missing_abstract")
  assert_true(next_queue(decision, missing(), skip, false) == "fulltext")
  assert_true(next_queue(decision, missing(), skip, true) == "review")
  ignore(reasons.append(text("untrusted_field")))
  assert_true(next_queue(decision, missing(), skip, false) == "review")
}

///|
fn example_leaf(id : String, stage : String, kind : String) -> Wire {
  object([
    ("id", text(id)),
    ("quote", text(id)),
    ("reasonCode", text(id)),
    ("stage", text(stage)),
    ("required", flag(true)),
    ("p", num(1)),
    ("type", text(kind)),
    ("ambiguityFlags", list([])),
  ])
}

///|
fn example_tag(id : String) -> Wire {
  object([
    ("reasonCode", text(id)),
    ("labelZh", text(id)),
    ("status", text("enabled")),
  ])
}

///|
fn example_tree() -> Wire {
  let a = object([("atom", text("A"))])
  let b = object([("atom", text("B"))])
  let c = object([("atom", text("C"))])
  let alternatives = object([("op", text("OR")), ("children", list([a, b]))])
  let avoid = object([("op", text("NOT")), ("child", c)])
  let tree = object([
    ("op", text("AND")),
    ("children", list([alternatives, avoid])),
  ])
  object([
    ("tree", tree),
    ("questions", list([])),
    (
      "rules",
      list([
        example_leaf("A", "abstract", "include"),
        example_leaf("B", "abstract", "include"),
        example_leaf("C", "abstract", "exclude"),
      ]),
    ),
    ("tags", list([example_tag("A"), example_tag("B"), example_tag("C")])),
  ])
}

///|
test "an OR remains one gate and a negated exclusion is rendered as AVOID" {
  let out = compile_gates(example_tree(), missing())
  assert_true(out.field("required").size() == 2)
  assert_true(out.field("canKeep").truth())
  assert_true(out.field("clauses").field("G1").includes(text(" OR ")))
  assert_true(out.field("clauses").field("G2").starts_with(text("AVOID ")))
  assert_true(out.field("ids").field("G1").size() == 2)
}

///|
test "a disabled alternative, deferred question or mixed stage blocks the whole branch" {
  for variant in ["disabled", "fulltext", "deferred"] {
    let ir = example_tree()
    let rule = ir.field("rules").at_index(1)
    match variant {
      "disabled" =>
        ir.field("tags").at_index(1).assign(text("status"), text("disabled"))
      "fulltext" => rule.assign(text("stage"), text("fulltext"))
      _ => {
        let lead = object([("id", text("q")), ("answer", text("需要全文"))])
        let link_review = object([
          ("kind", text("linked")),
          ("decisionId", text("q")),
        ])
        let link = object([
          ("id", text("link")),
          ("answer", text("")),
          ("review", link_review),
        ])
        ir.assign(text("questions"), list([lead, link]))
        rule.assign(text("ambiguityFlags"), list([text("link")]))
      }
    }
    let out = compile_gates(ir, missing())
    assert_true(out.field("required").size() == 1)
    assert_true(out.field("ids").field("G1").at_index(0) == text("C"))
    assert_false(out.field("canKeep").truth())
  }
}
