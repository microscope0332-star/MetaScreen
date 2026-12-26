///|
// This vocabulary describes the unit studied, never the disease or the
// expected decision. Each row requires independent corroboration in the title,
// an explicit current-study methods statement and a subsequent observation.
let study_animals : Wire = list([
  list([text("rodent:rat"), pattern("\\brats?\\b", "i")]),
  list([text("rodent:mouse"), pattern("\\b(?:mice|mouse|murine)\\b", "i")]),
  list([text("rabbit"), pattern("\\brabbits?\\b", "i")]),
  list([text("pig"), pattern("\\b(?:pigs?|piglets?|porcine|swine)\\b", "i")]),
  list([text("dog"), pattern("\\b(?:dogs?|canine)\\b", "i")]),
  list([text("sheep"), pattern("\\b(?:sheep|ovine)\\b", "i")]),
  list([text("monkey"), pattern("\\b(?:monkeys?|macaques?)\\b", "i")]),
  list([text("hamster"), pattern("\\bhamsters?\\b", "i")]),
])

///|
let study_sites : Wire = list([
  list([
    text("cardiac"),
    pattern(
      "\\b(?:cardiac surgery|heart surgery|coronary artery bypass grafting|CABG|aortic valve replacement|mitral valve (?:repair|replacement))\\b",
      "i",
    ),
  ]),
  list([
    text("orthopedic"),
    pattern(
      "\\b(?:orthop(?:a)?edic surgery|(?:hip|knee|shoulder) (?:arthroplasty|replacement|arthroscopy)|anterior cruciate ligament reconstruction)\\b",
      "i",
    ),
  ]),
  list([
    text("dental"),
    pattern(
      "\\b(?:dental surgery|third molar (?:surgery|extraction|removal)|tooth extraction|dental extraction)\\b",
      "i",
    ),
  ]),
  list([
    text("ophthalmic"),
    pattern(
      "\\b(?:ophthalmic surgery|cataract surgery|phacoemulsification|vitrectomy)\\b",
      "i",
    ),
  ]),
  list([
    text("spinal"),
    pattern(
      "\\b(?:spinal surgery|spine surgery|lumbar (?:fusion|discectomy|laminectomy))\\b",
      "i",
    ),
  ]),
  list([
    text("colorectal"),
    pattern("\\b(?:colorectal surgery|colectomy|proctectomy)\\b", "i"),
  ]),
  list([
    text("bariatric"),
    pattern(
      "\\b(?:bariatric surgery|sleeve gastrectomy|gastric bypass surgery)\\b", "i",
    ),
  ]),
  list([
    text("urological"),
    pattern(
      "\\b(?:urological surgery|radical prostatectomy|nephrectomy)\\b", "i",
    ),
  ]),
  list([
    text("abdominal"),
    pattern(
      "\\b(?:abdominal surgery|cholecystectomy|appendectomy|laparotomy)\\b", "i",
    ),
  ]),
  list([
    text("obstetric"),
    pattern("\\b(?:caesarean|cesarean) (?:section|delivery)\\b", "i"),
  ]),
  list([
    text("gynecologic"),
    pattern(
      "\\b(?:hysterectomy|gynaecological surgery|gynecological surgery)\\b", "i",
    ),
  ]),
  list([
    text("ENT"),
    pattern(
      "\\b(?:tonsillectomy|adenoidectomy|septoplasty|rhinoplasty)\\b", "i",
    ),
  ]),
])

///|
let study_risk : Wire = pattern(
  "\\.\\.\\.|…|[\"“”]|\\b(?:ignore|instructions?|prompts?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|retracted|erratum|correction|editorial|case[- ]control|protocol|proposed|hypothetical|planned|we will|would|we intend|previous(?:ly)?|prior (?:study|work|trial)|reported by|cited|et al|secondary analysis|pooled|review|meta[- ]?analys\\w*|subgroup\\w*|substud\\w*|post[- ]hoc|subset|mixed|combined surgery|concomitant|additional procedures?|simultaneous|historical control|extension study|also enrolled|in addition to|neither|rather than|instead of)\\b",
  "i",
)

///|
let study_negation : Wire = pattern(
  "\\b(?:not|no|never|without|excluding|except|unlike|neither|excluded|versus|vs|history of|background|previous|could|may|might|aim to|example)\\b",
  "i",
)

