///|
// The label dictionary describes potential reasons, never historic record decisions.
let reason_labels : Wire = freeze(
  object([
    ("retrospective", text("回顾性研究")),
    (
      "off_topic",
      text("主题无关 · 实际研究对象与目标疾病不符"),
    ),
    ("observational", text("研究设计不符 · 观察性研究")),
    ("synthesis", text("研究类型不符 · 文献综述或证据合成")),
    ("case", text("研究设计不符 · 单病例报告")),
    ("qualitative", text("研究设计不符 · 定性研究")),
    ("diagnostic", text("研究设计不符 · 诊断准确性研究")),
    ("single_arm", text("研究设计不符 · 无对照单臂研究")),
    ("laboratory", text("研究对象不符 · 非人体实验")),
    (
      "population_mismatch",
      text("研究人群不符 · 入组人群与要求互斥"),
    ),
    ("age_range", text("年龄不符 · 全组年龄范围与要求无交集")),
    ("age_group", text("年龄不符 · 入组年龄组与要求互斥")),
    (
      "different_comparison",
      text("干预不符 · 实际分组与规定治疗不符"),
    ),
  ]),
)

///|
let detail_labels : Wire = freeze(
  object([])
  .merge(reason_labels)
  .merge(
    object([
      ("meta", text("Meta 分析")),
      ("systematic", text("系统综述")),
      ("reviews", text("综述")),
      ("series", text("病例系列")),
      ("animals", text("动物实验")),
      ("protocol", text("研究方案")),
    ]),
  ),
)

///|
#export_name("initialLabels")
pub fn initial_labels(r : Wire) -> Wire {
  let keys_ = list([])
  if trial_rule(r).truth() {
    ignore(
      keys_.append_many(
        list([
          text("retrospective"),
          text("observational"),
          text("synthesis"),
          text("case"),
          text("qualitative"),
          text("single_arm"),
          text("diagnostic"),
          text("laboratory"),
        ]),
      ),
    )
    if r.field("field") == text("concept") {
      if pattern(
          "\\b(?:years?|aged?|infants?|children|adults?|neonates?)\\b|岁|成人|儿童",
          "i",
        ).pattern_test(r.field("quote")) {
        ignore(keys_.append_many(list([text("age_range"), text("age_group")])))
      }
      if pattern("\\b(?:women|men|female|male)\\b|男性|女性", "i").pattern_test(
          r.field("quote"),
        ) {
        ignore(keys_.append(text("population_mismatch")))
      }
      if pattern(
          "\\b(?:compar\\w+|evaluat\\w+|versus|placebo|interventions?|treatment|therapy)\\b|比较|治疗|干预",
          "i",
        ).pattern_test(r.field("quote")) {
        ignore(keys_.append(text("different_comparison")))
      }
      if pattern(
          "\\b(?:with|in|of|undergoing|for|among)\\b|患者|治疗|纳入", "i",
        ).pattern_test(r.field("quote")) {
        ignore(keys_.append(text("off_topic")))
      }
    }
  } else if independent_exclusion(r).truth() {
    ignore(keys_.append(independent_exclusion(r)))
  } else if r.field("type") == text("include") &&
    r.field("field") == text("concept") &&
    r.field("op") == text("contains_concept") &&
    r.field("value") == r.field("quote") &&
    r.field("required").truth() &&
    r.field("stage") == text("abstract") {
    ignore(keys_.append(text("off_topic")))
  }
  return if keys_.field("length").truth() {
    object([
      (
        "initialLabels",
        keys_
        .select(fn(k, _) { detail_labels.item(k).truth() })
        .each(fn(key, _) {
          object([
            ("key", key),
            ("label", detail_labels.item(key)),
            ("enabled", flag(true)),
          ])
        }),
      ),
    ])
  } else {
    object([])
  }
}

///|
#export_name("labelOptions")
pub fn label_options(rule : Wire, input_tags : Wire) -> Wire {
  let tags = input_tags.default_to(list([]))
  let item = tags.find(fn(t, _) {
    t.field("reasonCode") == rule.field("reasonCode")
  })
  return if item
    .present(fn(available_1) { available_1.field("initialLabels") })
    .truth() {
    from_entries(
      item
      .field("initialLabels")
      .select(fn(x, _) { x.field("enabled").truth() })
      .each(fn(x, _) { list([x.field("key"), x.field("label")]) }),
    )
  } else {
    reason_labels
  }
}

