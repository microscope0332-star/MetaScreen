///|
test "job progress uses unique decisions, not the number of model calls" {
  let all : DecisionCounts = { keep: 1, exclude: 7, review: 2, }
  let live : DecisionCounts = { keep: 0, exclude: 5, review: 1, }
  let data = workload(15, 2, all, live).unwrap()
  assert_eq(data.completed, 10)
  assert_eq(data.live, 6)
  assert_eq(data.remaining, 3)
  assert_eq(data.review_rate, Some(0.2))
  assert_eq(data.live_review_rate, Some(1.0 / 6.0))
  assert_eq(data.live_exclusion_rate, Some(5.0 / 6.0))
  assert_eq(data.coverage, Some(0.6))
  assert_eq(data.unresolved_rate, Some(7.0 / 15.0))
  assert_eq(data.other_decisions, { keep: 1, exclude: 2, review: 1, })
}

///|
test "an empty run has no rates; incomplete all-failure runs retain the work" {
  let zero : DecisionCounts = { keep: 0, exclude: 0, review: 0, }
  let empty = workload(0, 0, zero, zero).unwrap()
  assert_eq(empty.review_rate, None)
  assert_eq(empty.coverage, None)
  assert_eq(empty.unresolved_rate, None)
  let failed = workload(10, 10, zero, zero).unwrap()
  assert_eq(failed.review_rate, None)
  assert_eq(failed.live_exclusion_rate, None)
  assert_eq(failed.unresolved_rate, Some(1.0))
  assert_eq(failed.remaining, 0)
}

///|
test "cached and local decisions do not imply live model coverage" {
  let zero : DecisionCounts = { keep: 0, exclude: 0, review: 0, }
  let offline = workload(3, 0, { keep: 0, exclude: 2, review: 1, }, zero).unwrap()
  assert_eq(offline.coverage, Some(0.0))
  assert_eq(offline.live_review_rate, None)
  assert_eq(offline.live_exclusion_rate, None)
  assert_eq(offline.review_rate, Some(1.0 / 3.0))
  let online = workload(3, 0, { keep: 0, exclude: 2, review: 1, }, {
    keep: 0,
    exclude: 2,
    review: 1,
  }).unwrap()
  assert_eq(online.coverage, Some(1.0))
  assert_eq(online.other_decisions, zero)
}

///|
test "a model subset cannot exceed any class even if its total fits" {
  let zero : DecisionCounts = { keep: 0, exclude: 0, review: 0, }
  let all : DecisionCounts = { keep: 1, exclude: 2, review: 3, }
  for
    live in [
      { keep: 2, exclude: 0, review: 0, },
      { keep: 0, exclude: 3, review: 0, },
      { keep: 0, exclude: 0, review: 4, },
      { keep: 0, exclude: -1, review: 1, },
    ] {
    assert_eq(workload(6, 0, all, live), None)
  }
  assert_eq(workload(6, 1, all, zero), None)
  assert_eq(workload(-1, 0, zero, zero), None)
  assert_eq(workload(0, -1, zero, zero), None)
  assert_eq(
    workload(2147483647, 0, { keep: 2147483647, exclude: 1, review: 0, }, zero),
    None,
  )
  assert_eq(summarize_workload("bad"), "null")
  assert_eq(summarize_workload("{}"), "null")
}

///|
test "exhaustive small workload partitions conserve each category across subsets" {
  for k in 0..<4 {
    for e in 0..<4 {
      for r in 0..<4 {
        let total = k + e + r
        for lk in 0..<(k + 1) {
          for le in 0..<(e + 1) {
            for lr in 0..<(r + 1) {
              let data = workload(
                total,
                0,
                { keep: k, exclude: e, review: r, },
                { keep: lk, exclude: le, review: lr, },
              ).unwrap()
              assert_eq(data.completed, total)
              assert_eq(data.remaining, 0)
              assert_eq(data.live, data.live_decisions.sum())
              assert_eq(data.live + data.other_decisions.sum(), total)
              assert_eq(data.other_decisions.keep + lk, k)
              assert_eq(data.other_decisions.exclude + le, e)
              assert_eq(data.other_decisions.review + lr, r)
              assert_eq(data.unresolved_rate, data.review_rate)
            }
          }
        }
      }
    }
  }
}

///|
test "paired comparisons flag newly lost studies even at unchanged retention" {
  let rows : Array[PairedDecision] = [
    { included: true, before: NeedsReview, after: SuggestExclusion, },
    { included: true, before: SuggestExclusion, after: Advance, },
    { included: true, before: SuggestExclusion, after: SuggestExclusion, },
    { included: true, before: Advance, after: NeedsReview, },
    { included: false, before: Advance, after: SuggestExclusion, },
    { included: false, before: NeedsReview, after: NeedsReview, },
  ]
  let data = compare_triage(rows)
  assert_eq(data.changed, 4)
  assert_eq(data.reference_included, 4)
  assert_eq(data.missed_by_both, 1)
  assert_eq(data.newly_missed, 1)
  assert_eq(data.recovered, 1)
  assert_eq(data.review_added, 1)
  assert_eq(data.review_resolved, 1)
  assert_eq(data.before_retention, Some(0.5))
  assert_eq(data.after_retention, data.before_retention)
  assert_eq(data.after_automatic_recall, Some(0.25))
  assert_eq(
    compare_triage_codes("111100", "REEKKR", "EKERER"),
    @json.to_json(data).stringify(),
  )
}

///|
test "deferred positives count only towards retention" {
  let data = compare_triage([
    { included: true, before: Advance, after: NeedsReview, },
  ])
  assert_eq(data.after_retention, Some(1.0))
  assert_eq(data.after_automatic_recall, Some(0.0))
  let negative = compare_triage([
    { included: false, before: NeedsReview, after: SuggestExclusion, },
  ])
  assert_eq(negative.after_retention, None)
  assert_eq(negative.after_automatic_recall, None)
  assert_eq(negative.newly_missed, 0)
  assert_eq(negative.review_resolved, 1)
}

///|
test "ignore no unmatched or malformed input in the comparison bridge" {
  assert_eq(compare_triage_codes("1", "ER", "E"), "null")
  assert_eq(compare_triage_codes("0", "K", "KR"), "null")
  assert_eq(compare_triage_codes("01", "R", "RR"), "null")
  assert_eq(compare_triage_codes("01", "RR", "E"), "null")
  assert_eq(compare_triage_codes("x", "E", "K"), "null")
  assert_eq(compare_triage_codes("0", "?", "E"), "null")
  assert_eq(compare_triage_codes("1", "R", "?"), "null")
}
