///|
// Opt-in interpretation recorded separately from the signed source document.
// Derive the minimum from the project and give it its own AND gate.
#export_name("priorityPlan")
pub fn priority_plan(ports : Wire, version : Wire, base : Wire) -> Wire {
  if !base.truth() || version.field("status") != text("locked") {
    return missing()
  }
  let count = base
    .field("sets")
    .field("D")
    .select(fn(r, _) { r.field("category") == text("sample") })
  let n = count
    .at_index(0)
    .present(fn(available_1) { available_1.field("value") })
  if count.field("length") != num(1) ||
    count.at_index(0).field("field") != text("count") ||
    count.at_index(0).field("op") != text("greater_or_equal") ||
    !safe_integer(n) ||
    n.lt(num(2)) ||
    !pattern(
      "混合年龄人群未单独报告儿童数据|mixed ages? without separate",
      "i",
    ).pattern_test(base.field("clauses").field("P")) {
    return missing()
  }
  let sets = object([])
    .merge(base.field("sets"))
    .merge(
      object([
        (
          "D",
          base
          .field("sets")
          .field("D")
          .select(fn(r, _) { r.field("category") != text("sample") }),
        ),
        ("N", count),
      ]),
    )
  let keys_ = keys(sets)
  let ids = from_entries(
    keys_.each(fn(k, _) {
      list([k, sets.item(k).each(fn(r, _) { r.field("id") })])
    }),
  )
  let blocks = list([])
  let groups = object([])
  let clauses = object([]).merge(base.field("clauses"))
  let confirmation = text(
      "项目初筛确认：所有研究设计均要求研究总人数 ≥ ",
    ) +
    n +
    text("，不以单组或事件数代替。")
  for k in keys_.items() {
    let texts = new_set(sets.item(k).each(fn(r, _) { r.field("quote") })).to_list()
    if k == text("N") {
      ignore(texts.append(confirmation))
    }
    groups.assign(
      k,
      texts.each(fn(text_, _) {
        blocks.append(object([("text", text_)])) - num(1)
      }),
    )
  }
  clauses.assign(text("N"), confirmation)
  clauses.assign(
    text("P"),
    clauses.field("P") +
    text(
      "；混龄且题摘未单报儿童结果可排除，年龄仅有中位数不算混龄。",
    ),
  )
  let panel = ports.initial_panel(
    object([
      ("groups", groups),
      ("required", keys_),
      ("blocks", blocks),
      ("sourceVersion", version.field("id")),
    ]),
  )
  return object([])
    .merge(base)
    .merge(
      object([
        ("sets", sets),
        ("clauses", clauses),
        ("ids", ids),
        ("panel", panel),
        ("minimumCount", n),
        ("confirmation", confirmation),
      ]),
    )
}

///|
fn priority_normalize(s : Wire) -> Wire {
  s
  .replace(pattern("\\s+", "gu"), text(" "))
  .replace(pattern("[‐‑–—]", "g"), text("-"))
}

///|
let priority_child : Wire = pattern(
  "\\b(?:p[ae]+diatric|children|infants?|adolescents?|childhood|child|juvenile|youth)\\b|儿童|青少年",
  "i",
)

///|
let priority_separate : Wire = pattern(
  "\\b(?:p[ae]+diatric|children|adolescents?|younger|aged? (?:under|below|<)|under (?:18|21)|≤\\s*21|0[- ]21|age.group|age.stratif|subgroups?|stratified by age|separately|according to age|age.specific)\\b|分层|分组|儿童组|分别报告",
  "i",
)

///|
let priority_patients : Wire = pattern(
  "\\b(?:patients?|subjects?|recipients?|individuals?|participants?|children|boys?|girls?|adults?|infants?)\\b|患者|病例|受者|患儿",
  "i",
)

///|
let priority_off_age : Wire = pattern(
  "donors? (?:were |with |had )?(?:a )?(?:median )?age|age (?:at|of) (?:assessment|diagnosis|onset|follow.up|survey|evaluation|testing|last)|at (?:last )?follow.up|survivors aged|age when|age of donors|months? (?:old|of age)|age at (?:puberty|menarche)|随访时|供者年龄|诊断时",
  "i",
)

///|
let priority_age_range : Wire = pattern(
  "(?:\\bages?\\b|\\baged\\b|年龄).{0,55}?(?:range[ ,:(=]*|(?:years?|yrs?)\\s*\\(\\s*|(?:ages?|aged|年龄)[ ,:(=]*|from )(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to|至|~)\\s*(\\d{1,3}(?:\\.\\d+)?)(?=\\s*(?:years?|yrs?|岁|[(),;.]|$))",
  "i",
)

///|
let priority_direct_range : Wire = pattern(
  "(?:\\baged?|\\bages|年龄)[ ,:(=]*(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to|至|~)\\s*(\\d{1,3}(?:\\.\\d+)?)\\s*(?:years?|yrs?|岁)",
  "i",
)

///|
let priority_total : Wire = pattern(
  "\\b(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s+(?:(?:consecutive|eligible|adult|p[ae]+diatric|young|evaluable|transplanted|study|male|female|high.risk|unrelated|of our)\\s+){0,3}(?:patients|recipients|subjects|participants|boys|girls|infants|children|adults|individuals)\\b|(\\d+)\\s*例(?:患者|患儿|受者)?",
  "ig",
)

///|
let priority_cohort : Wire = pattern(
  "\\b(?:this report describes|(?:materials? and )?methods: (?:one|two|three|four|five|six|seven|eight|nine|\\d+)|we (?:retrospectively |prospectively )?(?:studied|enrolled|included|analy[sz]ed|treated|evaluated|reviewed|investigated|describe|report|present|assessed|examined)|a total of|all \\d+|our (?:series|cohort)|consecutive|patients and methods|study (?:included|enrolled)|cohort of|retrospective (?:study|analysis|cohort) of)\\b|共纳入|回顾性分析|共计",
  "i",
)

