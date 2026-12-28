// A model proposal must match the cited text, clause and label.
// Check the two independent reads before returning an observation.

///|
let abstract_injection : Wire = pattern(
  "ignore (?:all|previous|the|these)|system prompt|instructions? (?:to|for) (?:the )?(?:model|assistant)|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|忽略.{0,12}指令|[\\u200b-\\u200f\\u202a-\\u202e\\uFFFD]",
  "i",
)

///|
let abstract_mixed : Wire = pattern(
  "\\b(?:retracted|erratum|correction|commentary|letter to|editorial|protocol for|study protocol|trial protocol|secondary (?:report|analys\\w*)|subgroup\\w*|post[- ]hoc|ancillary|nested within|embedded|pilot data from|parent trial|companion|substud\\w*|individual (?:patient|participant) data|pooled analysis of (?:patients|participants|data)|mixed methods|we will|we plan to)\\b|二次分析|亚组|方案设计|述评|研究方案|既往研究",
  "i",
)

///|
let abstract_hearsay : Wire = pattern(
  "\\b(?:previously|previous|earlier|prior study|cited|another study|other studies|et al|reported by|in contrast to|as an example|unlike|instead of|rather than|not a|was not|did not|were not|would be|might be|could be|excluded)\\b|\\.{3}|…|[\"“”]|既往|并非|不是|引用|排除",
  "i",
)

///|
let abstract_trial : Wire = pattern(
  "\\b(?:randomi[sz]\\w*|RCTS?|assigned|placebo|cross[- ]?over|double[- ]blind|clinical trial|allocated|NCT\\d+|intervention arm|control group)\\b|随机|安慰剂|分配|双盲",
  "i",
)

///|
let abstract_human : Wire = pattern(
  "\\b(?:patients?|people|humans?|clinical trials?|volunteers?|participants?|subjects?|men|women|children|infants?|adults?|NCT\\d+)\\b|患者|人群|受试者",
  "i",
)

///|
let abstract_enrollment : Wire = pattern(
  "\\b(?:we (?:randomi[sz]ed|assigned|recruited|enrolled|treated|administered|conducted a trial)|our (?:patients|trial|cohort|participants)|(?:patients|participants|subjects) (?:received|were (?:randomi[sz]ed|assigned|enrolled|treated|recruited)))\\b|我院|本院|随机分为",
  "i",
)

///|
let abstract_review : Wire = pattern(
  "\\b(?:reviews?|reviewed|reviewing|meta[- ‐–]?analys\\w+|overview|summari[sz]\\w+|synthesis|synthesi[sz]\\w+)\\b|综述|系统评价|荟萃分析",
  "i",
)

///|
let abstract_design_tests : Wire = object([
  ("retrospective", pattern("\\bretrospectiv\\w*\\b|回顾性", "i")),
  (
    "observational",
    pattern(
      "\\b(?:observational|cohort|cross[- ‐]?sectional|case[- ]control|survey\\w*|registry|registries|questionnaire\\w*|retrospectiv\\w*|medical records|database)\\b|观察性|队列|横断面|问卷|登记数据",
      "i",
    ),
  ),
  (
    "qualitative",
    pattern(
      "\\b(?:qualitative|thematic analysis|interviews?|focus groups?)\\b|定性研究|质性|访谈",
      "i",
    ),
  ),
  (
    "case",
    pattern(
      "\\b(?:case report|we report a case|a case of|year[- ]old (?:man|woman|patient|girl|boy))\\b|个案|病例报告",
      "i",
    ),
  ),
  (
    "single_arm",
    pattern(
      "\\b(?:single[- ]arm|one[- ]arm|uncontrolled|non[- ]randomi[sz]ed)\\b|单臂|无对照",
      "i",
    ),
  ),
  (
    "laboratory",
    pattern(
      "\\b(?:mice|murine|mouse|rabbits?|rats?|cell lines?|in vitro|cultured cells?|piglets?|porcine|hamsters?|macaques?|animal model|dogs?|canine|zebrafish)\\b|小鼠|大鼠|细胞系|体外实验",
      "i",
    ),
  ),
  (
    "diagnostic",
    pattern(
      "\\b(?:diagnostic accuracy|diagnostic performance|sensitivity and specificity|reference standard)\\b|诊断准确性|特异度",
      "i",
    ),
  ),
])

