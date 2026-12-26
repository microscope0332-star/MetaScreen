///|
// The trials discussed in a review are not necessarily a trial run by
// the authors. Require evidence for a completed synthesis and veto any
// indication that this article also presents a primary investigation.
let synthesis_review : Wire = pattern(
  "\\b(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review)\\b",
  "i",
)

///|
let synthesis_veto : Wire = pattern(
  "[\"“”…]|\\.\\.\\.|\\b(?:correction|errat\\w*|commentary|retract\\w*|reply|editorial|protocol|we (?:plan|will|intend)|ongoing review|previous(?:ly)?|prior (?:review|study)|cited|et al|reported by|example|hypothetical|proposed|illustrative|prompt\\w*|ignore|instructions?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|NCT\\d+|case (?:series|reports?)|case[- ]control|individual (?:participant|patient)|patient[- ]level|participant[- ]level|primary data|new data|original data|our (?:patients|cohort|trial|sample|experiment|database)|chart review|medical records|hospital records|survey|questionnaire|cross[- ]sectional study|cohort study|enrol\\w*|recruit\\w*|assigned|allocation|retrospective study|prospective study|we (?:also|treated|interviewed|randomi[sz]ed|administered|collected)|(?:patients|participants|children|volunteers) were (?:treated|randomi[sz]ed|interviewed|allocated|selected|assessed))\\b",
  "i",
)

///|
let synthesis_databases : Wire = pattern(
  "\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos)\\b",
  "gi",
)

///|
let synthesis_search : Wire = pattern(
  "\\b(?:we (?:systematically )?searched|(?:databases|sources|library|register|pubmed|medline|embase|scopus|science|psycinfo|cinahl|central) (?:was|were) (?:systematically )?searched|(?:systematic |literature |electronic )*search(?:es)? (?:of|in|was (?:performed|conducted)|were (?:performed|conducted)))\\b",
  "i",
)

///|
// An explicit included-study count is also a completed result in prose.
// Never infer the count from the number of hits, abstracts or participants.
let synthesis_number : Wire = text(
  "(?:[1-9]\\d{0,4}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)",
)

///|
let synthesis_count : Wire = text("\\b") +
  synthesis_number +
  text(
    " (?:eligible )?(?:studies|articles|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs)\\b",
  )

///|
let synthesis_completed : Wire = compile_pattern(
  text(
    "(?:\\b(?:we|this review|this meta[- ]?analysis) included (?:a total of )?",
  ) +
  synthesis_count +
  text("|") +
  synthesis_count +
  text(
    "(?: (?:\\((?:n\\s*=\\s*)?[\\d, ]+ (?:patients|participants|subjects|children)\\)|(?:with|involving|including) (?:a total of )?[\\d, ]+ (?:patients|participants|subjects|children)))? (?:were (?:finally )?included|met (?:the |our )?(?:inclusion|eligibility) criteria|have been included)\\b)",
  ),
  text("i"),
)

///|
let synthesis_prose_method : Wire = pattern(
  "^(?:method\\(s\\)|methodology|search methods|evidence acquisition|data sources and searches)\\s*:|^(?:a (?:comprehensive|systematic|literature|database|electronic) search|(?:medline|pubmed|embase|scopus|cochrane)\\b.{0,180}\\bwere (?:systematically )?searched)",
  "i",
)

///|
let synthesis_prose_result : Wire = compile_pattern(
  text("^(?:result\\(s\\)\\s*:|(?:a total of |in total, |overall, |finally, )?") +
  synthesis_count +
  text(")"),
  text("i"),
)

///|
let synthesis_included : Wire = pattern(
  "\\b(?:(?:we included|we identified and included|this review included|this meta[- ]?analysis included) (?:a total of )?[1-9]\\d{0,4} (?:eligible )?(?:(?:randomi[sz]ed )?(?:controlled |clinical )?trials?|studies|articles|RCTs?)|[1-9]\\d{0,4} (?:eligible )?(?:studies|articles|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs) (?:met (?:our |the )?(?:eligibility|inclusion) criteria|were (?:finally )?included))\\b",
  "i",
)

///|
let synthesis_ambiguous : Wire = pattern(
  "\\b(?:not|never|neither|without|may|could|would|might|instead of|rather than|unlike|planned|will|should|prior reviews?|earlier studies|other studies|published reviews?|a previous|an earlier|earlier reviews?|another review|other reviews?|background|introduction|conclusions?)\\b",
  "i",
)