///|
let priority_subgroup : Wire = pattern(
  "\\b(?:of (?:the |these |those )?\\d+|among|subset|subgroup|remaining|developed|died|relapsed|complication|responders|including|randomi[sz]ed to|in each|arm [ab]|controls?|cases? and|respectively|additional patients|others|another|per group|each group|who developed|excluded|lost to follow|survivors? of|were selected from)\\b|亚组|其中|对照组|分别|发生|死亡",
  "i",
)

///|
let priority_names : Wire = text(
  "zero one two three four five six seven eight nine ten eleven twelve",
).split(text(" "))

///|
fn priority_counts(line : Wire) -> Wire {
  return line
    .match_all(priority_total)
    .to_list()
    .each(fn(m, _) {
      m
      .at_index(1)
      .fallback(fn() { m.at_index(2) })
      .as_number()
      .otherwise(fn() {
        priority_names.index_of(
          m.at_index(1).present(fn(available_2) { available_2.lower() }),
        )
      })
    })
}

///|
let priority_act : Wire = pattern(
  "\\b(?:underwent|received|were (?:enrolled|studied|treated|included|evaluated|analy[sz]ed)|are reported|were transplanted)\\b|接受|入组",
  "",
)

///|
let priority_neg : Wire = pattern(
  "\\b(?:no (?:adults?|adult patients|children|cases)|excluded|without|not|none of|only a subset|may be|hypothetical|non.adult|in contrast to)\\b|未纳入|排除|并非",
  "i",
)

///|
fn priority_context(ports : Wire, record : Wire) -> Wire {
  let lines = ports
    .source_lines(record)
    .each(fn(x, _) { priority_normalize(x.field("text")) })
  let all = lines.join(text(" "))
  return object([
    ("lines", lines),
    ("all", all),
    (
      "valid",
      flag(lines.field("length").lte(num(101)))
      .and_then(fn() {
        flag(
          !warning.pattern_test(
            all.replace(
              pattern("\\bresponse to\\b", "ig"),
              text("treatment response"),
            ),
          ),
        )
      })
      .and_then(fn() {
        flag(
          !pattern(
            "^(?:a |our |authors?['’]? )?response to\\b|in response to (?:the|your) (?:letter|comment|article)",
            "i",
          ).pattern_test(all),
        )
      }),
    ),
  ])
}

///|
fn priority_proof(
  key : Wire,
  reason : Wire,
  indices : Wire,
  input_broad : Wire,
) -> Wire {
  let broad = input_broad.default_to(flag(false))
  return object([
    ("key", key),
    ("reason", reason),
    ("indices", new_set(list([num(0)]).concat(indices.to_list())).to_list()),
    ("broad", broad),
    ("support", flag(false)),
  ])
}

///|
fn priority_size_witness(
  ctx : Wire,
  plan : Wire,
  indices : Wire,
  positive : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if pattern(
      "\\b(?:randomi[sz]ed into|versus|two (?:arms|groups|cohorts)|controls?|additional (?:patients|subjects)|another (?:group|cohort)|and \\d+ (?:patients|children)|combined cohorts)\\b",
      "i",
    ).pattern_test(all.replace(pattern("graft.versus.host", "gi"), text(""))) {
    return missing()
  }
  let totals = lines.expand(fn(x, _) { priority_counts(x) })
  for i in indices.items() {
    let s = lines.item(i)
    let values = priority_counts(s)
    if !s.truth() ||
      borrowed.pattern_test(s) ||
      priority_subgroup.pattern_test(s) ||
      priority_neg.pattern_test(s) ||
      values.field("length") != num(1) {
      continue
    }
    if pattern(
        "\\b(?:group [ab12]|of (?:our|all|these|those|the) (?:patients|children|recipients)|out of|healthy (?:subjects|volunteers)|in addition|more than|at least|fewer than|[0-9]+ (?:and|or) [0-9]+ (?:patients|children)|donors? (?:aged|were))\\b|\\d+\\s*\\/\\s*\\d+\\s*(?:patients|children)|(?:大于|至少|超过|余|其中)\\s*\\d+例",
        "i",
      ).pattern_test(s) {
      continue
    }
    let n = values.at_index(0)
    if pattern(
        "\\d[,\\.]\\d+\\s+(?:patients|children|recipients)|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[- ]",
        "i",
      ).pattern_test(s) {
      continue
    }
    if n.lte(num(0)) || positive != flag(n.gte(plan.field("minimumCount"))) {
      continue
    }
    if !positive.truth() &&
      (
        totals.any(fn(m, _) { m.gt(n) }) ||
        lines.any(fn(t, _) {
          t != s &&
          priority_cohort.pattern_test(t) &&
          priority_counts(t).any(fn(m, _) { m != n })
        }) ||
        pattern(
          "\\b(?:n\\s*=\\s*\\d{2,}|hundred|thousand|[a-z]+-(?:one|two|three|four|five|six|seven|eight|nine) patients)\\b",
          "i",
        ).pattern_test(all)
      ) {
      continue
    }
    let part = s.match_text(
      pattern(
        "^(?:methods: )?(?:\\d+|one|two|three|four|five|six|seven|eight|nine) (?:children|patients|recipients)\\b.{0,85}were diagnosed with",
        "i",
      ),
    )
    let strata = s
      .match_all(pattern("\\bn\\s*=\\s*(\\d+)", "ig"))
      .to_list()
      .each(fn(m, _) { m.at_index(1).as_number() })
    let diagnostic_total = part
      .and_then(fn() { flag(strata.field("length").gte(num(2))) })
      .and_then(fn() { flag(strata.fold(fn(sum, v) { sum + v }, num(0)) == n) })
    if diagnostic_total.truth() {
      return object([])
        .merge(
          priority_proof(
            text("N"),
            text("诊断分层人数合计 ") +
            n +
            text(" 例") +
            (if positive.truth() {
              text("，达到")
            } else {
              text("，低于")
            }) +
            text("研究样本下限 ") +
            plan.field("minimumCount") +
            text(" 例"),
            list([i]),
            missing(),
          ),
        )
        .merge(object([("support", positive)]))
    }
    if pattern("\\b(?:results|conclusion):", "i").pattern_test(s) &&
      !priority_cohort.pattern_test(s) {
      continue
    }
    if !priority_cohort.pattern_test(s) &&
      !(i == num(0) &&
      pattern("series of|report of|study of|experience (?:with|in)", "i").pattern_test(
        s,
      )) &&
      !(priority_act.pattern_test(s) &&
      pattern(
        "^(?:(?:methods|patients|subjects|results|patients and methods)[:. ]+)?(?:\\d+|one|two|three|four|five|six|seven|eight|nine)\\b",
        "i",
      ).pattern_test(s)) {
      continue
    }
    return object([])
      .merge(
        priority_proof(
          text("N"),
          text("研究总样本 ") +
          n +
          text(" 例") +
          (if positive.truth() { text("，达到") } else { text("，低于") }) +
          text("各设计统一下限 ") +
          plan.field("minimumCount") +
          text(" 例"),
          list([i]),
          missing(),
        ),
      )
      .merge(object([("support", positive)]))
  }
  missing()
}

