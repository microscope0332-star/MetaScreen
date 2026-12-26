///|
test "literature normalization, similarity and conflict priority" {
  assert_eq(normalize_doi(" DOI: HTTPS://doi.org/10.1234/A "), "10.1234/a")
  assert_eq(literature_key("A，研究!"), "a，研究")
  assert_eq(title_similarity("ab😀cd", "ab😀ce"), 750)
  assert_eq(
    match_literature("x", "x", "1", "2", 1000, true, true, true, true, false),
    "IDENTIFIER_CONFLICT",
  )
  assert_eq(
    match_literature("", "", "", "", 950, false, true, false, false, false),
    "",
  )
  assert_eq(
    match_literature("", "", "", "", 950, false, true, true, false, false),
    "FUZZY",
  )
}
