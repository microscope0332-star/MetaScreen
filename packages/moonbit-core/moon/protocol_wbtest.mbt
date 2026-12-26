///|
fn size_condition() -> Condition {
  {
    id: "size",
    direction: Require,
    stage: TitleAbstract,
    predicate: SampleAtLeast(10),
  }
}

///|
fn count_fact(n : Int32) -> Observation {
  {
    criterion: "size",
    measurement: Participants(n),
    line: 0,
    quote: n.to_string() + " participants",
  }
}

///|
test "a failed required gate excludes despite another unknown" {
  let p = protocol([
    size_condition(),
    {
      id: "review",
      direction: Forbid,
      stage: TitleAbstract,
      predicate: DesignIs("review"),
    },
  ])
  let small = count_fact(9)
  let enough = count_fact(10)
  let rejected = p.screen([small.quote], [small])
  assert_true(rejected.verdict() is Exclude)
  assert_eq(rejected.primaryReason, Some("size"))
  assert_eq(rejected.evaluations[0].evidenceIds, ["line_0"])
  assert_true(p.screen([enough.quote], [enough]).verdict() is Review)
  let d : Observation = {
    criterion: "review",
    measurement: StudyDesign("cohort"),
    line: 1,
    quote: "cohort",
  }
  assert_true(p.screen([enough.quote, d.quote], [enough, d]).verdict() is Keep)
  let bad = { ..d, measurement: StudyDesign("review"), quote: "review", }
  assert_true(p.screen(["", bad.quote], [bad]).verdict() is Exclude)
  let both = p.screen([small.quote, bad.quote], [small, bad])
  assert_eq(both.primaryReason, Some("size"))
  assert_eq(both.secondaryReasons, ["review"])
}

///|
test "evidence failure cannot be bypassed by another rejection" {
  let p = protocol([size_condition()])
  let x = count_fact(6)
  for
    invalid in [
      { ..x, line: -1, },
      { ..x, line: 1, },
      { ..x, quote: "stale", },
      { ..x, measurement: Participants(600), },
      { ..x, criterion: "absent", },
      { ..x, measurement: Grays(4.0), },
    ] {
    let result = p.screen([x.quote], [x, invalid])
    assert_true(result.verdict() is Review)
    assert_true(result.reviewReasons.contains("evidence_validation_failed"))
  }
  let y = { ..count_fact(20), line: 1, }
  assert_true(p.screen([x.quote, y.quote], [x, y]).verdict() is Review)
}

///|
test "mixed ages are uncertain and full text conditions wait" {
  let p = protocol([
    {
      id: "age",
      direction: Require,
      stage: TitleAbstract,
      predicate: AgeWithinYears(0, 21),
    },
    {
      id: "dose",
      direction: Require,
      stage: FullText,
      predicate: TotalDoseAtLeastGy(12.0),
    },
  ])
  let a : Observation = {
    criterion: "age",
    measurement: AgeYears(5, 19),
    line: 0,
    quote: "5 to 19 years",
  }
  let mixed = { ..a, measurement: AgeYears(5, 35), quote: "5 to 35 years", }
  let d : Observation = {
    criterion: "dose",
    measurement: Centigrays(1200.0),
    line: 1,
    quote: "1200 cGy",
  }
  assert_true(p.screen([mixed.quote], [mixed]).verdict() is Review)
  assert_true(p.screen([a.quote], [a]).verdict() is Keep)
  assert_true(p.screen([a.quote], [a], stage=FullText).verdict() is Review)
  assert_true(
    p.screen([a.quote, d.quote], [a, d], stage=FullText).verdict() is Keep,
  )
  let low = { ..d, measurement: Grays(11.9), quote: "11.9 Gy", }
  assert_true(
    p.screen([a.quote, low.quote], [a, low], stage=FullText).verdict()
    is Exclude,
  )
}

///|
test "invalid or contradictory protocols fail at construction" {
  let c = size_condition()
  for
    cases in [
      [],
      [c, c],
      [{ ..c, predicate: SampleAtLeast(-1), }],
      [{ ..c, predicate: AgeWithinYears(21, 0), }],
      [c, { ..c, id: "opposite", direction: Forbid, }],
    ] {
    let failed = try {
      ignore(protocol(cases))
      false
    } catch {
      Invalid(_) => true
    }
    assert_true(failed)
  }
}

///|
test "compiled protocol reusable across a large batch" {
  let p = protocol([size_condition()])
  let mut keep = 0
  let mut exclude = 0
  let mut review = 0
  for i in 0..<6000 {
    let fact = count_fact(i % 20 + 1)
    let obs = if i % 5 == 0 { [] } else { [fact] }
    match p.screen([fact.quote], obs).verdict() {
      Keep => keep += 1
      Exclude => exclude += 1
      Review => review += 1
    }
  }
  assert_eq(keep, 2700)
  assert_eq(exclude, 2100)
  assert_eq(review, 1200)
}

///|
test "a fabricated value never overrides the source or its unit" {
  let p = protocol([
    {
      id: "dose",
      direction: Require,
      stage: TitleAbstract,
      predicate: TotalDoseAtLeastGy(12.0),
    },
  ])
  let x : Observation = {
    criterion: "dose",
    measurement: Grays(12.0),
    line: 0,
    quote: "1200 cGy",
  }
  assert_true(p.screen([x.quote], [x]).verdict() is Review)
  let forged = { ..x, measurement: Centigrays(900.0), }
  assert_true(p.screen([x.quote], [forged]).verdict() is Review)
  assert_true(
    p.screen([x.quote], [{ ..x, measurement: Centigrays(1200.0), }]).verdict()
    is Keep,
  )
}
