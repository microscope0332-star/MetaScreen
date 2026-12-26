///|
// Keep the unit of evidence as the original numbered line. A role-based
// finding binds the model's two pointers AND the corroborating study facts.
let semantic_patients : Wire = pattern(
  "\\b(?:participants?|people|patients?|recipients?|subjects?|individuals?|children|adults?)\\b|受者|患者|患儿|病例",
  "i",
)

///|
let semantic_enrolled : Wire = pattern(
  "\\b(?:we (?:studied|included|report|present|analy[sz]ed|reviewed|enrolled|investigated)|enrolled|cohort|recruited|treated|transplanted|received|underwent|undergoing|included|eligible|methods?|a total of|consecutive|transplant outcomes)\\b|纳入|接受|移植时|入组",
  "i",
)

///|
let semantic_non_study : Wire = pattern(
  "\\b(?:prior series|other centers|prior studies|these previous|previous reports?|previously (?:studied|published)|literature suggests|studies (?:show|reported)|external (?:data|cohort)|excluded patients|historical controls?|it is known|some studies|have been reported)\\b|文献报道|以往研究",
  "i",
)

///|
let semantic_ambiguity : Wire = pattern(
  "\\b(?:not (?:a |an |all |only )?|neither|rather than|except for|exclusion criteria|not eligible|excluded|hypothetical|did not|does not|were not|would be)\\b|排除|未纳入|不包括",
  "i",
)

///|
let semantic_unrelated_age : Wire = pattern(
  "\\b(?:aged? (?:at|of) (?:evaluation|interview|survey|assessment|follow.up|diagnosis|testing|disease onset|menarche|last contact|puberty|death|onset)|(?:donor|survivor|parent|sibling|control)s? (?:were |with |had )?(?:a |an )?(?:median |mean )?age|age of (?:the )?(?:donors?|survivors?)|donors?,? aged|age when|follow.up age|current age|age today|age at study|survivors aged|months? of age|at (?:the )?(?:last )?follow.up|age at enrollment for follow.up)\\b|供者年龄|诊断年龄|随访时|评估时|确诊时",
  "i",
)

///|
let semantic_pediatric : Wire = pattern(
  "\\b(?:p[ae]+diatric|children|childhood|child|adolescents?|infants?|young adults?|teenagers?|juvenile|minor|AYA|newborns?|boys?|girls?)\\b|儿童|青少年|患儿",
  "i",
)

///|
let semantic_stratified : Wire = pattern(
  "\\b(?:age[- ](?:specific|stratif\\w*|groups?|categor\\w*|bands?)|stratifi\\w* by age|according to age|by age|subgroups?|separately|younger|under (?:18|21|22)|age cut.?off|below (?:18|21|22)|versus adults)\\b|\\b(?:ages?|aged)\\s*(?:<|≤)|(?:<|≤)\\s*(?:18|21|22)\\s*(?:y|岁)|年龄分层|分年龄|分别报告|低龄组",
  "i",
)

///|
let semantic_age_pattern : Wire = pattern(
  "(?:\\baged?|\\bages|年龄)(?: (?:of|at (?:hsct|transplantation|transplant|hct|bmt)|was|were|from|range|ranged from|ranging from|of patients was))*[ ,:=]*(?:(?:\\d{1,3}(?:\\.\\d+)?)\\s*(?:years?|yrs?|y|岁)?\\s*[(,;]\\s*)?(?:\\(?range[ ,:=]*)?\\(?(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to|至|~)\\s*(\\d{1,3}(?:\\.\\d+)?)\\s*(years?|yrs?|y|岁|[),;])",
  "i",
)

///|
let semantic_adult_series : Wire = pattern(
  "\\b(?:adult (?!onset|donor|siblings?|stem cells?|survivor|type|form)(?:[a-z0-9()+/-]+ ){0,6}(?:patients|recipients|individuals|subjects|participants|cohort|population)|(?:for|among|in|of|from) (?:\\d+ )?adults\\b|adults (?:with|receiving|who|undergoing))\\b|成年(?:患者|受者)|成人患者",
  "i",
)

///|
let semantic_contraindicated : Wire = pattern(
  "\\b(?:adult.or.pediatric|adult.onset|childhood.onset|transition to adult|survivors of|follow.up survey|healthy (?:controls|volunteers)|donor age|adult donors?|age of donors|median time to|years after transplant)\\b|成人供者",
  "i",
)

///|
fn semantic_range_of(s : Wire) -> Wire {
  if semantic_unrelated_age.pattern_test(s) ||
    pattern(
      "\\b(?:IQR|percentile|interquartile|confidence interval|months? old|months? of age|weeks? old)\\b",
      "i",
    ).pattern_test(s) {
    return missing()
  }
  let m = semantic_age_pattern.exec(s)
  if !m.truth() {
    return missing()
  }
  let low = m.at_index(1).as_number()
  let high = m.at_index(2).as_number()
  if low.gt(high) ||
    high.gt(num(120)) ||
    (
      pattern("^[),;]$", "").pattern_test(m.at_index(3)) &&
      !pattern("years?|yrs?|岁|age at (?:hsct|transplant)|age range", "i").pattern_test(
        s,
      )
    ) {
    return missing()
  }
  return object([("low", low), ("high", high)])
}

///|
fn semantic_fact(
  key : Wire,
  reason : Wire,
  cited : Wire,
  input_extra : Wire,
  input_broad : Wire,
) -> Wire {
  let extra = input_extra.default_to(list([]))
  let broad = input_broad.default_to(flag(true))
  return object([
    ("key", key),
    ("reason", reason),
    ("support", flag(false)),
    ("broad", broad),
    (
      "indices",
      new_set(list([num(0)]).concat(cited.to_list()).concat(extra.to_list())).to_list(),
    ),
    ("basis", text("study_context")),
  ])
}

