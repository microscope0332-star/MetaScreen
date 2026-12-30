///|
test "Wilson interval for 5 of 10 is symmetric and includes one half" {
  let x = observed_rate(5, 10).unwrap()
  assert_eq(x.estimate, 0.5)
  assert_true(x.lower > 0.23659 && x.lower < 0.23660)
  assert_true(x.upper > 0.76340 && x.upper < 0.76341)
  assert_eq(x.numerator, 5)
  assert_eq(x.denominator, 10)
}

///|
test "zero events still have an upper uncertainty bound and an empty sample has no estimate" {
  let x = observed_rate(0, 114).unwrap()
  assert_eq(x.lower, 0.0)
  assert_true(x.upper > 0.0325 && x.upper < 0.0327)
  let y = observed_rate(114, 114).unwrap()
  assert_eq(y.upper, 1.0)
  assert_true(y.lower < 0.968)
  assert_eq(observed_rate(-1, 10), None)
  assert_eq(observed_rate(2, 1), None)
  assert_eq(observed_rate(0, 0), None)
  assert_eq(observed_rate(0, -1), None)
}

///|
test "every small-sample Wilson interval is bounded and contains its estimate" {
  for n in 1..<50 {
    for k in 0..<(n + 1) {
      let x = observed_rate(k, n).unwrap()
      assert_true(x.lower >= 0.0 && x.lower <= x.estimate)
      assert_true(x.upper <= 1.0 && x.upper >= x.estimate)
    }
  }
  let x = observed_rate(1, 2147483647).unwrap()
  assert_true(x.lower > 0.0 && x.upper < 0.00001)
}

///|
test "a shared false exclusion gets different denominators under retention and false omission" {
  let m = triage_audit([[[8, 18, 4], [2, 2, 6]]]).unwrap().metrics()
  assert_eq(m.retention, observed_rate(8, 10))
  assert_eq(m.review, observed_rate(10, 40))
  assert_eq(m.automatic_recall, observed_rate(2, 10))
  assert_eq(m.automatic_precision, observed_rate(2, 10))
  assert_eq(m.exclusion, observed_rate(20, 40))
  assert_eq(m.false_omission, observed_rate(2, 20))
  assert_eq(m.eligible_referrals, observed_rate(6, 10))
  assert_eq(m.excluded_negatives, observed_rate(18, 30))
}

///|
test "all referrals never manufacture precision or zero false omission" {
  let m = triage_audit([[[0, 0, 4], [0, 0, 2]]]).unwrap().metrics()
  assert_eq(m.retention, observed_rate(2, 2))
  assert_eq(m.automatic_recall, observed_rate(0, 2))
  assert_eq(m.automatic_precision, None)
  assert_eq(m.false_omission, None)
  assert_eq(m.review, observed_rate(6, 6))
}

///|
test "subtracting title-only records yields the exact abstract cohort" {
  let title = [[1, 3, 6], [1, 0, 2]]
  let has_abstract = [[2, 1, 10], [3, 1, 6]]
  let all = triage_audit([title, has_abstract]).unwrap()
  assert_eq(
    all.without(triage_audit([title]).unwrap()),
    triage_audit([has_abstract]),
  )
  assert_eq(all.without(all), triage_audit([]))
  assert_eq(all.without(triage_audit([]).unwrap()), Some(all))
  let invalid = triage_audit([[[0, 0, 0], [0, 2, 0]]]).unwrap()
  assert_eq(all.without(invalid), None)
  let swapped = triage_audit([[[4, 0, 0], [0, 0, 0]]]).unwrap()
  assert_eq(all.without(swapped), None)
}

///|
test "the JSON interface checks alignment before pooling" {
  let small = "[[[1,0,0],[0,1,0]]]"
  let none = "[[[0,0,0],[0,0,0]]]"
  assert_eq(reference_metrics(small, "[]"), "null")
  assert_eq(reference_metrics(none, small), "null")
  assert_eq(reference_metrics(small, "not json"), "null")
  assert_eq(reference_metrics("null", small), "null")
  assert_eq(
    reference_metrics(
      "[[[0,1,0],[0,0,0]],[[1,0,0],[0,0,0]]]", "[[[1,0,0],[0,0,0]],[[0,1,0],[0,0,0]]]",
    ),
    "null",
  )
  let data = triage_audit([[[1, 0, 0], [0, 1, 0]]]).unwrap()
  assert_eq(
    reference_metrics(small, none),
    @json.to_json(data.metrics()).stringify(),
  )
}
