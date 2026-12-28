///|
fn citation(title : String) -> CitationKey {
  {
    title,
    authors: "",
    lead: "",
    year: 0,
    journal: "",
    doi: "",
    pmid: "",
    conflict: false,
    conference: false,
    followup: "",
  }
}

///|
test "unknown identifiers never form a match; shared IDs outrank title evidence" {
  let empty = citation("")
  assert_true(duplicate_candidates([]).is_empty())
  assert_true(duplicate_candidates([empty, empty]).is_empty())
  let article = {
    ..citation("outcomes"),
    doi: "10.1000/example",
    pmid: "7",
    authors: "lee",
    lead: "lee",
    year: 2020,
  }
  let matches = duplicate_candidates([article, article, article])
  assert_eq(matches.length(), 1)
  assert_eq(matches[0].kind, "DOI")
  assert_eq(matches[0].score, None)
  assert_eq(matches[0].members, [0, 1, 2])
  let records = duplicate_candidates([article, { ..article, doi: "", }])
  assert_eq(records[0].kind, "PMID")
}

///|
test "a missing identifier in the middle does not silently merge separate studies" {
  let a = { ..citation("first"), doi: "10.1/a", }
  let b = { ..citation("second"), doi: "10.1/a", pmid: "300", }
  let c = { ..citation("third"), pmid: "300", }
  let pairs = duplicate_candidates([a, b, c])
  assert_eq(pairs.length(), 2)
  assert_eq(pairs[0].members, [0, 1])
  assert_eq(pairs[1].members, [1, 2])
  let clash = duplicate_candidates([
    a,
    { ..a, doi: "", },
    { ..a, doi: "10.1/b", },
  ])
  assert_eq(clash.length(), 1)
  assert_eq(clash[0].kind, "IDENTIFIER_CONFLICT")
  assert_eq(clash[0].members, [0, 1, 2])
}

///|
test "conflicts veto matching even when related reports share the same DOI" {
  let first = { ..citation("clinical outcomes"), doi: "10.1/x", pmid: "1", }
  let later = { ..first, conference: true, pmid: "2", }
  let conflicts = duplicate_candidates([first, later])
  assert_eq(conflicts[0].kind, "IDENTIFIER_CONFLICT")
  let flagged = duplicate_candidates([first, { ..first, conflict: true, }])
  assert_eq(flagged[0].kind, "IDENTIFIER_CONFLICT")
  let proceedings = duplicate_candidates([first, { ..first, conference: true, }])
  assert_eq(proceedings[0].kind, "RELATED_REPORT")
  let followup = duplicate_candidates([first, { ..first, followup: "3 years", }])
  assert_eq(followup[0].kind, "RELATED_REPORT")
}

///|
test "title matching needs complete author and year corroboration" {
  let row = { ..citation("统一题名"), authors: "王|李", year: 2024, }
  let hits = duplicate_candidates([
    row,
    { ..row, year: 0, },
    row,
    { ..row, authors: "李|王", },
  ])
  assert_eq(hits.length(), 1)
  assert_eq(hits[0].members, [0, 2])
  assert_eq(hits[0].kind, "TITLE_AUTHORS_YEAR")
  assert_eq(hits[0].score, Some(1000))
  let related = duplicate_candidates([row, { ..row, followup: "6 months", }])
  assert_eq(related[0].kind, "RELATED_REPORT")
}

///|
test "a fuzzy candidate found through two indexes is emitted once" {
  let a = {
    ..citation("followupoutcomes1"),
    lead: "an",
    journal: "data",
    year: 2025,
  }
  let b = { ..a, title: "followupoutcomes2", }
  let hits = duplicate_candidates([b, a])
  assert_eq(hits.length(), 1)
  assert_eq(hits[0].kind, "FUZZY")
  assert_eq(hits[0].members, [1, 0])
  assert_eq(hits[0].score, Some(title_similarity(a.title, b.title)))
  assert_true(duplicate_candidates([a, { ..b, lead: "", year: 0, }]).is_empty())
  assert_eq(duplicate_candidates([a, { ..b, lead: "", }]).length(), 1)
  let clash = duplicate_candidates([{ ..a, doi: "a", }, { ..b, doi: "b", }])
  assert_eq(clash[0].kind, "IDENTIFIER_CONFLICT")
}

///|
test "lexical UTF-16 order and stable ties define the eight-title window" {
  assert_true(title_order("aaa", "b") < 0)
  assert_true(title_order("a", "aaa") < 0)
  assert_true(title_order("😀", "\u{e000}") < 0)
  let row = { ..citation("studyresults"), lead: "li", }
  let rows = Array::make(10, row)
  let hits = duplicate_candidates(rows)
  assert_eq(hits.length(), 44)
  assert_true(hits.any(fn(g) { g.members == [0, 8] }))
  assert_false(hits.any(fn(g) { g.members == [0, 9] }))
  let exact = duplicate_candidates(rows.map(fn(r) { { ..r, doi: "shared", } }))
  assert_eq(exact.length(), 1)
  assert_eq(exact[0].members.length(), 10)
}

///|
test "independent citation handles preserve row indexes and never retain earlier runs" {
  let data = new_citation_index()
  for title in ["study a", "study b"] {
    index_citation(
      data, title, "", "", 0, "", "10.1000/test", "", false, false, "",
    )
  }
  let first = citation_candidates(data)
  assert_true(@json.parse(first) is [{ "members": [0, 1], "kind": "DOI", .. }])
  assert_eq(citation_candidates(new_citation_index()), "[]")
  assert_eq(citation_candidates(data), first)
}
