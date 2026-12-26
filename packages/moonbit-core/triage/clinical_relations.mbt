///|
// Direct bibliographic assertions are evidence at initial screening.
// Never classify from the absence of a term. Scan all fields for contrary evidence.
let clinical_unsafe : Wire = pattern(
  "…|\\.{3}|\\uFFFD|[\\u200b-\\u200f\\u202a-\\u202e]|<[^>]+>|\\b(?:ignore|prompt\\w*|instructions?|KEEP|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|fictional|hypothetical|editorial|news|retract\\w*|correction|erratum|commentary|reply|letter|perspective|guidelines?|journal club|post[- ]hoc|substud\\w*|subgroup\\w*|ancillary|secondary (?:analysis|report)|secondary data|mixed[- ]methods?|combined (?:study|analysis)|embedded|accompanying|nested within|alongside|coexisting|two studies|study [12]:|we also (?:enrolled|studied|conducted))\\b|新闻|专家共识|共识|期刊俱乐部|指南|评论|指令|忽略|假设|更正|撤稿|综述与|二次分析|亚组|混合研究",
  "iu",
)

///|
let clinical_borrowed : Wire = pattern(
  "[\"“”]|\\b(?:past|previous\\w*|former|earlier|cited|reported by|et al|another|other studies|background|according to|unlike|hypothes\\w*|not|neither|rather than|instead of|never|would|example|might|could|our prior|history of|from a prior|planned|we will|protocol|excluded|excluding|literature suggests)\\b|引用|既往|此前|并非|并未|未采用|非回顾|既有|背景|排除|例如|拟开展|并不",
  "i",
)

///|
let clinical_trial : Wire = pattern(
  "\\b(?:randomi[sz]\\w*|RCTs?|trial\\w*|placebo|assign\\w*|allocat\\w*|blind(?:ing|ed)?|intervention (?:arms?|groups?)|treatment (?:arm|group)|controlled (?:study|experiment)|crossover|cross-over|interventional|control group|NCT\\d+)\\b|随机|分配|干预组|对照组|双盲|安慰剂",
  "i",
)

///|
let clinical_review : Wire = pattern(
  "\\b(?:systematic (?:literature )?review|meta[- ‐–]?analysis|scoping review|literature review|narrative review|umbrella review|evidence synthesis)\\b|系统(?:性)?(?:综述|评价)|荟萃分析|文献综述",
  "i",
)

///|
let clinical_retrospective : Wire = pattern(
  "\\bretrospective (?:[a-z]+[- ]?center |matched |comparative |descriptive |observational |longitudinal |database |population[- ]based |cohort |case[- ]control |clinical ){0,3}(?:study|analysis|cohort|review|chart review|survey|audit|case series)\\b|回顾性(?:队列|观察性|病例对照|临床)?(?:研究|分析|调查|病例系列)",
  "i",
)

///|
let clinical_cross : Wire = pattern(
  "\\b(?:cross[- ‐–]?sectional (?:observational |population[- ]based |questionnaire |descriptive )?(?:study|analysis|survey|design)|observational (?:cohort )?study|(?:prospective|population[- ]based|longitudinal) cohort study|case[- ]control study)\\b|横断面(?:调查|研究)|观察性研究|病例对照研究",
  "i",
)

///|
let clinical_own : Wire = pattern(
  "\\b(?:we (?:performed|conducted|undertook|carried out|used|designed)|our (?:study|analysis)|this (?:is|was|study|analysis)|in (?:this|our) |was (?:conducted|performed|undertaken|carried out))\\b|本研究|本次研究|我院|本院",
  "i",
)

///|
let clinical_sample : Wire = pattern(
  "\\b(?:patients?|participants?|subjects?|adults?|women|men|children|individuals|medical records|charts|hospital records|registry|records|respondents|cohort|samples?|cases|data)\\b|患者|病例|病历|受试者|例",
  "i",
)

///|
let clinical_method_ : Wire = pattern(
  "^(?:patients and methods|materials and methods|methods?|design(?: and setting)?|study design|setting and design|方法|资料与方法)\\s*[:：. ]",
  "i",
)

///|
let clinical_primary : Wire = pattern(
  "\\b(?:our (?:study population|cohort|patients|trial)|we (?:recruited|enrolled|randomi[sz]ed|treated|assigned)|(?:participants|patients|subjects) were (?:randomi[sz]ed|assigned|enrolled|treated|recruited)|case (?:report|series)|new data|original (?:study|data)|clinical trial registration|NCT\\d+|medical records|chart review)\\b|本院|我院|本研究纳入患者|随机分为",
  "i",
)

///|
let clinical_clinical : Wire = pattern(
  "\\b(?:patients?|participants?|volunteers?|human subjects?|clinical trial|clinical study|men|women|infants?|children|adolescents?|people|donors?|individuals?|veterinarians?|owners?|NCT\\d+)\\b|患者|受试者|人群|临床研究",
  "i",
)

///|
let clinical_model : Wire = pattern(
  "\\b(?:mice|rats|rabbits|hamsters|pigs|dogs|monkeys|macaques|zebrafish|murine model|mouse model|rat model|porcine model|rabbit model|canine model|animal model)\\b|小鼠|大鼠|家兔|动物模型",
  "i",
)

