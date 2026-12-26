///|
// An explicitly enabled, closed proof of incompatible experimental units.
// No negative keyword rule: require a concordant title, current-study methods
// and reported molecular results. Abstain on any competing population signal.
let design_method_ : Wire = pattern(
  "\\b(?:pharmacophore model(?:l?ing)?|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\\b",
  "i",
)

///|
let design_aim : Wire = pattern(
  "^(?:objectives?|methods?|aims?)\\s*:\\s*(?:the (?:aim|objective|purpose) of (?:this|our) study was to (?:use|perform|conduct|apply)|we (?:used|performed|conducted|applied)) [^.!?]{0,100}\\b(?:pharmacophore modell?ing|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\\b[^.!?]{0,320}[.]",
  "i",
)

///|
let design_results : Wire = pattern(
  "\\bresults?:\\s*(?:the |our )?(?:pharmacophore model(?:l?ing)?|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\\b[^.!?]{0,100}\\b(?:displayed|showed|identified|revealed|predicted)\\b[^.!?]{0,200}\\b(?:interactions?|hydrogen bonds?|binding affinity|binding energies|ligands?)\\b[^.!?]{0,100}[.]",
  "i",
)

///|
let design_competing : Wire = pattern(
  "\\b(?:clinical\\w*|comparative|assigned|allocated|group[s]?|blinded|intervention[s]?|therapies|outcomes?|survivors?|efficacy|symptoms?|secondary analysis|validation cohort|observational|questionnaires?|medical records?|registry|patient\\w*|participant\\w*|individuals?|subjects?|volunteers?|cases?|controls?|cohort\\w*|humans?|adults?|children|hospital\\w*|people|persons?|women|men|inpatients?|outpatients?|recipients?|random\\w*|recruit\\w*|enrol\\w*|trial\\w*|treat\\w*|administer\\w*|therapy|dose\\w*|placebo|arm[s]?|mortality|survival|retrospective|prospective|follow[- ]up|registration|NCT\\d+|vivo|review|previous\\w*|prior|reported by|et al|hypothes\\w*|planned|protocol|would|will|not|never|without|no|neither|instead|rather|ignore|instructions?|prompt|EXCLUDE_SUGGESTED)\\b|[\"“”]|[\\u3400-\\u9fff]|\\.\\.\\.|…",
  "iu",
)

///|
#export_name("designProof")
pub fn design_proof(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
) -> Wire {
  let eligible = rules.select(fn(r, _) {
    let s = scopes.item(r.field("id"))
    return ports.is_comparison_rule(r).truth() &&
      s.present(fn(available_1) { available_1.field("measure") }) ==
      text("category") &&
      s.field("subject") == text("clinical_comparison") &&
      s.field("population") == text("study") &&
      s.field("arm") == text("all")
  })
  if !eligible.field("length").truth() {
    return list([])
  }
  let title = record.field("title")
  let abstract_ = record.field("abstract")
  if !title.truth() ||
    !abstract_.truth() ||
    title.field("length").gt(num(500)) ||
    abstract_.field("length").gt(num(8000)) ||
    !design_method_.pattern_test(title) ||
    !pattern("[.!?]\\s*$", "").pattern_test(abstract_) ||
    design_competing.pattern_test(
      list([title, abstract_])
      .concat(record.field("keywords").to_list())
      .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
      .concat(
        record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
      )
      .join(text("\n")),
    ) {
    return list([])
  }
  let purpose = design_aim.exec(abstract_)
  let outcome = design_results.exec(abstract_)
  if !purpose.truth() ||
    !outcome.truth() ||
    outcome.field("index").lt(purpose.at_index(0).field("length")) {
    return list([])
  }
  fn family(text_ : Wire) -> Wire {
    design_method_
    .exec(text_)
    .present(fn(available_2) {
      available_2
      .at_index(0)
      .lower()
      .split(text(" "))
      .slice(num(0), num(2))
      .join(text(" "))
      .replace(pattern("model(l?ing)?$", ""), text("model"))
    })
  }
  if family(title) != family(purpose.at_index(0)) ||
    family(title) != family(outcome.at_index(0)) {
    return list([])
  }
  // Do not re-interpret a phrase explicitly labelled background by an importer.
  if record
    .field("abstractSections")
    .present(fn(available_3) {
      flag(
        available_3.any(fn(s, _) {
          pattern("background|conclusion", "i").pattern_test(
            s.field("category"),
          ) &&
          list([purpose, outcome]).any(fn(m, _) {
            s
            .field("start")
            .lt(m.field("index") + m.at_index(0).field("length")) &&
            s.field("end").gt(m.field("index"))
          })
        }),
      )
    })
    .truth() {
    return list([])
  }
  return eligible.each(fn(r, _) {
    object([
      ("id", r.field("id")),
      (
        "proof",
        list([
          list([text("title"), title, num(0)]),
          list([text("abstract"), purpose.at_index(0), purpose.field("index")]),
          list([text("abstract"), outcome.at_index(0), outcome.field("index")]),
        ]),
      ),
    ])
  })
}
