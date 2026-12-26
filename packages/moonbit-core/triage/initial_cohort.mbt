///|
let cohort_non_index : Wire = pattern(
  "\\b(?:previously used|prior studies|in the past|previous studies|has previously been|past studies|other studies|several studies|previously described|prior reports|historically|previously reported)\\b",
  "i",
)

///|
let cohort_own : Wire = pattern(
  "\\b(?:we (?:here |retrospectively |prospectively )?(?:used|included|investigated|observed|evaluated|report|analy[sz]ed|compared|treated|reviewed|studied|present|describe)|our study|our patients|enrolled|our cohort|methods?:|underwent|were treated|were given|received|were included|we compared|undergoing|patients? with)\\b",
  "i",
)

///|
let cohort_patient : Wire = pattern(
  "\\b(?:patients?|participants?|subjects?|recipients?|individuals?|cases?|children|boys?|girls?|infants?|neonates?|women|men)\\b",
  "i",
)

///|
let cohort_treatment : Wire = pattern(
  "\\b(?:stem.cell rescue|transplant\\w*|condition\\w*|preparative|[a-z]*H?SCT|HCT|BMT|graft|infusion|engraft\\w*|received|treated|underwent|transplanted|therapy)\\b|移植",
  "i",
)

///|
fn cohort_source_(i : Wire, s : Wire) -> Wire {
  flag(i.gt(num(0)))
  .and_then(fn() { flag(!borrowed.pattern_test(s)) })
  .and_then(fn() { flag(!cohort_non_index.pattern_test(s)) })
}

///|
fn cohort_hit(
  key : Wire,
  reason : Wire,
  cited : Wire,
  lines : Wire,
  input_broad : Wire,
) -> Wire {
  let broad = input_broad.default_to(flag(false))
  return object([
    ("key", key),
    ("reason", reason),
    ("support", flag(false)),
    ("broad", broad),
    ("basis", text("population_context")),
    (
      "indices",
      new_set(list([num(0)]).concat(cited.to_list()).concat(lines.to_list())).to_list(),
    ),
  ])
}

///|
let cohort_individual : Wire = pattern(
  "\\b(?:a|an|one) (?:[a-z0-9-]+ ){0,6}(?:patient|boy|girl|infant|neonate|man|woman|child|adolescent|male|female)\\b|\\bone of our patients\\b",
  "i",
)

///|
let cohort_series : Wire = pattern(
  "\\b(?:case series|our cohort|our series|additional (?:patients?|cases?)|another (?:patient|case)|siblings|twins|second (?:case|patient)|(?:the|both|several|other|these|multiple|our) patients|two cases|series of|participants|subjects|controls?|matched pairs|prospective cohort|we enrolled|we treated \\d+|we compared|our population|index patient and|of the \\d+|in a cohort|\\d+ (?:cases|patients|children|participants))\\b",
  "i",
)

