///|
test "dose threshold includes 12 Gy and preserves unknown" {
  assert_eq(tbi_dose(true, 12.0), 2)
  assert_eq(tbi_dose(true, 11.9), 0)
  assert_eq(tbi_dose(false, 0.0), 1)
}

///|
test "an unreported alternative cannot exclude" {
  assert_eq(either(0, 1), 1)
  assert_eq(either(0, 2), 2)
  assert_eq(both(2, 1), 1)
}
