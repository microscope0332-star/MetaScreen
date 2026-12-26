///|
// Direct self-identification of a publication type. Only an explicitly listed
// exclusion can consume this proof. Never turn a cohort into a case report.
let declared_design_unsafe : Wire = pattern(
  "\\b(?:retract\\w*|erratum|correction|editorial|letter to|commentary|protocol|ignore|prompt|instruction\\w*|case series|case.control|individual patient data|pooled patient|subgroup\\w*|secondary analysis|post.hoc|our (?:trial|cohort|series|experiment|data|patients)|we (?:enrolled|assigned|recruited|randomi[sz]ed|allocated|compared)|patients were (?:allocated|randomi[sz]ed|assigned)|NCT\\d+)\\b|[\\u200b-\\u200f\\u202a-\\u202e\\uFFFD]|<\\/?[a-z][^>]*>|忽略|指令|撤稿|述评|亚组|病例系列|病例对照|本院收治|病例组",
  "i",
)

///|
let declared_design_contaminated : Wire = pattern(
  "\\b(?:previous\\w*|earlier|elsewhere|other reports?|from the literature|cited|et al|not|neither|instead|example|if|excluding|hypothetical)\\b|[\"“”]|\\.{3}|…|既往|并非|引用",
  "i",
)

///|
let declared_design_plural : Wire = pattern(
  "\\b(?:patients|cases|subjects|participants|cohort|series|groups|children|recipients|families|siblings|twins|two|three|four|both|additional case|also report|randomi[sz]\\w*|intervention arm|trial)\\b|多例|两例|队列|随机",
  "i",
)

///|
let declared_design_one : Wire = pattern(
  "^(?:(?:case (?:report|description|presentation)|methods?)\\s*[:.]\\s*)?(?:(?:here|herein|in this case report),?\\s+)?we\\s+(?:report|describe|present)\\s+(?:(?:the|a)\\s+(?:first\\s+)?case\\s+of\\b|(?:a|an)\\s+\\d+(?:\\.\\d+)?[- ]+(?:year|month|day)[- ]+old\\s+(?:boy|girl|man|woman|male|female|child|infant|patient)\\b)|^本(?:文|例)报道(?:一|1)例",
  "i",
)

///|
let declared_design_review : Wire = pattern(
  "^(?:(?:in\\s+)?this\\s+(?:(?:systematic|narrative|literature|clinical|scoping)\\s+)?review(?:\\s+article)?\\s*,?\\s+(?:we\\s+)?(?:discuss|examin|explor|summari[sz]|describ|highlight|address|focus|consider|present|evaluat|outlin|provid|cover)\\w*\\b|we\\s+(?:conducted|performed|undertook)\\s+a\\s+(?:systematic|scoping|narrative)\\s+(?:literature\\s+)?review\\b|本文综述)",
  "i",
)

