///|
/// Normalized bibliographic fields. Empty strings and year zero represent
/// unknowns. Keep the title and author keys in the original database order.
pub(all) struct CitationKey {
  title : String
  authors : String
  lead : String
  year : Int32
  journal : String
  doi : String
  pmid : String
  conflict : Bool
  conference : Bool
  followup : String
}

///|
/// A candidate for review, never a merge instruction. Member indices refer to
/// the original input. Only title comparisons have a score (0 to 1000).
#derive(ToJson)
pub(all) struct DuplicateCandidate {
  members : Array[Int32]
  kind : String
  score : Int32?
}

///|
fn known_match(a : String, b : String) -> Bool {
  a != "" && a == b
}

///|
fn same_year(a : CitationKey, b : CitationKey) -> Bool {
  a.year != 0 && a.year == b.year
}

///|
fn report_kind(a : CitationKey, b : CitationKey, score : Int32) -> String {
  let kind = match_literature(
    a.doi,
    b.doi,
    a.pmid,
    b.pmid,
    score,
    known_match(a.authors, b.authors),
    same_year(a, b),
    known_match(a.lead, b.lead),
    known_match(a.journal, b.journal),
    a.conference != b.conference || a.followup != b.followup,
  )
  if kind != "" && (a.conflict || b.conflict) {
    "IDENTIFIER_CONFLICT"
  } else {
    kind
  }
}

///|
// Group in first-seen order. Never match two unknown identifiers, and never
// connect two groups transitively through a row lacking an identifier.
fn[K : Eq + Hash] citation_buckets(
  indices : Array[Int32],
  key : (Int32) -> K?,
) -> Array[Array[Int32]] {
  let index : Map[K, Array[Int32]] = Map([])
  let groups = []
  for i in indices {
    if key(i) is Some(k) {
      match index.get(k) {
        None => {
          let group = [i]
          index[k] = group
          groups.push(group)
        }
        Some(group) => group.push(i)
      }
    }
  }
  groups.filter(fn(group) { group.length() > 1 })
}

///|
fn known_key(s : String) -> String? {
  if s == "" {
    None
  } else {
    Some(s)
  }
}

///|
// Use structural keys, not concatenation: source keys can contain separators.
fn year_key(key : String, year : Int32) -> (String, Int32)? {
  if key == "" || year == 0 {
    None
  } else {
    Some((key, year))
  }
}

///|
priv struct CandidateSet {
  rows : Array[CitationKey]
  emitted : Map[String, Bool]
  pairs : Map[(Int32, Int32), Bool]
  output : Array[DuplicateCandidate]
}

///|
fn CandidateSet::propose(
  self : CandidateSet,
  members : Array[Int32],
  kind : String,
  score : Int32?,
) -> Unit {
  if kind == "" {
    return
  }
  // A DOI group takes priority over the same group found by PMID or title.
  // Sort a copy: a later pass needs the original order for stable ties.
  if members.length() == 2 {
    let i = members[0]
    let j = members[1]
    let pair = (i.min(j), i.max(j))
    if !self.pairs.contains(pair) {
      self.pairs[pair] = true
      self.output.push({ members, kind, score, })
    }
    return
  }
  let canonical = members.copy()
  canonical.sort()
  let identity = @json.to_json(canonical).stringify()
  if !self.emitted.contains(identity) {
    self.emitted[identity] = true
    self.output.push({ members, kind, score, })
  }
}

///|
fn CandidateSet::has_related(
  self : CandidateSet,
  indices : Array[Int32],
) -> Bool {
  let first = self.rows[indices[0]]
  indices.any(fn(i) {
    let row = self.rows[i]
    first.conference != row.conference || first.followup != row.followup
  })
}