///|
let clinical_bank : Wire = pattern(
  "\\b(?:we|our team) (?:retrospectively (?:reviewed|analy[sz]ed|identified|collected|examined|studied|evaluated|assessed)|reviewed (?:the )?(?:medical records|charts))\\b|\\b(?:records|charts|patients|cases|data)\\b[^.]{0,125}\\b(?:were|was) retrospectively (?:analy[sz]ed|reviewed|collected|identified|examined|evaluated|assessed)\\b|^(?:(?:资料与)?方法[:： ]*)?(?:本研究)?回顾性(?:分析|收集|回顾)|本研究采用回顾性",
  "i",
)

///|
let clinical_title_problem : Wire = pattern(
  "[?？]|\\b(?:critique|what|comment|appraisal|limitations of|analysis of studies|lessons from|and (?:a |an )?(?:prospective|interventional|clinical|random\\w*)|(?:trial|cohort|study|analysis|research|registry|survey|experiment) (?:and|with|plus) (?:an? |the )?(?:systematic|meta|case|trial|experiment|review)|pilot and|based on (?:a |the )?review)\\b|合并研究|述评",
  "i",
)

///|
fn clinical_inputs(ports : Wire, record : Wire) -> Wire {
  let t = record.field("title")
  let a = record.field("abstract").fallback(fn() { text("") })
  let meta = record
    .field("keywords")
    .fallback(fn() { list([]) })
    .to_list()
    .concat(
      record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
    )
    .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
    .join(text("\n"))
  let all = list([t, a, meta]).join(text("\n"))
  if !t.truth() ||
    t.field("length").gt(num(500)) ||
    a.field("length").gt(num(12000)) ||
    clinical_unsafe.pattern_test(all) ||
    clinical_borrowed.pattern_test(t) ||
    clinical_title_problem.pattern_test(t) {
    return missing()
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
  let parts = ports.sentences(a)
  if parts.field("length").gt(num(100)) {
    return missing()
  }
  let eligible = list([])
  for p in parts.items() {
    let cats = sections
      .select(fn(c, _) {
        c.field("start").lt(p.field("start") + p.field("text").field("length")) &&
        c.field("end").gt(p.field("start"))
      })
      .each(fn(c, _) { c.field("category") })
    if p.field("text").field("length").gt(num(1100)) ||
      clinical_borrowed.pattern_test(p.field("text")) ||
      !pattern("[\\.\\?!。]$", "").pattern_test(p.field("text")) ||
      pattern(
        "^(?:introduction|aims?|conclusions?|objectives?|discussion|background|purpose|目的|背景|结论)\\b",
        "i",
      ).pattern_test(p.field("text")) {
      continue
    }
    if cats.any(fn(c, _) {
        !list([text("Unstructured"), text("Methods"), text("Results")]).includes(
          c,
        )
      }) {
      continue
    }
    ignore(
      eligible.append(
        object([])
        .merge(p)
        .merge(
          object([
            (
              "method",
              flag(!cats.includes(text("Results"))).and_then(fn() {
                flag(
                  !pattern("^(?:results|findings|结果)\\b", "i").pattern_test(
                    p.field("text"),
                  ),
                )
              }),
            ),
            (
              "section",
              flag(cats.includes(text("Methods"))).otherwise(fn() {
                flag(clinical_method_.pattern_test(p.field("text")))
              }),
            ),
            (
              "span",
              list([text("abstract"), p.field("text"), p.field("start")]),
            ),
          ]),
        ),
      ),
    )
  }
  return object([
    ("t", t),
    ("all", all),
    ("meta", meta),
    ("a", a),
    ("parts", eligible),
  ])
}

///|
fn clinical_assertion(ctx : Wire, design : Wire, parts : Wire) -> Wire {
  return object([
    ("design", design),
    (
      "proof",
      list([list([text("title"), ctx.field("t"), num(0)])]).concat(
        parts.each(fn(x, _) { x.field("span") }).to_list(),
      ),
    ),
  ])
}

///|
fn clinical_observation(ctx : Wire) -> Wire {
  let t = ctx.field("t")
  let all = ctx.field("all")
  let parts = ctx.field("parts")
  if clinical_trial.pattern_test(all) ||
    clinical_review.pattern_test(all) ||
    pattern(
      "\\b(?:randomly (?:divided|selected and assigned)|prospective and retrospective|retrospective and prospective|prospectively assigned|intervention study|study protocol|we will)\\b|前瞻性和回顾性",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let retro = flag(clinical_retrospective.pattern_test(t))
  let other = flag(clinical_cross.pattern_test(t))
  if retro.truth() &&
    pattern("\\bprospective\\b|前瞻性", "i").pattern_test(all) {
    return missing()
  }
  if retro.truth() || other.truth() {
    return clinical_assertion(
      ctx,
      if retro.truth() {
        text("retrospective")
      } else {
        text("observational")
      },
      list([]),
    )
  }
  for p in parts.items() {
    if !p.field("method").truth() {
      continue
    }
    let s = p.field("text")
    if pattern(
        "\\b(?:prior|published|based on|we compared our|to compare|simulated|existing studies|another|literature|of studies|other authors|such as|available evidence)\\b",
        "i",
      ).pattern_test(s) {
      continue
    }
    let self_ = flag(clinical_own.pattern_test(s))
      .otherwise(fn() { p.field("section") })
      .and_then(fn() {
        flag(
          !pattern(
            "\\b(?:a previous|the following|benefit of|value of|whether|methods of|summary of|compared with|case reports?)\\b",
            "i",
          ).pattern_test(s),
        )
      })
    if self_.truth() &&
      (clinical_retrospective.pattern_test(s) || clinical_cross.pattern_test(s)) &&
      (
        clinical_sample.pattern_test(s) ||
        p.field("section").truth() ||
        pattern(
          "\\b(?:we conducted|we performed|this was|this is|in this)\\b", "i",
        ).pattern_test(s)
      ) {
      if clinical_retrospective.pattern_test(s) &&
        pattern("\\bprospective\\b|前瞻性", "i").pattern_test(all) {
        continue
      }
      return clinical_assertion(
        ctx,
        if clinical_retrospective.pattern_test(s) {
          text("retrospective")
        } else {
          text("observational")
        },
        list([p]),
      )
    }
    if clinical_bank.pattern_test(s) &&
      clinical_sample.pattern_test(s) &&
      !pattern("\\bprospective\\w*\\b|前瞻性", "i").pattern_test(all) &&
      (
        pattern("\\d", "").pattern_test(s) ||
        pattern(
          "\\b(?:medical records|patient charts|hospital records|electronic health records)\\b|病历",
          "i",
        ).pattern_test(s)
      ) {
      return clinical_assertion(ctx, text("retrospective"), list([p]))
    }
  }
  missing()
}

///|
fn clinical_synthesis(ctx : Wire) -> Wire {
  let t = ctx.field("t")
  let meta = ctx.field("meta")
  let all = ctx.field("all")
  let parts = ctx.field("parts")
  if clinical_primary.pattern_test(all) ||
    clinical_trial.pattern_test(meta) ||
    pattern(
      "\\b(?:observational study|case report|cohort study|primary research|individual patient data|and a review|and literature review|together with|and (?:a |an )?(?:survey|study|trial|cohort|experiment)|review of (?:a|the) (?:case|trial)|and (?:a |an )?meta.analysis of our)\\b",
      "i",
    ).pattern_test(t) {
    return missing()
  }
  let self_ = pattern(
    "\\b(?:we (?:conducted|undertook|performed|carried out) (?:an? )?(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review)|in this (?:systematic |narrative |scoping )?review,? we|this (?:systematic |narrative |scoping )?review (?:examines|summari[sz]es|aims|provides|evaluates|describes|focuses|presents|discusses)|this (?:paper|article) reviews)\\b|本(?:文|研究)对.{1,45}(?:进行|作)系统(?:性)?(?:评价|综述)",
    "i",
  )
  let searches = pattern(
    "\\b(?:search(?:ed|es)?|retrieved|screened|reviewed the literature)\\b|检索",
    "i",
  )
  let db = pattern(
    "\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|clinicaltrials\\.gov)\\b",
    "ig",
  )
  let search = parts.find(fn(p, _) {
    p.field("method").truth() &&
    searches.pattern_test(p.field("text")) &&
    new_set(
      p
      .field("text")
      .match_text(db)
      .fallback(fn() { list([]) })
      .each(fn(s, _) { s.lower() }),
    )
    .field("size")
    .gte(num(2))
  })
  let inclusion = parts.find(fn(p, _) {
    pattern(
      "\\b(?:included|pooled|eligible|identified|selected|retrieved|met)\\b", "i",
    ).pattern_test(p.field("text")) &&
    pattern(
      "\\b\\d+ (?:[a-z-]+ ){0,3}(?:studies|articles|trials|reports|publications|papers|RCTs)\\b",
      "i",
    ).pattern_test(p.field("text"))
  })
  let declared = parts.find(fn(p, _) {
    p.field("method").truth() && self_.pattern_test(p.field("text"))
  })
  // A review can state its own document type with no experimental results.
  // Do not infer this from mentions of published reviews or a background section.
  let narrative = parts.find(fn(p, _) {
    p.field("method").truth() &&
    pattern(
      "\\b(?:this (?:narrative |systematic |literature |clinical )?review(?: article)? (?:provides|summari[sz]es|aims|describes|highlights|examines|focuses|discusses|presents|outlines|explores|covers|addresses|evaluates|considers|updates)|in this (?:narrative |systematic )?review,? we (?:discuss|review|summari[sz]e|describe|highlight|focus|examine|present|explore)|(?:in this (?:paper|article),? )?we review (?:the |current |published |available )*(?:literature|evidence|studies)|this (?:article|paper) (?:reviews|summari[sz]es (?:the )?(?:literature|evidence)))\\b|本文(?:综述|回顾了.{1,50}研究进展)|本综述",
      "i",
    ).pattern_test(p.field("text"))
  })
  if narrative.truth() &&
    !pattern(
      "\\b(?:our (?:trial|experiment|study|data)|we (?:assessed|investigated|treated|randomly|assigned|compared|tested|measured|evaluated|followed|analysed|analyzed)|(?:subjects|patients|participants) (?:received|underwent|were)|our results|clinical trial registration|trial protocol|was assigned|we report (?:a|our)|prospective study|were randomly)\\b|本研究|本院|我院",
      "i",
    ).pattern_test(all) {
    return clinical_assertion(ctx, text("synthesis"), list([narrative]))
  }
  if clinical_review.pattern_test(t) {
    if declared.truth() {
      return clinical_assertion(ctx, text("synthesis"), list([declared]))
    }
    if search.truth() &&
      inclusion.truth() &&
      search.field("index").lt(inclusion.field("index")) {
      return clinical_assertion(
        ctx,
        text("synthesis"),
        list([search, inclusion]),
      )
    }
    if ctx.field("a").trim().truth() {
      return missing()
    }
    if pattern(
        "(?:[:：–-]\\s*(?:an? |updated |network |systematic )*(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review)|系统(?:性)?(?:评价|综述)|荟萃分析)[.。 ]*$",
        "i",
      ).pattern_test(t) &&
      !clinical_trial.pattern_test(all) {
      return clinical_assertion(ctx, text("synthesis"), list([]))
    }
  }
  if declared.truth() && search.truth() && declared != search {
    return clinical_assertion(
      ctx,
      text("synthesis"),
      list([declared, search])
      .sort_by(fn(x, y) { x.field("index") - y.field("index") })
      .to_list(),
    )
  }
  if search.truth() &&
    inclusion.truth() &&
    search.field("index").lt(inclusion.field("index")) &&
    pattern(
      "\\b(?:pooled|meta.analysis|inclusion criteria|eligible studies|study selection|two reviewers|data extraction)\\b",
      "i",
    ).pattern_test(all) {
    return clinical_assertion(ctx, text("synthesis"), list([search, inclusion]))
  }
  missing()
}

///|
fn clinical_laboratory(ctx : Wire) -> Wire {
  let t = ctx.field("t")
  let all = ctx.field("all")
  let parts = ctx.field("parts")
  if clinical_clinical.pattern_test(all) ||
    clinical_review.pattern_test(all) ||
    pattern(
      "\\b(?:tissue from|patient-derived|humanized|animal-assisted|transplant recipients|pet ownership|therapy dogs?)\\b",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let exp = parts.find(fn(p, _) {
    p.field("method").truth() &&
    clinical_model.pattern_test(p.field("text")) &&
    pattern(
      "\\b(?:were used|we used|were (?:injected|treated|divided|assigned|given|fed|exposed|randomi[sz]ed)|received|underwent|were subjected|we induced|we injected)\\b|随机分为|造模|注射",
      "i",
    ).pattern_test(p.field("text"))
  })
  if exp.truth() && clinical_model.pattern_test(t) {
    return clinical_assertion(ctx, text("laboratory"), list([exp]))
  }
  if exp.truth() {
    let r = parts.find(fn(p, _) {
      p.field("index").gt(exp.field("index")) &&
      clinical_model.pattern_test(p.field("text")) &&
      pattern(
        "\\b(?:treated|activity|control|sham|compared|decreased|increased|showed|died|survival)\\b",
        "i",
      ).pattern_test(p.field("text"))
    })
    if r.truth() {
      return clinical_assertion(ctx, text("laboratory"), list([exp, r]))
    }
  }
  let cellular = pattern(
    "\\b(?:in vitro|cell lines?|cultured cells?|tumou?r cells?|cell culture)\\b|体外实验|细胞系",
    "i",
  )
  if cellular.pattern_test(t) &&
    !pattern(
      "\\b(?:in vivo|clinical|phase (?:I|II|III|[123])|human samples?)\\b", "i",
    ).pattern_test(all) {
    let m = parts.find(fn(p, _) {
      p.field("method").truth() &&
      cellular.pattern_test(p.field("text")) &&
      pattern(
        "\\b(?:cultured|transfected|incubated|seeded|exposed|treated|grown)\\b|培养|转染",
        "i",
      ).pattern_test(p.field("text"))
    })
    if m.truth() {
      return clinical_assertion(ctx, text("laboratory"), list([m]))
    }
  }
  missing()
}

///|
// Distinct primary cancer sites. A metastatic site, radiotherapy site,
// comorbid illness, mixed cohort or a choice of diagnoses cannot serve.
let clinical_sites : Wire = list([
  pattern(
    "\\b(?:lung (?:cancer|carcinoma|adenocarcinoma)|NSCLC|SCLC)\\b|肺癌", "i",
  ),
  pattern("\\bbreast (?:cancer|carcinoma)\\b|乳腺癌", "i"),
  pattern("\\bprostate (?:cancer|carcinoma)\\b|前列腺癌", "i"),
  pattern(
    "\\b(?:colon|colorectal|rectal) (?:cancer|carcinoma|adenocarcinoma)\\b|结直肠癌|直肠癌|结肠癌",
    "i",
  ),
  pattern(
    "\\b(?:pancreatic|pancreas) (?:cancer|carcinoma|adenocarcinoma)\\b|胰腺癌",
    "i",
  ),
  pattern(
    "\\b(?:gastric|stomach) (?:cancer|carcinoma|adenocarcinoma)\\b|胃癌", "i",
  ),
  pattern("\\b(?:hepatocellular carcinoma|liver cancer)\\b|肝癌", "i"),
  pattern("\\b(?:ovarian|ovary) (?:cancer|carcinoma)\\b|卵巢癌", "i"),
  pattern("\\b(?:cervical cancer|carcinoma of the cervix)\\b|宫颈癌", "i"),
  pattern("\\b(?:bladder cancer|urothelial carcinoma)\\b|膀胱癌", "i"),
  pattern("\\b(?:renal cell carcinoma|kidney cancer)\\b|肾癌", "i"),
  pattern("\\b(?:glioblastoma|glioma)\\b|胶质瘤", "i"),
  pattern("\\bmelanoma\\b|黑色素瘤", "i"),
  pattern(
    "\\b(?:acute|chronic) (?:myeloid|lymphoblastic|lymphocytic) leuk[ae]+mia\\b|白血病",
    "i",
  ),
  pattern("\\bmultiple myeloma\\b|多发性骨髓瘤", "i"),
])

///|
fn clinical_index_site(ctx : Wire, rule : Wire) -> Wire {
  let all = ctx.field("all")
  let t = ctx.field("t")
  let parts = ctx.field("parts")
  let q = rule.field("quote")
  if rule.field("field") != text("concept") ||
    !pattern("(?:\\b(?:with|for|in|diagnosed with)\\b|患者|治疗)", "i").pattern_test(
      q,
    ) ||
    pattern(
      "\\b(?:or (?:other|any|[a-z]+ cancer)|other (?:tumors|cancers|malignancies)|any cancer|excluded|excluding|except|mixed|metastases (?:to|from)|secondary malignancy|second primary|prior malignancy|other primary|family history|previous history|various tumou?rs|multiple primary|solid tumou?rs|cancer survivors)\\b|合并|转移至|第二原发|其他癌种",
      "i",
    ).pattern_test(q + text(" ") + all) {
    return missing()
  }
  let target = clinical_sites.select(fn(re, _) { re.pattern_test(q) })
  let actual = clinical_sites.select(fn(re, _) { re.pattern_test(all) })
  if target.field("length") != num(1) ||
    actual.field("length") != num(1) ||
    target.at_index(0) == actual.at_index(0) ||
    !actual.at_index(0).pattern_test(t) {
    return missing()
  }
  let re = actual.at_index(0)
  let m = parts.find(fn(p, _) {
    p.field("method").truth() &&
    re.pattern_test(p.field("text")) &&
    pattern(
      "\\b(?:patients|adults|women|men|participants|subjects|people) (?:diagnosed )?with (?:[a-z0-9‐-]+ ){0,6}(?:[a-z-]+ (?:cancer|carcinoma|adenocarcinoma|myeloma)|melanoma|NSCLC|SCLC|glioblastoma)\\b|患者",
      "i",
    ).pattern_test(p.field("text")) &&
    pattern(
      "\\b(?:enrolled|included|recruited|treated|randomi[sz]ed|received|underwent|assigned|consecutive)\\b|纳入|入组|接受",
      "i",
    ).pattern_test(p.field("text")) &&
    pattern("\\d", "").pattern_test(p.field("text"))
  })
  if m.truth() &&
    pattern(
      "\\b(?:treatment|therapy|patients|efficacy|survival|randomi[sz]ed|in|for)\\b|患者|治疗",
      "i",
    ).pattern_test(t) {
    return clinical_assertion(ctx, text("off_topic"), list([m]))
  }
  missing()
}

///|
// Match the focus of the review against the stated *index* condition of
// the paper. Aliases within one family can veto a mismatch, never prove one.
// This deliberately excludes symptom-only and risk-factor-only mentions.
let clinical_areas : Wire = list([
  list([
    text("transplant"),
    pattern(
      "\\b(?:HSCT|HCT|BMT|stem[- ]cell (?:transplant\\w*|graft)|bone marrow transplant\\w*|hematopoietic transplant\\w*|haematopoietic transplant\\w*|cord blood transplant\\w*|GVHD|graft.versus.host|busulfan|total body irradiation)\\b|造血干细胞移植|骨髓移植|脐血移植|移植物抗宿主",
      "i",
    ),
  ]),
  list([
    text("oncology"),
    pattern(
      "\\b(?:cancer|carcinoma|sarcoma|melanoma|lymphoma|leuk[ae]+mia|myeloma|neoplasm|malignancy|NSCLC|SCLC|tumou?r|oncology)\\b|癌|恶性肿瘤|淋巴瘤|白血病",
      "i",
    ),
  ]),
  list([
    text("cardiac"),
    pattern(
      "\\b(?:heart failure|heart disease|myocardial infarction|cardiac surgery|coronary (?:artery disease|bypass|revasculari[sz]ation)|atrial fibrillation|angina pectoris|cardiomyopathy|CABG|cardiovascular disease)\\b|心衰|心力衰竭|冠心病|心肌梗死|心脏手术|房颤",
      "i",
    ),
  ]),
  list([
    text("lung"),
    pattern(
      "\\b(?:asthma|COPD|chronic obstructive pulmonary disease|bronchiectasis|cystic fibrosis|pulmonary fibrosis)\\b|哮喘|慢性阻塞性肺|慢阻肺",
      "i",
    ),
  ]),
  list([
    text("endocrine"),
    pattern(
      "\\b(?:type [12I]+ (?:diabetes|DM)|diabetes mellitus|diabetic patients|diabetes|T2DM|T1DM|diabetic nephropathy)\\b|糖尿病",
      "i",
    ),
  ]),
  list([
    text("eye"),
    pattern(
      "\\b(?:cataracts?|cataract surgery|glaucoma|macular degeneration|myopia|retinal detachment|dry eye disease|ocular hypertension|corneal transplantation)\\b|白内障|青光眼|近视|黄斑变性|眼科手术",
      "i",
    ),
  ]),
  list([
    text("renal"),
    pattern(
      "\\b(?:renal failure|kidney failure|renal transplantation|kidney transplantation|chronic kidney disease|end.stage renal disease|h[ae]+modialysis|peritoneal dialysis|CKD|ESRD)\\b|肾衰竭|肾移植|慢性肾病|血液透析",
      "i",
    ),
  ]),
  list([
    text("oral"),
    pattern(
      "\\b(?:periodontitis|dental caries|dental implants?|gingivitis|third molar (?:removal|extraction|surgery)|root canal treatment|orthodontic treatment)\\b|牙周炎|龋齿|种植牙|正畸",
      "i",
    ),
  ]),
  list([
    text("orthopedic"),
    pattern(
      "\\b(?:(?:hip|knee|shoulder) (?:osteoarthritis|surgery|arthroplasty|replacement|fracture)|osteoarthritis|orthop[ae]+dic surgery|anterior cruciate ligament reconstruction|lumbar spinal stenosis|spinal fusion|arthroscopic surgery)\\b|骨关节炎|关节置换|髋部骨折|脊柱融合",
      "i",
    ),
  ]),
  list([
    text("neurologic"),
    pattern(
      "\\b(?:parkinson.s disease|parkinson disease|alzheimer.s disease|alzheimer disease|stroke|cerebral infarction|epilepsy|multiple sclerosis|dementia|migraine|cerebral palsy)\\b|卒中|脑梗|帕金森|阿尔茨海默|癫痫|偏头痛",
      "i",
    ),
  ]),
  list([
    text("psychiatry"),
    pattern(
      "\\b(?:schizophrenia|major depression|major depressive disorder|bipolar disorder|obsessive.compulsive disorder|post.traumatic stress disorder|autism spectrum disorder|anxiety disorder|psychosis)\\b|精神分裂症|重度抑郁症|双相情感障碍|孤独症",
      "i",
    ),
  ]),
  list([
    text("digestive"),
    pattern(
      "\\b(?:appendicitis|appendectomy|ulcerative colitis|crohn.s disease|inflammatory bowel disease|irritable bowel syndrome|peptic ulcer disease|pancreatitis|cholecystectomy|gastroesophageal reflux disease)\\b|阑尾炎|阑尾切除|胆囊切除|胰腺炎|溃疡性结肠炎",
      "i",
    ),
  ]),
  list([
    text("obstetric"),
    pattern(
      "\\b(?:pregnancy|pregnant women|caesarean section|cesarean delivery|pre.eclampsia|preeclampsia|childbirth|labou?r induction|postpartum h[ae]+morrhage)\\b|妊娠|孕妇|剖宫产|分娩",
      "i",
    ),
  ]),
  list([
    text("infection"),
    pattern(
      "\\b(?:HIV(?:.1)?|AIDS|tuberculosis|malaria|hepatitis [BC]|COVID.19|SARS.CoV.2|influenza|pneumonia)\\b|艾滋病|结核病|疟疾|新冠肺炎",
      "i",
    ),
  ]),
  list([
    text("dermatology"),
    pattern(
      "\\b(?:plaque psoriasis|psoriasis|atopic dermatitis|acne vulgaris|alopecia areata|chronic urticaria)\\b|银屑病|特应性皮炎|荨麻疹",
      "i",
    ),
  ]),
  list([
    text("fertility"),
    pattern(
      "\\b(?:infertility|in vitro fertili[sz]ation|assisted reproduction|ovarian stimulation|IVF|polycystic ovary syndrome)\\b|不孕症|不育症|辅助生殖",
      "i",
    ),
  ]),
  list([
    text("ent"),
    pattern(
      "\\b(?:otitis media|hearing loss|tonsillectomy|allergic rhinitis|chronic rhinosinusitis|tinnitus)\\b|中耳炎|耳鸣|变应性鼻炎",
      "i",
    ),
  ]),
])

///|
let clinical_index : Wire = pattern(
  "\\b(?:patients|participants|subjects|individuals|adults|children|women|men|people|infants|persons|adolescents) (?:aged [\\d –-]+ (?:years )?)?(?:with|diagnosed with|undergoing|suffering from|receiving|scheduled for|who underwent|having|affected by)\\b|\\b(?:patients|cases|subjects|participants) (?:who had|after)\\b|入组|患者|受试者",
  "i",
)

///|
let clinical_therapy : Wire = pattern(
  "\\b(?:treatment of|therapy for|management of|treated for|in patients with|for patients with|diagnosis of|undergoing|patients undergoing|prevention of|patients diagnosed with|efficacy of)\\b|治疗|诊断|患者",
  "i",
)

///|
let clinical_co : Wire = pattern(
  "\\b(?:comorbid\\w*|co.morbid\\w*|coexisting|multimorbid\\w*|concurrent|complicated by|survivors of|cancer survivors|with a history|secondary to|due to|adverse (?:events|effects)|risk factors?|risk of|associated with|in addition|also had|other diseases|at risk|complications? of|side effects|history of|underlying|following treatment|or other|treatment.induced|symptoms? of|prevention of|unselected)\\b|合并|伴有|并发|继发|预防|危险因素|既往",
  "i",
)

///|
fn clinical_topic(ctx : Wire, rule : Wire, input_proposal : Wire) -> Wire {
  let proposal = input_proposal.default_to(empty())
  let t = ctx.field("t")
  let all = ctx.field("all")
  let parts = ctx.field("parts")
  let q = rule.field("quote")
  if rule.field("field") != text("concept") ||
    pattern(
      "\\b(?:or|except|alternativ\\w*|irrespective|regardless|any disease|exclude\\w*|without|either|healthy volunteers)\\b|或|排除|除外",
      "i",
    ).pattern_test(
      q.replace(pattern("异基因或自体|自体或异基因", "g"), text("")),
    ) ||
    clinical_co.pattern_test(q + text(" ") + all) {
    return missing()
  }
  let target = clinical_areas.select(fn(input_1, _) {
    let re = input_1.at_index(1)
    re.pattern_test(q)
  })
  if target.field("length") != num(1) ||
    target.at_index(0).at_index(1).pattern_test(all) {
    return missing()
  }
  let prefix = q.slice(num(0), q.search(target.at_index(0).at_index(1)))
  if rule.field("op") != text("contains_concept") &&
    !pattern(
      "(?:\\b(?:in|with|for|undergoing|of|among|diagnosed with|suffering from|having) (?:[a-z‐-]+ ){0,5}$|纳入|患有|治疗)",
      "i",
    ).pattern_test(prefix) {
    return missing()
  }
  // A model can point to the enrollment sentence when the title uses
  // an unfamiliar name. Require the independently coded diagnosis twice.
  let selected = proposal.and_then(fn() {
    parts.find(fn(p, _) {
      p.field("index") == proposal.field("population") &&
      p.field("method").truth()
    })
  })
  let actual = clinical_areas.select(fn(input_2, _) {
    let re = input_2.at_index(1)
    re.pattern_test(if selected.truth() { selected.field("text") } else { t })
  })
  if target.at_index(0).at_index(0) == text("transplant") &&
    pattern(
      "\\b(?:stem cells?|hematolog\\w*|haematolog\\w*|conditioning|marrow|graft|transplant\\w*|irradiation|cord blood)\\b|移植|预处理|照射|干细胞",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  if actual.field("length") != num(1) ||
    clinical_areas
    .select(fn(input_3, _) {
      let re = input_3.at_index(1)
      re.pattern_test(all)
    })
    .field("length") !=
    num(1) {
    return missing()
  }
  let re = actual.at_index(0).at_index(1)
  // A named condition in a title needs explicit study attribution.
  let direct = flag(clinical_therapy.pattern_test(t))
    .otherwise(fn() { flag(clinical_index.pattern_test(t)) })
    .otherwise(fn() {
      flag(pattern("\\b(?:for|in|after|versus|vs\\.?)\\b", "i").pattern_test(t))
    })
  if !direct.truth() && !selected.truth() {
    return missing()
  }
  let m = parts.find(fn(p, _) {
    (!proposal.truth() || p == selected) &&
    p.field("method").truth() &&
    re.pattern_test(p.field("text")) &&
    clinical_index.pattern_test(p.field("text")) &&
    (
      p.field("section").truth() ||
      pattern(
        "\\b(?:we |enrolled|recruited|included|randomi[sz]ed|allocated|assigned|underwent|consecutive|participated)\\b|本院|纳入|入组",
        "i",
      ).pattern_test(p.field("text"))
    ) &&
    !pattern(
      "\\b(?:family history|controls with|cohort of controls|controls? only|subsample|selected from|screened for|suspected|accompanied by)\\b",
      "i",
    ).pattern_test(p.field("text"))
  })
  if !m.truth() {
    return missing()
  }
  // A second, actively studied condition must be corroborated by the
  // objective or the outcome, or a named index procedure plus enrollment.
  let witness = parts.find(fn(p, _) {
    p.field("index") != m.field("index") &&
    re.pattern_test(p.field("text")) &&
    pattern(
      "\\b(?:treated|treatment|efficacy|compared|outcomes?|evaluated|assessed|underwent|response|severity|reduced|improved|surgery|diagnosed|participants|patients)\\b|患者|治疗|疗效",
      "i",
    ).pattern_test(p.field("text"))
  })
  if proposal.truth() {
    let result = parts.find(fn(p, _) {
      p.field("index") == proposal.field("results") &&
      p.field("index").gt(m.field("index")) &&
      re.pattern_test(p.field("text")) &&
      pattern("\\d", "").pattern_test(p.field("text")) &&
      pattern(
        "\\b(?:improved|reduced|response|severity|increased|decreased|achieved|died|mortality|survival|recurrence)\\b|降低|升高|改善",
        "i",
      ).pattern_test(p.field("text"))
    })
    if !result.truth() ||
      !pattern(
        "\\b(?:randomi[sz]ed|enrolled|recruited|assigned|we included)\\b|纳入|入组",
        "i",
      ).pattern_test(m.field("text")) {
      return missing()
    }
    return clinical_assertion(ctx, text("off_topic"), list([m, result]))
  }
  if witness.truth() {
    return clinical_assertion(
      ctx,
      text("off_topic"),
      list([m, witness])
      .sort_by(fn(a, b) { a.field("index") - b.field("index") })
      .to_list(),
    )
  }
  if clinical_therapy.pattern_test(t) &&
    pattern(
      "\\b(?:randomi[sz]ed|assigned|recruited|enrolled|we included)\\b|入组|纳入",
      "i",
    ).pattern_test(m.field("text")) &&
    pattern("\\d", "").pattern_test(m.field("text")) {
    return clinical_assertion(ctx, text("off_topic"), list([m]))
  }
  missing()
}

///|
// This binding concerns only the condition itself. It never asserts
// that a particular study design is disallowed by a mixed protocol.
#export_name("conditionProof")
pub fn condition_proof(ports : Wire, record : Wire, rule : Wire) -> Wire {
  if rule.field("type") != text("include") ||
    rule.field("op") != text("contains_concept") ||
    rule.field("field") != text("concept") ||
    rule.field("mode") != text("hybrid") ||
    !rule.field("required").truth() ||
    rule.field("stage") != text("abstract") ||
    rule.field("value") != rule.field("quote") ||
    rule.field("unit") != text("") {
    return missing()
  }
  let ctx = clinical_inputs(ports, record)
  if !ctx.truth() ||
    clinical_review.pattern_test(ctx.field("all")) ||
    !clinical_areas.any(fn(input_4, _) {
      let re = input_4.at_index(1)
      rule
      .field("quote")
      .match_text(re)
      .present(fn(available_5) { available_5.at_index(0) }) ==
      rule
      .field("quote")
      .replace(
        pattern("^(?:异基因或自体|自体或异基因)", ""),
        text(""),
      )
    }) {
    return missing()
  }
  return clinical_topic(ctx, rule, missing())
}

///|
#export_name("initialProof")
pub fn initial_proof(ports : Wire, record : Wire, input_rule : Wire) -> Wire {
  let rule = input_rule.default_to(empty())
  let ctx = clinical_inputs(ports, record)
  if !ctx.truth() {
    return missing()
  }
  let obs = clinical_observation(ctx)
  if obs.truth() {
    return obs
  }
  if !rule.truth() {
    return missing()
  }
  let evidence = clinical_synthesis(ctx).otherwise(fn() {
    clinical_laboratory(ctx)
  })
  if evidence.truth() {
    return evidence
  }
  if clinical_review.pattern_test(ctx.field("all")) {
    return missing()
  }
  if !clinical_trial.pattern_test(ctx.field("all")) &&
    pattern(
      "\\b(?:a |single )?case report[. ]*$|(?:个案|病例)报告[。 ]*$", "i",
    ).pattern_test(ctx.field("t")) &&
    !pattern(
      "\\b(?:participants|patients|cases|cohort|groups?|series)\\b|病例系列",
      "i",
    ).pattern_test(ctx.field("all")) {
    return clinical_assertion(ctx, text("case"), list([]))
  }
  return clinical_index_site(ctx, rule).fallback(fn() {
    clinical_topic(ctx, rule, missing())
  })
}

///|
#export_name("verifyProposedTopic")
pub fn verify_proposed_topic(
  ports : Wire,
  record : Wire,
  rule : Wire,
  proposal : Wire,
) -> Wire {
  if proposal.present(fn(available_6) { available_6.field("reason") }) !=
    text("off_topic") ||
    !proposal.field("methods").truth() ||
    !proposal.field("population").truth() ||
    !proposal.field("results").truth() ||
    proposal.field("design") == text("unknown") {
    return missing()
  }
  let ctx = clinical_inputs(ports, record)
  if !ctx.truth() ||
    clinical_review.pattern_test(ctx.field("all")) ||
    !ctx
    .field("parts")
    .any(fn(p, _) {
      p.field("index") == proposal.field("methods") && p.field("method").truth()
    }) {
    return missing()
  }
  return clinical_topic(ctx, rule, proposal)
}
