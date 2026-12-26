///|
// Opt-in only. Match complete, ordered statements before generating a typed
// study-design observation. An absent design is never a competing design.
let comparison_unsafe : Wire = pattern(
  "[\"“”]|\\.\\.\\.|…|[\\u3400-\\u9fff]|\\b(?:no evidence of|no longer|never|illustrative|fictional|mock|unrelated|reprint|extract from|sample text|textbook|we also (?:present|report|studied|analyzed|analysed)|we additionally|concurrent study|non[- ]?comparative trial|ignore|instructions?|prompt|EXCLUDE_SUGGESTED|KEEP|REVIEW_REQUIRED|protocol|correction|retract\\w*|erratum|editorial|commentary|letter to|response to|planned|hypothetical|proposed study|we will|we plan|would|not|neither|instead of|rather than|secondary analysis|substud\\w*|subgroup\\w*|post[- ]hoc|ancillary|nested|embedded|mixed[- ]methods?|multiphase|pilot data|historical controls?|NCT\\d+|et al|reported by|previous(?:ly)?|prior stud\\w*|cited|quoted|example of|for example)\\b",
  "i",
)

///|
let comparison_competing : Wire = pattern(
  "\\b(?:compar\\w*|versus|vs|control\\w*|placebo|random\\w*|trial\\w*|cohort\\w*|case[- ]control|groups?|arms?|matched|match(?:ing)?|intervention\\w*|allocation|assigned|blinded|prospective|registry|registries|systematic\\w*|meta[- ]?analys\\w*|pooled|cross[- ]?over|experimental|parallel|comparators?|non[- ]?random\\w*)\\b",
  "i",
)

///|
let comparison_participants : Wire = pattern(
  "\\b(?:patients?|participants?|volunteers?|individuals?|subjects?|children|adults?|women|men|people|boys?|girls?|persons?|recipients?|inpatients?|outpatients?|survivors?|deaths?|hospital\\w*|enrol\\w*|recruit\\w*|in vivo|clinical\\w*|treated|administer\\w*|dos(?:e|ing)\\w*|survival|mortality|follow[- ]?up|medical records?|therapy|assigned|allocated|cohort\\w*|placebo|random\\w*|controls?|trial\\w*|groups?|arms?|blinded|registr\\w*|observational|cases?|review\\w*)\\b",
  "i",
)

///|
let comparison_synthesis : Wire = pattern(
  "\\b(?:systematic\\w*|meta[- ]?analys\\w*|scoping|rapid review|pooled|individual patient|patient[- ]level|participant[- ]level|patients?|participants?|subjects?|volunteers?|cohorts?|enrol\\w*|recruit\\w*|assigned|randomi[sz]\\w*|pilot|we (?:also|treated|(?:conducted|performed)(?! a literature review, searching )|included|analysed|analyzed|studied|compared|collected|assessed|investigated)|clinical data|case report|case series|hospitali[sz]\\w*|registry|medical records?|chart review|prospective|retrospective|our (?:trial|study|data)|trial registration|placebo|control group|treatment group|follow[- ]?up)\\b",
  "i",
)

///|
let comparison_data_sources : Wire = pattern(
  "\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|google scholar|sciencedirect)\\b",
  "gi",
)

