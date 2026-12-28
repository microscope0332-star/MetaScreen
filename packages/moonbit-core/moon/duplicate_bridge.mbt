///|
/// Opaque handle for adding normalized rows from the JS workbench without
/// serializing the entire literature database or copying abstracts.
pub struct CitationIndex {
  rows : Array[CitationKey]
}

///|
#export_name("newCitationIndex")
pub fn new_citation_index() -> CitationIndex {
  { rows: [], }
}

///|
#export_name("indexCitation")
pub fn index_citation(
  index : CitationIndex,
  title : String,
  authors : String,
  lead : String,
  year : Int32,
  journal : String,
  doi : String,
  pmid : String,
  conflict : Bool,
  conference : Bool,
  followup : String,
) -> Unit {
  index.rows.push({
    title,
    authors,
    lead,
    year,
    journal,
    doi,
    pmid,
    conflict,
    conference,
    followup,
  })
}

///|
#export_name("citationCandidates")
pub fn citation_candidates(index : CitationIndex) -> String {
  @json.to_json(duplicate_candidates(index.rows)).stringify()
}