///|
fn priority_age_witness(ctx : Wire, indices : Wire, local_ : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  let explicit_separate = flag(priority_separate.pattern_test(all))
  if lines.any(fn(s, _) {
      let m = priority_direct_range.exec(s)
      return m.truth() && m.at_index(2).as_number().lte(num(21))
    }) {
    return missing()
  }
  if explicit_separate.truth() ||
    priority_child.pattern_test(all) ||
    pattern(
      "age\\s*(?:≤|<)|\\b(?:younger|minor|aged under|peds)\\b|未成年", "i",
    ).pattern_test(all) {
    return missing()
  }
  for i in indices.items() {
    let s = lines.item(i)
    if borrowed.pattern_test(s) ||
      priority_off_age.pattern_test(s) ||
      priority_neg.pattern_test(s) ||
      pattern(
        "age.{0,60}(?:months|days|weeks)|donor age|at the time of (?:analysis|survey)|age at study",
        "i",
      ).pattern_test(s) {
      continue
    }
    let m = priority_age_range
      .exec(s)
      .fallback(fn() { priority_direct_range.exec(s) })
    if m.truth() &&
      m.at_index(1).as_number().lte(m.at_index(2).as_number()) &&
      m.at_index(2).as_number().lte(num(120)) &&
      m.at_index(2).as_number().gte(num(22)) &&
      (
        priority_patients.pattern_test(s) ||
        pattern("age at (?:transplant|hsct|hct|bmt)|移植年龄", "i").pattern_test(
          s,
        ) ||
        (
          !local_.truth() &&
          priority_patients.pattern_test(all) &&
          pattern("median age|age range", "i").pattern_test(s)
        )
      ) {
      if m.at_index(1).as_number().gte(num(22)) {
        return priority_proof(
          text("P"),
          text("本研究年龄范围 ") +
          m.at_index(1) +
          text("–") +
          m.at_index(2) +
          text(" 岁，均在目标年龄外"),
          list([i]),
          missing(),
        )
      }
      if !local_.truth() ||
        pattern(
          "age at (?:transplant|hsct|hct|bmt)|(?:patients|recipients) (?:were )?aged|移植年龄",
          "i",
        ).pattern_test(s) {
        return priority_proof(
          text("P"),
          text("混合年龄 ") +
          m.at_index(1) +
          text("–") +
          m.at_index(2) +
          text(" 岁，题摘未单报儿童数据"),
          list([i]),
          flag(true),
        )
      }
    }
    if pattern(
        "\\b(?:adult (?:patients|recipients|subjects|population|cohort|participants)|in adults\\b|of adults with|adults (?:undergoing|who|receiving|with)|adults only)\\b|成年患者|成人受者",
        "i",
      ).pattern_test(s) &&
      (
        i == num(0) ||
        priority_cohort.pattern_test(s) ||
        priority_act.pattern_test(s) ||
        (
          !local_.truth() &&
          pattern(
            "study|analysis|trial|enrolled|investigat|assessed|transplant", "i",
          ).pattern_test(s)
        )
      ) &&
      !pattern(
        "adult (?:donor|stem cell)|adult survivors of|young adults?|childhood|transition|adult donors?|donors? (?:were )?adults?|adult onset|adult.onset|survivors of childhood",
        "i",
      ).pattern_test(all) {
      return priority_proof(
        text("P"),
        text("题摘明确研究成人，未列独立儿童结果"),
        list([i]),
        flag(true),
      )
    }
  }
  missing()
}

///|
#export_name("localLabels")
pub fn local_labels(
  ports : Wire,
  record : Wire,
  plan : Wire,
  input_ninth : Wire,
) -> Wire {
  let ninth = input_ninth.default_to(flag(false))
  let ctx = priority_context(ports, record)
  if !ctx.field("valid").truth() || !plan.field("minimumCount").truth() {
    return missing()
  }
  let ix = ctx.field("lines").each(fn(_, i) { i })
  let title = ctx.field("lines").at_index(0)
  if pattern(
      "systematic (?:literature )?review|meta.analysis|\\bcase report\\b", "i",
    ).pattern_test(title) {
    let w = verify_domain(
      ports,
      record,
      plan,
      text("D"),
      list([num(0), num(0)]),
      missing(),
    )
    if w.truth() {
      return object([])
        .merge(w)
        .merge(object([("key", text("D")), ("support", flag(false))]))
    }
  }
  if ninth.truth() {
    return priority_size_witness(ctx, plan, ix, flag(false)).fallback(fn() {
      priority_age_witness(ctx, ix, flag(true))
    })
  }
  if !exclusion_veto(ctx, text("N")).truth() {
    let sample = priority_size_witness(ctx, plan, ix, flag(false))
    if sample.truth() {
      return sample
    }
  }
  if !exclusion_veto(ctx, text("P")).truth() {
    return priority_age_witness(ctx, ix, flag(true))
  }
  missing()
}

