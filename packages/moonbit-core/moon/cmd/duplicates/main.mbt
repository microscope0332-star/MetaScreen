///|
fn main {
  let first : @screen.CitationKey = {
    title: "longitudinalstudy",
    authors: "lee|chen",
    lead: "lee",
    year: 2024,
    journal: "example",
    doi: "10.0000/example",
    pmid: "",
    conflict: false,
    conference: false,
    followup: "",
  }
  let second = { ..first, conference: true, }
  let groups = @screen.duplicate_candidates([first, second])
  println(groups[0].kind)
}