///|
fn CandidateSet::exact(self : CandidateSet, indices : Array[Int32]) -> Unit {
  let first = self.rows[indices[0]]
  let mut doi = first.doi
  let mut pmid = first.pmid
  let mut common_doi = doi != ""
  let mut common_pmid = pmid != ""
  for i in indices {
    let row = self.rows[i]
    if row.conflict ||
      identifier_clash(doi, row.doi) ||
      identifier_clash(pmid, row.pmid) {
      self.propose(indices, "IDENTIFIER_CONFLICT", None)
      return
    }
    if doi == "" {
      doi = row.doi
    }
    if pmid == "" {
      pmid = row.pmid
    }
    if row.doi == "" {
      common_doi = false
    }
    if row.pmid == "" {
      common_pmid = false
    }
  }
  if common_doi || common_pmid {
    // The first pair defines the identifier label, including the case
    // where only the first two rows of a shared-PMID group share a DOI.
    let second = self.rows[indices[1]]
    let kind = if self.has_related(indices) {
      "RELATED_REPORT"
    } else if known_match(first.doi, second.doi) {
      "DOI"
    } else {
      "PMID"
    }
    self.propose(indices, kind, None)
    return
  }
  for
    group in citation_buckets(indices, fn(i) {
      let row = self.rows[i]
      year_key(row.authors, row.year)
    }) {
    let kind = if self.has_related(group) {
      "RELATED_REPORT"
    } else {
      "TITLE_AUTHORS_YEAR"
    }
    self.propose(group, kind, Some(1000))
  }
}

///|
// The existing desktop index orders titles lexically by UTF-16 code unit.
// String.compare orders by length first on rc3, which changes the eight
// nearest neighbours when one title is a prefix of another.
fn title_order(a : String, b : String) -> Int32 {
  for i in 0..<a.length().min(b.length()) {
    let cmp = a[i].compare(b[i])
    if cmp != 0 {
      return cmp
    }
  }
  a.length().compare(b.length())
}

///|
fn CandidateSet::compare_neighbors(
  self : CandidateSet,
  indices : Array[Int32],
) -> Unit {
  let rows = self.rows
  indices.sort_by(fn(i, j) {
    let order = title_order(rows[i].title, rows[j].title)
    if order == 0 {
      i.compare(j)
    } else {
      order
    }
  })
  // The original workbench compares the next eight titles in each block.
  // Keep that bound for very common surnames and large journal volumes.
  for pos, i in indices {
    let a = rows[i]
    for offset = pos + 1
        offset < (pos + 9).min(indices.length())
        offset = offset + 1 {
      let j = indices[offset]
      let b = rows[j]
      if known_match(a.doi, b.doi) || known_match(a.pmid, b.pmid) {
        continue
      }
      if a.title == b.title &&
        (
          identifier_clash(a.doi, b.doi) ||
          identifier_clash(a.pmid, b.pmid) ||
          (known_match(a.authors, b.authors) && same_year(a, b))
        ) {
        continue
      }
      // A confirmed author pair can recur in the journal window.
      if self.pairs.contains((i.min(j), i.max(j))) {
        continue
      }
      let score = title_similarity(a.title, b.title)
      let kind = report_kind(a, b, score)
      self.propose([i, j], kind, Some(score))
    }
  }
}

///|
/// Find possible duplicates using exact identifiers, complete titles and
/// bounded author or journal comparisons. Does not mutate the supplied rows.
pub fn duplicate_candidates(
  rows : Array[CitationKey],
) -> Array[DuplicateCandidate] {
  let set : CandidateSet = {
    rows,
    emitted: Map([]),
    pairs: Map([]),
    output: [],
  }
  let indices = Array::makei(rows.length(), fn(i) { i })
  for
    field in [
      fn(r : CitationKey) { r.doi },
      fn(r : CitationKey) { r.pmid },
      fn(r : CitationKey) { r.title },
    ] {
    for group in citation_buckets(indices, fn(i) { known_key(field(rows[i])) }) {
      set.exact(group)
    }
  }
  for group in citation_buckets(indices, fn(i) { known_key(rows[i].lead) }) {
    set.compare_neighbors(group)
  }
  for
    group in citation_buckets(indices, fn(i) {
      let row = rows[i]
      year_key(row.journal, row.year)
    }) {
    set.compare_neighbors(group)
  }
  set.output
}