///|
fn semantic_population(ctx : Wire, cited : Wire, valid : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  // A continuous age coefficient is not a separately reported pediatric cohort.
  let flags = all.replace(
    pattern(
      "\\byounger (?:patient |recipient )?age (?=\\(p\\s*[=<>]|was (?:significant|associated)|at transplantation was associated)",
      "ig",
    ),
    text("age covariate "),
  )
  if semantic_pediatric.pattern_test(
      all.replace(
        pattern("minor (?:mismatch\\w*|antigens?|complications?)", "ig"),
        text("mismatch"),
      ),
    ) ||
    semantic_stratified.pattern_test(flags) ||
    semantic_contraindicated.pattern_test(all) ||
    lines.any(fn(s, _) {
      semantic_range_of(s)
      .present(fn(available_1) { available_1.field("high") })
      .lte(num(21))
    }) ||
    cited.any(fn(i, _) { semantic_unrelated_age.pattern_test(lines.item(i)) }) {
    return missing()
  }
  fn relevant(i : Wire) -> Wire {
    flag(semantic_patients.pattern_test(lines.item(i)))
    .otherwise(fn() { flag(semantic_adult_series.pattern_test(lines.item(i))) })
    .otherwise(fn() { semantic_range_of(lines.item(i)) })
    .otherwise(fn() {
      flag(
        pattern("transplant|HSCT|BMT|移植", "i").pattern_test(lines.item(i)),
      )
    })
  }
  if !cited.all(fn(x, _) { relevant(x).truth() }) {
    return missing()
  }
  for i in valid.items() {
    let s = lines.item(i)
    let m = semantic_range_of(s)
    if !m.truth() ||
      m.field("high").lt(num(22)) ||
      semantic_contraindicated.pattern_test(s) ||
      semantic_ambiguity.pattern_test(s) {
      continue
    }
    let explicit = flag(
      pattern("age at (?:transplant|HSCT|BMT|HCT)|移植时年龄", "i").pattern_test(
        s,
      ),
    )
    let own = flag(semantic_patients.pattern_test(s)).and_then(fn() {
      flag(semantic_enrolled.pattern_test(s))
    })
    if !explicit.truth() && !own.truth() {
      continue
    }
    if !cited.includes(i) &&
      !cited.all(fn(j, _) { semantic_adult_series.pattern_test(lines.item(j)) }) {
      continue
    }
    let span = m.field("low") + text("–") + m.field("high") + text(" 岁")
    return if m.field("low").gte(num(22)) {
      semantic_fact(
        text("P"),
        text("移植研究人群年龄 ") +
        span +
        text("，均超出目标年龄"),
        cited,
        list([i]),
        flag(false),
      )
    } else {
      semantic_fact(
        text("P"),
        text("研究对象年龄 ") +
        span +
        text("，题摘合并报告，未单列儿童结果"),
        cited,
        list([i]),
        missing(),
      )
    }
  }
  let i = valid.find(fn(j, _) {
    semantic_adult_series.pattern_test(lines.item(j)) &&
    semantic_enrolled.pattern_test(lines.item(j)) &&
    !semantic_ambiguity.pattern_test(lines.item(j)) &&
    !semantic_unrelated_age.pattern_test(lines.item(j))
  })
  if i.truth() &&
    cited.all(fn(j, _) {
      j == i || semantic_adult_series.pattern_test(lines.item(j))
    }) &&
    !pattern(
      "\\b(?:mixed ages?|both age|aged under|mixed population|younger than|other age|aged between|age limits?)\\b",
      "i",
    ).pattern_test(all) &&
    !lines.any(fn(s, _) {
      pattern("\\b(?:aged?|ages) (?:of )?\\d{1,2} (?:to|[-]) ", "i").pattern_test(
        s,
      ) &&
      !semantic_range_of(s).truth()
    }) {
    return semantic_fact(
      text("P"),
      text("研究方法明确限定成人受者，题摘未见儿童分组"),
      cited,
      list([i]),
      missing(),
    )
  }
  missing()
}

///|
let semantic_sample_word : Wire = pattern(
  "\\b(\\d+|one|two|three|four|five|six|seven|eight|nine)\\s+(?:(?:[a-z]{2,12}|[a-z]+-[a-z]+) ){0,2}(?:patients|children|participants|recipients|subjects|infants|boys|girls)\\b|(\\d+)例(?:患者|患儿|受者)",
  "ig",
)

///|
let semantic_digits : Wire = text(
  "zero one two three four five six seven eight nine",
).split(text(" "))

