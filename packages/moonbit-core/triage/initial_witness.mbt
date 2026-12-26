///|
let witness_bu : Wire = pattern(
  "\\b(?:busulfan|busulphan|bu|bucy|cybu|flubu|buflu|bulfan)\\b|白消安", "i",
)

///|
let witness_tbi : Wire = pattern(
  "\\btbi\\b|total.body irradiation|全身照射", "i",
)

///|
let eligible_outcome : Wire = pattern(
  "\\b(?:cgvhd|chronic (?:graft|gvhd)|sinusoidal (?:obstruct|occlus)|veno.occlus|venoocclus|vod|sos|second(?:ary)? (?:primary )?(?:malignan|neoplasm|cancer|tumou?r)|endocrin|thyroid|hypothyroid|gonadal|infertility|fertility|ovarian|pubert|growth|stature|metabolic syndrome|diabetes|seizure|epilep|neurolog|leukoencephalopathy|encephalopathy|cataract|ocular|testicular)|白内障|性腺|内分泌|甲状腺|慢性移植|肝窦|继发恶性|白质病|癫痫",
  "i",
)

///|
let witness_different : Wire = pattern(
  "\\b(?:compared (?:with|to)|versus|vs\\.?|randomi[sz]ed|subgroups?|higher dose|lower dose|different doses?|dose groups?|dose adjustment|dose levels|dose.response|different conditioning|two regimens|other regimens|intensity groups|dose escalation|different intensit|separate arms|alternative conditioning|arms?|stratified|with or without|area under the curve|exposure groups|two groups|dose variation|multiple regimens)\\b|分组|不同剂量|剂量组",
  "i",
)

///|
let witness_therapy : Wire = pattern(
  "\\b(?:fludarabine|cyclophosphamide|melphalan|thiotepa|treosulfan|etoposide|carboplatin|cytarabine|clofarabine|alemtuzumab|atg|antithymocyte|carmustine|idarubicin)\\b",
  "ig",
)

///|
let warning : Wire = pattern(
  "\\b(?:protocol for|we will|we plan|retracted|erratum|correction|individual patient data|pooled patient|secondary analysis|post.hoc|nested within|substudy|letter to|editorial|response to|pilot data from)\\b|二次分析|撤稿|研究方案",
  "i",
)

///|
let borrowed : Wire = pattern(
  "\\b(?:not a|not an|not limited|unlike|neither|without any evidence of|prior (?:trial|study)|example|hypothetical)\\b|^(?:background|introduction|discussion)\\b|\\b(?:previous (?:study|trial|report)|previously reported|et al|earlier studies|unlike|hypothetical|future studies|other studies)\\b|既往研究|例如|背景[:：]",
  "i",
)

///|
let witness_topics : Wire = list([
  list([
    pattern(
      "pharmacokinet|bioequivalence|clearance of (?:oral |iv )?busul|plasma concentration",
      "i",
    ),
    pattern("clearance|half.life|concentrations?|auc|bioavailability", "i"),
    text("药代动力学"),
  ]),
  list([
    pattern("mucositis|stomatitis", "i"),
    pattern("mucositis|\\bom(?:fs)?\\b|stomatitis", "i"),
    text("黏膜炎"),
  ]),
  list([
    pattern("hemorrhagic cystitis|haemorrhagic cystitis", "i"),
    pattern("cystitis|bkv.hc|\\bhc\\b", "i"),
    text("出血性膀胱炎"),
  ]),
  list([
    pattern(
      "renal (?:failure|injury|dysfunction|function)|kidney (?:injury|failure|function)",
      "i",
    ),
    pattern("renal|kidney|creatinine|glomerular", "i"),
    text("肾功能"),
  ]),
  list([
    pattern("pulmonary function|lung function|pulmonary toxicity", "i"),
    pattern("pulmonary|spirometr|lung function|fev1", "i"),
    text("肺功能"),
  ]),
  list([
    pattern(
      "blood (?:type|group)|abo (?:incompatibility|mismatch)|graft failure", "i",
    ),
    pattern("graft failure|blood group|abo mismatch|incompatible", "i"),
    text("血型或移植物衰竭"),
  ]),
  list([
    pattern(
      "viral reactivation|cytomegalovirus|fungal infection|bacteremia|viremia", "i",
    ),
    pattern(
      "reactivation|infection|cytomegalovirus|cmv|viremia|bacteremia", "i",
    ),
    text("感染"),
  ]),
  list([
    pattern("chimerism", "i"),
    pattern("chimerism|donor cells", "i"),
    text("嵌合状态"),
  ]),
  list([
    pattern("engraftment kinetics|platelet recovery", "i"),
    pattern("platelet|engraftment", "i"),
    text("植入动力学"),
  ]),
  list([
    pattern("dental (?:development|anomalies)|tooth development", "i"),
    pattern("dental|teeth|tooth", "i"),
    text("牙齿发育"),
  ]),
])