///|
fn abstract_norm(s : Wire) -> Wire {
  s.lower().replace(pattern("[^\\p{L}\\p{N}]", "gu"), text(""))
}

///|
let abstract_intent : Wire = pattern(
  "\\b(?:this (?:study|paper|article)|in this|we (?:investigated|evaluated|examined|conducted|studied|present|report|compared|assigned|enrolled|assessed|recruited)|patients|participants|subjects|underwent|received|randomi[sz]ed|assigned|allocated|treated|undergoing|objective|methods?)\\b|本研究|目的|方法|患者|纳入",
  "i",
)

///|
#export_name("checkAbstractProof")
pub fn check_abstract_proof(
  ports : Wire,
  record : Wire,
  items : Wire,
  lines : Wire,
  p : Wire,
) -> Wire {
  let entry_1 = items.item(p.field("rule") - num(1))
  let r = entry_1.field("r")
  let values = entry_1.field("values")
  let line = lines.item(p.field("line"))
  let s = line.field("text")
  let all = record.field("title") +
    text("\n") +
    record.field("abstract").fallback(fn() { text("") })
  let key = p.field("reason")
  let focus = p.field("quote").trim()
  let target = p.field("target").trim()
  if !s.includes(p.field("quote")) ||
    !r.field("quote").includes(p.field("target")) {
    return text("non_verbatim")
  }
  if abstract_norm(focus).field("length").lt(num(2)) ||
    abstract_norm(target).field("length").lt(num(2)) ||
    abstract_hearsay.pattern_test(s) ||
    abstract_mixed.pattern_test(all) ||
    abstract_injection.pattern_test(all) {
    return text("unsafe_attribution")
  }
  if p.field("line").truth() {
    let sections = record
      .field("abstractSections")
      .fallback(fn() { list([]) })
      .to_list()
      .concat(
        ports
        .assemble_abstract(
          list([
            object([
              ("text", record.field("abstract")),
              ("map", list([])),
              ("field", object([])),
            ]),
          ]),
        )
        .field("abstractSections")
        .to_list(),
      )
    if sections.any(fn(c, _) {
        c.field("start").lt(line.field("start") + s.field("length")) &&
        c.field("end").gt(line.field("start")) &&
        list([text("Background"), text("Conclusion"), text("Conclusions")]).includes(
          c.field("category"),
        )
      }) {
      return text("background")
    }
    if pattern(
        "^(?:introduction|background|discussion|conclusions?)\\s*[:.]", "i",
      ).pattern_test(s) {
      return text("background")
    }
  }
  if r.field("type") == text("exclude") &&
    (
      !values.item(key).truth() ||
      !abstract_norm(values.item(key)).includes(abstract_norm(target))
    ) {
    return text("label_scope")
  }
  if key == text("synthesis") {
    if !abstract_review.pattern_test(focus) ||
      abstract_enrollment.pattern_test(all) ||
      pattern(
        "\\b(?:we (?:reviewed|review) (?:the |our |all )?(?:charts|cases|patients|medical |records|data|institution|database)|medical records|our (?:results|data|cohort)|case notes|patients (?:were treated|underwent|received)|we (?:measured|analysed|analyzed) (?:data|patients))\\b",
        "i",
      ).pattern_test(all) ||
      pattern(
        "\\b(?:we randomi[sz]ed|our trial|were randomi[sz]ed|patients were assigned|review of (?:hospital |medical |patient )?(?:records|charts|cases)|we reviewed (?:\\d+|the charts|medical records))\\b",
        "i",
      ).pattern_test(all) ||
      pattern(
        "\\b(?:case report|case series|chart review|review of records|registry analysis|retrospective review)\\b",
        "i",
      ).pattern_test(all) {
      return text("synthesis_scope")
    }
    if p.field("line").truth() &&
      !pattern(
        "\\b(?:we (?:here |systematically |critically )?(?:review|summari[sz]|present|discuss|conducted|performed|synthesi[sz])|this (?:[\\w-]+ ){0,3}(?:review|article|paper|overview|meta[- ]?analysis)|in (?:the present|this) (?:[\\w-]+ ){0,3}(?:review|article|paper)|the (?:aim|objective|purpose) of (?:this|our|the present)|here,? we|literature (?:was )?(?:searched|reviewed)|systematic review (?:was|of)|(?:trials|studies) were included)\\w*\\b|本(?:文|综述|研究)",
        "i",
      ).pattern_test(s) {
      return text("synthesis_owner")
    }
    if !p.field("line").truth() &&
      !pattern(
        "\\b(?:reviews?|meta[- ‐–]?analys\\w+|overview|evidence synthesis)\\b|综述|荟萃|系统评价",
        "i",
      ).pattern_test(s) {
      return text("synthesis_owner")
    }
    if !p.field("line").truth() &&
      pattern(
        "\\b(?:and (?:a |an )?(?:review|meta)|with (?:a |an )?review|trial and|review of a trial|review protocol|interview)\\b",
        "i",
      ).pattern_test(s) {
      return text("synthesis_owner")
    }
    let v = values.item(key).fallback(fn() { text("") })
    if pattern("systematic|系统", "i").pattern_test(v) &&
      !pattern(
        "systematic (?:literature )?review|系统(?:性)?(?:评价|综述)", "i",
      ).pattern_test(s) {
      return text("narrower_rule")
    }
    if pattern("meta|荟萃", "i").pattern_test(v) &&
      !pattern("meta[- ]?analys|荟萃", "i").pattern_test(s) {
      return text("narrower_rule")
    }
  } else if has_own(abstract_design_tests, key).truth() {
    if !abstract_design_tests.item(key).pattern_test(focus) ||
      !abstract_design_tests.item(key).pattern_test(s) {
      return text("design_anchor")
    }
    if key == text("laboratory") {
      if abstract_human.pattern_test(all) ||
        pattern("\\b(?:owner|veterinarian|humanized)\\w*\\b", "i").pattern_test(
          all,
        ) {
        return text("human_overlap")
      }
    } else if abstract_trial.pattern_test(all) ||
      pattern("\\b(?:trial|randomly|experimental group)\\b", "i").pattern_test(
        all,
      ) {
      return text("trial_overlap")
    }
    if p.field("line").truth() &&
      !abstract_intent.pattern_test(s) &&
      !pattern(
        "\\b(?:this was|we |data were|were obtained|were included|was conducted|were conducted|design|case report|chart review|we retrospectively|was performed|cross.sectional study)\\b|本院|我院",
        "i",
      ).pattern_test(s) {
      return text("study_owner")
    }
    if key == text("case") &&
      !(if p.field("line").truth() {
        flag(
          pattern(
            "\\bwe (?:report|present|describe) (?:the |a |an )?(?:case|[0-9])|\\bcase report\\b|病例报告|个案报告",
            "i",
          ).pattern_test(s),
        )
      } else {
        flag(
          pattern("\\bcase report\\b|病例报告|个案报告", "i").pattern_test(
            s,
          ),
        )
      }).truth() {
      return text("study_owner")
    }
    if key == text("case") &&
      pattern("\\b(?:patients|series|groups?|cases|cohort)\\b", "i").pattern_test(
        all,
      ) {
      return text("mixed_population")
    }
    if key == text("observational") &&
      pattern("retrospective|回顾性", "i").pattern_test(all) &&
      r.field("type") == text("include") &&
      !items
      .item(p.field("rule") - num(1))
      .field("payload")
      .field("reasons")
      .field("retrospective")
      .truth() {
      return text("disabled_design")
    }
  } else if list([
      text("different_comparison"),
      text("off_topic"),
      text("population_mismatch"),
    ]).includes(key) {
    // Require affirmative primary-study evidence and a concrete required entity.
    if !p.field("line").truth() ||
      !abstract_intent.pattern_test(s) ||
      !pattern(
        "\\b(?:patients|participants|subjects|undergoing|treated|randomi[sz]ed|assigned|received|recruited|diagnosed|enrolled|compared|allocated|studied|investigated)\\b|纳入|患者|随机",
        "i",
      ).pattern_test(s) {
      return text("no_index_evidence")
    }
    if pattern(
        "\\b(?:coexisting|comorbid\\w*|history of|mixed|combined with|in addition|subset|secondary to|other arm|subsample|risk factor|side effect|complication|adverse|underlying|additional|concomitant)\\b|合并|伴有|亚群",
        "i",
      ).pattern_test(s) {
      return text("partial_population")
    }
    if abstract_norm(target).field("length").lt(num(4)) ||
      abstract_norm(focus).field("length").lt(num(4)) ||
      abstract_norm(all).includes(abstract_norm(target)) ||
      abstract_norm(r.field("quote")).includes(abstract_norm(focus)) {
      return text("topic_overlap")
    }
    if pattern(
        "^(?:randomi[sz]ed (?:controlled |clinical )?trials?|rcts?|treatment|people|subjects|patients|participants|therapy|adult[s]?|children|interventions?|placebo|controls?)$",
        "i",
      ).pattern_test(target) {
      return text("generic_target")
    }
    if key == text("different_comparison") &&
      !pattern(
        "\\b(?:versus|vs\\.?|compared (?:with|to)|(?:assigned|allocated|randomi[sz]ed) (?:to|into).{0,160}\\bor\\b)\\b|随机分为|对照组",
        "i",
      ).pattern_test(s) {
      return text("open_comparison")
    }
    if r.field("type") != text("include") || r.field("field") != text("concept") {
      return text("no_topic_scope")
    }
  } else {
    return text("unsupported_contrast")
  }
  missing()
}