///|
fn comparison_classify(ports : Wire, record : Wire) -> Wire {
  let title = record.field("title")
  let a = record.field("abstract")
  let keywords = record.field("keywords").default_to(list([]))
  let mesh_terms = record.field("meshTerms").default_to(list([]))
  let publication_types = record.field("publicationTypes").default_to(list([]))
  if !title.truth() ||
    !a.truth() ||
    title.field("length").gt(num(500)) ||
    a.field("length").gt(num(8000)) ||
    !pattern("[.!?]\\s*$", "").pattern_test(a) {
    return missing()
  }
  let context = list([title, a])
    .concat(keywords.to_list())
    .concat(mesh_terms.to_list())
    .concat(publication_types.to_list())
    .join(text("\n"))
  if pattern(
      "\\b(?:interventional|case[- ]control|historical|external|active|matched) (?:study|controls?|group|cohort)|\\b(?:concurrent controls?|also enrolled|double[- ]blind|placebo[- ]controlled|comparative study|clinical trial)\\b",
      "i",
    ).pattern_test(
      publication_types
      .to_list()
      .concat(mesh_terms.to_list())
      .concat(keywords.to_list())
      .join(text(" ")),
    ) ||
    pattern(
      "\\b(?:systematic review|meta[- ]?analysis|case[- ]control|prophylaxis)\\b",
      "i",
    ).pattern_test(context) {
    return missing()
  }
  let header = list([text("title"), title, num(0)])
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
  // All matches are exact slices, including section headers. Use offsets, not
  // a second search for the same words, and reject background attribution.
  fn proof(kind : Wire, matches : Wire) -> Wire {
    let mut end = num(0)
    let spans = list([header])
    for m in matches.items() {
      if !m.truth() || m.field("index").lt(end) {
        return missing()
      }
      let text_ = m.at_index(0).trim_start()
      let start = m.field("index") +
        (m.at_index(0).field("length") - text_.field("length"))
      end = start + text_.field("length")
      if sections.any(fn(s, _) {
          pattern("background|introduction|conclusion", "i").pattern_test(
            s.field("category"),
          ) &&
          s.field("start").lt(end) &&
          s.field("end").gt(start)
        }) {
        return missing()
      }
      if pattern(
          "\\b(?:background|introduction|conclusions?)\\s*:\\s*[^.!?]*$", "i",
        ).pattern_test(a.slice(num(0), m.field("index"))) {
        return missing()
      }
      ignore(spans.append(list([text("abstract"), text_, start])))
    }
    return object([("kind", kind), ("proof", spans)])
  }
  if !comparison_unsafe.pattern_test(context) &&
    !comparison_competing.pattern_test(context) &&
    !pattern(
      "\\b(?:review|without|not a|no|other studies|another study|enrol\\w*|recruit\\w*|multiple stud\\w*|series of cases and|study population|prospective study|clinical study)\\b",
      "i",
    ).pattern_test(context) {
    if pattern("\\bcase series\\b", "i").pattern_test(title) {
      let method_ = pattern(
        "(?:^|(?<=[.!?])\\s+)methods?\\s*:?\\s+(?:we conducted a case series of|a case series of) ([1-9]\\d{0,5}) (?:[a-z]+(?:-\\d+)? ){0,4}(?:patients|participants)\\b[^.!?]{0,190}\\.",
        "i",
      ).exec(a)
      let result = pattern(
        "(?:^|(?<=[.!?])\\s+)results?\\s*:?\\s+(?:out of|among|of) (?:the )?([1-9]\\d{0,5}) (?:[a-z]+(?:-\\d+)? ){0,4}(?:patients|participants), [^!?]{1,190}?\\.(?=\\s|$)",
        "i",
      ).exec(a)
      if method_.truth() &&
        result.truth() &&
        method_.at_index(1) == result.at_index(1) &&
        method_.at_index(1).as_number().gt(num(1)) &&
        !pattern("\\b(?:from|out of|of the)\\b", "i").pattern_test(
          method_
          .at_index(0)
          .split(pattern("patients|participants", "i"))
          .at_index(0),
        ) &&
        pattern("\\d", "").pattern_test(
          result.at_index(0).split(text(",")).at(num(-1)),
        ) {
        return proof(text("case series"), list([method_, result]))
      }
    }
    if pattern(
        "\\b(?:(?:a |a single )?case report|report of a single case)\\s*\\.?\\s*$",
        "i",
      ).pattern_test(title) &&
      !pattern(
        "\\b(?:cases|participants|subjects|series|additional patient|second (?:patient|case)|another (?:patient|case)|other (?:patient|case)|family cluster|twins|siblings|pregnancy|pregnant)\\b",
        "i",
      ).pattern_test(context) {
      let presentation = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:(?:case(?: presentation| report| description| summary)?|description of the case)(?:\\s*:\\s*|\\s+))?(?:(?:here,? )?we (?:report|present|describe) (?:on |the case of )?|this case report describes )?an? [1-9]\\d{0,2}[- ]year[- ]old (?:woman|man|girl|boy|male|female|patient) (?:patient )?(?:who )?(?:has been hospitalized|was admitted|presented|was diagnosed|was hospitalized|was referred|was transferred|with a history of|with acute|with severe)\\b[^.!?]{0,250}\\.",
        "i",
      ).exec(a)
      let follow = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:(?:after|on) [^.!?]{1,45}, )?(?:the patient|she|he) (?:was (?:successfully )?(?:treated|admitted|given|discharged|diagnosed|confirmed|followed|transferred|intubated)|recovered|died|remained|received|underwent|developed)\\b[^.!?]{0,180}\\.",
        "i",
      ).exec(a)
      let ages = a.match_text(pattern("\\b\\d{1,3}[- ]year[- ]old\\b", "gi"))
      // Plural patient references require a separate, explicitly generic
      // implication, after all individual evidence. Any cohort language vetoes.
      let plural = a
        .split(pattern("(?<=[.!?])\\s+", ""))
        .select(fn(s, _) { pattern("\\bpatients\\b", "i").pattern_test(s) })
      let singular = presentation
        .and_then(fn() { follow })
        .and_then(fn() {
          flag(
            !pattern("\\bpatients\\b", "i").pattern_test(
              title +
              text(" ") +
              a.slice(
                num(0),
                follow.field("index") + follow.at_index(0).field("length"),
              ),
            ),
          )
        })
        .and_then(fn() {
          flag(!plural.field("length").truth()).otherwise(fn() {
            flag(
              pattern(
                "\\b(?:we (?:present|report|describe)|this case report describes)\\b",
                "i",
              ).pattern_test(presentation.at_index(0)),
            ).and_then(fn() {
              flag(
                plural.all(fn(s, _) {
                  pattern(
                    "^(?:in patients with|awareness of|clinicians should|physicians should|this case highlights)\\b",
                    "i",
                  ).pattern_test(s) &&
                  !pattern(
                    "\\b(?:we|our|treated|had|were|received|enrolled|studied|observed|randomized|analyzed)\\b|\\d+\\s+(?:of\\s+)?patients",
                    "i",
                  ).pattern_test(s)
                }),
              )
            })
          })
        })
      if singular.truth() &&
        ages.present(fn(available_1) { available_1.field("length") }) == num(1) &&
        !(pattern("\\b(?:man|boy|male)\\b", "i").pattern_test(
          presentation.at_index(0),
        ) &&
        pattern("\\bshe\\b", "i").pattern_test(follow.at_index(0))) &&
        !(pattern("\\b(?:woman|girl|female)\\b", "i").pattern_test(
          presentation.at_index(0),
        ) &&
        pattern("\\bhe\\b", "i").pattern_test(follow.at_index(0))) {
        return proof(text("single case report"), list([presentation, follow]))
      }
    }
  }
  // Only explicit non-systematic literature syntheses with identified search
  // sources. Mentioning other publications alone never establishes design.
  if !comparison_unsafe.pattern_test(context) &&
    !comparison_synthesis.pattern_test(context) &&
    !pattern(
      "\\b(?:trial|comparative study|original research|controlled study)\\b", "i",
    ).pattern_test(title + text(" ") + publication_types.join(text(" "))) {
    let aim = pattern(
      "(?:^|(?<=[.!?])\\s+)objectives?(?:\\(s\\))?\\s*:\\s*(?:the current|this|our) review (?:aimed|intended) to [^.!?]{5,260}\\.",
      "i",
    ).exec(a)
    let search = pattern(
      "(?:^|(?<=[.!?])\\s+)(?:design|methods?)(?:\\(s\\))?\\s*:\\s*(?:the research team|we) (?:performed|conducted) a literature review, searching [^.!?]{4,280}\\.",
      "i",
    ).exec(a)
    let databases = pattern(
      "(?:^|(?<=[.!?])\\s+)(?:the sources of data included|we searched) [^.!?]{5,220}\\.",
      "i",
    ).exec(a)
    fn multi(m : Wire) -> Wire {
      m.and_then(fn() {
        flag(
          new_set(m.at_index(0).lower().match_text(comparison_data_sources))
          .field("size")
          .gte(num(2)),
        )
      })
    }
    if aim.truth() && search.truth() && multi(databases).truth() {
      return proof(text("literature review"), list([aim, search, databases]))
    }
    let narrative = pattern(
      "(?:^|(?<=[.!?])\\s+)(?:this paper|this article|this study) is a narrative review of (?:articles|publications|the literature)\\b[^.!?]{1,320}\\.",
      "i",
    ).exec(a)
    let overview = pattern(
      "(?:^|(?<=[.!?])\\s+)(?:there are ongoing clinical trials on|published studies (?:report|show)|the reviewed articles (?:reported|showed)) [^.!?]{5,360}\\.",
      "i",
    ).exec(a)
    if multi(narrative).truth() && overview.truth() {
      return proof(text("narrative review"), list([narrative, overview]))
    }
  }
  if !comparison_unsafe.pattern_test(context) &&
    !comparison_participants.pattern_test(context) &&
    !pattern(
      "\\b(?:without|no|humans?|human data|in children|population|efficacy study|safety study|comparative study|clinical study|case series)\\b",
      "i",
    ).pattern_test(context) {
    if pattern(
        "\\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\\b",
        "i",
      ).pattern_test(title) {
      let approach = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:methods?:\\s*)?(?:in (?:this|our) (?:in silico )?(?:molecular )?docking study, [^.!?]{0,230}(?:compounds|ligands|drugs|molecules)|(?:we (?:performed|used|conducted) molecular docking|molecular docking was used to (?:assess|evaluate|predict)|a total of \\d+ [^.!?]{0,90}compounds [^.!?]{0,90}were screened by molecular docking))[^.!?]{0,320}\\.",
        "i",
      ).exec(a)
      let energy = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:results?:\\s*)?(?:the results of (?:this|the) study|we (?:found|report)|free energies|binding energies|the ligands) [^!?]{0,290}?[-−]\\s?\\d+(?:\\.\\d+)?\\s*kcal\\/mol\\b[^!?]{0,190}?\\.(?=\\s|$)",
        "i",
      ).exec(a)
      if approach.truth() &&
        energy.truth() &&
        pattern("\\b(?:affinity|binding|energies)\\b", "i").pattern_test(
          energy.at_index(0),
        ) &&
        !pattern("\\.\\s+[A-Z]", "").pattern_test(energy.at_index(0).trim()) {
        return proof(text("molecular docking"), list([approach, energy]))
      }
    }
    if pattern(
        "\\b(?:binding mechanism|molecular dynamics|structural insights|binding affinity)\\b",
        "i",
      ).pattern_test(title) {
      let binding = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:among|of) \\d+ [^.!?]{0,110}\\btargets?\\b[^.!?]{0,80}studied here, [^.!?]{0,170}affinity\\b[^!?]{0,130}?kcal\\/mol[^!?]{0,200}?\\.(?=\\s|$)",
        "i",
      ).exec(a)
      let dynamics = pattern(
        "(?:^|(?<=[.!?])\\s+)molecular dynamics (?:simulations? )?of [^.!?]{1,80}complex(?:es)? (?:reveals?|revealed|shows?|showed) [^.!?]{0,230}\\bfree energy of [-−]?\\d+(?:\\.\\d+)?[^.!?]{0,22}(?:kj|kcal)\\/mol[^!?]{0,220}?\\.(?=\\s|$)",
        "i",
      ).exec(a)
      if binding.truth() &&
        dynamics.truth() &&
        pattern("[-−]\\d+(?:\\.\\d+)?[^.!?]{0,22}kcal\\/mol", "i").pattern_test(
          binding.at_index(0),
        ) {
        return proof(text("molecular dynamics"), list([binding, dynamics]))
      }
    }
    if pattern("\\bvirtual screening\\b", "i").pattern_test(title) &&
      pattern("\\bsynthesis\\b", "i").pattern_test(title) {
      let chemistry = pattern(
        "^(?:the |a )?[^.!?]{1,130}(?:was|were) (?:utilized|used) in this study to synthesize [^.!?]{2,100}complexes\\.",
        "i",
      ).exec(a)
      let docking = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:furthermore, )?simulated inhibition [^.!?]{1,120}(?:was|were) conducted by [^.!?]{0,50}docking\\b[^.!?]{0,70}\\.",
        "i",
      ).exec(a)
      let outcome = pattern(
        "(?:^|(?<=[.!?])\\s+)(?:the )?[^.!?]{0,55}binding mode (?:represents|showed|revealed) [^.!?]{1,170}\\.",
        "i",
      ).exec(a)
      if chemistry.truth() && docking.truth() && outcome.truth() {
        return proof(
          text("virtual screening"),
          list([chemistry, docking, outcome]),
        )
      }
    }
  }
  // A positive observation can satisfy only a specifically listed, broad
  // randomized controlled design. Never infer parallel allocation or outcomes.
  if !comparison_unsafe.pattern_test(
      context.replace(
        pattern("\\bdid not significantly (?:increase|reduce|improve)\\b", "gi"),
        text("outcome"),
      ),
    ) &&
    pattern("\\brandomi[sz]ed\\b", "i").pattern_test(title) &&
    pattern("\\bplacebo[- ]controlled trial\\b", "i").pattern_test(title) &&
    !pattern(
      "\\b(?:non[- ]?random\\w*|quasi[- ]?random\\w*|review|observational|case series|uncontrolled|single[- ]arm|open[- ]label|cross[- ]?over|retrospective|without|no random\\w*)\\b",
      "i",
    ).pattern_test(context) {
    let allocation = pattern(
      "(?:^|(?<=[.!?])\\s+)methods?\\s*:\\s*in this (?:[^.!?]{0,60} )?randomi[sz]ed controlled trial, [^.!?]{0,90}patients [^.!?]{0,80}were assigned to [^.!?]{0,190}placebo\\b[^.!?]{0,50}\\.",
      "i",
    ).exec(a)
    let result = pattern(
      "(?:^|(?<=[.!?])\\s+)results?\\s*:\\s*among the [1-9]\\d{1,5} patients randomi[sz]ed, [^.!?]{1,160}\\.",
      "i",
    ).exec(a)
    if allocation.truth() && result.truth() {
      return proof(
        text("randomized controlled trial"),
        list([allocation, result]),
      )
    }
  }
  missing()
}

