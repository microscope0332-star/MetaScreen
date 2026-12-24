///|
test "Strong Kleene complete tables" {
  let values = [False, Unknown, True]
  let and_table = [
    [False, False, False],
    [False, Unknown, Unknown],
    [False, Unknown, True],
  ]
  let or_table = [
    [False, Unknown, True],
    [Unknown, Unknown, True],
    [True, True, True],
  ]
  let not_table = [True, Unknown, False]
  for i, a in values {
    assert_eq(not3(a), not_table[i])
    for j, b in values {
      assert_eq(and3(a, b), and_table[i][j])
      assert_eq(or3(a, b), or_table[i][j])
    }
  }
}

///|
test "Strong Kleene properties over all triples" {
  let values = [True, False, Unknown]
  for a in values {
    assert_eq(not3(not3(a)), a)
    assert_eq(and3(a, a), a)
    assert_eq(or3(a, a), a)
    for b in values {
      assert_eq(and3(a, b), and3(b, a))
      assert_eq(or3(a, b), or3(b, a))
      assert_eq(not3(and3(a, b)), or3(not3(a), not3(b)))
      assert_eq(not3(or3(a, b)), and3(not3(a), not3(b)))
      for c in values {
        assert_eq(and3(and3(a, b), c), and3(a, and3(b, c)))
        assert_eq(or3(or3(a, b), c), or3(a, or3(b, c)))
        assert_eq(and3(a, or3(b, c)), or3(and3(a, b), and3(a, c)))
        assert_eq(or3(a, and3(b, c)), and3(or3(a, b), or3(a, c)))
      }
    }
  }
}

///|
test "bounded nested expressions preserve UNKNOWN" {
  let rows : Array[CriterionEvaluation] = [
    { criterionId: "u", truth: Unknown, reason: "unreported", evidenceIds: [], },
    { criterionId: "f", truth: False, reason: "verified", evidenceIds: [], },
    { criterionId: "t", truth: True, reason: "verified", evidenceIds: [], },
  ]
  let mut node : RuleExpression = Atom(0)
  for _ in 0..<10 {
    node = Composite(
      Not(Composite(Or([Atom(1), Composite(And([Atom(2), node]))]))),
    )
    assert_eq(tree_truth(node, rows), Some(Unknown))
  }
}

///|
test "exact conversions and calendar versus elapsed time" {
  assert_eq(scaled("dose", "Gy", 12), scaled("dose", "cGy", 1200))
  assert_eq(scaled("dose", "Gy", 11.9), scaled("dose", "cGy", 1190))
  assert_eq(scaled("duration", "year", 0.5), scaled("duration", "个月", 6))
  assert_eq(scaled("count", "", 9.5), None)
  assert_eq(scale("dose", "mSv"), None)
  assert_eq(temporal("date", "2000-02-29"), true)
  assert_eq(temporal("date", "1900-02-29"), false)
  assert_eq(temporal("time", "24:00:00"), false)
}