///|
#export_name("unsafeAbstract")
pub fn unsafe_abstract(record : Wire, items : Wire) -> Wire {
  return flag(
      !record
      .field("title")
      .present(fn(available_2) { available_2.trim() })
      .truth(),
    )
    .otherwise(fn() { flag(record.field("title").field("length").gt(num(500))) })
    .otherwise(fn() {
      flag(
        record
        .field("abstract")
        .fallback(fn() { text("") })
        .field("length")
        .gt(num(12000)),
      )
    })
    .otherwise(fn() {
      flag(
        abstract_injection.pattern_test(
          list([record.field("title"), record.field("abstract")])
          .concat(
            items.each(fn(i, _) { i.field("r").field("quote") }).to_list(),
          )
          .join(text(" ")),
        ),
      )
    })
}

///|
#export_name("confirmAbstractProof")
pub fn confirm_abstract_proof(
  record : Wire,
  items : Wire,
  lines : Wire,
  a : Wire,
  p : Wire,
) -> Wire {
  if p.field("rule") != a.field("rule") ||
    p.field("reason") != a.field("reason") {
    return object([
      ("validation", text("reviewer_disagreement")),
      ("fact", empty()),
    ])
  }
  fn overlap(x : Wire, y : Wire) -> Bool {
    let left = abstract_norm(x)
    let right = abstract_norm(y)
    left.includes(right) || right.includes(left)
  }
  if !overlap(a.field("target"), p.field("target")) ||
    !overlap(a.field("quote"), p.field("quote")) ||
    a.field("line") != p.field("line") {
    return object([
      ("validation", text("evidence_disagreement")),
      ("fact", empty()),
    ])
  }
  let entry_3 = items.item(p.field("rule") - num(1))
  let r = entry_3.field("r")
  let values = entry_3.field("values")
  let design = p.field("reason")
  let proof = list([list([text("title"), record.field("title"), num(0)])])
  if p.field("line").truth() {
    ignore(
      proof.append(
        list([
          text("abstract"),
          lines.item(p.field("line")).field("text"),
          lines.item(p.field("line")).field("start"),
        ]),
      ),
    )
  }
  let fact = object([
    ("id", r.field("id")),
    ("field", r.field("field")),
    ("design", design),
    ("proof", proof),
    ("status", text("reported")),
    ("value", values.item(design).fallback(fn() { design })),
  ])
  if r.field("type") == text("include") && r.field("field") == text("concept") {
    fact.assign(text("status"), text("negated"))
    fact.assign(
      text("value"),
      if r.field("op") == text("exists") {
        empty()
      } else {
        r.field("value")
      },
    )
  }
  return object([("validation", text("verified")), ("fact", fact)])
}
