///|
#export_name("normalizeDoi")
pub fn normalize_doi(input : String) -> String {
  let mut doi = input.trim().to_lower().to_owned()
  for
    prefix in [
      "doi:", "https://doi.org/", "http://doi.org/", "https://dx.doi.org/", "http://dx.doi.org/",
    ] {
    if doi.strip_prefix(prefix) is Some(rest) {
      doi = rest.trim().to_owned()
    }
  }
  doi
}

///|
#export_name("literatureKey")
pub fn literature_key(input : String) -> String {
  let key = StringBuilder()
  for c in input.to_lower() {
    if c.is_ascii_alphabetic() || c.is_ascii_digit() || !c.is_ascii() {
      key.write_char(c)
    }
  }
  key.to_string()
}

///|
// Count overlapping pairs with multiplicity, including non-BMP characters.
fn title_pairs(title : String) -> Map[(Char, Char), Int32] {
  let pairs : Map[(Char, Char), Int32] = Map([])
  let mut last = None
  for c in title {
    if last is Some(prev) {
      let key = (prev, c)
      pairs[key] = pairs.get(key).unwrap_or(0) + 1
    }
    last = Some(c)
  }
  pairs
}

///|
#export_name("titleSimilarity")
pub fn title_similarity(a : String, b : String) -> Int32 {
  if a == b && a != "" {
    return 1000
  }
  let left = title_pairs(a)
  let right = title_pairs(b)
  let mut common = 0
  let mut total = 0
  for key, n in left {
    common += n.min(right.get(key).unwrap_or(0))
    total += n
  }
  for _, n in right {
    total += n
  }
  if total == 0 {
    0
  } else {
    2000 * common / total
  }
}

///|
fn identifier_clash(a : String, b : String) -> Bool {
  a != "" && b != "" && a != b
}

///|
// An identifier clash vetoes a match even if another identifier agrees.
#export_name("matchLiterature")
pub fn match_literature(
  doi1 : String,
  doi2 : String,
  pmid1 : String,
  pmid2 : String,
  score : Int32,
  same_authors : Bool,
  same_year : Bool,
  same_lead : Bool,
  same_journal : Bool,
  different_report : Bool,
) -> String {
  let doi = doi1 != "" && doi1 == doi2
  let pmid = pmid1 != "" && pmid1 == pmid2
  let corroborated = same_lead || (same_journal && same_year)
  if !doi && !pmid && score < 1000 && (!corroborated || score < 820) {
    return ""
  }
  if identifier_clash(doi1, doi2) || identifier_clash(pmid1, pmid2) {
    return "IDENTIFIER_CONFLICT"
  }
  if different_report {
    return "RELATED_REPORT"
  }
  if doi {
    return "DOI"
  }
  if pmid {
    return "PMID"
  }
  if score == 1000 && same_authors && same_year {
    return "TITLE_AUTHORS_YEAR"
  }
  if corroborated {
    return "FUZZY"
  }
  ""
}