///|
// A different outcome must have positive evidence of its own. Link the
// title or objective to an actual measured endpoint, and scan the entire
// abstract for alternatives, late effects or an incompletely listed endpoint.
let priority_possible_outcome : Wire = pattern(
  "chronic.{0,40}(?:graft|gvh)|chronic.{0,20}host|c-gvhd|\\bgvhd\\b|(?:late|long.term) (?:effects?|toxicit|complicat)|second.{0,30}(?:cancer|malignan|tumou?r|neoplasm)|subsequent malignan|hepatic (?:failure|injury|toxicity)|liver (?:injury|disease)|vision|ophthalm|cognitive|cerebral|neuro|central nervous|reproductive|sexual|sperm|amenorr|hypogonad|puberty|pubertal|hormon|pituitary|height|short stature|other (?:outcomes?|complications?|endpoints?)|including but not limited|among others|multiple (?:outcomes?|endpoints?)|secondary (?:outcome|endpoint)|spectrum of",
  "i",
)

///|
let priority_intent : Wire = pattern(
  "aim|objective|purpose|we (?:examined|investigated|evaluated|assessed|studied|analy[sz]ed|compared|determined)|this (?:study|trial)|primary (?:endpoint|outcome)|were (?:studied|evaluated|assessed|analy[sz]ed)|investigat|目的|探讨",
  "i",
)

///|
let priority_result : Wire = pattern(
  "\\b(?:results?|observed|reported|occurred|significantly|higher|lower|associated|incidence|increased|decreased|improved|found|died|reduced|risk|rates?|correlated|predicted|achieved|recovered|failure)\\b|\\d\\s*%|结果|发生率",
  "i",
)

///|
let priority_endpoints : Wire = list([
  list([
    pattern(
      "costs?|resource utilization|hospitalization|outpatient|hospital stay|inpatient|length of stay",
      "i",
    ),
    text("资源利用及住院情况"),
  ]),
  list([
    pattern(
      "response rate|complete remission|partial response|treatment response|remission rate",
      "i",
    ),
    text("缓解或治疗应答"),
  ]),
  list([
    pattern("quality of life|health.related quality|qol|hrqol", "i"),
    text("生活质量"),
  ]),
  list([
    pattern("bone mineral density|osteonecrosis|avascular necrosis", "i"),
    text("骨骼结局"),
  ]),
  list([
    pattern(
      "\\b(?:overall survival|disease.free survival|event.free survival|progression.free survival|survival rate|mortality|relapse|relapses|relapsed|relapse.free|leukemia.free survival|OS|DFS|EFS|PFS|TRM|NRM|RFS|LFS)\\b",
      "i",
    ),
    text("生存、复发或死亡"),
  ]),
  list([
    pattern(
      "engraftment|chimerism|graft (?:failure|rejection)|(?:ha?ematological|neutrophil|platelet|ha?ematopoietic) recovery",
      "i",
    ),
    text("植入或嵌合"),
  ]),
  list([
    pattern("acute graft.versus.host|\\baGVHD\\b|acute GVHD", "i"),
    text("急性移植物抗宿主病"),
  ]),
  list([
    pattern(
      "pharmacokinet|clearance|concentration|bioavailabilit|\\bAUC\\b|target exposure",
      "i",
    ),
    text("药代动力学"),
  ]),
  list([
    pattern("mucositis|stomatitis|saliva(?:ry)?|dental|periodontal", "i"),
    text("口腔并发症"),
  ]),
  list([
    pattern(
      "infection|microbiome|bacteremia|cytomegalovirus|reactivation|viremia|adenovirus|fungal|\\bCMV\\b",
      "i",
    ),
    text("感染"),
  ]),
  list([
    pattern(
      "ha?emorrhagic cystitis|renal|kidney|creatinine|nephrotox|\\baki\\b", "i",
    ),
    text("泌尿系统结局"),
  ]),
  list([
    pattern("pulmonary|lung function|respiratory|bronchiolitis", "i"),
    text("肺部结局"),
  ]),
  list([
    pattern("immune reconstitution|t.cell recovery|lymphocyte recovery", "i"),
    text("免疫重建"),
  ]),
  list([
    pattern(
      "echocardiogra|cardiomyopathy|cardiac|heart failure|ventricular", "i",
    ),
    text("心脏结局"),
  ]),
  list([pattern("iron overload|ferritin", "i"), text("铁负荷")]),
])