///|
fn semantic_total_study(
  ctx : Wire,
  cited : Wire,
  valid : Wire,
  n : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if pattern(
      "\\b(?:controls?|subgroups?|cohorts|randomi[sz]|first group|second group|per (?:center|arm|group)|additional (?:cases|patients)|of (?:the )?\\d+|also enrolled|among them|series of studies|[a-z]+-(?:one|two|three|four|five|six|seven|eight|nine)|hundred|thousand)\\b|另有|每组|对照组",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let candidates = list([])
  for i in valid.items() {
    let s = lines.item(i)
    for m in s.match_all(semantic_sample_word).items() {
      let size = m
        .at_index(1)
        .fallback(fn() { m.at_index(2) })
        .as_number()
        .otherwise(fn() {
          semantic_digits.index_of(
            m.at_index(1).present(fn(available_2) { available_2.lower() }),
          )
        })
      if size.gte(n) {
        return missing()
      }
      if size.lte(num(0)) ||
        pattern(
          "\\d[,/.]\\d|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[ -]|per (?:site|centre)|among|one arm|one group|at least|survived|died|completed|responded|relapsed|out of|developed|of them|evaluable|lost to|remaining|other cases|were excluded|healthy donors|年龄组|其中|余例",
          "i",
        ).pattern_test(s) {
        continue
      }
      let lead = s.slice(num(0), m.field("index"))
      if !pattern(
          "(?:a total of|included|analy[sz]ed|enrolled|studied|treated|reported (?:on )?|evaluated|series of|study of|cohort of|consisted of|comprised|纳入|分析|研究了|共)\\s*$",
          "i",
        ).pattern_test(lead) &&
        !(pattern(
          "^(?:(?:patients and )?methods?: |in total, |between \\d{4} and \\d{4}, )?$",
          "i",
        ).pattern_test(lead) &&
        pattern(
          "\\b(?:underwent|were transplanted|received|were included)\\b", "i",
        ).pattern_test(s)) {
        continue
      }
      if !pattern(
          "\\b(?:transplant\\w*|conditioning|HSCT|HCT|BMT|study|enrolled|included|retrospectiv\\w*|cohort)\\b|移植|纳入",
          "i",
        ).pattern_test(s) {
        continue
      }
      if pattern(
          "\\b(?:of|from|and|or|remaining|surviving|evaluable|affected|responding|healthy|additional|another)\\b",
          "i",
        ).pattern_test(m.at_index(0)) {
        continue
      }
      ignore(candidates.append(object([("i", i), ("size", size)])))
    }
  }
  if !candidates.field("length").truth() ||
    new_set(candidates.each(fn(c, _) { c.field("size") })).field("size") !=
    num(1) {
    return missing()
  }
  let entry_3 = candidates.at_index(0)
  let size = entry_3.field("size")
  let indices = candidates.each(fn(c, _) { c.field("i") })
  if !cited.any(fn(i, _) { indices.includes(i) }) ||
    cited.any(fn(i, _) { !indices.includes(i) && i != num(0) }) {
    return missing()
  }
  if all
    .match_all(pattern("\\bn\\s*[=:]\\s*(\\d+)", "ig"))
    .to_list()
    .any(fn(m, _) { m.at_index(1).as_number().gt(size) }) ||
    pattern(
      "\\b(?:and|plus|another|remaining|additional|with)\\s+(?:\\d+|one|two|three|four|five|six|seven|eight|nine)\\s+(?:[a-z]+ )?(?:patients|children|controls|cases)\\b",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  return semantic_fact(
    text("N"),
    text("研究方法列明总人数 ") +
    size +
    text(" 例，低于项目统一下限 ") +
    n +
    text(" 例"),
    cited,
    indices,
    flag(false),
  )
}

///|
// Confirm both the study question and what was measured. An unreported
// endpoint is never by itself evidence that the study was about something else.
// A closed list of secondary outcomes can only be treated as exhaustive
// when every listed item is known. Keep unparsed or open lists protected.
fn semantic_endpoint_alerts(all : Wire) -> Wire {
  let list_ = pattern(
    "\\b(?:additional|secondary) (?:endpoints|outcomes) (?:were|were defined as|consisted of) ([^.;]+)(?=[.;])",
    "ig",
  )
  return flag(
    semantic_protected_outcome.pattern_test(
      all.rewrite(list_, fn(original, items) {
        let parts = items
          .split(pattern(",\\s*(?:and )?|\\s+and\\s+", "i"))
          .each(fn(x, _) { x.trim() })
        return if parts.field("length").gte(num(2)) &&
          parts.all(fn(x, _) {
            pattern(
              "^(?:(?:(?:overall|progression.free|disease.free|event.free) )?survival|(?:(?:non.relapse|treatment.related|transplant.related) )?mortality|relapse rate|time to (?:neutrophil recovery|platelet recovery|engraftment|recovery (?:in|for) (?:children|patients) with AKI))$",
              "i",
            ).pattern_test(x)
          }) {
          text("listed outcomes")
        } else {
          original
        }
      }),
    ),
  )
}

///|
let semantic_protected_outcome : Wire = pattern(
  "\\b(?:c[- ]?gvh|gvhd|sos|vod|smn|smd|smns|spm|ptld|ts[h]|ft4|fsh|ghd|amh|m[a-z]*ds after|therapy.related|post.transplant lymphoproliferative|chronic.{0,40}(?:graft|host)|second.{0,35}(?:cancer|neoplasm|malignan|leuk|tumor|tumour|carcinoma)|radiation.induced (?:tumor|cancer)|subsequent (?:tumor|cancer|malignan)|hepatic|liver (?:injury|toxicity|failure|disease)|late (?:effect|adverse|complicat|toxicit)|long.term (?:effect|toxicit|sequela|complicat)|organ toxicities|multiple toxicities|other complications|additional (?:outcomes|endpoints)|secondary (?:outcomes|endpoints)|endocrin|stature|height|hormon|pubert|hypogonad|amenorr|menarche|sperm|pregnan|reproduct|sexual|menstru|fertil|gonad|metabolic|insulin|testoster|ophthal|vision|visual|lens opac|eye disease|neuro(?!blastoma)|brain|cerebral|encephal|cognitive|cognition|white matter|convuls|central nervous|cns toxicity|posterior reversible)|生长|继发肿瘤|慢性排异|中枢神经|肝静脉|生殖",
  "i",
)

///|
let semantic_purpose : Wire = pattern(
  "\\b(?:objective|purpose|aim(?:ed|s)?|primary (?:endpoint|outcome)|endpoints? (?:were|was|included)|we (?:(?:retrospectively|prospectively) )?(?:assessed|examined|investigated|studied|analy[sz]ed|evaluated|determined|compared|measured)|we conducted a (?:phase [a-z0-9-]+ )?(?:trial|study)|study (?:investigated|assessed|evaluated)|evaluat\\w* (?:the )?(?:efficacy|effects|impact|safety|outcome)|(?:factors|variables) (?:influencing|affecting|predicting|associated)|(?:was|were) (?:assessed|investigated|measured|evaluated))\\b|目的|研究终点|探讨",
  "i",
)

///|
let semantic_metric : Wire = pattern(
  "\\d(?:\\.\\d+)?\\s*(?:%|percent|per cent|days|hours|cases|patients|children|subjects|ng\\/ml|mg\\/l)|\\bp\\s*[=<≥≤>]\\s*\\.?\\d|\\b(?:hazard|odds) ratio|\\b(?:one|two|three|four|five|six|seven|eight|nine|\\d+) (?:of \\d+ )?(?:patients|recipients|children) (?:had|died|developed|experienced)|\\d+\\s*\\/\\s*\\d+|例|％",
  "i",
)

///|
let semantic_measured : Wire = pattern(
  "\\b(?:results?|observed|showed|measured|reported|greater|worse|better|significantly|affected|related|associated|rates?|probability|recovered|reached|median|incidence|cumulative|died|remained|occurred|achieved|developed|higher|lower|reduced|improved|decreased|increased|was|were)\\b|结果|发生率",
  "i",
)

///|
let semantic_extra_topics : Wire = list([
  list([
    pattern(
      "cutaneous reactions?|dermatitis|skin toxicit|cutaneous manifestations?|skin reaction|skin lesions|rash|erythema",
      "i",
    ),
    text("皮肤反应"),
  ]),
  list([
    pattern(
      "immunoselection|leukapheresis|cell selection|CD34\\+ (?:cell )?(?:recovery|selection|yield|purity)|purity of CD34",
      "i",
    ),
    text("细胞采集或分选"),
  ]),
  list([
    pattern(
      "ha?ematopoietic recovery|ha?ematologic(?:al)? recovery|polymorphonuclear|granulocyte recovery|time to (?:engraftment|neutrophils?|platelets?)|\\banc\\b|白细胞恢复|植入时间",
      "i",
    ),
    text("造血恢复"),
  ]),
  list([
    pattern(
      "transfusion independence|transfusion.free|transfusion requirement|ha?emoglobin concentration|ha?emoglobin level",
      "i",
    ),
    text("输血依赖与血红蛋白"),
  ]),
  list([
    pattern(
      "bacter[ie]|sepsis|fungal infection|virologic|viral load|viraemia|reactivation|microbial|pneumonia|infectious complication",
      "i",
    ),
    text("感染"),
  ]),
  list([
    pattern(
      "oral (?:health|toxicity)|mucosal toxicity|oral lesions|salivary|stomatitis|口腔黏膜炎",
      "i",
    ),
    text("口腔并发症"),
  ]),
  list([
    pattern(
      "quality.of.life|health care utilization|hospital days|hospital charges|hospital costs|readmission|outpatient|healthcare costs",
      "i",
    ),
    text("生活质量或医疗资源"),
  ]),
  list([
    pattern(
      "pharmacokinetic|plasma levels?|therapeutic drug monitoring|area under the curve|half.life|drug exposure|target attainment|clearance|\\bPK\\b",
      "i",
    ),
    text("药代动力学"),
  ]),
  list([
    pattern(
      "non.relapse mortality|relapse incidence|overall survival|event.free|progression.free|disease.free|leukemia.free|leukaemia.free|treatment.related mortality|transplant.related mortality|生存率|复发率",
      "i",
    ),
    text("生存、复发或死亡"),
  ]),
])

///|
fn semantic_unrelated_outcome(
  ctx : Wire,
  cited : Wire,
  valid : Wire,
  topics : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  let safe = all.replace(
    pattern("\\bacute (?:gvhd|graft.versus.host disease)(?: \\(gvhd\\))?", "ig"),
    text("aGVHD"),
  )
  if eligible_outcome.pattern_test(all) ||
    semantic_endpoint_alerts(safe).truth() ||
    pattern(
      "among (?:other|several) endpoints|other adverse|spectrum of|other (?:outcomes?|toxicities)|such as|including but not limited",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let usable = valid.select(fn(i, _) {
    !pattern(
      "\\b(?:will|historical|planned|published|previously|from the literature|hypothesi[sz]e|designed to detect|sample size calculation)\\b",
      "i",
    ).pattern_test(lines.item(i))
  })
  let facts = list([])
  for pair_4 in topics.to_list().concat(semantic_extra_topics.to_list()).items() {
    let rx = pair_4.at_index(0)
    let name = pair_4.at_index(1)
    let result = usable.find(fn(i, _) {
      rx.pattern_test(lines.item(i)) &&
      semantic_metric.pattern_test(lines.item(i)) &&
      semantic_measured.pattern_test(lines.item(i)) &&
      !pattern("\\b(?:to determine|to assess|to evaluate|to compare)\\b", "i").pattern_test(
        lines.item(i),
      )
    })
    if !result.truth() {
      continue
    }
    let goal = if rx.pattern_test(lines.at_index(0)) {
      num(0)
    } else {
      usable.find(fn(i, _) {
        i.lt(result) &&
        semantic_purpose.pattern_test(lines.item(i)) &&
        rx.pattern_test(lines.item(i))
      })
    }
    let pointers = cited.select(fn(i, _) { rx.pattern_test(lines.item(i)) })
    ignore(
      facts.append(
        object([
          ("rx", rx),
          ("name", name),
          ("result", result),
          ("goal", goal),
          ("pointers", pointers),
        ]),
      ),
    )
  }
  let primary = facts.find(fn(f, _) {
    f.field("goal") != missing() && f.field("pointers").field("length").truth()
  })
  if primary.truth() &&
    cited.all(fn(i, _) {
      primary.field("rx").pattern_test(lines.item(i)) ||
      (
        i.gt(num(0)) &&
        pattern(
          "these (?:results|findings)|this (?:effect|endpoint|complication|adverse effect)|this study|primary outcome",
          "i",
        ).pattern_test(lines.item(i))
      )
    }) {
    return semantic_fact(
      text("O"),
      text("题名或研究目标与定量结果均指向") +
      primary.field("name") +
      text("，与目标并发症不符"),
      cited,
      list([primary.field("goal"), primary.field("result")]),
      missing(),
    )
  }
  // Two concordant quantitative endpoints plus an explicit effectiveness
  // question. Do not use a survival percentage from a safety study alone.
  let efficacy = pattern(
    "efficacy|effectiveness|disease control|clinical outcomes?|treatment outcomes?|transplant outcomes?|value of|prognostic|outcome of|outcomes after|therapeutic results|survival|疗效|预后",
    "i",
  )
  let goal = list([num(0)])
    .concat(usable.to_list())
    .find(fn(i, _) {
      (!i.truth() || semantic_purpose.pattern_test(lines.item(i))) &&
      efficacy.pattern_test(lines.item(i))
    })
  let survival = pattern(
    "survival|mortality|relaps|disease.free|progression|recurrence|remission|生存|死亡|复发",
    "i",
  )
  let outputs = usable.select(fn(i, _) {
    i.gt(goal) &&
    semantic_metric.pattern_test(lines.item(i)) &&
    semantic_measured.pattern_test(lines.item(i)) &&
    survival.pattern_test(lines.item(i))
  })
  if goal != missing() &&
    outputs.field("length").gte(num(2)) &&
    !pattern(
      "safety|toxicit|tolerance|tolerability|complications?|side effects|adverse (?:effects|events)|morbidity",
      "i",
    ).pattern_test(all) &&
    cited.all(fn(i, _) {
      i == goal ||
      survival.pattern_test(lines.item(i)) ||
      (
        i == num(0) &&
        pattern("transplant|BMT|HSCT", "i").pattern_test(lines.at_index(0))
      )
    }) &&
    outputs.any(fn(i, _) {
      pattern("mortality|relapse|remission|recurrence", "i").pattern_test(
        lines.item(i),
      )
    }) &&
    outputs.any(fn(i, _) {
      pattern("survival|disease.free", "i").pattern_test(lines.item(i))
    }) {
    return semantic_fact(
      text("O"),
      text(
        "题摘以疗效为研究问题，量化报告生存及复发、缓解或死亡等非目标结局",
      ),
      cited,
      list([goal]).concat(outputs.slice(num(0), num(4)).to_list()),
      missing(),
    )
  }
  missing()
}

///|
let semantic_potential_contrast : Wire = pattern(
  "\\b(?:subgroups?|randomi[sz]\\w*|(?:multiple|different|alternative|other|two|several|three|various) (?:conditioning |preparative )?(?:approaches|regimens?|doses?|schedules?|protocols?)|dose (?:response|timing|levels?|escalation|comparison|relationship|adjustment|reduction|intensity|modification)|dose.dependent|dose.effect|high(?:er)? versus|versus (?:bu|tbi|fludarabine)|tailored|individuali[sz]|therapeutic drug monitoring|timing of|pharmacokinetic|area under|exposure|targeted|dose groups?|with or without|dose ranging|intensity groups?|variable doses|busulfan levels?|differing|arms?|fractionation|low.dose .{0,45}high.dose)\\b|剂量组|不同预处理|给药时机",
  "i",
)

///|
fn semantic_single_exposure(ctx : Wire, cited : Wire, valid : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if semantic_potential_contrast.pattern_test(all) ||
    pattern(
      "\\d+(?:\\.\\d+)?\\s*(?:c?gy|mg\\/kg)?\\s*(?:-|to|or|and|versus|vs\\.?)\\s*\\d+(?:\\.\\d+)?\\s*(?:c?gy|mg\\/kg)|\\b(?:RIC|MAC|either|other patients|remaining patients|another group|instead of)\\b",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let conditioning = pattern(
    "condition(?:ing|ed)|preparative regimen|myeloablat|预处理", "i",
  )
  let only = valid.find(fn(i, _) {
    conditioning.pattern_test(lines.item(i)) &&
    pattern(
      "(?:all|every|each) (?:\\w+ )?(?:patients?|subjects?|recipients?|children|participants?) (?:were (?:given|treated|conditioned)|received|underwent)|(?:uniform|identical|same|single) (?:\\w+ )?(?:conditioning|preparative) (?:regimen|protocol)|全组均接受",
      "i",
    ).pattern_test(lines.item(i)) &&
    pattern(
      "busul(?:ph|f)an|TBI|total.body irradiation|白消安|全身照射", "i",
    ).pattern_test(lines.item(i)) &&
    !semantic_ambiguity.pattern_test(lines.item(i))
  })
  if !only.truth() {
    return missing()
  }
  let dose = valid.find(fn(i, _) {
    abs(i - only).lte(num(1)) &&
    pattern(
      "busulfan|busulphan|TBI|total.body irradiation|白消安|全身照射", "i",
    ).pattern_test(lines.item(i)) &&
    pattern("\\d+(?:\\.\\d+)?\\s*(?:c?gy|mg\\/kg|mg\\/m)", "i").pattern_test(
      lines.item(i),
    )
  })
  let unrelated = pattern(
    "donor (?:type|source|relation|matching)|graft source|HLA match|related (?:vs|versus|or|and) unrelated|matched (?:vs|versus) mismatched|remission status|disease status|donor groups|移植物来源|供者类型",
    "i",
  )
  let contrast = valid.find(fn(i, _) {
    unrelated.pattern_test(lines.item(i)) &&
    pattern(
      "compared|compari|difference|versus|groups|stratif|compared|影响|比较",
      "i",
    ).pattern_test(lines.item(i))
  })
  if !dose.truth() ||
    !contrast.truth() ||
    !cited.all(fn(i, _) {
      i == only ||
      i == dose ||
      i == contrast ||
      (i == num(0) && conditioning.pattern_test(lines.item(i)))
    }) {
    return missing()
  }
  return semantic_fact(
    text("C"),
    text(
      "全组给药方案和剂量相同，研究比较的是供者或疾病状态",
    ),
    cited,
    list([only, dose, contrast]),
    missing(),
  )
}

///|
#export_name("contextualWitness")
pub fn contextual_witness(
  ctx : Wire,
  plan : Wire,
  key : Wire,
  cited : Wire,
  topics : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let valid = lines
    .each(fn(_, i) { i })
    .select(fn(i, _) {
      i.gt(num(0)) &&
      !borrowed.pattern_test(lines.item(i)) &&
      !semantic_non_study.pattern_test(lines.item(i))
    })
  if !valid.field("length").truth() ||
    cited.any(fn(i, _) { i != num(0) && !valid.includes(i) }) {
    return missing()
  }
  let cohort = cohort_evidence(ctx, plan, key, cited)
  if cohort.truth() {
    return cohort
  }
  if key == text("D") {
    return semantic_study_type(ctx, plan, cited, valid)
  }
  if key == text("I") {
    return semantic_actual_exposure(ctx, plan, cited, valid).fallback(fn() {
      semantic_regimen_details(ctx, plan, key, cited, valid)
    })
  }
  if key == text("P") {
    return semantic_population(ctx, cited, valid)
  }
  if key == text("O") {
    return semantic_unrelated_outcome(ctx, cited, valid, topics)
  }
  if key == text("C") {
    return semantic_single_exposure(ctx, cited, valid).fallback(fn() {
      semantic_regimen_details(ctx, plan, key, cited, valid)
    })
  }
  if key == text("N") {
    return semantic_total_study(ctx, cited, valid, plan.field("minimumCount"))
  }
  missing()
}

///|
fn semantic_study_type(
  ctx : Wire,
  plan : Wire,
  cited : Wire,
  valid : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if pattern(
      "\\b(?:we (?:enrolled|included|recruited|retrospectively|prospectively|analy[sz]ed|randomi[sz]ed)|our (?:study population|cohort|patients|series|trial)|nested|additional patients|pooled patient data|clinical cohort|unpublished data)\\b",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let indexed = valid.select(fn(i, _) {
    !semantic_ambiguity.pattern_test(lines.item(i))
  })
  if pattern("综述|review", "i").pattern_test(
      plan.field("clauses").field("D"),
    ) {
    let review = pattern(
      "\\b(?:this (?:systematic |narrative |scoping |current |brief )?review|in (?:the current|this) review|we (?:systematically )?review (?:recent|the|current|published)|we searched (?:medline|pubmed|embase)|systematic review|meta.analysis|review of the literature|literature review)\\b|本文综述|文献综述",
      "i",
    )
    let synopsis = pattern(
      "summari[sz]|discuss|highlight|update|outline|overview|focus|review|identify|synthesi[sz]|reported studies|literature|published|trials|evidence|progress|recent advances|综述|分析文献",
      "i",
    )
    let i = indexed.find(fn(i, _) {
      review.pattern_test(lines.item(i)) && synopsis.pattern_test(lines.item(i))
    })
    if i.truth() &&
      cited.all(fn(j, _) {
        j == num(0) || j == i || synopsis.pattern_test(lines.item(j))
      }) &&
      !pattern(
        "medical records|chart review|retrospective review|database analysis|case (?:report|series)|our experience|we treated|original data|we present (?:a|our)|secondary analysis",
        "i",
      ).pattern_test(all) {
      return semantic_fact(
        text("D"),
        text("作者明确说明本文为文献综述或研究汇总"),
        cited,
        list([i]),
        flag(false),
      )
    }
  }
  if !pattern("个案|病例报告|case report", "i").pattern_test(
      plan.field("clauses").field("D"),
    ) ||
    pattern(
      "\\b(?:\\d+|two|three|four|five|six|seven|eight|nine|ten|several|other|both|consecutive) (?:cases|patients|children|subjects|recipients|participants)|case series|controls?|siblings|twins|second (?:case|patient)|another (?:case|patient)|our series|one of|series of|case.control|in (?:a |the )?cohort|we report (?:on )?(?:two|three|four)|\\bn\\s*=\\s*[2-9]|additional (?:subjects|cases)",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let person = pattern(
    "\\b(?:a|an|one) (?:[a-z0-9-]+ ){0,6}(?:patient|man|woman|boy|girl|infant|neonate|child|adolescent|male|female)\\b|患儿[，,]|1例患儿",
    "i",
  )
  let intro = pattern(
    "\\b(?:we (?:here |herein )?(?:report|present|describe)(?: the case of)?|case (?:summary|description|presentation|report):|the case of|here (?:we|is)|was admitted|was referred|presented with|was diagnosed)\\b|^case (?:report|presentation):|报告1例",
    "i",
  )
  let subject = indexed.find(fn(i, _) {
    person.pattern_test(lines.item(i)) && intro.pattern_test(lines.item(i))
  })
  let treatment = indexed.find(fn(i, _) {
    i.gte(subject) &&
    pattern(
      "underwent|transplant|received|treated|conditioning|HSCT|BMT|移植", "i",
    ).pattern_test(lines.item(i))
  })
  let follow = indexed.find(fn(i, _) {
    i.gt(subject) &&
    pattern(
      "\\b(?:he|she|her|his|this patient|the patient|the child|the boy|the girl)\\b|该患儿",
      "i",
    ).pattern_test(lines.item(i))
  })
  if subject.truth() &&
    treatment.truth() &&
    follow.truth() &&
    cited.all(fn(i, _) {
      i == subject ||
      i == treatment ||
      i == follow ||
      (i == num(0) && person.pattern_test(lines.at_index(0)))
    }) {
    return semantic_fact(
      text("D"),
      text(
        "题摘连续描述一名患者的诊疗与随访，符合个案报告",
      ),
      cited,
      list([subject, treatment, follow]),
      flag(false),
    )
  }
  missing()
}

///|
fn semantic_regimen_details(
  ctx : Wire,
  plan : Wire,
  key : Wire,
  cited : Wire,
  valid : Wire,
) -> Wire {
  let all = ctx.field("all")
  let lines = ctx.field("lines")
  let study = all.replace(
    pattern("graft[ -]versus[ -]host", "ig"),
    text("GVHD"),
  )
  let setting = pattern(
    "preparation|preparative|condition(?:ing|ed)|transplant\\w*|myeloablative|预处理",
    "i",
  )
  let radiation = pattern("\\bTBI\\b|total.body irradiat|全身照射", "i")
  let busulfan = pattern(
    "\\bbusul(?:ph|f)an\\b|\\b(?:bu|bu.?cy|cy.?bu|bu.?flu|flu.?bu|busilvex|busulfex|myleran|bucy\\d*|buflu\\d*)\\b|白消安|马利兰",
    "i",
  )
  let alternatives = pattern(
    "\\b(?:alternatives?|instead of|randomi[sz]ed|other (?:conditioning|regimens|preparative|patients|children)|different regimens|several regimens|two (?:treatments|regimens|arms)|either|remaining|control arm|some patients|more than one|most common|majority|various|combined with or without|with or without|versus|vs|additional conditioning|both regimens|in the other|in the remaining)\\b",
    "i",
  )
  if alternatives.pattern_test(study) {
    return missing()
  }
  if key == text("I") {
    if busulfan.pattern_test(all) {
      return missing()
    }
    if radiation.pattern_test(all) {
      // Parse the whole reported dose interval. Never use a central value,
      // dose rate or per-fraction dose to exclude a potentially eligible arm.
      let rx = pattern(
        "(?:TBI|total.body irradiation|全身照射)(?: dose)?[ :=(]*(\\d+(?:\\.\\d+)?)\\s*\\(\\s*(?:range[ ,:]*)?(\\d+(?:\\.\\d+)?)\\s*(?:-|to)\\s*(\\d+(?:\\.\\d+)?)\\s*\\)\\s*(c?gy)\\b",
        "i",
      )
      let matches = valid
        .each(fn(i, _) { object([("m", rx.exec(lines.item(i))), ("i", i)]) })
        .select(fn(x, _) { x.field("m").truth() })
      if matches.field("length") != num(1) ||
        pattern(
          "dose rate|fractions?|split|per day|daily|twice|boost|divided|additional (?:TBI|irradiation)|\\/min|\\bx\\s*\\d+|\\d+ *[x×] *\\d+",
          "i",
        ).pattern_test(lines.item(matches.at_index(0).field("i"))) {
        return missing()
      }
      let entry_5 = matches.at_index(0)
      let i = entry_5.field("i")
      let m = entry_5.field("m")
      let rest = all.replace(m.at_index(0), text(""))
      if !setting.pattern_test(lines.item(i)) ||
        pattern(
          "\\d\\s*\\)?\\s*c?gy\\b|per fraction|dose rate|additional irradiation|total lymphoid irradiation|cranial boost|fractions? of",
          "i",
        ).pattern_test(rest) {
        return missing()
      }
      let unit = if m.at_index(4).lower() == text("cgy") {
        num(100)
      } else {
        num(1)
      }
      let entry_6 = m
        .slice(num(1), num(4))
        .each(fn(v, _) { v.as_number().divided_by(unit) })
      let central = entry_6.at_index(0)
      let low = entry_6.at_index(1)
      let high = entry_6.at_index(2)
      if low.gt(num(0)) &&
        low.lte(central) &&
        central.lte(high) &&
        high.lt(plan.field("minimum")) &&
        cited.includes(i) &&
        cited.all(fn(j, _) { j == i || radiation.pattern_test(lines.item(j)) }) {
        return semantic_fact(
          text("I"),
          text("全身照射剂量范围 ") +
          low +
          text("–") +
          high +
          text(" Gy，最高剂量低于 ") +
          plan.field("minimum") +
          text(" Gy，题摘无白消安组"),
          cited,
          list([i]),
          missing(),
        )
      }
      return missing()
    }
    if pattern(
        "irradiation|radiotherapy|TBI|total.body|separate (?:cohort|groups)|other agents|in addition to|supplemented with",
        "i",
      ).pattern_test(all) {
      return missing()
    }
    let combos = pattern(
      "\\b(?:treosulfan|melphalan|fludarabine|etoposide|cyclophosphamide|thiotepa|carboplatin|cytarabine|carmustine|clofarabine|idarubicin|alemtuzumab|rituximab|ATG)\\b",
      "ig",
    )
    let i = valid.find(fn(j, _) {
      let s = lines.item(j)
      let drugs = new_set(
        s.lower().match_text(combos).fallback(fn() { list([]) }),
      )
      return drugs.field("size").gte(num(2)) &&
        setting.pattern_test(s) &&
        semantic_patients.pattern_test(s) &&
        pattern(
          "(?:\\bn\\s*=\\s*\\d+|\\b(?:\\d+|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (?:[a-z-]+ )?(?:patients|children|recipients|participants)|all patients|entire cohort)",
          "i",
        ).pattern_test(s) &&
        pattern(
          "receiv(?:ing|ed)|given|treated with|preparation (?:with|combining)|conditioned with|regimen of|consisted of",
          "i",
        ).pattern_test(s) &&
        !pattern(
          "were excluded|previously|in vitro|for comparison|did not|ineligible|chemotherapy before conditioning|induction|some of|subset of|only \\d+|one of",
          "i",
        ).pattern_test(s)
    })
    if !i.truth() ||
      !cited.includes(i) ||
      !cited.all(fn(j, _) {
        j == i ||
        lines
        .item(j)
        .match_text(combos)
        .fallback(fn() { list([]) })
        .any(fn(v, _) { lines.item(i).lower().includes(v.lower()) })
      }) {
      return missing()
    }
    if !pattern(
        "conditioning|preparative|preparation (?:with|combining)|conditioned with",
        "i",
      ).pattern_test(lines.item(i)) {
      return missing()
    }
    return semantic_fact(
      text("I"),
      text(
        "方法段将研究人群与具体的其他联合预处理方案对应，未涉及白消安或全身照射",
      ),
      cited,
      list([i]),
      missing(),
    )
  }
  if semantic_potential_contrast.pattern_test(study) ||
    pattern(
      "pharmacokinetic|adjustment|range of doses|dose monitoring|dose levels?|stepwise|dosing strategies|varying|individuali[sz]ed|therapeutic range|target concentration|\\b(?:RIC|MAC)\\b|lower.{0,25}dose|separate regimens",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let single = valid.find(fn(i, _) {
    pattern(
      "\\ball (?:the )?(?:study |enrolled |consecutive )?(?:patients|cases|subjects|recipients|children) (?:received|were treated with|underwent|were conditioned with|were given)",
      "i",
    ).pattern_test(lines.item(i)) &&
    pattern("conditioning|preparative regimen|conditioned with", "i").pattern_test(
      lines.item(i),
    ) &&
    !pattern(
      "\\bor\\b|[<>≤≥]|[±]|adjust|titration|range|dose escalation|according to|individually|except|depending on|unless|additional|followed by either",
      "i",
    ).pattern_test(lines.item(i))
  })
  if !single.truth() ||
    !cited.includes(single) ||
    !cited.all(fn(j, _) {
      !j.truth() || j == single || setting.pattern_test(lines.item(j))
    }) {
    return missing()
  }
  let s = lines.item(single)
  let drug_dose = pattern(
    "\\b(?:busulfan|busulphan|Bu|TBI|total.body irradiation)[ (=:]*(?:at |of |dose of |at a dose of )?\\d+(?:\\.\\d+)?\\s*(?:mg\\/(?:kg|m)|c?gy)",
    "i",
  )
  let schedule = pattern(
    "\\d+(?:\\.\\d+)?\\s*(?:mg\\/kg|mg\\/m|g\\/m|c?gy)", "ig",
  )
  if !drug_dose.pattern_test(s) ||
    s
    .match_text(schedule)
    .fallback(fn() { list([]) })
    .field("length")
    .lt(num(2)) {
    return missing()
  }
  let other_doses = flag(
    valid.any(fn(i, _) {
      i != single &&
      setting.pattern_test(lines.item(i)) &&
      drug_dose.pattern_test(lines.item(i))
    }),
  )
  if !other_doses.truth() {
    return semantic_fact(
      text("C"),
      text(
        "方法段明确全组采用同一联合预处理及固定剂量，题摘无方案、剂量或时机对照",
      ),
      cited,
      list([single]),
      missing(),
    )
  }
  missing()
}

///|
fn semantic_actual_exposure(
  ctx : Wire,
  plan : Wire,
  cited : Wire,
  valid : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  let other = pattern(
    "\\b(?:busul(?:ph|f)an|bu|bu.?cy|cy.?bu|bu.?flu|flu.?bu|bulsulfan|myleran|busilvex|busulfex)\\b|白消安|马利兰",
    "i",
  )
  if other.pattern_test(all) ||
    semantic_potential_contrast.pattern_test(all) ||
    pattern(
      "\\b(?:also received|additional irradiation|boost|total lymphoid|partial body|per fraction|per day|twice daily|fraction size|per session|dose rate|cranial|testicular|and.or|other doses?|alternatives?|others received|additional treatment|some patients|remaining|one group|low and high|other patients)\\b|(?:x|×)\\s*\\d+\\s*c?gy|\\d+\\s*c?gy\\s*(?:x|×)\\s*\\d+|每次|分次剂量",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let radiation = pattern(
    "\\b(?:TBI|total.body irradiation)\\b|全身照射", "i",
  )
  let own_dose = pattern(
    "(?:all (?:patients|children|subjects|recipients)|entire cohort|conditioning regimen|preparative regimen|were conditioned|patients received|transplantation strategy|全组|预处理)",
    "i",
  )
  let explicit = pattern(
    "total dose|single dose|total (?:of )?\\d|single.fraction|cumulative dose|总剂量|单次照射",
    "i",
  )
  fn levels(s : Wire) -> Wire {
    s
    .match_all(pattern("(\\d+(?:\\.\\d+)?)\\s*(c?gy)\\b", "ig"))
    .to_list()
    .each(fn(m, _) {
      m
      .at_index(1)
      .as_number()
      .divided_by(
        if m.at_index(2).field("length") == num(3) {
          num(100)
        } else {
          num(1)
        },
      )
    })
  }
  let doses = levels(all)
  if doses.field("length").truth() &&
    radiation.pattern_test(all) &&
    js_min(doses.to_list()).gt(num(0)) &&
    js_max(doses.to_list()).lt(plan.field("minimum")) &&
    !pattern("\\/\\s*(?:min|h|d|s)\\b|fractions? of|dose per", "i").pattern_test(
      all,
    ) {
    let i = valid.find(fn(i, _) {
      radiation.pattern_test(lines.item(i)) &&
      levels(lines.item(i)).field("length").truth() &&
      explicit.pattern_test(lines.item(i)) &&
      !semantic_ambiguity.pattern_test(lines.item(i))
    })
    let own = valid.find(fn(j, _) {
      abs(i - j).lte(num(1)) &&
      own_dose.pattern_test(lines.item(j)) &&
      !semantic_ambiguity.pattern_test(lines.item(j))
    })
    if i.truth() &&
      own.truth() &&
      cited.all(fn(j, _) {
        j == i ||
        j == own ||
        (j == num(0) && radiation.pattern_test(lines.item(j)))
      }) {
      return semantic_fact(
        text("I"),
        text("研究预处理明确给出的全身照射总剂量低于 ") +
        plan.field("minimum") +
        text(" Gy，未见白消安替代组"),
        cited,
        list([i, own]),
        missing(),
      )
    }
  }
  if radiation.pattern_test(all) ||
    pattern(
      "irradiation|radiotherapy|(?:different|two|alternative|multiple|various) regimens|second conditioning|other treatment|either|versus|\\bvs\\b|several (?:patients|subjects)",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let drug = pattern(
    "\\b(?:treosulfan|melphalan|fludarabine|etoposide|thiotepa|cyclophosphamide|carboplatin|carmustine|cytarabine|cladribine|alemtuzumab|rituximab)\\b",
    "ig",
  )
  let i = valid.find(fn(i, _) {
    own_dose.pattern_test(lines.item(i)) &&
    pattern(
      "consisted (?:only )?of|comprised|combination of|all (?:patients|children|subjects|recipients) received|均接受",
      "i",
    ).pattern_test(lines.item(i)) &&
    !semantic_ambiguity.pattern_test(lines.item(i)) &&
    new_set(lines.item(i).lower().match_text(drug).fallback(fn() { list([]) }))
    .field("size")
    .gte(num(2)) &&
    pattern("mg\\/(?:kg|m)|with|and|plus", "i").pattern_test(lines.item(i))
  })
  if i.truth() &&
    pattern("conditioning|preparative|预处理", "i").pattern_test(
      lines.item(i),
    ) &&
    cited.includes(i) &&
    cited.all(fn(j, _) {
      j == i ||
      pattern("conditioning|preparative|transplant|预处理", "i").pattern_test(
        lines.item(j),
      )
    }) {
    return semantic_fact(
      text("I"),
      text(
        "明确列出的全组预处理组合不含目标药物或全身照射",
      ),
      cited,
      list([i]),
      missing(),
    )
  }
  missing()
}

///|
// Hard stops apply equally to old and new proofs. In particular a number
// attached to an arm, toxicity, dose or follow-up is not an enrollment total.
#export_name("exclusionVeto")
pub fn exclusion_veto(ctx : Wire, key : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if key == text("P") {
    if lines.any(fn(s, _) {
        semantic_range_of(s)
        .present(fn(available_7) { available_7.field("high") })
        .lte(num(21)) &&
        !semantic_unrelated_age.pattern_test(s)
      }) ||
      pattern(
        "(?:age[ds]?|children|subjects|patients|adolescents?) (?:under|≤|<|younger than)\\s*(?:18|21|22)\\b|young adults? only|pediatric (?:subgroup|results)|(?:儿童|青少年)(?:组|亚组)",
        "i",
      ).pattern_test(all) {
      return text("eligible_age_or_subgroup")
    }
  }
  if key == text("N") &&
    pattern(
      "\\b(?:per (?:site|center|centre|arm|group)|in (?:one|each|either|the first|the second) (?:arm|group)|in (?:the )?(?:experimental|control) (?:arm|group)|remaining participants|additional cohort|subset of|subcohort|among the first|one of the groups)\\b|每(?:组|队列|中心)|分为两组",
      "i",
    ).pattern_test(all) {
    return text("possible_partial_count")
  }
  if key == text("O") &&
    (
      eligible_outcome.pattern_test(all) ||
      semantic_endpoint_alerts(
        all.replace(
          pattern(
            "\\bacute (?:gvhd|graft.versus.host disease)(?: \\(gvhd\\))?", "ig",
          ),
          text("aGVHD"),
        ),
      ).truth()
    ) {
    return text("possible_target_endpoint")
  }
  if key == text("I") &&
    pattern(
      "\\b(?:busulfex|myleran|busilvex|bulsulfan|BuMel|MelBu|BuCy\\d*|BuFlu\\d*|FluBu\\d*|BuCyMel|BuCyVP\\d*|BuThio|ThioBu|FTBI|fTBI\\d+)\\b|马利兰",
      "i",
    ).pattern_test(all) {
    return text("possible_eligible_drug")
  }
  if key == text("C") &&
    pattern(
      "\\b(?:lower dose|higher dose|dose increase|another (?:dose|regimen)|other (?:patients|children) received|dose.response|time of administration|sequence of (?:the |drug )?administration|different schedules|dose.adjusted|dose modifications?|varying doses|different intensit\\w*|dose reduction|dose de.escalation)\\b",
      "i",
    ).pattern_test(all) {
    return text("possible_exposure_contrast")
  }
  missing()
}