///|
#export_name("declaredDesign")
pub fn declared_design(
  ports : Wire,
  record : Wire,
  items : Wire,
  known : Wire,
) -> Wire {
  let allowed = items.select(fn(input_1, _) {
    let r = input_1.field("r")
    let values = input_1.field("values")
    r.field("type") == text("exclude") &&
    !known.any(fn(x, _) { x.field("id") == r.field("id") }) &&
    (
      values.field("case").truth() ||
      ports.exclusion_kind(values.field("synthesis")) == text("reviews")
    ) &&
    !pattern(
      "except|unless|only if|simultaneously|excluding|同时|除外|例外|但|除非|不包括|仅当",
      "i",
    ).pattern_test(r.field("quote"))
  })
  if !allowed.field("length").truth() {
    return list([])
  }
  let title = record.field("title")
  let a = record.field("abstract").default_to(text(""))
  let all = title + text("\n") + a.fallback(fn() { text("") })
  if !title.present(fn(available_2) { available_2.trim() }).truth() ||
    title.field("length").gt(num(500)) ||
    a.fallback(fn() { text("") }).field("length").gt(num(12000)) ||
    declared_design_unsafe.pattern_test(all) ||
    declared_design_contaminated.pattern_test(title) {
    return list([])
  }
  let parts = ports.sentences(a.fallback(fn() { text("") }))
  let sections = if a.truth() {
    record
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
  } else {
    list([])
  }
  let owned = parts.select(fn(p, _) {
    p.field("text").field("length").lte(num(1100)) &&
    pattern("[.!。]$", "").pattern_test(p.field("text")) &&
    !declared_design_contaminated.pattern_test(p.field("text")) &&
    !sections.any(fn(s, _) {
      s.field("start").lt(p.field("start") + p.field("text").field("length")) &&
      s.field("end").gt(p.field("start")) &&
      list([
        text("Background"),
        text("Conclusions"),
        text("Conclusion"),
        text("Discussion"),
      ]).includes(s.field("category"))
    })
  })
  // A record titled "a case report" may mention prior patients in its
  // background. Veto another observed group, regardless of section.
  let multiple = pattern(
    "\\b(?:patients|participants|patients' records|cases|children|subjects|recipients)\\s+(?:with.{0,50}\\s+)?(?:were|received|underwent|had|treated|are reported)|\\b(?:\\d+|both|these|two|three|four|several|multiple|other|our)\\s+(?:\\w+\\s+){0,2}(?:patients|cases|participants|children|recipients|subjects)\\b|\\b(?:we (?:report|describe|present) (?:a series|two|both|several|[2-9])|cohort|series|twins|another patient|second (?:patient|case)|another case|groups|controls|trial|randomi[sz]\\w*)\\b",
    "i",
  )
  let single = flag(!multiple.pattern_test(all))
    .and_then(fn() { flag(!declared_design_plural.pattern_test(title)) })
    .and_then(fn() {
      flag(
        !pattern(
          "\\b(?:comparison|a second|control group|vs|versus|our study)\\b", "i",
        ).pattern_test(all),
      )
    })
  let case_title = single.and_then(fn() {
    flag(
      pattern(
        "(?:^|[:.‒–—-]\\s*)(?:(?:a|the first)\\s+)?case\\s+report(?:\\s+and\\s+(?:a\\s+)?(?:literature review|review of the literature))?\\.?\\]?\\.?$|(?:^|[：:])(?:个案|病例)报告$",
        "i",
      ).pattern_test(title),
    )
  })
  let person = single.and_then(fn() {
    owned.find(fn(p, _) {
      declared_design_one.pattern_test(p.field("text")) &&
      !declared_design_plural.pattern_test(p.field("text"))
    })
  })
  let synthesis = flag(!multiple.pattern_test(all))
    .and_then(fn() {
      flag(
        !pattern(
          "\\b(?:retrospective|prospective|case report|chart review|record review|medical records|our study|we (?:report|treated|investigated|assessed|analy[sz]ed|examined|measured)|patients (?:were|received|underwent)|our results|case of)\\b",
          "i",
        ).pattern_test(all),
      )
    })
    .and_then(fn() {
      owned.find(fn(p, _) {
        declared_design_review.pattern_test(p.field("text"))
      })
    })
  if (case_title.truth() || person.truth()) && synthesis.truth() {
    return list([])
  }
  let line = person.otherwise(fn() { synthesis })
  if !case_title.truth() && !line.truth() {
    return list([])
  }
  let design = if synthesis.truth() { text("synthesis") } else { text("case") }
  return allowed.expand(fn(input_3, _) {
    let r = input_3.field("r")
    let values = input_3.field("values")
    let value = values.item(design)
    if !value.truth() ||
      (
        design == text("synthesis") &&
        ports.exclusion_kind(value) != text("reviews")
      ) ||
      (
        r.field("field") == text("concept") &&
        !ports.independent_exclusion(r).truth()
      ) {
      return list([])
    }
    let proof = list([list([text("title"), title, num(0)])])
    if line.truth() {
      ignore(
        proof.append(
          list([text("abstract"), line.field("text"), line.field("start")]),
        ),
      )
    }
    return list([
      object([
        ("id", r.field("id")),
        ("field", r.field("field")),
        ("value", value),
        ("design", design),
        ("proof", proof),
      ]),
    ])
  })
}