///|
fn priority_other_endpoint(ctx : Wire, cited : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if !lines.at_index(1).truth() ||
    eligible_outcome.pattern_test(all) ||
    priority_possible_outcome.pattern_test(
      all.replace(pattern("acute gvhd", "ig"), text("aGVHD")),
    ) {
    return missing()
  }
  let idx = lines
    .each(fn(_, i) { i })
    .select(fn(i, _) { i.truth() && !borrowed.pattern_test(lines.item(i)) })
  for pair_3 in priority_endpoints.items() {
    let topic = pair_3.at_index(0)
    let name = pair_3.at_index(1)
    let objective = idx
      .find(fn(i, _) {
        priority_intent.pattern_test(lines.item(i)) &&
        topic.pattern_test(lines.item(i))
      })
      .fallback(fn() {
        if topic.pattern_test(lines.at_index(0)) {
          num(0)
        } else {
          num(-1)
        }
      })
    let reported = idx.find(fn(i, _) {
      i.gt(objective) &&
      priority_result.pattern_test(lines.item(i)) &&
      topic.pattern_test(lines.item(i)) &&
      !pattern("planned|will (?:be|report)|historical|previously", "i").pattern_test(
        lines.item(i),
      )
    })
    if objective.lt(num(0)) ||
      reported == missing() ||
      !cited.all(fn(i, _) {
        topic.pattern_test(lines.item(i)) ||
        (
          i.gt(reported) &&
          topic.pattern_test(lines.at_index(0)) &&
          pattern(
            "this (?:adverse )?(?:effect|event|toxicity|complication)|these findings",
            "i",
          ).pattern_test(lines.item(i))
        )
      }) ||
      !cited.any(fn(i, _) {
        i == objective ||
        i == reported ||
        priority_result.pattern_test(lines.item(i))
      }) {
      continue
    }
    if !topic.pattern_test(lines.at_index(0)) &&
      !pattern(
        "primary (?:endpoint|outcome)|only (?:endpoint|outcome)|study (?:aimed|evaluated)|our aim|objective|purpose|we (?:investigated|assessed|evaluated|studied|examined)",
        "i",
      ).pattern_test(lines.item(objective)) {
      continue
    }
    return priority_proof(
      text("O"),
      text("题摘的研究主题与实测结果为") +
      name +
      text("，不符指定并发症"),
      cited.to_list().concat(list([objective, reported])),
      flag(true),
    )
  }
  missing()
}