///|
#export_name("verifyDomain")
pub fn verify_domain(
  ports : Wire,
  record : Wire,
  plan : Wire,
  key : Wire,
  cited : Wire,
  input_positive : Wire,
) -> Wire {
  let positive = input_positive.default_to(flag(false))
  let lines = ports
    .source_lines(record)
    .each(fn(l, _) {
      l
      .field("text")
      .replace(pattern("\\s+", "gu"), text(" "))
      .replace(pattern("[‐‑–]", "g"), text("-"))
    })
  let title = lines.at_index(0)
  let all = lines.join(text(" "))
  let a = lines.slice(num(1), missing()).join(text(" "))
  let c = plan.field("clauses")
  if !is_array(cited) ||
    cited.field("length") != num(2) ||
    cited.any(fn(i, _) {
      !integer(i) ||
      !lines.item(i).truth() ||
      borrowed.pattern_test(lines.item(i))
    }) ||
    warning.pattern_test(all) {
    return missing()
  }
  let cit = cited.each(fn(i, _) { lines.item(i) })
  fn at(rx : Wire) -> Wire {
    lines.position(fn(s, i) {
      i.gt(num(0)) && !borrowed.pattern_test(s) && rx.pattern_test(s)
    })
  }
  fn supported(rx : Wire) -> Wire {
    flag(cit.all(fn(s, _) { rx.pattern_test(s) }))
  }
  fn hit(reason : Wire, input_extra : Wire, input_broad : Wire) -> Wire {
    let extra = input_extra.default_to(list([]))
    let broad = input_broad.default_to(flag(false))
    if extra.any(fn(i, _) { i.lt(num(0)) }) {
      return missing()
    }
    return object([
      (
        "indices",
        new_set(list([num(0)]).concat(cited.to_list()).concat(extra.to_list())).to_list(),
      ),
      ("reason", reason),
      ("broad", broad),
    ])
  }
  if positive.truth() {
    if !a.truth() ||
      pattern(
        "excluding|no patients|did not|no association with|not given|without busulfan|history of|mixed ages|adult patients|adult and pediatric|\\bprotocol\\b|case series",
        "i",
      ).pattern_test(all) {
      return missing()
    }
    if key == text("P") &&
      supported(pattern("children|p[ae]+diatric|infants", "i")).truth() &&
      pattern("allogeneic|autologous|allo.hsct|auto.hsct", "i").pattern_test(
        all,
      ) &&
      pattern("hsct|ha?ematopoietic|stem cell transplan", "i").pattern_test(all) {
      return hit(
        text("儿童移植人群"),
        list([at(pattern("allogeneic|autologous|allo.hsct|auto.hsct", "i"))]),
        missing(),
      )
    }
    if key == text("I") &&
      supported(
        pattern(
          "(?:oral|intravenous|i\\.?v\\.?)\\s+busul(?:ph|f)an|busul(?:ph|f)an (?:orally|intravenously)",
          "i",
        ),
      ).truth() {
      return hit(
        text("明确给药途径的白消安预处理"),
        missing(),
        missing(),
      )
    }
    if key == text("C") &&
      supported(
        pattern(
          "(?:compar|versus|vs\\.|different|groups?).*(?:regimens?|doses?|conditioning)|(?:dose|regimen).*(?:versus|vs\\.|compared|groups?|differ)",
          "i",
        ),
      ).truth() {
      return hit(text("方案或剂量对照"), missing(), missing())
    }
    if key == text("O") &&
      supported(eligible_outcome).truth() &&
      supported(
        pattern("incidence|developed|occurred|%|rate|patients experienced", "i"),
      ).truth() {
      return hit(text("报告指定并发症"), missing(), missing())
    }
    if key == text("D") &&
      supported(
        pattern(
          "retrospective cohort|prospective cohort|randomi[sz]ed controlled trial|retrospectively (?:analy[sz]ed|reviewed)",
          "i",
        ),
      ).truth() {
      return hit(text("队列或随机试验"), missing(), missing())
    }
    return missing()
  }
  if key == text("P") {
    if pattern(
        "two (?:groups|arms)|younger|other patients|respectively|\\band \\d+ (?:participants|patients)|child|adolescent|p[ae]+diatric|infant|mixed|subgroup|young adults|donors? aged|at follow.up|age at diagnosis|at assessment|survivors aged",
        "i",
      ).pattern_test(all) {
      return missing()
    }
    fn range(s : Wire) -> Wire {
      pattern(
        "(?:patients|recipients|participants|subjects) (?:were )?aged? (?:from )?(\\d{1,3})\\s*(?:-|to)\\s*(\\d{1,3})\\s*(?:years|yrs)|(?:age at (?:transplantation|transplant|hsct|hct)|transplant age).{0,45}range[ :,(]+(\\d{1,3})\\s*(?:-|to)\\s*(\\d{1,3})",
        "i",
      ).exec(s)
    }
    if cit.all(fn(s, _) {
        let m = range(s)
        let lo = m
          .present(fn(available_1) { available_1.at_index(1) })
          .fallback(fn() {
            m.present(fn(available_2) { available_2.at_index(3) })
          })
          .as_number()
        let hi = m
          .present(fn(available_3) { available_3.at_index(2) })
          .fallback(fn() {
            m.present(fn(available_4) { available_4.at_index(4) })
          })
          .as_number()
        return lo.gte(num(22)) && lo.lte(hi) && hi.lte(num(120))
      }) {
      return hit(
        text("入组年龄范围与 0–21 岁无交集"),
        missing(),
        missing(),
      )
    }
    if supported(
        pattern(
          "\\b(?:all (?:patients|recipients) were (?:aged )?|only (?:patients|recipients) aged )(?:>=|≥|at least )\\s*(?:2[2-9]|[3-9]\\d) years",
          "i",
        ),
      ).truth() {
      return hit(text("全组年龄下限至少 22 岁"), missing(), missing())
    }
  }
  if key == text("D") {
    let primary = pattern(
      "\\b(?:our (?:trial|cohort|patients)|we (?:enrolled|randomi[sz]ed|allocated)|case series|chart review|review of (?:records|charts)|retrospective review|medical records)\\b",
      "i",
    )
    if pattern("综述|review", "i").pattern_test(c.field("D")) &&
      !primary.pattern_test(all) &&
      supported(
        pattern(
          "systematic (?:literature )?review|meta.analysis|this (?:narrative )?review|we review (?:the )?(?:literature|evidence)|综述",
          "i",
        ),
      ).truth() {
      return hit(
        text("研究类型为综述或合并分析"),
        missing(),
        missing(),
      )
    }
    if pattern("个案|病例报告|case report", "i").pattern_test(
        c.field("D"),
      ) &&
      supported(
        pattern(
          "\\bcase report\\b|\\ba patient with\\b|we (?:report|present|describe) (?:a|the|an) (?:case|patient|\\d+[- ]year)",
          "i",
        ),
      ).truth() &&
      !pattern(
        "study group|cohort|randomi[sz]|patients (?:were|received)|\\d+ patients|siblings|case series|additional case|second patient|cases of",
        "i",
      ).pattern_test(all) &&
      (
        pattern("case report", "i").pattern_test(title) ||
        at(
          pattern(
            "we (?:report|present|describe) (?:a|the|an) (?:case|patient|\\d+[- ]year)",
            "i",
          ),
        ).gt(num(0))
      ) {
      return hit(text("单病例报告"), missing(), missing())
    }
    let patient = pattern(
      "\\b(?:we (?:report|present|describe)|this report describes|we describe the case of) (?:one |a |an )(?:male |female )?(?:child|infant|man|woman|boy|girl|patient|adolescent|newborn|teenager|[0-9]+[- ]year[- ]old)\\b|(?:^|: )an? \\d+.year.old (?:woman|man|child|patient|girl|boy)\\b",
      "i",
    )
    let single = at(patient)
    let self_case = at(
      pattern(
        "\\bwe (?:report|present|describe) (?:a|the) (?:rare |unusual |first |unique |index )?case of\\b",
        "i",
      ),
    )
    if pattern("个案|病例报告|case report", "i").pattern_test(
        c.field("D"),
      ) &&
      self_case.gt(num(0)) &&
      cit.all(fn(s, _) {
        pattern("case of|case report|a patient with", "i").pattern_test(s)
      }) &&
      !pattern(
        "\\b(?:case series|series of|consecutive cases|our patients|additional cases|second patient|cohort|controls?|patients were|we enrolled|randomi[sz]ed)\\b",
        "i",
      ).pattern_test(all) {
      return hit(
        text("作者明确自述为单病例报告"),
        list([self_case]),
        missing(),
      )
    }
    if pattern("个案|病例报告|case report", "i").pattern_test(
        c.field("D"),
      ) &&
      single.gt(num(0)) &&
      cit.all(fn(s, _) {
        patient.pattern_test(s) ||
        (
          s == title &&
          pattern(
            "\\b(?:an? (?:child|patient|infant|boy|girl|man|woman)|case report|pregnancy following|in a child)\\b",
            "i",
          ).pattern_test(s)
        )
      }) &&
      !pattern(
        "\\b(?:patients|both|siblings|our cohort|case series|controls?|group [ab]|twins|series of|participants|cases|subjects|randomi[sz]ed)\\b",
        "i",
      ).pattern_test(all) {
      return hit(
        text("作者直接描述一名患者的病例"),
        list([single]),
        missing(),
      )
    }
    if !pattern("横断面|cross.sectional", "i").pattern_test(c.field("D")) &&
      supported(pattern("cross.sectional", "i")).truth() &&
      !pattern("cohort|case.control|randomi[sz]|longitudinal", "i").pattern_test(
        all,
      ) {
      return hit(text("明确为横断面研究"), missing(), missing())
    }
    if supported(
        pattern(
          "\\b(?:mice|murine|rat model|rats|canine model|in vitro)\\b", "i",
        ),
      ).truth() &&
      !pattern(
        "\\b(?:patients?|participants?|volunteers?|children|subjects|clinical trial|human)\\b",
        "i",
      ).pattern_test(all) {
      return hit(
        text("实验对象不属于人体临床研究"),
        missing(),
        missing(),
      )
    }
  }
  if !a.truth() {
    return missing()
  }
  if key == text("I") {
    let no_both = pattern(
      "without (?:bu|busulfan) (?:or|and) tbi|non-bu,? non-tbi|did not contain (?:bu|busulfan) (?:or|and) tbi",
      "i",
    )
    if supported(no_both).truth() &&
      !witness_different.pattern_test(all) &&
      !pattern(
        "control group|another (?:arm|group)|randomi[sz]ed|also received|other (?:patients|children)|another regimen",
        "i",
      ).pattern_test(all) {
      return hit(
        text("明确未使用任一合格预处理方案"),
        missing(),
        missing(),
      )
    }
    // Compare the actual regimens rather than treating background mentions as extra arms.
    let administration = pattern(
      "patients? (?:were (?:treated|conditioned)|received|underwent)|children (?:received|were given)|(?:conditioning|preparative|transplantation) (?:strategy|regimen) (?:consisted|comprised|included)|who received|all (?:\\w+ )?recipients (?:received|were given)",
      "i",
    )
    fn background(s : Wire) -> Wire {
      flag(
        pattern(
          "^(?:background|introduction)\\b|\\b(?:previous studies|previously reported|has been associated|was introduced|avoiding the combination|substitution of|prior studies|conventional regimens|commonly used|has many|may cause)\\b",
          "i",
        ).pattern_test(s),
      ).and_then(fn() { flag(!administration.pattern_test(s)) })
    }
    fn historical_comparison(s : Wire) -> Wire {
      flag(
        pattern(
          "^(?:these |our |the )?(?:preliminary )?(?:data|results|findings) (?:suggest|indicate|show)\\b",
          "i",
        ).pattern_test(s),
      )
      .and_then(fn() {
        flag(
          pattern(
            "previously used|historical|earlier studies|published (?:series|regimens)|lower risk .{0,65}than (?:tbi|busulfan).{0,20}regimens",
            "i",
          ).pattern_test(s),
        )
      })
      .and_then(fn() {
        flag(
          !pattern(
            "\\b(?:received|were given|control arm|comparison group|another group|n\\s*=|randomi[sz]ed)\\b",
            "i",
          ).pattern_test(s),
        )
      })
    }
    let actual = lines
      .each(fn(s, i) { object([("s", s), ("i", i)]) })
      .select(fn(x, _) {
        !background(x.field("s")).truth() &&
        !(x.field("i").truth() && historical_comparison(x.field("s")).truth())
      })
    let others = pattern(
      "\\b(?:another regimen|most patients|other regimens|some patients|other patients|remaining|subgroup|stratified|two groups|randomi[sz]ed|control arm|second arm|versus|either|and\\/or|or instead|comparative|with or without)\\b",
      "i",
    )
    // A named multi-agent regimen must be tied to the actual treated
    // cohort. Do not equate comparisons of diagnoses with extra treatment arms.
    let explicit = actual.find(fn(x, _) {
      x.field("i").truth() &&
      pattern(
        "\\b(?:patients|children|recipients|subjects)\\b.{0,120}\\b(?:received|were treated with|were given)\\b",
        "i",
      ).pattern_test(x.field("s")) &&
      pattern(
        "\\b(?:followed by|stem.cell|pbsc|transplant|conditioning)\\b", "i",
      ).pattern_test(x.field("s")) &&
      new_set(
        x
        .field("s")
        .match_text(witness_therapy)
        .fallback(fn() { list([]) })
        .each(fn(y, _) { y.lower() }),
      )
      .field("size")
      .gte(num(3)) &&
      pattern("\\b(?:and|plus)\\b", "i").pattern_test(x.field("s"))
    })
    let same = at(
      pattern("same (?:non.tbi )?(?:conditioning|preparative) regimen", "i"),
    )
    if explicit.truth() &&
      cit.all(fn(s, _) {
        s
        .match_text(witness_therapy)
        .fallback(fn() { list([]) })
        .field("length")
        .gte(num(2))
      }) &&
      !actual.any(fn(x, _) {
        witness_bu.pattern_test(x.field("s")) ||
        witness_tbi.pattern_test(
          x.field("s").replace(pattern("non[- ]tbi\\b", "ig"), text("")),
        )
      }) &&
      !pattern(
        "(?:different|alternative|other|additional|second|another|various) (?:conditioning |preparative )?(?:regimen|agents?|drugs?)|other patients|remaining|some patients|randomi[sz]ed|other arm|with or without|either|subgroup|dose escalation",
        "i",
      ).pattern_test(all) &&
      (
        same.gt(num(0)) ||
        (
          pattern("a total of \\d+ patients", "i").pattern_test(
            explicit.field("s"),
          ) &&
          pattern("\\bmg\\/m|\\bmg\\/kg", "i").pattern_test(explicit.field("s"))
        )
      ) {
      return hit(
        text("实际全组联合治疗与可纳入预处理方案不符"),
        list([explicit.field("i")]).concat(
          (if same.gt(num(0)) { list([same]) } else { list([]) }).to_list(),
        ),
        flag(true),
      )
    }
    let non_tbi = actual.select(fn(x, _) {
      x.field("i").truth() &&
      administration.pattern_test(x.field("s")) &&
      !witness_bu.pattern_test(x.field("s")) &&
      !witness_tbi.pattern_test(x.field("s")) &&
      new_set(
        x
        .field("s")
        .match_text(witness_therapy)
        .fallback(fn() { list([]) })
        .each(fn(y, _) { y.lower() }),
      )
      .field("size")
      .gte(num(2)) &&
      pattern(
        "\\b(?:conditioning|preparative|treated with|conditioned with)\\b", "i",
      ).pattern_test(x.field("s"))
    })
    let branches = actual
      .select(fn(x, _) {
        !x.field("i").truth() ||
        administration.pattern_test(x.field("s")) ||
        pattern(
          "conditioning|regimen|arm|compar|preparative|treatment group", "i",
        ).pattern_test(x.field("s"))
      })
      .each(fn(x, _) { x.field("s") })
      .join(text(" "))
    if non_tbi.field("length").truth() &&
      !actual.any(fn(x, _) {
        witness_bu.pattern_test(x.field("s")) ||
        witness_tbi.pattern_test(x.field("s"))
      }) &&
      !others.pattern_test(
        branches.replace(pattern("graft[ -]versus[ -]host", "ig"), text("gvhd")),
      ) &&
      cit.all(fn(s, _) {
        s
        .match_text(witness_therapy)
        .fallback(fn() { list([]) })
        .field("length")
        .gt(num(0)) ||
        administration.pattern_test(s)
      }) &&
      non_tbi.any(fn(x, _) {
        pattern(
          "(?:all (?:\\w+ )?patients|regimen (?:consisted|comprised)|preceded by|mg\\/m|mg\\/kg|received conditioning with)",
          "i",
        ).pattern_test(x.field("s"))
      }) {
      return hit(
        text(
          "实际预处理为其他联合用药，未用规定的两类干预",
        ),
        non_tbi.each(fn(x, _) { x.field("i") }),
        flag(true),
      )
    }
    if witness_bu.pattern_test(all) ||
      pattern(
        "fraction size|per fraction|boost|remaining patients|other tbi|additional tbi|unknown dose|other regimens|other doses|different conditioning regimens|per treatment|mg\\/m2 followed by busulfan",
        "i",
      ).pattern_test(all) {
      return missing()
    }
    let dose_rx = pattern("(\\d+(?:\\.\\d+)?)\\s*(c?gy)\\b", "ig")
    let levels = all
      .replace(
        pattern("\\d+(?:\\.\\d+)?\\s*c?gy\\s*\\/\\s*(?:min|hour|h)\\b", "ig"),
        text(""),
      )
      .match_all(dose_rx)
      .to_list()
      .each(fn(m, _) {
        m
        .at_index(1)
        .as_number()
        .divided_by(
          if m.at_index(2).lower() == text("cgy") {
            num(100)
          } else {
            num(1)
          },
        )
      })
    if levels.field("length").truth() &&
      js_max(levels.to_list()).lt(plan.field("minimum")) &&
      witness_tbi.pattern_test(all) &&
      supported(
        pattern("(?:\\d+\\s*c?gy|tbi dose|total.body irradiation dose)", "i"),
      ).truth() &&
      at(
        pattern(
          "conditioning regimen consisted of|transplantation strategy consisted of|dose levels were|all (?:subjects|patients) received|(?:regimen|conditioning).{0,80}(?:\\d+\\s*c?gy)|(?:\\d+\\s*c?gy).{0,80}conditioning regimen",
          "i",
        ),
      ).gt(num(0)) &&
      !pattern(
        "per day|daily|twice|fractions? of|incomplete|additional conditioning", "i",
      ).pattern_test(all) {
      return hit(
        text("所列预处理总照射剂量均低于规定下限"),
        list([
          at(
            pattern(
              "conditioning regimen consisted of|transplantation strategy consisted of|dose levels were|all (?:subjects|patients) received|(?:regimen|conditioning).{0,80}(?:\\d+\\s*c?gy)|(?:\\d+\\s*c?gy).{0,80}conditioning regimen",
              "i",
            ),
          ),
        ]),
        flag(true),
      )
    }
    if !witness_tbi.pattern_test(all) &&
      !witness_different.pattern_test(all) &&
      supported(pattern("conditioning|treosulfan|melphalan", "i")).truth() &&
      at(
        pattern(
          "(?:received|were given|conditioning regimen consisted of).{0,110}(?:treosulfan|melphalan|fludarabine).{0,190}(?:plus|combined with|combination with|and) (?:cyclophosphamide|fludarabine|melphalan|thiotepa)",
          "i",
        ),
      ).gt(num(0)) {
      return hit(
        text("明确列出其他药物组成的预处理方案"),
        list([
          at(
            pattern(
              "(?:received|were given|conditioning regimen consisted of).{0,110}(?:treosulfan|melphalan|fludarabine)",
              "i",
            ),
          ),
        ]),
        flag(true),
      )
    }
  }
  if key == text("C") &&
    !witness_different.pattern_test(
      all.replace(pattern("graft[ -]versus[ -]host", "ig"), text("gvhd")),
    ) {
    if !pattern(
        "dose adjustment|different|dose.response|doses?|variation|according to|subgroup",
        "i",
      ).pattern_test(a) &&
      supported(
        pattern(
          "single.arm|without (?:a )?(?:control|comparison) group|non.comparative study",
          "i",
        ),
      ).truth() {
      return hit(text("明示单臂或无对照设计"), missing(), missing())
    }
    let fixed = at(
      pattern(
        "(?:all (?:patients|children|recipients)|\\d+ (?:adult )?patients|the conditioning regimen|conditioning regimen consisted of).{0,210}(?:mg\\/kg|\\d+\\s*c?gy)",
        "i",
      ),
    )
    if fixed.gt(num(0)) &&
      supported(
        pattern("conditioning|regimen|received|conditioned|were given", "i"),
      ).truth() &&
      !pattern(
        "range|adjust|titration|escalat|exposure|pharmacokinet|targeted|monitoring|varying|different|intensities|total doses|between|subgroup|timing",
        "i",
      ).pattern_test(all) {
      return hit(
        text(
          "研究全组采用同一固定剂量预处理，未形成方案对照",
        ),
        list([fixed]),
        flag(true),
      )
    }
  }
  if key == text("O") && !eligible_outcome.pattern_test(all) {
    for pair_5 in witness_topics.items() {
      let focus = pair_5.at_index(0)
      let end = pair_5.at_index(1)
      let description = pair_5.at_index(2)
      if !focus.pattern_test(title) ||
        !cit.all(fn(x, _) { focus.pattern_test(x) || end.pattern_test(x) }) {
        continue
      }
      let intent = at(
        pattern(
          "aim|purpose|objective|studied|investigat|we (?:examined|assessed|evaluated|measured|analy[sz]ed)|this study|were analy[sz]ed",
          "i",
        ),
      )
      let results = lines.position(fn(s, i) {
        i.gt(intent) &&
        end.pattern_test(s) &&
        pattern(
          "found|results|rate|developed|incidence|significant|associated|%|higher|lower|increased|decreased|observed|affected|affects|risk",
          "i",
        ).pattern_test(s)
      })
      if intent.gt(num(0)) &&
        results.gt(intent) &&
        (
          end.pattern_test(lines.item(intent)) ||
          focus.pattern_test(lines.item(intent))
        ) &&
        !pattern(
          "co.primary|secondary (?:outcomes?|endpoints?)|other complications|additional outcomes|late effects|long.term toxicities|multiple endpoints",
          "i",
        ).pattern_test(all) {
        return hit(
          text("研究目的与结果集中于") +
          description +
          text("，与指定结局不符"),
          list([intent, results]),
          flag(true),
        )
      }
    }
  }
  missing()
}