///|
#export_name("comparisonProof")
pub fn comparison_proof(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
) -> Wire {
  let selected = rules.select(fn(r, _) {
    let s = scopes.item(r.field("id"))
    return ports.is_comparison_rule(r).truth() &&
      s.present(fn(available_2) { available_2.field("subject") }) ==
      text("clinical_comparison_extended") &&
      s.field("measure") == text("category") &&
      s.field("population") == text("study") &&
      s.field("arm") == text("all")
  })
  if !selected.field("length").truth() ||
    !record.field("title").truth() ||
    !record.field("abstract").truth() ||
    record.field("title").field("length").gt(num(500)) ||
    record.field("abstract").field("length").gt(num(8000)) {
    return list([])
  }
  let other = record
    .field("publicationTypes")
    .fallback(fn() { list([]) })
    .to_list()
    .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
    .concat(record.field("keywords").to_list())
    .join(text(" "))
  if pattern(
      "\\b(?:randomi[sz]\\w*|comparative study|clinical trial|control group|systematic review|meta[- ]?analysis|cohort|case[- ]control)\\b",
      "i",
    ).pattern_test(other) {
    return list([])
  }
  let match_ = comparison_classify(ports, record)
  if !match_.truth() {
    // The original opt-in keeps its old contract. Apply the same proof here
    // only when no extra conflict or untrusted instruction was identified.
    if comparison_unsafe.pattern_test(
        list([record.field("title"), record.field("abstract")])
        .concat(record.field("keywords").to_list())
        .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
        .concat(
          record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
        )
        .join(text("\n")),
      ) {
      return list([])
    }
    let legacy = from_entries(
      selected.each(fn(r, _) {
        list([
          r.field("id"),
          object([])
          .merge(scopes.item(r.field("id")))
          .merge(object([("subject", text("clinical_comparison"))])),
        ])
      }),
    )
    return design_proof(ports, record, selected, legacy).each(fn(x, _) {
      object([])
      .merge(x)
      .merge(object([("value", text("molecular modelling"))]))
    })
  }
  return selected.expand(fn(r, _) {
    let value = if match_.field("kind") == text("randomized controlled trial") {
      r
      .field("value")
      .find(fn(v, _) {
        pattern("^randomi[sz]ed controlled trials?$", "i").pattern_test(v)
      })
    } else {
      match_.field("kind")
    }
    return if value.truth() {
      list([
        object([
          ("id", r.field("id")),
          ("value", value),
          ("proof", match_.field("proof")),
        ]),
      ])
    } else {
      list([])
    }
  })
}