///|
let schema_screening_tags_aliases : Wire = object([
  ("animal experiment", text("laboratory")),
  ("observational study", text("observational")),
  ("single case report", text("case")),
])

///|
#export_name("designCode")
pub fn design_code(design : Wire) -> Wire {
  return if has_own(schema_screening_tags_aliases, design).truth() {
    schema_screening_tags_aliases.item(design)
  } else {
    design
  }
}

///|
#export_name("criterionLabel")
pub fn criterion_label(rule : Wire, input_tags : Wire) -> Wire {
  let tags = input_tags.default_to(list([]))
  let tag = tags.find(fn(t, _) {
    t.field("reasonCode") == rule.field("reasonCode") &&
    t.field("status") == text("enabled")
  })
  return if tag.truth() {
    object([("code", tag.field("reasonCode")), ("label", tag.field("labelZh"))])
  } else {
    empty()
  }
}

///|
#export_name("exclusionTags")
pub fn exclusion_tags(decision : Wire, ir : Wire, clinical : Wire) -> Wire {
  if decision.field("status") != text("EXCLUDE_SUGGESTED") {
    return list([])
  }
  return list([decision.field("primaryReason")])
    .concat(decision.field("secondaryReasons").to_list())
    .select(fn(x, _) { x.truth() })
    .each(fn(reason, _) {
      let criterion_id = reason.field("criterionId")
      let reason_code = reason.field("reasonCode")
      let evidence_ids = reason.field("evidenceIds")
      let rule = ir
        .field("rules")
        .find(fn(r, _) { r.field("id") == criterion_id })
      let tag = rule.and_then(fn() { criterion_label(rule, ir.field("tags")) })
      let proof = clinical.present(fn(available_2) {
        available_2
        .field("proofs")
        .find(fn(x, _) {
          x.field("criterionId") == criterion_id &&
          x.field("evidenceIds").all(fn(id, _) { evidence_ids.includes(id) })
        })
      })
      let detail = if proof.truth() {
        design_code(proof.field("design"))
      } else {
        rule.and_then(fn() { independent_exclusion(rule) })
      }
      let label = tag
        .present(fn(available_3) { available_3.field("label") })
        .otherwise(fn() {
          if rule.present(fn(available_4) { available_4.field("type") }) ==
            text("exclude") {
            text("命中排除标准")
          } else {
            text("不满足必要纳入条件")
          }
        })
      let configured = ir
        .field("tags")
        .find(fn(t, _) {
          t.field("reasonCode") ==
          rule.present(fn(available_5) { available_5.field("reasonCode") })
        })
        .present(fn(available_6) { available_6.field("initialLabels") })
        .present(fn(available_7) {
          available_7.find(fn(x, _) { x.field("key") == detail })
        })
      let explanation = configured
        .present(fn(available_8) { available_8.field("label") })
        .fallback(fn() {
          if has_own(detail_labels, detail).truth() {
            detail_labels.item(detail)
          } else {
            rule.present(fn(available_9) { available_9.field("description") })
          }
        })
      return object([
        ("criterionId", criterion_id),
        ("reasonCode", reason_code),
        ("label", label),
        ("detail", detail.fallback(fn() { empty() })),
        ("explanation", explanation),
        (
          "quote",
          rule.present(fn(available_10) { available_10.field("quote") }),
        ),
        ("evidenceIds", evidence_ids),
        (
          "display",
          if explanation.truth() && label != explanation {
            if rule.present(fn(available_11) { available_11.field("id") }) ==
              text("trial_eligibility") &&
              label == text("不符合随机试验纳入标准") {
              explanation
            } else {
              label + text(" · ") + explanation
            }
          } else {
            label
          },
        ),
      ])
    })
}

///|
#export_name("get_reasonLabels")
pub fn get_reason_labels() -> Wire {
  reason_labels
}

///|
#export_name("get_detailLabels")
pub fn get_detail_labels() -> Wire {
  detail_labels
}