///|
#export_name("synthesisProof")
pub fn synthesis_proof(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
) -> Wire {
  let allowed = rules.select(fn(r, _) {
    ports.population_design(r).truth() &&
    scopes
    .item(r.field("id"))
    .present(fn(available_1) { available_1.field("subject") }) ==
    text("human_primary_study") &&
    scopes.item(r.field("id")).field("measure") == text("category") &&
    scopes.item(r.field("id")).field("population") == text("study") &&
    scopes.item(r.field("id")).field("arm") == text("all")
  })
  let title = record.field("title")
  let a = record.field("abstract")
  if !allowed.field("length").truth() ||
    !title.truth() ||
    title.field("length").gt(num(500)) ||
    !a.truth() ||
    a.field("length").gt(num(8000)) ||
    !pattern("[.!?]\\s*$", "").pattern_test(a) ||
    !synthesis_review.pattern_test(title) ||
    synthesis_ambiguous.pattern_test(title) ||
    pattern(
      "\\b(?:and (?:a |an )?(?!meta[- ]?analysis|systematic review)(?:trial|cohort|study|analysis|clinical|experiment|evaluation|primary|randomi[sz]ed)|with (?:a |an )?(?:trial|study)|pilot|experience|data from|(?:trial|analysis|study|experiment) (?:with|and|plus|followed by)|and (?:a |an )?(?:controlled|double|observational|new|prospective|retrospective)|original (?:study|investigation))\\b",
      "i",
    ).pattern_test(title) {
    return list([])
  }
  let meta = record
    .field("keywords")
    .to_list()
    .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
    .concat(
      record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
    )
    .join(text("\n"))
  if synthesis_veto.pattern_test(list([title, a, meta]).join(text("\n"))) ||
    pattern(
      "\\b(?:clinical trial|comparative study|randomi[sz]ed controlled trial|observational study)\\b",
      "i",
    ).pattern_test(meta) {
    return list([])
  }
  let sections = record
    .field("abstractSections")
    .fallback(fn() { list([]) })
    .to_list()
    .concat(
      ports
      .assemble_abstract(
        list([object([("text", a), ("map", list([])), ("field", object([]))])]),
      )
      .field("abstractSections")
      .to_list(),
    )
  let mut method_ = missing()
  for
    m in a
    .match_all(
      pattern(
        "(?:^|(?<=[.!?])\\s+)([^.!?\\s](?:[^.!?]|\\.(?=\\d)){1,650}\\.)(?=\\s|$)",
        "g",
      ),
    )
    .items() {
    let text_ = m.at_index(1)
    let start = m.field("index") +
      m.at_index(0).field("length") -
      text_.field("length")
    let categories = sections
      .select(fn(s, _) {
        s.field("start").lt(start + text_.field("length")) &&
        s.field("end").gt(start)
      })
      .each(fn(s, _) { s.field("category") })
    if synthesis_ambiguous.pattern_test(text_) ||
      categories.any(fn(x, _) {
        !list([text("Unstructured"), text("Methods"), text("Results")]).includes(
          x,
        )
      }) {
      continue
    }
    let span = list([text("abstract"), text_, start])
    let prose = flag(categories.all(fn(x, _) { x == text("Unstructured") }))
    if !categories.includes(text("Results")) &&
      !pattern("^results?\\b", "i").pattern_test(text_) &&
      synthesis_search.pattern_test(text_) &&
      new_set(
        text_
        .match_text(synthesis_databases)
        .fallback(fn() { list([]) })
        .each(fn(x, _) { x.lower() }),
      )
      .field("size")
      .gte(num(2)) &&
      (
        categories.includes(text("Methods")) ||
        (prose.truth() && synthesis_prose_method.pattern_test(text_)) ||
        pattern(
          "^(?:methods?|data sources?|search strategy|we|a systematic search|a literature search)\\b",
          "i",
        ).pattern_test(text_)
      ) {
      method_ = span
    } else if method_.truth() &&
      !categories.includes(text("Methods")) &&
      (
        synthesis_included.pattern_test(text_) ||
        synthesis_completed.pattern_test(text_)
      ) &&
      (
        categories.includes(text("Results")) ||
        (
          prose.truth() &&
          synthesis_completed.pattern_test(text_) &&
          synthesis_prose_result.pattern_test(text_)
        ) ||
        pattern(
          "^(?:results?\\b|findings\\b|we included\\b|this (?:review|meta[- ]?analysis) included\\b)",
          "i",
        ).pattern_test(text_)
      ) {
      return allowed.each(fn(r, _) {
        object([
          ("id", r.field("id")),
          ("field", r.field("field")),
          ("value", text("systematic evidence synthesis")),
          ("proof", list([list([text("title"), title, num(0)]), method_, span])),
        ])
      })
    }
  }
  return list([])
}
