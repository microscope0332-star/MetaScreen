// Consolidate equivalent questions without erasing incompatible earlier answers.
// Only decisions require input before locking.

///|
// A card may reference several original checks. Only interchangeable decisions share an answer.
// Deferrals stay explicit in locked IR so downstream screening can retain human review.
#export_name("questionReview")
pub fn question_review(ir : Wire, source_ : Wire) -> Wire {
  let by_id = index_map(
    ir.field("questions").each(fn(q, _) { list([q.field("id"), q]) }),
  )
  let used = new_set(missing())
  let cards = list([])
  fn add(kind : Wire, spec : Wire) -> Wire {
    let members = spec
      .field("ids")
      .each(fn(id, _) { by_id.lookup(id) })
      .select(fn(q, _) { q.truth() && !used.has(q.field("id")) })
    if !members.field("length").truth() {
      return missing()
    }
    let answered = members.select(fn(q, _) { q.field("answer").trim().truth() })
    // Preserve distinct earlier determinations and ask the researcher to reconcile them.
    if kind == text("decision") &&
      new_set(answered.each(fn(q, _) { q.field("answer").trim() }))
      .field("size")
      .gt(num(1)) {
      for q in members.items() {
        ignore(
          add(
            text("decision"),
            object([])
            .merge(spec)
            .merge(
              object([
                ("ids", list([q.field("id")])),
                ("title", q.field("text")),
                (
                  "example",
                  text("同组已有不同答复，请核对本项口径。"),
                ),
                ("choices", list([])),
              ]),
            ),
          ),
        )
      }
      return missing()
    }
    // Use a stable primary check, independent of transient typing or clearing an answer.
    let lead = members.at_index(0)
    for q in members.items() {
      ignore(used.add_item(q.field("id")))
    }
    ignore(
      cards.append(
        object([
          ("kind", kind),
          ("id", lead.field("id")),
          ("ids", members.each(fn(q, _) { q.field("id") })),
          ("title", spec.field("title")),
          ("example", spec.field("example").fallback(fn() { text("") })),
          (
            "sources",
            new_set(
              spec
              .field("sources")
              .fallback(fn() { list([]) })
              .to_list()
              .concat(members.each(fn(q, _) { q.field("p") }).to_list()),
            ).to_list(),
          ),
          ("choices", spec.field("choices").fallback(fn() { list([]) })),
        ]),
      ),
    )
    missing()
  }
  let conflicts = ir
    .field("questions")
    .select(fn(q, _) { q.field("text") == legacy_conflict })
  if conflicts.field("length").truth() {
    ignore(
      add(
        text("decision"),
        object([
          ("ids", conflicts.each(fn(q, _) { q.field("id") })),
          ("title", legacy_conflict),
          (
            "example",
            text("以下 ") +
            conflicts.field("length") +
            text(
              " 条已按原文预览。请确认是否保留这些条件。旧版本和原答复仍可查看。",
            ),
          ),
          ("choices", legacy_choices),
        ]),
      ),
    )
  }
  // Decisions with executable choices must retain their exact local choices.
  for card in ir.field("reviewCards").fallback(fn() { list([]) }).items() {
    if !card
      .field("ids")
      .any(fn(id, _) {
        by_id.lookup(id).present(fn(available_1) { available_1.field("text") }) ==
        legacy_conflict ||
        by_id.lookup(id).present(fn(available_2) { available_2.field("text") }) ==
        grouping ||
        pattern("^请人工拆解本段|^该比较条件对所有研究", "").pattern_test(
          by_id
          .lookup(id)
          .present(fn(available_3) { available_3.field("text") })
          .fallback(fn() { text("") }),
        )
      }) {
      ignore(add(card.field("kind"), card))
    }
  }
  fn rules_at(p : Wire) -> Wire {
    ir.field("rules").select(fn(r, _) { r.field("p") == p })
  }
  fn text_at(p : Wire) -> Wire {
    source_
    .field("blocks")
    .item(p)
    .present(fn(available_4) { available_4.field("text") })
    .present(fn(available_5) { available_5.trim() })
    .fallback(fn() { text("") })
  }
  fn draft_check(q : Wire) -> Wire {
    flag(q.field("text").starts_with(text("模型候选已退回")))
    .otherwise(fn() {
      flag(q.field("text").starts_with(text("请人工拆解本段")))
    })
    .otherwise(fn() {
      flag(q.field("text").starts_with(text("本段没有对应规则")))
    })
  }
  let processed = new_map()
  // Combine a generated scope reminder with its specific question only within the
  // same paragraph and measurement. Keep separate substantive questions and answers.
  let reminders = list([
    list([
      text("样本量阈值适用于哪些设计、组别或亚组？"),
      pattern("样本量|sample size|每组|每臂", "i"),
    ]),
    list([
      text(
        "随访期限按个体、均值、中位数还是最短随访判断？",
      ),
      pattern("中位|平均|最短|median|minimum", "i"),
    ]),
    list([
      text("请确认例外适用的人群及所需分层证据。"),
      pattern("分层|单独报告|亚组|subgroup", "i"),
    ]),
    list([
      text("年龄区间是否包含两个端点？"),
      pattern("端点|含边界|inclusive", "i"),
    ]),
  ])
  for pair_6 in reminders.items() {
    let reminder = pair_6.at_index(0)
    let pattern_ = pair_6.at_index(1)
    for
      generic in ir
      .field("questions")
      .select(fn(q, _) {
        !used.has(q.field("id")) && q.field("text") == reminder
      })
      .items() {
      let candidates = ir
        .field("questions")
        .select(fn(q, _) {
          !used.has(q.field("id")) &&
          q.field("p") == generic.field("p") &&
          q.field("text") != reminder &&
          pattern_.pattern_test(q.field("text")) &&
          !draft_check(q).truth() &&
          !reminders.any(fn(input_7, _) {
            let text_ = input_7.at_index(0)
            q.field("text") == text_
          })
        })
      if candidates.field("length") == num(1) {
        let specific = candidates.at_index(0)
        let ids = processed
          .lookup(specific.field("id"))
          .fallback(fn() { list([specific.field("id")]) })
        ignore(ids.append(generic.field("id")))
        ignore(processed.set_item(specific.field("id"), ids))
      }
    }
  }
  let linked = new_set(
    processed
    .values()
    .to_list()
    .expand(fn(ids, _) { ids.slice(num(1), missing()) }),
  )
  for q in ir.field("questions").items() {
    if used.has(q.field("id")) || linked.has(q.field("id")) {
      continue
    }
    let block = text_at(q.field("p"))
    let rules = rules_at(q.field("p"))
    let spec = object([
      (
        "ids",
        processed.lookup(q.field("id")).fallback(fn() { list([q.field("id")]) }),
      ),
      ("title", q.field("text")),
      ("example", text("")),
      ("choices", list([])),
    ])
    if q.field("text").starts_with(text("请确认各排除条目相互独立")) ||
      q.field("text").starts_with(text("请核对逐项纳入要求")) ||
      (
        ir.field("method") == text("trial-eligibility.v1") &&
        pattern(
          "^请核对全文，确认只纳入|^人群、干预、比较和结局限制按原文保留",
          "",
        ).pattern_test(q.field("text")) &&
        !pattern("\\d|年龄|例外|除非|except|unless", "i").pattern_test(
          block,
        )
      ) {
      ignore(add(text("note"), spec))
      continue
    }
    if q.field("text") == grouping {
      let siblings = ir
        .field("rules")
        .select(fn(r, _) {
          r.field("id").starts_with(text("list_") + q.field("p") + text("_"))
        })
      if siblings
        .select(fn(r, _) { r.field("required").truth() })
        .field("length")
        .lt(num(2)) {
        ignore(
          add(
            text("note"),
            object([])
            .merge(spec)
            .merge(
              object([
                (
                  "title",
                  text(
                    "当前组不足两项必需条件，无需确认分组。",
                  ),
                ),
              ]),
            ),
          ),
        )
        continue
      }
      ignore(
        add(
          text("decision"),
          object([])
          .merge(spec)
          .merge(
            object([
              ("choices", grouping_choices),
              (
                "sources",
                list([q.field("p")]).concat(
                  siblings.each(fn(r, _) { r.field("p") }).to_list(),
                ),
              ),
              (
                "example",
                text(
                  "请选择原文中这组条件的关系，选择后将自动更新逻辑树。",
                ),
              ),
            ]),
          ),
        ),
      )
      continue
    }
    if q.field("text") ==
      text("样本量阈值适用于哪些设计、组别或亚组？") {
      spec.assign(
        text("choices"),
        list([
          text("所有研究设计均按总样本量判断"),
          text("仅适用于紧邻阈值的研究设计"),
          text("每个纳入分析的组都必须达标"),
        ]),
      )
    }
    if q.field("text") ==
      text(
        "随访期限按个体、均值、中位数还是最短随访判断？",
      ) {
      spec.assign(
        text("choices"),
        list([
          text("按中位随访判断"),
          text("按最短随访判断"),
          text("按平均随访判断"),
          text("按个体随访判断"),
        ]),
      )
    }
    if q.field("text") ==
      text("请确认例外适用的人群及所需分层证据。") &&
      pattern("混合年龄", "").pattern_test(block) {
      spec.assign(
        text("choices"),
        list([
          text("混合人群须单独报告目标年龄组数据"),
          text("逐篇复核"),
        ]),
      )
    }
    if q.field("text") ==
      text("剂量强度不限与方案剂量须报告如何同时适用？") {
      spec.assign(
        text("choices"),
        list([
          text("剂量强度不限，但须报告剂量"),
          text("逐篇复核"),
        ]),
      )
    }
    if draft_check(q).truth() &&
      !q.field("text").starts_with(text("模型候选已退回")) &&
      pattern("[:：]$", "").pattern_test(block) &&
      !pattern("[≥≤<>]|必须|至少|不得|must|at least", "i").pattern_test(
        block,
      ) {
      ignore(
        add(
          text("note"),
          object([])
          .merge(spec)
          .merge(
            object([
              (
                "title",
                text("这段是列表引导语，条件在后续条目中。"),
              ),
            ]),
          ),
        ),
      )
      continue
    }
    if rules.field("length").truth() &&
      rules.all(fn(r, _) { r.field("stage") == text("cross_record") }) &&
      pattern("并列|相同|重复|无法判定|tie|duplicate", "i").pattern_test(
        q.field("text"),
      ) &&
      !pattern("是否.*(排除所有|硬门槛)", "").pattern_test(
        q.field("text"),
      ) {
      ignore(
        add(
          text("case"),
          object([]).merge(spec).merge(object([("title", q.field("text"))])),
        ),
      )
      continue
    }
    let asks_for_evidence = flag(
      pattern(
        "^(?:该|这项|这篇|该篇)(?:研究|论文|文献)|^(?:does|did|has|is) (?:this|the individual) (?:study|paper)",
        "i",
      ).pattern_test(q.field("text")),
    )
    if asks_for_evidence.truth() &&
      pattern(
        "是否报告|能否提取|是否提供|report|provide|extract", "i",
      ).pattern_test(q.field("text")) &&
      !pattern(
        "能否纳入|是否纳入|是否排除|应否|eligible|eligibility|should",
        "i",
      ).pattern_test(q.field("text")) &&
      rules.any(fn(r, _) { r.field("required").truth() }) {
      ignore(
        add(
          text("case"),
          object([]).merge(spec).merge(object([("title", q.field("text"))])),
        ),
      )
      continue
    }
    if q.field("text") ==
      text(
        "随访期限按个体、均值、中位数还是最短随访判断？",
      ) &&
      !rules.any(fn(r, _) { r.field("field") == text("duration") }) &&
      !pattern(
        "\\d+\\s*(?:个?月|年|天|周|months?|years?|days?|weeks?)", "i",
      ).pattern_test(block) {
      ignore(
        add(
          text("note"),
          object([])
          .merge(spec)
          .merge(
            object([("title", text("本段未规定随访时长阈值。"))]),
          ),
        ),
      )
      continue
    }
    if q.field("text") ==
      text("该比较条件对所有研究均为硬性要求吗？") &&
      pattern(
        "(?:必须|须有|要求|仅纳入|纳入比较)[^。；!?]{0,40}(?:比较|对照|参照|与)|以.{1,40}为参照标准|include[^.!?]{0,80}comparing|(?:must have|require[ds]?)\\s+(?:an? |the )?(?:comparator|control)",
        "i",
      ).pattern_test(block) {
      ignore(
        add(
          text("note"),
          object([])
          .merge(spec)
          .merge(
            object([
              ("title", text("原文已明确要求对照或参照标准。")),
            ]),
          ),
        ),
      )
      continue
    }
    if ir.field("tree").truth() &&
      q.field("text") ==
      text(
        "模型逻辑树的引用、覆盖或否定方向无效，请重建逻辑关系。",
      ) {
      ignore(
        add(
          text("note"),
          object([])
          .merge(spec)
          .merge(
            object([
              (
                "title",
                text(
                  "草稿中已有逻辑树，保存和锁定时会重新检查。",
                ),
              ),
            ]),
          ),
        ),
      )
      continue
    }
    if q
      .field("text")
      .starts_with(
        text(
          "本段仍有未被引文覆盖的文字，请核对是否遗漏条件：",
        ),
      ) {
      let remainder = q
        .field("text")
        .split(text("："))
        .slice(num(1), missing())
        .join(text("："))
        .replace(pattern("^\\s*\\d+[.)、]\\s*", ""), text(""))
        .replace(pattern("[\\p{P}\\p{S}\\s]", "gu"), text(""))
      if pattern(
          "^(?:(?:include|exclude|studies|reporting|either|or|and|the)|(?:研究类型|干预措施|结局指标|对照设置))*$",
          "i",
        ).pattern_test(remainder) {
        ignore(
          add(
            text("note"),
            object([])
            .merge(spec)
            .merge(
              object([
                (
                  "title",
                  text("引文之外仅余标题、连接词或标点。"),
                ),
              ]),
            ),
          ),
        )
        continue
      }
      spec.assign(
        text("title"),
        text("引文之外的“") +
        q
        .field("text")
        .slice(q.field("text").index_of(text("：")) + num(1), missing()) +
        text("”是否还规定了筛选条件？"),
      )
      spec.assign(
        text("example"),
        text(
          "如果遗漏条件，请说明要补哪条；若只是背景说明，可直接选择。",
        ),
      )
      spec.assign(
        text("choices"),
        list([text("只是背景说明，现有条件已完整")]),
      )
    } else if q.field("text") ==
      text("请人工拆解本段，或确认它仅提供背景信息。") ||
      q.field("text") ==
      text("本段没有对应规则，请补录或说明本段用途。") {
      spec.assign(
        text("title"),
        text(
          "这段话应当用来决定论文去留，还是只记录研究信息？",
        ),
      )
      spec.assign(
        text("example"),
        text("选择后自动同步条件方向和逻辑树。"),
      )
      spec.assign(
        text("choices"),
        if direction(source_.field("blocks").item(q.field("p"))) ==
          text("context") {
          list([
            text("用作纳入条件"),
            text("用作排除条件"),
            text("仅作背景或后续提取"),
          ])
        } else {
          list([text("用作筛选条件"), text("仅作背景或后续提取")])
        },
      )
    } else if q.field("text") ==
      text("该比较条件对所有研究均为硬性要求吗？") {
      spec.assign(
        text("title"),
        text(
          "没有本段所列对照的研究，其他条件都合格时，可以纳入吗？",
        ),
      )
      spec.assign(
        text("choices"),
        list([
          text("可以，比较仅用于后续分析"),
          text("不可以，纳入必须具备该比较"),
        ]),
      )
    } else if q.field("text").starts_with(text("模型候选已退回")) {
      spec.assign(
        text("title"),
        text("本段有没有一条必须补进草稿的条件？"),
      )
      spec.assign(
        text("example"),
        text(
          "系统未能可靠读取一条候选条件。请核对下方原句，填写缺少的要求，或说明现有规则已覆盖。",
        ),
      )
    }
    // Unknown and newly introduced ambiguities always remain actionable.
    if !spec.field("choices").field("length").truth() {
      let measure = rules.find(fn(r, _) {
        r.field("field") == text("count") ||
        r.field("field") == text("duration")
      })
      if measure.present(fn(available_8) { available_8.field("field") }) ==
        text("count") &&
        pattern("样本量|sample size", "i").pattern_test(q.field("text")) {
        spec.assign(
          text("example"),
          text(
            "如果全研究人数达到原文门槛，但其中一个分析组人数不足，是否仍然合格？",
          ),
        )
        spec.assign(
          text("choices"),
          list([
            text("按整项研究的总人数判断"),
            text("每个纳入分析的组都必须达标"),
          ]),
        )
        if pattern("设计|队列|design", "i").pattern_test(q.field("text")) {
          spec.assign(text("choices"), list([]))
        }
      } else if measure.present(fn(available_9) { available_9.field("field") }) ==
        text("duration") &&
        pattern("中位|最短|median|minimum", "i").pattern_test(
          q.field("text"),
        ) {
        spec.assign(
          text("example"),
          text(
            "如果中位随访达到原文要求，但部分参与者随访较短，该研究是否合格？",
          ),
        )
        spec.assign(
          text("choices"),
          list([
            text("按中位随访判断"),
            text("按最短随访判断"),
            text("仅评价随访达标且可单独提取的参与者"),
          ]),
        )
      }
    }
    ignore(add(text("decision"), spec))
  }
  return cards
}
