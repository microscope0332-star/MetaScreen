///|
test "a trial may be declared in either field and only the declaration is highlighted" {
  let gate = design_gate()
  for
    name in [
      "randomised controlled trial", "randomized controlled trial", "randomized clinical trial",
      "randomised clinical trial",
    ] {
    let result = gate.assess("Study: a " + name + ".", "")
    assert_eq(result.status, "KEEP")
    assert_eq(result.evidence[0].field, "title")
    assert_eq(result.evidence[0].quote, name)
    assert_eq(result.evidence[0].design, "randomized")
  }
  let other = gate.assess("", "Methods: We randomly assigned 120 volunteers.")
  assert_eq(other.status, "KEEP")
  assert_eq(other.evidence[0].quote, "We randomly assigned")
  assert_eq(other.evidence[0].field, "abstract")
}

///|
test "UTF-16 offsets survive whitespace, punctuation and non-ASCII prefixes" {
  let gate = design_gate()
  let title = "  🌙 睡眠 İ: a CASE Report.  "
  let paper = gate.assess(title, "")
  let hit = paper.evidence[0]
  assert_eq(hit.start, "  🌙 睡眠 İ: a ".length())
  assert_eq(hit.end, hit.start + 11)
  assert_eq(title[hit.start:hit.end].to_owned(), "CASE Report")
  assert_eq(hit.quote, "CASE Report")
  assert_eq(paper.status, "EXCLUDE_SUGGESTED")
}

///|
test "two matching declarations provide two independent spans" {
  let paper = design_gate().assess(
    "Example: a systematic review", "  Methods: We conducted a systematic review, using two sources.",
  )
  assert_eq(paper.evidence.length(), 2)
  assert_eq(paper.evidence[1].start, 11)
  assert_eq(paper.evidence[1].quote, "We conducted a systematic review")
  assert_eq(paper.reason, "synthesis")
  assert_eq(paper.status, "EXCLUDE_SUGGESTED")
}

///|
test "cohort and qualitative allowances are independent and cannot override synthesis or case report" {
  for cohorts in [false, true] {
    for qualitative in [false, true] {
      let gate = design_gate(cohorts~, qualitative~)
      for
        title in [
          "Exercise in a retrospective cohort", "Sleep: a retrospective cohort study",
        ] {
        let paper = gate.assess(title, "")
        assert_eq(paper.reason, "retrospective")
        assert_eq(
          paper.status,
          if cohorts {
            "KEEP"
          } else {
            "EXCLUDE_SUGGESTED"
          },
        )
      }
      assert_eq(
        gate.assess("", "We conducted a qualitative study.").status,
        if qualitative {
          "KEEP"
        } else {
          "EXCLUDE_SUGGESTED"
        },
      )
      for
        title in [
          "Walking: a meta-analysis", "Exercise: a case report", "Walking: a systematic review and meta-analysis",
        ] {
        assert_eq(gate.assess(title, "").status, "EXCLUDE_SUGGESTED")
      }
    }
  }
}

///|
test "conflicting title and abstract declarations retain both excerpts even when both allowed" {
  let gate = design_gate(cohorts=true)
  let paper = gate.assess(
    "X: a retrospective cohort", "We randomly allocated 70 adults.",
  )
  assert_eq(paper.status, "REVIEW_REQUIRED")
  assert_eq(paper.reason, "conflict")
  assert_eq(paper.evidence.length(), 2)
  assert_eq(paper.evidence[0].design, "retrospective")
  assert_eq(paper.evidence[1].design, "randomized")
  let mention = gate.assess(
    "X: a qualitative study", "Alongside a randomized controlled trial.",
  )
  assert_eq(mention.reason, "conflict")
  assert_eq(mention.status, "REVIEW_REQUIRED")
}

///|
test "plans and secondary reports are never used as standalone declarations" {
  let gate = design_gate()
  for
    marker in [
      "Protocol", "Subgroup analysis", "Secondary analysis", "Mixed methods", "Post-hoc",
      "ERRATUM", "Retraction",
    ] {
    let paper = gate.assess(marker + ": a systematic review", "")
    assert_eq(paper.reason, "qualification")
    assert_eq(paper.status, "REVIEW_REQUIRED")
  }
  assert_eq(
    gate.assess(
      "Example: a randomized clinical trial", "We will conduct this trial soon.",
    ).status,
    "REVIEW_REQUIRED",
  )
}

///|
test "no decisions on background mentions, partial matches, missing inputs or oversized text" {
  let gate = design_gate()
  for
    text in [
      "", "   ", "A systematic review found benefits", "We conducted a systematic reviewer survey",
      "We randomly assignedness", "Case reports", "Not a case report", "Retrospective cohorts",
    ] {
    let paper = gate.assess(text, text)
    assert_eq(paper.status, "REVIEW_REQUIRED")
    assert_eq(paper.reason, "unreported")
    assert_true(paper.evidence.is_empty())
  }
  let long = StringBuilder()
  for _ in 0..<3001 {
    long.write_string("1234567890")
  }
  assert_eq(gate.assess("case report", long.to_string()).reason, "length_limit")
  assert_eq(
    gate.assess(long.to_string(), "We report a case of fever.").reason,
    "length_limit",
  )
}

///|
test "pooled rates are weighted by records and pending positives are not automatic inclusions" {
  let audit = triage_audit([[[0, 3, 2], [1, 0, 2]], [[2, 2, 0], [0, 1, 3]]]).unwrap()
  assert_eq(audit.records, 16)
  assert_eq(audit.kept, 3)
  assert_eq(audit.excluded, 6)
  assert_eq(audit.pending, 7)
  assert_eq(audit.positives, 7)
  assert_eq(audit.positive_kept, 1)
  assert_eq(audit.positive_excluded, 1)
  assert_eq(audit.positive_pending, 5)
  assert_eq(audit.review_rate(), Some(7.0 / 16.0))
  assert_eq(audit.miss_rate(), Some(1.0 / 7.0))
}

///|
test "empty and malformed matrices cannot create misleading zero error rates" {
  let empty = triage_audit([]).unwrap()
  assert_eq(empty.review_rate(), None)
  assert_eq(empty.miss_rate(), None)
  let negative = triage_audit([[[0, 2, 4], [0, 0, 0]]]).unwrap()
  assert_eq(negative.miss_rate(), None)
  let positive = triage_audit([[[0, 2, 4], [0, 0, 1]]]).unwrap()
  assert_eq(positive.miss_rate(), Some(0.0))
  for
    invalid in [
      "bad", "[[]]", "[[[1,2,3]]]", "[[[0,0],[0,0,0]]]", "[[[0,0,0],[0,-1,0]]]",
      "[[[2147483647,0,0],[0,0,1]]]",
    ] {
    assert_eq(pool_triage(invalid), "null")
  }
}