///|
// Recognize a new subject only when it is named in the title, the
// objective and quantified results. Transplant and therapy words do not
// identify an endpoint. Every proposed line must support the same subject.
fn priority_linked_endpoint(ctx : Wire, cited : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if !lines.at_index(1).truth() ||
    eligible_outcome.pattern_test(all) ||
    priority_possible_outcome.pattern_test(all) ||
    pattern(
      "complications|toxicities|late effects|adverse events|long.term outcomes|morbidity",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  fn words(s : Wire) -> Wire {
    new_set(
      s
      .lower()
      .match_text(pattern("[a-z]{6,}", "g"))
      .fallback(fn() { list([]) })
      .select(fn(v, _) {
        !pattern(
          "patient|transplan|pediatric|paediatric|children|adolescent|recipien|allogene|autolog|infant|hematop|haematop|marrow|umbilical|unrelated|identical|haploid|disease|therapy|treat|survivor|clinical|diagnos|outcome|condition|preparat|medicat|dosage|regimen|administr|cyclophosphamide|busulf|treosulf|irradiation|leuk|lymph|anemia|anaemia|myel|neuro|cancer|malignan|syndrome|tumour|chronic|malignant|prognos|efficacy|safety|therapeutic|experience|factor|cohort|associated|observed|random|retrospect|prospect|compar|investigat|analysis|assess|follow|higher|associat|result|primary|response|effects|increased|during|before|without|undergoing|between|months|significan|survival|improved|intensity|intraven|reports?|relation|controlled|related|versus|severe|prevention|different|development|evaluation|following|treatment",
          "",
        ).pattern_test(v)
      }),
    )
  }
  let tokens = lines.each(fn(x, _) { words(x) })
  for word in tokens.at_index(0).items() {
    if !cited.all(fn(i, _) { tokens.item(i).has(word) }) {
      continue
    }
    let goal = lines.position(fn(s, i) {
      i.gt(num(0)) &&
      !borrowed.pattern_test(s) &&
      priority_intent.pattern_test(s) &&
      tokens.item(i).has(word)
    })
    if goal.lt(num(1)) {
      continue
    }
    let outcome = lines.position(fn(s, i) {
      i.gt(goal) &&
      !borrowed.pattern_test(s) &&
      !priority_neg.pattern_test(s) &&
      tokens.item(i).has(word) &&
      priority_result.pattern_test(s) &&
      pattern("\\d+(?:\\.\\d+)?\\s*(?:%|patients|cases)|p\\s*[<=>]", "i").pattern_test(
        s,
      )
    })
    if outcome.gt(goal) && cited.any(fn(i, _) { i == outcome || i == goal }) {
      return priority_proof(
        text("O"),
        text("题名、研究目的及定量结果共同指向其他主题（") +
        word +
        text("）"),
        cited.to_list().concat(list([goal, outcome])),
        flag(true),
      )
    }
  }
  missing()
}

///|
fn priority_comparison(ctx : Wire, cited : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  let cleaned = all.replace(
    pattern("graft[ -]versus[ -]host", "gi"),
    text("GVHD"),
  )
  if pattern(
      "randomi[sz]|(?:different|multiple|various|alternative|two|other) (?:conditioning|regimens?|doses?|levels)|compar\\w*.{0,45}(?:regimens?|doses?)|dose.{0,35}(?:groups?|timing|adjust|relationship|variation|response|escalat|intensit|pharmacokinetic|compar)|pharmacokinet|stratifi|subgroup|targeted|range|timing|with or without|\\b(?:vs|versus|either|arms?)\\b|intensity groups|more than one|varied|variable|exposure",
      "i",
    ).pattern_test(cleaned) {
    return missing()
  }
  let fixed = lines.position(fn(s, i) {
    i.truth() &&
    !borrowed.pattern_test(s) &&
    !priority_neg.pattern_test(s) &&
    pattern(
      "(?:all (?:\\w+ )?(?:patients|children|recipients)|every (?:patient|subject)|entire cohort|same (?:conditioning|preparative)|uniform (?:conditioning|preparative)).{0,165}(?:conditioning|regimen|busulfan|tbi|total.body irradiation)",
      "i",
    ).pattern_test(s) &&
    pattern(
      "(?:received|given|conditioned|underwent|identical|same|uniform)", "i",
    ).pattern_test(s) &&
    pattern("\\d+\\s*(?:mg\\/(?:kg|m)|c?gy\\b)", "i").pattern_test(s)
  })
  let uniform = lines.position(fn(s, i) {
    i.truth() &&
    !borrowed.pattern_test(s) &&
    !priority_neg.pattern_test(s) &&
    pattern(
      "\\b(?:same|uniform|identical|single) (?:myeloablative |reduced.intensity )?(?:conditioning|preparative) (?:regimen|protocol|schedule)\\b",
      "i",
    ).pattern_test(s) &&
    pattern(
      "all (?:patients|subjects|recipients|children)|each (?:patient|subject)|entire cohort|both groups|uniform dose",
      "i",
    ).pattern_test(s)
  })
  if uniform.gt(num(0)) &&
    cited.all(fn(i, _) {
      i == uniform ||
      pattern("uniform|same|regimen|conditioning|single.arm", "i").pattern_test(
        lines.item(i),
      )
    }) {
    return priority_proof(
      text("C"),
      text(
        "作者明确说明研究各组使用相同预处理，未形成目标对照",
      ),
      list([uniform]).concat(cited.to_list()),
      flag(true),
    )
  }
  if fixed.gt(num(0)) &&
    cited.all(fn(i, _) {
      i == fixed ||
      pattern("received|uniform|same|conditioning|regimen|dose", "i").pattern_test(
        lines.item(i),
      )
    }) {
    return priority_proof(
      text("C"),
      text(
        "全组固定预处理，题摘未形成方案、剂量或时机比较",
      ),
      list([fixed]).concat(cited.to_list()),
      flag(true),
    )
  }
  missing()
}

///|
// Evidence is attached to study roles. A reader may point at the topic in
// the title and another at the corresponding participants in Methods.
fn priority_study_roles(
  ctx : Wire,
  key : Wire,
  cited : Wire,
  plan : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  let title = lines.at_index(0)
  let real = lines
    .each(fn(_, i) { i })
    .select(fn(i, _) { i.gt(num(0)) && !borrowed.pattern_test(lines.item(i)) })
  fn find(rx : Wire) -> Wire {
    real.find(fn(i, _) {
      rx.pattern_test(lines.item(i)) &&
      !priority_neg.pattern_test(lines.item(i))
    })
  }
  fn anchor(i : Wire) -> Wire {
    flag(cited.includes(i)).otherwise(fn() {
      flag(cited.includes(num(0))).and_then(fn() {
        flag(cited.all(fn(j, _) { j == num(0) || j == i }))
      })
    })
  }
  fn linked(i : Wire, rx : Wire) -> Wire {
    anchor(i).and_then(fn() {
      flag(cited.all(fn(j, _) { j == i || rx.pattern_test(lines.item(j)) }))
    })
  }
  if key == text("N") {
    let sizes = priority_counts(title)
    let cases = pattern(
      "\\b(one|two|three|four|five|six|seven|eight|nine|\\d+) (?:clinical )?cases?\\b",
      "i",
    ).exec(title)
    if cases.truth() &&
      pattern(
        "report of|case series|series of|cases? and (?:a )?(?:review|study) of the literature",
        "i",
      ).pattern_test(title) &&
      !pattern(
        "case.control|patients and controls|other cases|cases of (?:relapse|death|infection)|additional cases|consecutive transplants|we enrolled|prospective cohort|retrospective cohort",
        "i",
      ).pattern_test(all) {
      let n = cases
        .at_index(1)
        .as_number()
        .otherwise(fn() { priority_names.index_of(cases.at_index(1).lower()) })
      let subjects = real.select(fn(i, _) {
        pattern(
          "\\b(?:boy|girl|infant|woman|man|sister|brother|male patient|female patient)\\b",
          "i",
        ).pattern_test(lines.item(i)) &&
        pattern("\\byear.old|month.old|\\bage[ds]? \\d+", "i").pattern_test(
          lines.item(i),
        )
      })
      if n.gt(num(0)) &&
        n.lt(plan.field("minimumCount")) &&
        subjects.field("length") == n &&
        cited.includes(num(0)) &&
        cited.all(fn(j, _) { j == num(0) || subjects.includes(j) }) &&
        !lines.expand(fn(x, _) { priority_counts(x) }).any(fn(m, _) { m.gt(n) }) {
        return priority_proof(
          text("N"),
          text("题名及逐例描述证实 ") +
          n +
          text(" 例，低于统一下限 ") +
          plan.field("minimumCount"),
          cited.to_list().concat(subjects.to_list()),
          missing(),
        )
      }
    }
    if sizes.field("length") == num(1) &&
      sizes.at_index(0).gt(num(0)) &&
      sizes.at_index(0).lt(plan.field("minimumCount")) &&
      pattern(
        "\\b(?:in|of|for|among|with)\\s+(?:\\d+|one|two|three|four|five|six|seven|eight|nine)\\s+(?:consecutive |adult |pediatric )?(?:children|patients|recipients|infants|subjects)\\b",
        "i",
      ).pattern_test(title) &&
      !priority_subgroup.pattern_test(title) &&
      !priority_neg.pattern_test(title) &&
      !lines
      .expand(fn(x, _) { priority_counts(x) })
      .any(fn(n, _) { n.gt(sizes.at_index(0)) }) &&
      !pattern(
        "\\bcontrols?\\b|case.control|compared (?:with|to)|other patients|another group|randomi[sz]|additional (?:patients|cases)|subgroup|out of|[≥>]\\s*\\d+|\\bn\\s*=\\s*\\d{2,}|healthy volunteers",
        "i",
      ).pattern_test(all) {
      let i = real.find(fn(i, _) {
        priority_counts(lines.item(i)).field("length") == num(1) &&
        priority_counts(lines.item(i)).at_index(0) == sizes.at_index(0) &&
        !priority_subgroup.pattern_test(
          lines
          .item(i)
          .replace(
            pattern(
              "\\b\\d+ of \\d+ (?:hla )?(?:antigens|loci|alleles)\\b", "ig",
            ),
            text(""),
          ),
        ) &&
        !priority_neg.pattern_test(lines.item(i)) &&
        pattern(
          "retrospective|prospective|methods?:|underwent|treated|received|enrolled|included|analy[sz]ed",
          "i",
        ).pattern_test(lines.item(i))
      })
      if i.truth() && cited.all(fn(j, _) { j == num(0) || j == i }) {
        return priority_proof(
          text("N"),
          text("题名与方法均证实研究总人数为 ") +
          sizes.at_index(0) +
          text("，低于统一下限 ") +
          plan.field("minimumCount"),
          cited.to_list().concat(list([i])),
          missing(),
        )
      }
    }
  }
  if key == text("D") {
    let primary = pattern(
      "\\b(?:our (?:trial|cohort|patients|series)|we (?:enrolled|randomi[sz]ed|allocated|retrospectively|recruited)|case series|chart review|review of (?:records|charts)|retrospective review|medical records|original (?:study|research|data)|we also report|our (?:own )?data|we compared)\\b",
      "i",
    )
    if pattern("综述|\\breview", "i").pattern_test(
        plan.field("clauses").field("D"),
      ) &&
      !primary.pattern_test(all) {
      let i = find(
        pattern(
          "\\b(?:this (?:paper|report|review|article) (?:reviews|summari[sz]es|discusses) (?:the (?:current |existing |published |available )?(?:literature|evidence|treatment strategies|approaches|developments|advances)|previous studies)|this review (?:discusses|describes|outlines|addresses|covers|focuses)|in this review we)\\b",
          "i",
        ),
      )
      if i.truth() &&
        anchor(i).truth() &&
        !pattern(
          "\\b(?:we studied|case of|\\d+ (?:patients|children) (?:were|underwent)|cohort of|original analysis|prospective study of)\\b",
          "i",
        ).pattern_test(all) {
        return priority_proof(
          text("D"),
          text("作者明确说明文章综述既有研究或治疗策略"),
          cited.to_list().concat(list([i])),
          missing(),
        )
      }
    }
    if pattern("个案|病例报告|case report", "i").pattern_test(
        plan.field("clauses").field("D"),
      ) &&
      !pattern(
        "case series|another patient|two (?:patients|cases)|second (?:patient|case)|controls?|our cohort|siblings?|twins|additional cases|participants|case.control|one of (?:the|our)|\\b\\d+ (?:patients|children|cases)|we enrolled|series of",
        "i",
      ).pattern_test(
        all.replace(pattern("matched sibling|sibling donor", "gi"), text("")),
      ) {
      let one = pattern(
        "\\b(?:in|for|of|we (?:report|describe|present)|the case of|managing) (?:a|an) (?:[a-zA-Z0-9()-]+ ){0,7}(?:patient|infant|girl|boy|adolescent|child|man|woman|neonate)\\b",
        "i",
      )
      let i = find(
        pattern(
          "\\b(?:we (?:report(?:ed)?|describe[ds]?|present(?:ed)?)|this report (?:describes|reviews)|the case of|here we (?:describe|report))\\b.{0,145}\\b(?:a|an) (?:[a-zA-Z0-9()-]+ ){0,7}(?:patient|infant|girl|boy|adolescent|child|man|woman|neonate)\\b",
          "i",
        ),
      )
      if i.truth() &&
        linked(i, one).truth() &&
        one.pattern_test(lines.item(i)) &&
        (
          one.pattern_test(title) ||
          pattern(
            "\\b(?:the patient|he |she |the child|the boy|the girl|the case of|his |her )",
            "i",
          ).pattern_test(all)
        ) {
        return priority_proof(
          text("D"),
          text("作者自述单名患者的诊疗经历，符合个案报告"),
          cited.to_list().concat(list([i])),
          missing(),
        )
      }
    }
  }
  if key == text("P") {
    let mix = pattern(
      "\\b\\d+\\s+(?:children|p[ae]+diatric patients|adolescents)\\s+(?:and|vs\\.?)\\s+\\d+\\s+adults?\\b",
      "i",
    )
    let i = real.find(fn(i, _) {
      mix.pattern_test(lines.item(i)) &&
      priority_patients.pattern_test(lines.item(i)) &&
      !priority_neg.pattern_test(lines.item(i))
    })
    if i.truth() &&
      anchor(i).truth() &&
      !priority_off_age.pattern_test(lines.item(i)) &&
      !priority_separate.pattern_test(
        lines.select(fn(_, j) { j != i }).join(text(" ")),
      ) &&
      !pattern(
        "children.{0,40}(?:versus|vs\\.?|compared)|age.group|(?:child(?:ren)?|adults?|younger).{0,45}respectively|separate|stratif|younger|by age|aged? (?:under|below)|in children|pediatric (?:outcomes|results)",
        "i",
      ).pattern_test(all) &&
      !priority_child.pattern_test(lines.item(i).replace(mix, text(""))) &&
      pattern("overall|entire cohort|all (?:evaluable )?patients", "i").pattern_test(
        all,
      ) {
      return priority_proof(
        text("P"),
        text(
          "同时列出儿童和成人例数，题摘报告合并结果且未单列儿童数据",
        ),
        cited.to_list().concat(list([i])),
        flag(true),
      )
    }
    if cited.includes(num(0)) &&
      pattern(
        "\\b(?:in|of|for) adult (?!onset|donors?|stem|survivors?|cells?)(?:[a-z-]+ ){0,4}(?:leuka?emia|lymphoma|myeloma|patients|recipients)\\b",
        "i",
      ).pattern_test(title) &&
      !pattern(
        "young adults?|adolescent|p[ae]+diatric|child|infant|age.range|aged?\\b|under 2[12]|≤\\s*21|subgroup",
        "i",
      ).pattern_test(all) &&
      !priority_neg.pattern_test(title) &&
      cited.all(fn(j, _) {
        j == num(0) || pattern("\\badults?\\b", "i").pattern_test(lines.item(j))
      }) {
      return priority_proof(
        text("P"),
        text(
          "题名将研究对象限定为成人，题摘无儿童分组结果",
        ),
        cited,
        flag(true),
      )
    }
  }
  missing()
}

///|
#export_name("priorityWitness")
pub fn priority_witness(
  ports : Wire,
  record : Wire,
  plan : Wire,
  key : Wire,
  cited : Wire,
  input_positive : Wire,
  input_check : Wire,
) -> Wire {
  let positive = input_positive.default_to(flag(false))
  let check = input_check.default_to(object([]))
  let ctx = priority_context(ports, record)
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if !ctx.field("valid").truth() ||
    cited.field("length") != num(2) ||
    cited.any(fn(i, _) {
      !lines.item(i).truth() || borrowed.pattern_test(lines.item(i))
    }) {
    return missing()
  }
  if !positive.truth() {
    let veto = exclusion_veto(ctx, key)
    if key == text("O") &&
      cited.any(fn(i, _) { priority_neg.pattern_test(lines.item(i)) }) {
      return missing()
    }
    if key == text("C") &&
      pattern(
        "timing|schedule|different days|earlier|later|dose variation|adjusted doses|two dose|dose levels|\\d+(?:\\.\\d+)?\\s*(?:gy|mg\\/kg)?\\s*(?:or|and|to|-)\\s*\\d+(?:\\.\\d+)?\\s*(?:gy|mg\\/kg)",
        "i",
      ).pattern_test(all) {
      return missing()
    }
    if key == text("I") &&
      pattern(
        "per fraction|per session|dose rate alone|additional irradiation|split doses|divided doses|\\d+\\s*(?:x|×)\\s*\\d+\\s*Gy|\\d+\\s*Gy\\s*(?:x|×)\\s*\\d+|boost",
        "i",
      ).pattern_test(all) {
      return missing()
    }
    if veto.truth() {
      check.assign(text("issue"), veto)
      return missing()
    }
    let fact = priority_study_roles(ctx, key, cited, plan).fallback(fn() {
      contextual_witness(ctx, plan, key, cited, priority_endpoints)
    })
    if fact.truth() {
      return fact
    }
  }
  if key == text("N") {
    let w = priority_size_witness(ctx, plan, cited, positive)
    if w.truth() {
      return w
    }
    if positive.truth() ||
      cited.at_index(0) != cited.at_index(1) ||
      priority_counts(lines.item(cited.at_index(0))).field("length") != num(1) {
      return missing()
    }
    let s = lines.item(cited.at_index(0))
    let n = priority_counts(s).at_index(0)
    if n.gt(num(0)) &&
      n.lt(plan.field("minimumCount")) &&
      pattern(
        "^(?:methods: |patients and methods: )?(?:\\d+|one|two|three|four|five|six|seven|eight|nine) (?:children|patients|recipients)\\b.{0,80}(?:years|aged|median).{0,55}(?:were diagnosed with|underwent|received|were included)",
        "i",
      ).pattern_test(s) &&
      !priority_subgroup.pattern_test(s) &&
      !priority_neg.pattern_test(s) &&
      !lines.expand(fn(x, _) { priority_counts(x) }).any(fn(x, _) { x.gt(n) }) &&
      !pattern(
        "additional patients|another group|randomi[sz]ed|controls?|\\bn\\s*=\\s*\\d{2,}|only a subset|remaining patients",
        "i",
      ).pattern_test(all) {
      return priority_proof(
        text("N"),
        text("研究对象 ") +
        n +
        text(" 例，低于各设计统一下限 ") +
        plan.field("minimumCount") +
        text(" 例"),
        cited,
        missing(),
      )
    }
    return missing()
  }
  if positive.truth() {
    return verify_domain(ports, record, plan, key, cited, flag(true))
  }
  if key == text("D") &&
    pattern("个案|病例报告|case report", "i").pattern_test(
      plan.field("clauses").field("D"),
    ) &&
    cited.any(fn(i, _) {
      pattern("^case (?:report|presentation): (?:a|an|the) ", "i").pattern_test(
        lines.item(i),
      )
    }) &&
    pattern(
      "\\b(?:a|an) (?:girl|boy|infant|child|patient|woman|man|\\d+.year.old)\\b",
      "i",
    ).pattern_test(all) &&
    !pattern(
      "case series|second case|another patient|our cohort|two cases|we enrolled|additional (?:case|patient)",
      "i",
    ).pattern_test(all) {
    return priority_proof(
      text("D"),
      text("作者在病例报告段描述单例"),
      cited,
      missing(),
    )
  }
  if key == text("P") {
    if !pattern(
        "ha?ematopoietic|stem.cell|bone marrow|HSCT|BMT|HCT|cord blood|造血干细胞",
        "i",
      ).pattern_test(all) &&
      cited.all(fn(i, _) {
        pattern(
          "(?:renal|kidney|liver|heart|lung|cornea|organ) transplant|肾移植|肝移植",
          "i",
        ).pattern_test(lines.item(i)) &&
        !priority_neg.pattern_test(lines.item(i))
      }) {
      return priority_proof(
        key,
        text("研究对象为其他器官移植，非造血干细胞移植"),
        cited,
        missing(),
      )
    }
    if cited.any(fn(i, _) { priority_off_age.pattern_test(lines.item(i)) }) {
      return missing()
    }
    let age = priority_age_witness(ctx, cited, flag(false))
    if age.truth() {
      return age
    }
    return missing()
  }
  if key == text("O") {
    return priority_other_endpoint(ctx, cited)
      .fallback(fn() { priority_linked_endpoint(ctx, cited) })
      .fallback(fn() {
        if !priority_possible_outcome.pattern_test(all) {
          verify_domain(ports, record, plan, key, cited, missing())
        } else {
          missing()
        }
      })
  }
  if key == text("C") {
    let w = verify_domain(ports, record, plan, key, cited, missing())
    if w.truth() && !w.field("broad").truth() {
      return w
    }
    return priority_comparison(ctx, cited)
  }
  return verify_domain(ports, record, plan, key, cited, missing())
}