///|
fn cohort_clinical_case(
  ctx : Wire,
  cited : Wire,
  valid : Wire,
  plan : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if !pattern("个案|病例报告|case report", "i").pattern_test(
      plan.field("clauses").field("D"),
    ) ||
    cohort_series.pattern_test(
      all
      .replace(pattern("one of our patients", "ig"), text("the case"))
      .replace(
        pattern("(?:no|without) (?:HLA[- ]matched |matched )?siblings", "ig"),
        text("no related donor"),
      ),
    ) ||
    pattern(
      "\\b(?:a series|plus a|randomi[sz]ed|case.control|case study of \\d+|two patients|other cases|cohort study|each patient|study group|age range|median age|mean age|n\\s*=|we identified|retrospective (?:review|study|analysis)|family members|three cases)\\b",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let description = pattern(
    "\\b(?:this (?:article|paper|report) (?:reports|describes|presents)|we (?:here |herein )?(?:present|report|describe)|this is a report|here we|case (?:description|presentation|report)|the case of|is (?:reported|presented|described)|one of our patients)\\b",
    "i",
  )
  let age = pattern(
    "\\b(?:a|an) (?:\\d+|[a-z]+)[- ](?:yr|year|month|day|week)s?[- ]old (?:[a-z]+ )?(?:boy|girl|infant|man|woman|child|patient|male|female)\\b",
    "i",
  )
  let one = valid.find(fn(i, _) {
    cohort_individual.pattern_test(lines.item(i)) &&
    (
      description.pattern_test(lines.item(i)) ||
      (
        age.pattern_test(lines.item(i)) &&
        cohort_treatment.pattern_test(lines.item(i))
      )
    )
  })
  if !one.truth() {
    return missing()
  }
  let tx = valid.find(fn(i, _) {
    i.gte(one) && cohort_treatment.pattern_test(lines.item(i))
  })
  let later = valid.find(fn(i, _) {
    i.gt(one) &&
    pattern(
      "\\b(?:the (?:child|patient|boy|girl|infant)|this (?:patient|child|boy|girl|case|infant)|he|his|she|her)\\b",
      "i",
    ).pattern_test(lines.item(i))
  })
  let described = flag(description.pattern_test(lines.item(one))).otherwise(fn() {
    flag(cohort_individual.pattern_test(lines.at_index(0)))
  })
  if !tx.truth() ||
    !described.truth() ||
    (
      !later.truth() &&
      !pattern(
        "this (?:article|paper|report) (?:reports|describes) the case of", "i",
      ).pattern_test(lines.item(one))
    ) {
    return missing()
  }
  if !cited.all(fn(i, _) {
      i == num(0) ||
      i == one ||
      i == tx ||
      i == later ||
      description.pattern_test(lines.item(i)) ||
      cohort_individual.pattern_test(lines.item(i))
    }) {
    return missing()
  }
  return cohort_hit(
    text("D"),
    text(
      "病例叙述明确指向一名受者，且有该患者的移植或治疗经过",
    ),
    cited,
    list([one, tx]).concat(
      (if later.truth() { list([later]) } else { list([]) }).to_list(),
    ),
    missing(),
  )
}

///|
let cohort_numerals : Wire = text(
  "zero one two three four five six seven eight nine ten eleven twelve",
).split(text(" "))

///|
fn cohort_num_(x : Wire) -> Wire {
  x.as_number().otherwise(fn() { cohort_numerals.index_of(x.lower()) })
}

///|
let cohort_words : Wire = pattern(
  "\\b(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) (?:(?:p[ae]+diatric|older|consecutive|eligible|young|adult|male|female|stem cell|transplant|evaluable|treated|enrolled|sickle cell|[A-Z]{2,7}) ){0,3}(?:patients|children|subjects|individuals|recipients|infants|boys|girls|participants)\\b",
  "g",
)

///|
fn cohort_counts(s : Wire) -> Wire {
  let a = s.rewrite(pattern("^(?:[A-Za-z][A-Za-z ]+: )?([A-Z])([a-z]+) ", ""), fn(
    v,
    _,
  ) {
    v.lower()
  })
  return a
    .match_all(cohort_words)
    .to_list()
    .select(fn(m, _) {
      !pattern("[a-z0-9,-]$", "i").pattern_test(
        a.slice(num(0), m.field("index")),
      )
    })
    .each(fn(m, _) { cohort_num_(m.at_index(1)) })
}

///|
fn cohort_small_cohort(
  ctx : Wire,
  cited : Wire,
  valid : Wire,
  n : Wire,
) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  let trial = all.replace(
    pattern("graft[ -]versus[ -]host", "ig"),
    text("GVHD"),
  )
  if pattern(
      "\\b(?:cases? and controls?|controls?|versus|matched pairs|two (?:cohorts|groups|arms)|subgroup|subset|either group|another group|the other|remaining|additional (?:children|cases|patients)|randomi[sz]ed|divided into|in each (?:arm|cohort)|per (?:treatment|institution|hospital)|from a cohort|of (?:the |all )?\\d+ (?:\\w+ )?patients|hundred|thousand)\\b",
      "i",
    ).pattern_test(trial) {
    return missing()
  }
  let count_list = lines.expand(fn(x, _) { cohort_counts(x) })
  if !count_list.field("length").truth() || js_max(count_list.to_list()).gte(n) {
    return missing()
  }
  let size = js_max(count_list.to_list())
  if size.lte(num(0)) ||
    all
    .match_all(pattern("\\bn\\s*[=:]\\s*(\\d+)", "ig"))
    .to_list()
    .any(fn(m, _) { m.at_index(1).as_number().gt(size) }) {
    return missing()
  }
  if cohort_counts(lines.at_index(0)).at_index(0) == num(2) &&
    size == num(2) &&
    pattern("\\b(?:in|of|for) two (?:patients|children|cases|infants)\\b", "i").pattern_test(
      lines.at_index(0),
    ) {
    let pair = valid.find(fn(i, _) {
      lines
      .item(i)
      .match_text(
        pattern(
          "\\b\\d+[- ](?:months?|years?|yrs?)[- ]old (?:boy|girl|male|female|infant|child|patient)\\b",
          "ig",
        ),
      )
      .fallback(fn() { list([]) })
      .field("length") ==
      num(2) &&
      cohort_treatment.pattern_test(lines.item(i))
    })
    let both = valid.find(fn(i, _) {
      pattern("both (?:patients|children|infants|cases)", "i").pattern_test(
        lines.item(i),
      )
    })
    if pair.truth() &&
      both.truth() &&
      cited.all(fn(i, _) { i == num(0) || i == pair || i == both }) {
      return cohort_hit(
        text("N"),
        text("题名与方法逐例说明共 2 例，低于统一样本下限 ") +
        n,
        cited,
        list([pair, both]),
        missing(),
      )
    }
  }
  let i = valid.find(fn(i, _) {
    cohort_counts(lines.item(i)).field("length") == num(1) &&
    cohort_counts(lines.item(i)).at_index(0) == size &&
    pattern(
      "(?:were (?:enrolled|included|studied)|are reported here|constituted the study population|were recruited|were eligible for this study)\\b",
      "i",
    ).pattern_test(lines.item(i)) &&
    !pattern(
      "following \\d+|lost to|among|after excluding|only \\d+|complet|survivors|died|of these|healthy controls|additional|other patients|\\b(?:excluded|in each|per group|one group|evaluable|responders|initially|remained|at least)\\b",
      "i",
    ).pattern_test(lines.item(i))
  })
  if !i.truth() ||
    !cited.all(fn(j, _) {
      j == num(0) || j == i || cohort_counts(lines.item(j)).includes(size)
    }) {
    return missing()
  }
  let confirm = valid.find(fn(j, _) {
    j != i &&
    cohort_counts(lines.item(j)).includes(size) &&
    pattern(
      "(?:all (?:\\d+|\\w+) (?:patients|recipients|children)|of the (?:\\d+|\\w+) (?:patients|recipients|children))",
      "i",
    ).pattern_test(lines.item(j))
  })
  if confirm.truth() {
    return cohort_hit(
      text("N"),
      text("入组人数和结局分母相互印证，共 ") +
      size +
      text(" 例，低于统一下限 ") +
      n,
      cited,
      list([i, confirm]),
      missing(),
    )
  }
  missing()
}