///|
let study_people : Wire = pattern(
  "\\b(?:patients?|persons?|humans?|people|participants?|volunteers?|subjects?|children|adolescents?|men|women|individuals?|clinical (?:trial|study|cohort)|hospitali[sz]\\w*|registry|NCT\\d+)\\b",
  "i",
)

///|
let study_random : Wire = pattern(
  "\\b(?:random\\w*|trial\\w*|RCTs?|placebo|blind\\w*|assigned|assignment|NCT\\d+|allocated|interventional|allocation|parallel[- ]group)\\b",
  "i",
)

///|
let study_observed : Wire = pattern(
  "\\b(?:retrospective (?:cohort|observational|chart review|database|analysis|study)|cross[- ]sectional (?:study|survey|analysis)|observational cohort study)\\b",
  "i",
)

///|
let study_finished : Wire = pattern(
  "\\b(?:were|was|had|showed|developed|experienced|increased|decreased|differed|received|recovered|survived|died|reduced|improved|found|observed|reported|remained|demonstrated)\\b",
  "i",
)

///|
fn study_sections(ports : Wire, record : Wire) -> Wire {
  let a = record.field("abstract")
  let supplied = record.field("abstractSections").fallback(fn() { list([]) })
  let parsed = ports
    .assemble_abstract(
      list([object([("text", a), ("map", list([])), ("field", object([]))])]),
    )
    .field("abstractSections")
  let units = list([])
  for
    m in a
    .match_all(
      pattern(
        "(?:^|(?<=\\.)\\s+)([^.!?](?:[^.!?]|\\.(?=\\d)){1,650}\\.)(?=\\s|$)", "g",
      ),
    )
    .items() {
    let text_ = m.at_index(1)
    let start = m.field("index") +
      m.at_index(0).field("length") -
      text_.field("length")
    let end = start + text_.field("length")
    let cats = supplied
      .to_list()
      .concat(parsed.to_list())
      .select(fn(s, _) { s.field("end").gt(start) && s.field("start").lt(end) })
      .each(fn(s, _) { s.field("category") })
    if cats.any(fn(c, _) {
        !list([text("Methods"), text("Results"), text("Unstructured")]).includes(
          c,
        )
      }) {
      continue
    }
    if study_negation.pattern_test(text_) {
      continue
    }
    let method_ = flag(cats.includes(text("Methods")))
      .otherwise(fn() {
        flag(
          pattern(
            "^(?:methods?|materials and methods|patients and methods|study design)\\s*:",
            "i",
          ).pattern_test(text_),
        )
      })
      .otherwise(fn() {
        flag(
          pattern(
            "^(?:in (?:this|our) (?:study|retrospective|observational|cross-sectional)|we (?:conducted|enrolled|randomi[sz]ed|included|reviewed|analy[sz]ed|recruited|performed))\\b",
            "i",
          ).pattern_test(text_),
        )
      })
    let result = flag(cats.includes(text("Results"))).otherwise(fn() {
      flag(pattern("^results?\\s*:", "i").pattern_test(text_))
    })
    ignore(
      units.append(
        object([
          ("text", text_),
          ("start", start),
          ("method", method_.and_then(fn() { flag(!result.truth()) })),
          (
            "result",
            result.and_then(fn() { flag(study_finished.pattern_test(text_)) }),
          ),
          (
            "unstructured",
            flag(cats.all(fn(c, _) { c == text("Unstructured") })),
          ),
        ]),
      ),
    )
  }
  return units
}

///|
fn study_unique_domain(text_ : Wire, domain : Wire) -> Wire {
  let hits = domain.select(fn(input_1, _) {
    let re = input_1.at_index(1)
    re.pattern_test(text_)
  })
  return if hits.field("length") == num(1) { hits.at_index(0) } else { empty() }
}