///|
let cohort_age_strata : Wire = pattern(
  "\\b(?:separately|age.specific|stratified by age|by age groups?|children (?:were|had|showed|achieved|experienced|developed)|in children|among children|in (?:the )?(?:children|p[ae]+diatric) (?:cohort|population|group|subgroup)|p[ae]+diatric (?:outcomes?|results?)|younger (?:patients|group|children)|under (?:21|18|22)|young adults?|adolescent and young)\\b|\\b(?:aged?|ages)\\s*[<≤]|单独报告|分别报告|儿童组",
  "i",
)

///|
fn cohort_enrolled_adults(ctx : Wire, cited : Wire, valid : Wire) -> Wire {
  let lines = ctx.field("lines")
  let all = ctx.field("all")
  if cohort_age_strata.pattern_test(
      all.replace(
        pattern("children were (?:assigned|classified) (?:to |as )?risk", "ig"),
        text("baseline risk"),
      ),
    ) ||
    pattern(
      "age at (?:follow.up|diagnosis|evaluation)|donor age|adult.onset|childhood cancer survivors|survivors of childhood|age at interview|adult donors?|at final evaluation|aged (?:1[0-9]|20|21)(?:-| to )(?:1[0-9]|2[01])\\b",
      "i",
    ).pattern_test(all) {
    return missing()
  }
  let study = list([num(0)])
    .concat(valid.to_list())
    .each(fn(i, _) {
      lines
      .item(i)
      .replace(
        pattern(
          "minor (?:mismatch\\w*|antigens?|toxicities|complications)|minority", "ig",
        ),
        text("mismatch"),
      )
    })
    .join(text(" "))
  let range = pattern(
    "\\b(?:aged?|ages)(?: at (?:HSCT|transplantation))?(?: of| was)?[ ,:=]*(?:\\d+(?:\\.\\d+)?\\s*(?:years?|yrs?)?[,; (]+)?(?:range[ ,:=]*)?(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to)\\s*(\\d{1,3}(?:\\.\\d+)?)\\s*(?:years?|yrs?|[),;])",
    "i",
  )
  let ages = valid
    .each(fn(i, _) { object([("i", i), ("m", range.exec(lines.item(i)))]) })
    .select(fn(input_1, _) {
      let m = input_1.field("m")
      let i = input_1.field("i")
      m.truth() &&
      m.at_index(1).as_number().lte(m.at_index(2).as_number()) &&
      m.at_index(2).as_number().lte(num(120)) &&
      !pattern(
        "age at (?:study|follow.up|onset|diagnosis)|age of donors?|IQR|percentile|confidence interval|months old|at last contact|age at (?:assessment|survey)|donors? aged|age of onset",
        "i",
      ).pattern_test(lines.item(i))
    })
  if ages.any(fn(input_2, _) {
      let m = input_2.field("m")
      m.at_index(2).as_number().lt(num(22))
    }) {
    return missing()
  }
  let pediatric = pattern(
    "\\b(?:p[ae]+diatric|child(?:ren|hood)?|infant|adolescen\\w*|neonatal|AYA|minor|youth)\\b",
    "i",
  )
  let adults = pattern(
    "\\b(?:adult (?:patients?|subjects?|participants?|recipients?|AML|MDS|(?:acute|chronic) \\w+ leuka?emia)|[1-9]\\d* adults?|adults (?:with|receiving|treated|undergoing))\\b",
    "i",
  )
  if pediatric.pattern_test(study) {
    // Keep pediatric cohorts unless both populations are explicitly counted
    // and every mention of children is a baseline assignment, never a result.
    let pooled = valid.find(fn(i, _) {
      pattern("\\b\\d+ patients (?:were )?adults\\b", "i").pattern_test(
        lines.item(i),
      )
    })
    let children = valid.find(fn(i, _) {
      pattern(
        "\\b\\d+ children (?:were assigned|were classified|were included)\\b", "i",
      ).pattern_test(lines.item(i))
    })
    let r = ages.find(fn(input_3, _) {
      let i = input_3.field("i")
      let m = input_3.field("m")
      cited.includes(i) &&
      m.at_index(1).as_number().lte(num(21)) &&
      m.at_index(2).as_number().gte(num(22)) &&
      cohort_treatment.pattern_test(lines.item(i))
    })
    if !r.truth() ||
      !pooled.truth() ||
      !children.truth() ||
      pediatric.pattern_test(lines.at_index(0)) ||
      valid.any(fn(i, _) {
        i != children && pediatric.pattern_test(lines.item(i))
      }) {
      return missing()
    }
    let combined = valid.find(fn(i, _) {
      i.gt(children) &&
      i.gt(pooled) &&
      pattern(
        "(?:overall|cumulative incidence|all patients|patients at risk|\\d+%)", "i",
      ).pattern_test(lines.item(i))
    })
    if combined.truth() &&
      cited.all(fn(i, _) {
        list([num(0), r.field("i"), pooled, children]).includes(i)
      }) {
      return cohort_hit(
        text("P"),
        text(
          "明确包含成人和儿童，儿童人数仅用于基线分类，题摘未分报结局",
        ),
        cited,
        list([r.field("i"), pooled, children, combined]),
        flag(true),
      )
    }
    return missing()
  }
  let adult_index = valid.find(fn(i, _) {
    adults.pattern_test(lines.item(i)) &&
    (
      cohort_own.pattern_test(lines.item(i)) ||
      pattern("focus on adult|in adult patients", "i").pattern_test(
        lines.item(i),
      )
    ) &&
    !pattern(
      "excluded|not eligible|no adult|unlike|not in adult|compared with adults|previously|background|adult donor",
      "i",
    ).pattern_test(lines.item(i))
  })
  if (adult_index.truth() || adults.pattern_test(lines.at_index(0))) &&
    !pattern(
      "younger than (?:18|21|22)|age strata|age groups|mixed age|age stratifi|[<≤]\\s*(?:21|18) years",
      "i",
    ).pattern_test(all) &&
    cited.all(fn(i, _) {
      !i.truth() ||
      adults.pattern_test(lines.item(i)) ||
      ages.any(fn(r, _) { r.field("i") == i })
    }) {
    let r = ages.find(fn(input_4, _) {
      let i = input_4.field("i")
      cited.includes(i) &&
      cohort_patient.pattern_test(lines.item(i)) &&
      cohort_treatment.pattern_test(lines.item(i))
    })
    if r.truth() &&
      r.field("m").at_index(1).as_number().lte(num(21)) &&
      r.field("m").at_index(2).as_number().gte(num(22)) {
      return cohort_hit(
        text("P"),
        text("年龄范围 ") +
        r.field("m").at_index(1) +
        text("–") +
        r.field("m").at_index(2) +
        text(" 岁，题摘未分报儿童结局"),
        cited,
        list([r.field("i")]),
        flag(true),
      )
    }
    if adult_index.truth() &&
      (
        !ages.field("length").truth() ||
        ages.all(fn(input_5, _) {
          let m = input_5.field("m")
          m.at_index(1).as_number().gte(num(22))
        })
      ) &&
      (
        adults.pattern_test(lines.at_index(0)) ||
        pattern("\\b\\d+ adult (?:patients|recipients|subjects)\\b", "i").pattern_test(
          lines.item(adult_index),
        )
      ) &&
      !pattern(
        "previously (?:used|investigated) in pediatric patients.{0,200}included in (?:our|this) study",
        "i",
      ).pattern_test(all) {
      return cohort_hit(
        text("P"),
        text(
          "本研究明确纳入成人，未将既往研究或非年龄亚组视为儿童结果",
        ),
        cited,
        list([adult_index]),
        flag(true),
      )
    }
  }
  missing()
}

///|
#export_name("cohortEvidence")
pub fn cohort_evidence(
  ctx : Wire,
  plan : Wire,
  key : Wire,
  cited : Wire,
) -> Wire {
  if !list([text("D"), text("N"), text("P")]).includes(key) {
    return missing()
  }
  let valid = ctx
    .field("lines")
    .each(fn(s, i) { if cohort_source_(i, s).truth() { i } else { num(0) } })
    .select(fn(x, _) { x.truth() })
  if !valid.field("length").truth() ||
    cited.any(fn(i, _) { i != num(0) && !valid.includes(i) }) {
    return missing()
  }
  if key == text("D") {
    return cohort_clinical_case(ctx, cited, valid, plan)
  }
  if key == text("N") {
    return cohort_small_cohort(ctx, cited, valid, plan.field("minimumCount"))
  }
  return cohort_enrolled_adults(ctx, cited, valid)
}