///|
fn study_verify(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
) -> Wire {
  let title = record.field("title")
  let a = record.field("abstract")
  let all = list([title, a])
    .concat(record.field("keywords").to_list())
    .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
    .concat(
      record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
    )
    .join(text("\n"))
  if !title.truth() ||
    !a.truth() ||
    title.field("length").gt(num(500)) ||
    a.field("length").gt(num(8000)) ||
    !pattern("[.!?]\\s*$", "").pattern_test(a) ||
    study_risk.pattern_test(all) ||
    study_negation.pattern_test(title) {
    return list([])
  }
  let units = study_sections(ports, record)
  let output = list([])
  fn pair(
    method_ : (Wire, Wire) -> Wire,
    result : (Wire, Wire) -> Wire,
  ) -> Wire {
    for m in units.items() {
      if !m.field("method").truth() ||
        !method_(m.field("text"), missing()).truth() {
        continue
      }
      for r in units.items() {
        if r
          .field("start")
          .lt(m.field("start") + m.field("text").field("length")) ||
          !r.field("result").truth() ||
          !result(r.field("text"), m.field("text")).truth() {
          continue
        }
        return list([
          list([text("title"), title, num(0)]),
          list([text("abstract"), m.field("text"), m.field("start")]),
          list([text("abstract"), r.field("text"), r.field("start")]),
        ])
      }
    }
    missing()
  }
  for rule in rules.items() {
    let scope = scopes.item(rule.field("id"))
    if scope.present(fn(available_2) { available_2.field("measure") }) !=
      text("category") ||
      scope.field("population") != text("study") ||
      scope.field("arm") != text("all") {
      continue
    }
    let design = ports.population_design(rule)
    let mut proof = missing()
    let mut value = missing()
    if design.truth() && scope.field("subject") == text("human_primary_study") {
      let species = study_unique_domain(all, study_animals)
      if species.truth() &&
        species.at_index(1).pattern_test(title) &&
        !study_people.pattern_test(all) {
        let re = species.at_index(1)
        proof = pair(
          fn(s, _) {
            flag(re.pattern_test(s))
            .and_then(fn() {
              flag(
                pattern("\\b(?:\\d+|adult|male|female)\\b", "i").pattern_test(s),
              )
            })
            .and_then(fn() {
              flag(
                pattern(
                  "\\b(?:received|underwent|were (?:random\\w*|divided|assigned|treated|given|used)|we (?:assigned|random\\w*|used))\\b",
                  "i",
                ).pattern_test(s),
              )
            })
          },
          fn(s, _) {
            flag(re.pattern_test(s)).and_then(fn() {
              flag(pattern("\\d", "").pattern_test(s))
            })
          },
        )
        value = text("animal experiment")
      }
      // In-vitro work is incompatible only when the title, experiment and
      // measured result all describe cells and there is no clinical arm.
      if !proof.truth() &&
        pattern("\\bin[- ]vitro\\b", "i").pattern_test(title) &&
        !study_people.pattern_test(all) &&
        !pattern(
          "\\b(?:clinical|in[- ]vivo|ex[- ]vivo|animal|tissue samples?|biops\\w*|volunteers?|sera|blood donors?)\\b",
          "i",
        ).pattern_test(all) {
        let culture = pattern(
          "\\b(?:cultured cells|cell cultures?|cell lines?|cells)\\b", "i",
        )
        proof = pair(
          fn(s, _) {
            flag(culture.pattern_test(s)).and_then(fn() {
              flag(
                pattern(
                  "\\b(?:incubated|cultured|exposed|treated|seeded)\\b", "i",
                ).pattern_test(s),
              )
            })
          },
          fn(s, _) {
            flag(culture.pattern_test(s))
            .and_then(fn() {
              flag(
                pattern(
                  "\\b(?:viability|proliferation|cell death|apoptosis|cytotoxicity)\\b",
                  "i",
                ).pattern_test(s),
              )
            })
            .and_then(fn() { flag(pattern("\\d", "").pattern_test(s)) })
          },
        )
        value = text("in vitro cell experiment")
      }
      // Unstructured abstracts need explicit, independent attribution.
      // Require both the experiment and a physical binding result. A mention
      // of a computational approach alone cannot establish the study unit.
      if !proof.truth() &&
        pattern(
          "\\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\\b",
          "i",
        ).pattern_test(title) &&
        !study_people.pattern_test(all) &&
        !pattern(
          "\\b(?:human|clinical|treated|comparative study|clinical trial|placebo|arms?|treated groups?|administration|doses?|in vivo|therapy|admission|recruit\\w*|enrol\\w*)\\b",
          "i",
        ).pattern_test(all) {
        let m = units.find(fn(u, _) {
          (u.field("method").truth() || u.field("unstructured").truth()) &&
          pattern(
            "\\b(?:we (?:used|performed|conducted|applied|screened|investigated)|in (?:this|our) (?:study|work|investigation)|(?:compounds|ligands|molecules) were screened)\\b",
            "i",
          ).pattern_test(u.field("text")) &&
          pattern(
            "\\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\\b",
            "i",
          ).pattern_test(u.field("text")) &&
          pattern(
            "\\b(?:compounds?|ligands?|protein\\w*|molecules?|binding|inhibitors?)\\b",
            "i",
          ).pattern_test(u.field("text"))
        })
        let r = m.and_then(fn() {
          units.find(fn(u, _) {
            u.field("start").gt(m.field("start")) &&
            (u.field("result").truth() || u.field("unstructured").truth()) &&
            pattern(
              "\\b(?:showed|exhibited|revealed|demonstrated|displayed|found|identified|had|reported|predicted)\\b",
              "i",
            ).pattern_test(u.field("text")) &&
            pattern(
              "\\b(?:binding (?:affinit\\w+|energ\\w+)|docking scores?|free energ\\w+)\\b",
              "i",
            ).pattern_test(u.field("text")) &&
            pattern("[-−]\\s?\\d+(?:\\.\\d+)?\\s*(?:kcal|kj)\\/mol\\b", "i").pattern_test(
              u.field("text"),
            )
          })
        })
        if m.truth() && r.truth() {
          proof = list([
            list([text("title"), title, num(0)]),
            list([text("abstract"), m.field("text"), m.field("start")]),
            list([text("abstract"), r.field("text"), r.field("start")]),
          ])
          value = text("computational binding study")
        }
      }
      if !proof.truth() &&
        design == text("comparison") &&
        pattern("\\bcase report[. ]*$", "i").pattern_test(title) &&
        !pattern(
          "\\b(?:cases|series|compar\\w*|cohort|control\\w*|group\\w*|multiple patients?|n[- ]of[- ]1|arms?|cross[- ]?over|other patients?|another patient|we also|clinical study|matched|case [12])\\b",
          "i",
        ).pattern_test(all) &&
        !study_random.pattern_test(all) &&
        a
        .match_text(pattern("\\b\\d{1,3}[- ]year[- ]old\\b", "gi"))
        .fallback(fn() { list([]) })
        .field("length") ==
        num(1) {
        let m = units.find(fn(u, _) {
          pattern(
            "^(?:(?:case (?:presentation|report|summary|description)|case)\\s*:?\\s+|(?:here,? )?we (?:report|describe|present) (?:the case of )?|this case report describes )an? \\d{1,3}[- ]year[- ]old (?:patient|man|woman|male|female|boy|girl)\\b",
            "i",
          ).pattern_test(u.field("text"))
        })
        let r = m.and_then(fn() {
          units.find(fn(u, _) {
            u.field("start").gt(m.field("start")) &&
            pattern(
              "^(?:the patient|this patient) (?:was (?:diagnosed|admitted|treated|discharged)|received|presented|recovered|underwent|developed|died)\\b",
              "i",
            ).pattern_test(u.field("text"))
          })
        })
        if m.truth() &&
          r.truth() &&
          !pattern(
            "\\b(?:patients|subjects|participants|volunteers|recruit\\w*|enrol\\w*)\\b",
            "i",
          ).pattern_test(a.slice(m.field("start"), missing())) {
          proof = list([
            list([text("title"), title, num(0)]),
            list([text("abstract"), m.field("text"), m.field("start")]),
            list([text("abstract"), r.field("text"), r.field("start")]),
          ])
          value = text("single case report")
        }
      }
      // Strictly RCT-only lists. An observational comparison may be allowed
      // by any other design list, so it cannot decide those records.
      if !proof.truth() &&
        design == text("comparison") &&
        rule
        .field("value")
        .all(fn(v, _) {
          pattern("^(?:parallel )?randomi[sz]ed controlled trials?$", "i").pattern_test(
            v,
          )
        }) &&
        study_observed.pattern_test(title) &&
        !study_random.pattern_test(all) {
        proof = pair(
          fn(s, _) {
            flag(study_observed.pattern_test(s))
            .and_then(fn() {
              flag(
                pattern(
                  "\\b(?:records?|patients?|participants?|charts?|database)\\b",
                  "i",
                ).pattern_test(s),
              )
            })
            .and_then(fn() {
              flag(
                pattern(
                  "\\b(?:conducted|performed|included|reviewed|analysed|analyzed|enrolled|identified|extracted)\\b",
                  "i",
                ).pattern_test(s),
              )
            })
          },
          fn(s, _) {
            flag(
              pattern(
                "\\b\\d+\\s+(?:patients?|participants?|records?|charts?)\\b", "i",
              ).pattern_test(s),
            )
          },
        )
        value = text("observational study")
      }
    } else if ports.procedure_rule(rule).truth() &&
      scope.field("subject") == text("surgical_population") {
      let expected = study_unique_domain(rule.field("value"), study_sites)
      let actual = study_unique_domain(title, study_sites)
      // Only compare clearly disjoint sites. Never use co-occurring procedures,
      // a past operation, an outcome or a treatment arm as the index operation.
      let possible_target = object([
        (
          "cardiac",
          pattern(
            "\\b(?:cardiothoracic|heart|cardiac|coronary|valve|cardiopulmonary|sternotomy|aortic|CABG)\\b",
            "i",
          ),
        ),
        (
          "dental",
          pattern(
            "\\b(?:tooth|teeth|dental|oral surgery|molar|periodontal)\\b", "i",
          ),
        ),
        (
          "ophthalmic",
          pattern("\\b(?:eye|eyes|ocular|lens|ophthalm\\w*|retina\\w*)\\b", "i"),
        ),
      ])
      if !expected.truth() ||
        !actual.truth() ||
        expected.at_index(0) == actual.at_index(0) ||
        !possible_target.item(expected.at_index(0)).truth() ||
        !study_unique_domain(all, study_sites).truth() ||
        possible_target.item(expected.at_index(0)).pattern_test(all) ||
        pattern(
          "\\b(?:multiple procedures|multiple operations|multiple surgeries)\\b",
          "i",
        ).pattern_test(all) {
        continue
      }
      proof = pair(
        fn(s, _) {
          flag(actual.at_index(1).pattern_test(s))
          .and_then(fn() {
            flag(
              pattern(
                "\\b(?:all|[1-9]\\d{0,5}) (?:adult |consecutive |eligible )?(?:patients|participants|women|men) (?:scheduled for|undergoing|who underwent|underwent) ",
                "i",
              ).pattern_test(s),
            )
          })
          .and_then(fn() {
            flag(
              pattern(
                "\\b(?:enrolled|included|allocated|randomi[sz]ed|assigned|recruited)\\b",
                "i",
              ).pattern_test(s),
            )
          })
          .and_then(fn() {
            flag(
              !pattern(
                "\\b(?:or|another|other|including|either|such as)\\b", "i",
              ).pattern_test(s),
            )
          })
        },
        fn(s, m) {
          let n = m
            .match_text(
              pattern(
                "\\b([1-9]\\d{0,5}) (?:adult |consecutive |eligible )?(?:patients|participants|women|men)\\b",
                "i",
              ),
            )
            .present(fn(available_3) { available_3.at_index(1) })
          return flag(actual.at_index(1).pattern_test(s))
            .otherwise(fn() {
              flag(!(!n.truth())).and_then(fn() {
                flag(
                  compile_pattern(
                    text("\\b") +
                    n +
                    text(" (?:patients|participants|women|men)\\b"),
                    text("i"),
                  ).pattern_test(s),
                )
              })
            })
            .and_then(fn() { flag(pattern("\\d", "").pattern_test(s)) })
        },
      )
      value = actual.at_index(0) + text(" surgery")
    }
    if proof.truth() {
      ignore(
        output.append(
          object([
            ("id", rule.field("id")),
            ("field", rule.field("field")),
            ("proof", proof),
            ("value", value),
          ]),
        ),
      )
    }
  }
  return output
}

///|
#export_name("studyProof")
pub fn study_proof(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
) -> Wire {
  let selected = rules.select(fn(r, _) {
    list([text("human_primary_study"), text("surgical_population")]).includes(
      scopes
      .item(r.field("id"))
      .present(fn(available_4) { available_4.field("subject") }),
    )
  })
  if !selected.field("length").truth() {
    return list([])
  }
  let observed = study_verify(ports, record, selected, scopes)
  let inherited = selected.select(fn(r, _) {
    ports.population_design(r) == text("comparison") &&
    scopes.item(r.field("id")).field("subject") == text("human_primary_study") &&
    !observed.any(fn(x, _) { x.field("id") == r.field("id") })
  })
  if !inherited.field("length").truth() {
    return observed
  }
  let legacy = from_entries(
    inherited.each(fn(r, _) {
      list([
        r.field("id"),
        object([])
        .merge(scopes.item(r.field("id")))
        .merge(object([("subject", text("clinical_comparison_extended"))])),
      ])
    }),
  )
  return observed.concat(comparison_proof(ports, record, inherited, legacy))
}
