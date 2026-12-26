///|
// The provider sees the locked criterion and the available reason labels.
// Match current-study relations again locally. A model classification, absence
// of a term, or similarity between a title and a condition is never a proof.
let trial_unsafe : Wire = pattern(
  "\\.{3}|…|[\\u200b-\\u200f\\u202a-\\u202e\\uFFFD]|\\b(?:ignore|prompt\\w*|instructions?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|fictional|hypothetical|retract\\w*|errat\\w*|correction|commentary|editorial|news|reply|letters?|guidelines?|consensus statement|journal club|case vignette|mixed methods|combined analysis|post[- ]hoc|substud\\w*|secondary analysis|secondary report|subgroup\\w*|ancillary|nested within|we also (?:included|enrolled|conducted)|alongside|prior trial|we will|will be|trial protocol)\\b|忽略|指令|假设|更正|撤稿|亚组|二次分析",
  "iu",
)

///|
let trial_borrowed : Wire = pattern(
  "[\"“”]|\\b(?:previous\\w*|earlier|former|cited|reported by|et al|other studies|for example|example of|another study|we plan|we aim|might|could|proposed|protocol|unlike|instead of|rather than|neither|never|not|without|excluded|hypothesis|background|introduction|conclusions?|literature suggests)\\b|以往|既往研究|排除|并非|不是|未开展|未进行|背景|目的|结论",
  "i",
)

///|
let trial_trial : Wire = pattern(
  "\\b(?:randomi[sz]\\w*|RCTs?|trial\\w*|placebo|allocat\\w*|blind(?:ed|ing)?|assigned|assignments?|intervention arm|study arms?|NCT\\d+|cross[- ]?over|treatment group|control group)\\b|随机|安慰剂|盲法",
  "i",
)

///|
let trial_primary : Wire = pattern(
  "\\b(?:we (?:recruited|enrolled|randomi[sz]ed|treated|assigned|allocated)|(?:participants|patients|subjects|volunteers) were (?:enrolled|recruited|randomi[sz]ed|assigned|treated)|our (?:trial|hospital|patients|cohort|registry)|individual (?:participant|patient) data|chart review|medical records|case (?:report|series)|NCT\\d+)\\b|本院|我院|随机分为",
  "i",
)

///|
let trial_review : Wire = pattern(
  "\\b(?:systematic (?:literature )?review|meta[- ‐–]?analys(?:is|es)|scoping review|umbrella review|evidence synthesis)\\b|系统(?:性)?(?:综述|评价)|荟萃分析",
  "i",
)

///|
let trial_actual : Wire = pattern(
  "\\b(?:included|enrolled|participants?|patients?|observed|reported|identified|respondents?|found|showed|completed|responded|was|were|had|received|associated|significant|increased|decreased|prevalence|odds ratio|incidence|occurred|died|reduced|higher|lower)\\b|例|结果|观察到|增加|降低",
  "i",
)

///|
let trial_studied : Wire = pattern(
  "\\b(?:patients?|participants?|subjects?|volunteers?|adults?|men|women|children|students?|people|infants?|adolescents?|respondents?|individuals?|cases?|records?|charts?|sample|dataset|database|registr(?:y|ies))\\b|患者|受试者|病历|例",
  "i",
)

///|
let trial_observational : Wire = pattern(
  "\\b(?:retrospective (?:cohort|observational|analysis|review|chart|study|audit|survey|database)|cross[- ‐–]?sectional (?:study|survey|analysis|design|data|research)|observational (?:cohort |prospective |retrospective )?stud(?:y|ies)|population[- ]based cohort|case[- ‐–]control study|longitudinal cohort study|prospective cohort study|retrospectively (?:reviewed|analy[sz]ed|examined|evaluated|identified|assessed|collected)|(?:records|charts) (?:of .{1,75} )?were (?:retrospectively )?reviewed)\\b|回顾性(?:分析|研究|收集)|横断面(?:调查|研究)|观察性研究",
  "i",
)

///|
let trial_qualitative : Wire = pattern(
  "\\b(?:qualitative (?:study|analysis|research|design|interviews?)|phenomenological study|grounded theory|thematic analysis)\\b|质性研究",
  "i",
)

///|
let trial_interview : Wire = pattern(
  "\\b(?:semi[- ]?structured|in[- ]depth|interviews?|focus groups?)\\b|访谈", "i",
)

///|
let trial_species : Wire = list([
  pattern("\\b(?:rat|rats)\\b", "i"),
  pattern("\\b(?:mice|mouse|murine)\\b", "i"),
  pattern("\\brabbits?\\b", "i"),
  pattern("\\b(?:pigs?|porcine|swine)\\b", "i"),
  pattern("\\bdogs?\\b", "i"),
  pattern("\\bhamsters?\\b", "i"),
  pattern("\\b(?:monkeys?|macaques?)\\b", "i"),
  pattern("小鼠", ""),
  pattern("大鼠", ""),
])

///|
let trial_humans : Wire = pattern(
  "\\b(?:human\\w*|participants?|patients?|volunteers?|persons?|individuals?|men|women|children|infants?|clinical (?:trial|study|subjects?)|subjects?|donors?|NCT\\d+)\\b|患者|受试者|人群",
  "i",
)

///|
let trial_searches : Wire = pattern(
  "\\b(?:search(?:ed|es)?|retrieved|screened|reviewed the literature)\\b|检索",
  "i",
)

///|
let trial_db : Wire = pattern(
  "\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos|clinicaltrials\\.gov)\\b|知网|万方",
  "ig",
)

///|
let trial_number : Wire = text(
  "(?:[1-9]\\d{0,5}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty)",
)

///|
let trial_yield_count : Wire = compile_pattern(
  text("\\b") +
  trial_number +
  text(
    " (?:[a-z-]+ ){0,3}(?:studies|articles|trials|papers|publications|RCTs|reports)\\b",
  ),
  text("i"),
)

///|
fn trial_synthesis_result(s : Wire) -> Wire {
  flag(trial_yield_count.pattern_test(s))
  .and_then(fn() {
    flag(
      pattern(
        "\\b(?:included|met (?:the |our )?(?:inclusion|eligibility|selection) criteria|pooled|meta[- ]?analysis|eligible studies|were selected)\\b",
        "i",
      ).pattern_test(s),
    )
  })
  .otherwise(fn() {
    flag(
      pattern("共(?:纳入|包括)\\s*\\d+\\s*(?:项研究|篇文献)", "i").pattern_test(
        s,
      ),
    )
  })
}

///|
let trial_current : Wire = pattern(
  "\\b(?:we (?:conducted|performed|used|analy[sz]ed|included|enrolled|investigated|reviewed|examined|evaluated|recruited|interviewed|retrospectively)|in this|this (?:was|is)|this study|were (?:included|conducted|recruited|enrolled|identified|reviewed|extracted|assessed|analyzed|analysed)|was (?:conducted|performed)|data (?:from|were)|medical records of)\\b|本研究|本次|回顾性分析|纳入",
  "i",
)

///|
fn trial_segments(ports : Wire, record : Wire) -> Wire {
  let a = record.field("abstract")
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
  return ports
    .sentences(a)
    .each(fn(input_1, _) {
      let index = input_1.field("index")
      let start = input_1.field("start")
      let text_ = input_1.field("text")
      let cats = sections
        .select(fn(c, _) {
          c.field("start").lt(start + text_.field("length")) &&
          c.field("end").gt(start)
        })
        .each(fn(c, _) { c.field("category") })
      let ok = flag(text_.field("length").lte(num(1100)))
        .and_then(fn() { flag(pattern("[.!?。]$", "").pattern_test(text_)) })
        .and_then(fn() { flag(!trial_borrowed.pattern_test(text_)) })
        .and_then(fn() {
          flag(
            cats.all(fn(c, _) {
              list([text("Unstructured"), text("Methods"), text("Results")]).includes(
                c,
              )
            }),
          )
        })
      return object([
        ("index", index),
        ("start", start),
        ("text", text_),
        ("span", list([text("abstract"), text_, start])),
        (
          "method",
          ok
          .and_then(fn() { flag(!cats.includes(text("Results"))) })
          .and_then(fn() {
            flag(
              !pattern("^(?:results?|findings|结果)\\b", "i").pattern_test(
                text_,
              ),
            )
          }),
        ),
        (
          "result",
          ok
          .and_then(fn() { flag(!cats.includes(text("Methods"))) })
          .and_then(fn() {
            flag(
              !pattern(
                "^(?:population|setting|study design|design|participants|sample|subjects|data source|patient selection|eligibility|interventions?|outcome measures?|recruitment|inclusion criteria|exclusion criteria)(?:\\s*[:.]|\\s+[A-Z])",
                "",
              ).pattern_test(
                text_.rewrite(pattern("^\\w+", ""), fn(x, _) { x.lower() }),
              ),
            )
          })
          .and_then(fn() {
            flag(
              !pattern(
                "\\b(?:were eligible for|eligibility was|inclusion criteria|we (?:recruited|enrolled|identified|included|analy[sz]ed) [\\d ,]+ (?:male |female )?(?:patients|participants|children|men|women|subjects|volunteers)\\b(?!.*(?:reported|showed|found|died|improved|developed|completed)))\\b",
                "i",
              ).pattern_test(text_),
            )
          })
          .and_then(fn() {
            flag(
              !pattern("^(?:methods?|patients and methods|方法)\\b", "i").pattern_test(
                text_,
              ),
            )
          }),
        ),
        (
          "attributed",
          flag(cats.includes(text("Methods")))
          .otherwise(fn() {
            flag(
              pattern(
                "^(?:methods?|materials and methods|patients and methods|study design|design|方法)\\s*[:：]",
                "i",
              ).pattern_test(text_),
            )
          })
          .otherwise(fn() { flag(trial_current.pattern_test(text_)) }),
        ),
      ])
    })
}

///|
// Explicit disjoint ages only. Means, subgroups, mixtures and missing units
// cannot give a lower/upper bound for the entire study.
fn trial_disjoint_age(q : Wire, m : Wire, r : Wire, all : Wire) -> Wire {
  if !trial_affirmative(q).truth() {
    return flag(false)
  }
  if pattern(
      "\\b(?:most|some|subgroup|either|and adults|adults and children|mixed|any age|or adults|or children|caregivers?|parents?|families|mothers?|offspring)\\b",
      "i",
    ).pattern_test(q + text(" ") + all) {
    return flag(false)
  }
  let max = q.match_text(
    pattern(
      "\\b(?:children|patients|participants|infants) aged (\\d{1,3}) years (?:or|and) (?:younger|under)\\b",
      "i",
    ),
  )
  let min = q.match_text(
    pattern(
      "\\b(?:adults|men|women|patients|participants)(?: aged| \\() ?(\\d{1,3}) years (?:or|and) (?:older|over)\\b",
      "i",
    ),
  )
  if (!max.truth() && !min.truth()) ||
    pattern(
      "\\b(?:mean|median|range of means|control arm|one arm|subsample|subset|pilot phase|previous|historical)\\b",
      "i",
    ).pattern_test(m) {
    return flag(false)
  }
  let age = m.match_text(
    pattern(
      "\\b(?:we (?:included|enrolled|recruited|randomi[sz]ed) |(?:all |a total of )?)([1-9]\\d{0,5}) (?:consecutive |eligible )?(?:patients|participants|adults|men|women|children|volunteers|subjects) (?:aged |ages |aged between )(\\d{1,3})\\s*(?:[-–‐]|to|and)\\s*(\\d{1,3}) years\\b",
      "i",
    ),
  )
  if !age.truth() ||
    age.at_index(2).as_number().gt(age.at_index(3).as_number()) ||
    age.at_index(3).as_number().gt(num(125)) ||
    !pattern("\\b(?:enrolled|included|recruited|randomi[sz]ed)\\b", "i").pattern_test(
      m,
    ) {
    return flag(false)
  }
  if !compile_pattern(
      text("\\b") +
      age.at_index(1) +
      text(
        " (?:patients|participants|adults|men|women|children|volunteers|subjects)\\b",
      ),
      text("i"),
    ).pattern_test(r) {
    return flag(false)
  }
  return flag(
    !(!((
      max.truth() && age.at_index(2).as_number().gt(max.at_index(1).as_number())
    ) ||
    (min.truth() && age.at_index(3).as_number().lt(min.at_index(1).as_number())))),
  )
}

///|
fn trial_classify(
  input_2 : Wire,
  m : Wire,
  r : Wire,
  proposal : Wire,
  q : Wire,
) -> Wire {
  let t = input_2.field("t")
  let all = input_2.field("all")
  let meta = input_2.field("meta")
  let a = m.field("text")
  let b = r.field("text")
  let counts = flag(pattern("\\d", "").pattern_test(b)).and_then(fn() {
    flag(trial_actual.pattern_test(b))
  })
  fn result(kind : Wire) -> Wire {
    if !proposal.truth() || proposal.field("design") == kind {
      kind
    } else {
      empty()
    }
  }
  if !m.field("method").truth() ||
    !r.field("result").truth() ||
    m.field("index").gte(r.field("index")) {
    return empty()
  }
  if trial_review.pattern_test(t) &&
    !trial_primary.pattern_test(all) &&
    !pattern(
      "\\b(?:trial|cohort|survey|study|analysis) (?:with|and|plus)|\\b(?:and|with) (?:an? )?(?:trial|cohort|observational|case|experiment|clinical study|original data)\\b",
      "i",
    ).pattern_test(t) &&
    !pattern(
      "\\b(?:clinical trial|randomi[sz]ed controlled trial|observational study)\\b",
      "i",
    ).pattern_test(meta) &&
    trial_searches.pattern_test(a) &&
    new_set(
      a
      .match_text(trial_db)
      .fallback(fn() { list([]) })
      .each(fn(x, _) { x.lower() }),
    )
    .field("size")
    .gte(num(2)) &&
    trial_synthesis_result(b).truth() {
    return result(text("synthesis"))
  }
  if trial_review.pattern_test(all) {
    return empty()
  }
  if !trial_humans.pattern_test(all) &&
    !pattern(
      "\\b(?:owners?|isolated from patients|veterinarians?|case reports?)\\b", "i",
    ).pattern_test(all) {
    let animals = trial_species.select(fn(re, _) { re.pattern_test(all) })
    if animals.field("length") == num(1) &&
      animals.at_index(0).pattern_test(t) &&
      animals.at_index(0).pattern_test(a) &&
      pattern(
        "\\b(?:injected|administered|treated|divided|randomi[sz]ed|received|assigned|underwent|given|subjected|induced|fed)\\b|分为|注射",
        "i",
      ).pattern_test(a) &&
      counts.truth() &&
      (
        animals.at_index(0).pattern_test(b) ||
        pattern("\\b(?:animal|treated|control) groups?\\b", "i").pattern_test(b)
      ) {
      return result(text("laboratory"))
    }
  }
  if !trial_trial.pattern_test(all) {
    let observed = flag(trial_observational.pattern_test(t)).otherwise(fn() {
      flag(trial_observational.pattern_test(a))
    })
    if observed.truth() &&
      m.field("attributed").truth() &&
      trial_studied.pattern_test(a) &&
      counts.truth() &&
      (
        trial_observational.pattern_test(a) ||
        pattern(
          "\\b(?:charts?|medical records?|registr(?:y|ies)|survey|database|questionnaire|cohort)\\b",
          "i",
        ).pattern_test(a)
      ) &&
      (
        trial_studied.pattern_test(b) ||
        pattern(
          "\\b(?:odds ratio|prevalence|incidence|adjusted|hazard ratio|correlation|respondents)\\b|%",
          "i",
        ).pattern_test(b)
      ) {
      return result(text("observational"))
    }
    if trial_qualitative.pattern_test(t + text(" ") + a) &&
      trial_interview.pattern_test(a) &&
      m.field("attributed").truth() &&
      pattern("\\b(?:themes?|categories|subthemes?)\\b", "i").pattern_test(b) &&
      pattern("\\b(?:emerged|identified|found|generated|revealed)\\b", "i").pattern_test(
        b,
      ) {
      return result(text("qualitative"))
    }
    if pattern("\\bcase report[. ]*$|病例报告$", "i").pattern_test(t) &&
      !pattern(
        "\\b(?:groups?|series|cases|patients|controls?|cohort|compar\\w*)\\b", "i",
      ).pattern_test(all) &&
      all
      .match_text(pattern("\\d{1,3}[- ]year[- ]old", "gi"))
      .fallback(fn() { list([]) })
      .field("length") ==
      num(1) &&
      pattern("\\b(?:patient|woman|man|boy|girl|male|female)\\b", "i").pattern_test(
        a,
      ) &&
      pattern("\\d{1,3}[- ]year[- ]old", "i").pattern_test(a) &&
      pattern(
        "^(?:the patient|this patient|he|she) (?:was|received|underwent|developed|recovered|died|had)\\b",
        "i",
      ).pattern_test(b) {
      return result(text("case"))
    }
    if pattern(
        "\\b(?:single[- ]arm|uncontrolled (?:study|trial)|one[- ]group pretest)\\b",
        "i",
      ).pattern_test(t) &&
      pattern("\\b(?:single[- ]arm|uncontrolled|one[- ]group)\\b", "i").pattern_test(
        a,
      ) &&
      counts.truth() &&
      trial_studied.pattern_test(b) {
      return result(text("single_arm"))
    }
  }
  if m.field("attributed").truth() &&
    counts.truth() &&
    trial_disjoint_age(q, a, b, all).truth() &&
    (
      !proposal.truth() ||
      (
        proposal.field("population").truth() &&
        pattern("\\d", "").pattern_test(proposal.field("population"))
      )
    ) {
    return text("age_range")
  }
  // A direct positive design witness resolves only a pure design requirement.
  if pattern("\\brandomi[sz]ed controlled trial\\b", "i").pattern_test(t) &&
    pattern(
      "\\b(?:randomly assigned|randomi[sz]ed (?:to|into)|randomly allocated)\\b",
      "i",
    ).pattern_test(a) &&
    trial_studied.pattern_test(a) &&
    counts.truth() &&
    pattern("\\b(?:groups?|arms?|placebo)\\b", "i").pattern_test(b) {
    return result(text("randomized"))
  }
  return empty()
}

///|
// Closed alternatives. A different drug mention or a comparison lacking a
// denominator cannot establish the absence of required therapy.
let trial_agents : Wire = list([
  pattern("\\bibuprofen\\b|布洛芬", "i"),
  pattern("\\b(?:acetaminophen|paracetamol)\\b|对乙酰氨基酚", "i"),
  pattern("\\baspirin\\b|阿司匹林", "i"),
  pattern("\\bnaproxen\\b", "i"),
  pattern("\\bdiclofenac\\b", "i"),
  pattern("\\bketorolac\\b", "i"),
  pattern("\\bmorphine\\b", "i"),
  pattern("\\btramadol\\b", "i"),
  pattern("\\bcelecoxib\\b", "i"),
  pattern("\\bfentanyl\\b", "i"),
  pattern("\\bketamine\\b", "i"),
  pattern("\\bpropofol\\b", "i"),
  pattern("\\bmetformin\\b", "i"),
  pattern("\\binsulin\\b", "i"),
  pattern("\\batorvastatin\\b", "i"),
  pattern("\\bsimvastatin\\b", "i"),
  pattern("\\btestosterone\\b", "i"),
  pattern("\\bsertraline\\b", "i"),
  pattern("\\bfluoxetine\\b", "i"),
  pattern("\\bprednisone\\b", "i"),
  pattern("\\bdexamethasone\\b", "i"),
  pattern("\\bplacebo\\b|安慰剂", "i"),
])

///|
fn trial_opposed_arms(
  q : Wire,
  all : Wire,
  t : Wire,
  m : Wire,
  r : Wire,
  role : Wire,
) -> Wire {
  if !trial_affirmative(q).truth() {
    return flag(false)
  }
  if !role.truth() ||
    !role.field("intervention").truth() ||
    !m.field("attributed").truth() ||
    !m.field("method").truth() ||
    !r.field("result").truth() ||
    !list([text("randomized"), text("unknown")]).includes(role.field("design")) ||
    pattern(
      "\\b(?:additional|other arms?|co[- ]?interventions?|also received|combination|adjunct\\w*|supplement\\w*|rescue|crossover|cross-over|either dose|concomitant|add[- ]on)\\b",
      "i",
    ).pattern_test(all) {
    return flag(false)
  }
  let index = q.match_text(
    pattern(
      "\\b(?:compar(?:ed|ing)|evaluat(?:ing|ed) (?:the )?(?:effect|efficacy) of) ([a-z]+) (?:with|to|against|versus|in)\\b",
      "i",
    ),
  )
  if !index.truth() ||
    pattern(
      "\\bor (?:other|any|a|an) (?:medication|agent|drug)|\\balternativel", "i",
    ).pattern_test(q) {
    return flag(false)
  }
  let target = trial_agents.find(fn(re, _) {
    re.pattern_test(index.at_index(1))
  })
  if !target.truth() ||
    target.pattern_test(all) ||
    target == trial_agents.at(num(-1)) {
    return flag(false)
  }
  let pair = trial_agents.select(fn(re, _) { re.pattern_test(m.field("text")) })
  if pair.field("length") != num(2) ||
    !pair.any(fn(re, _) { re.pattern_test(role.field("intervention")) }) ||
    !pair.all(fn(re, _) {
      re.pattern_test(t) && re.pattern_test(r.field("text"))
    }) {
    return flag(false)
  }
  if !pattern(
      "\\b(?:randomly (?:allocated|assigned)|randomi[sz]ed) (?:in a \\d+:\\d+ ratio )?(?:to|into) (?:receive |either |two )",
      "i",
    ).pattern_test(m.field("text")) ||
    !pattern("\\b(?:versus|vs|or|two groups|two arms)\\b", "i").pattern_test(
      m.field("text"),
    ) {
    return flag(false)
  }
  let n = m
    .field("text")
    .match_text(
      pattern(
        "\\b([1-9]\\d{0,5}) (?:patients|participants|children|adults)\\b", "i",
      ),
    )
  let ns = r
    .field("text")
    .match_all(pattern("\\bn\\s*=\\s*([1-9]\\d{0,5})\\b", "ig"))
    .to_list()
  return flag(!(!n.truth()))
    .and_then(fn() { flag(ns.field("length") == num(2)) })
    .and_then(fn() {
      flag(
        n.at_index(1).as_number() ==
        ns.at_index(0).at_index(1).as_number() +
        ns.at_index(1).at_index(1).as_number(),
      )
    })
}

///|
fn trial_anchored_role(ctx : Wire, m : Wire, r : Wire, p : Wire) -> Wire {
  if !p.truth() ||
    !p.field("population").truth() ||
    !m.field("method").truth() ||
    !r.field("result").truth() ||
    trial_trial.pattern_test(ctx.field("all")) ||
    trial_review.pattern_test(ctx.field("all")) ||
    !trial_studied.pattern_test(p.field("population")) ||
    !trial_studied.pattern_test(m.field("text")) ||
    !trial_actual.pattern_test(r.field("text")) ||
    !pattern("\\d", "").pattern_test(r.field("text")) {
    return empty()
  }
  let a = m.field("text")
  let b = r.field("text")
  if p.field("design") == text("observational") &&
    pattern(
      "\\b(?:retrospective|medical records|patient charts|administrative claims|registry data|national database|cross[- ]sectional|health survey|chart review)\\b",
      "i",
    ).pattern_test(ctx.field("t") + text(" ") + a) &&
    pattern(
      "\\b(?:extracted|analy[sz]ed|surveyed|reviewed|identified|collected|obtained|completed)\\b",
      "i",
    ).pattern_test(a) &&
    pattern(
      "\\b(?:patients|participants|respondents|records|prevalence|association|adjusted odds|risk factors|correlation)\\b",
      "i",
    ).pattern_test(b) {
    return text("observational")
  }
  if p.field("design") == text("diagnostic") &&
    p.field("intervention").truth() &&
    pattern(
      "\\b(?:diagnostic accuracy|diagnostic performance|diagnostic value)\\b", "i",
    ).pattern_test(ctx.field("t")) &&
    pattern(
      "\\b(?:reference standard|gold standard|underwent both|confirmed by)\\b", "i",
    ).pattern_test(a) &&
    pattern("\\bsensitivity\\b", "i").pattern_test(b) &&
    pattern("\\bspecificity\\b", "i").pattern_test(b) &&
    pattern("%", "").pattern_test(b) {
    return text("diagnostic")
  }
  return empty()
}

///|
// A full eligibility paragraph may have a required population that is
// logically incompatible with an explicitly enumerated study cohort.
fn trial_affirmative(q : Wire) -> Wire {
  return flag(
    !pattern(
      "\\b(?:except|exclude[ds]?|exclusion|did not|not eligible|not included|ineligible|without|irrespective|regardless|any age|different populations?|alternatively)\\b",
      "i",
    ).pattern_test(q),
  )
}

///|
fn trial_participant_conflict(q : Wire, ctx : Wire, m : Wire, r : Wire) -> Wire {
  if !trial_affirmative(q).truth() {
    return empty()
  }
  if !m.field("method").truth() ||
    !r.field("result").truth() ||
    m.field("index").gte(r.field("index")) ||
    trial_review.pattern_test(ctx.field("all")) ||
    !trial_actual.pattern_test(r.field("text")) ||
    pattern(
      "\\b(?:mixed|some|either|most|subset|caregivers?|families|parents?|dyads?|couples?|offspring|partners?|historical controls?|subgroup|pilot phase)\\b",
      "i",
    ).pattern_test(q + text(" ") + ctx.field("all")) {
    return empty()
  }
  let males = flag(
    pattern(
      "\\b(?:only men|male participants only|trials?(?: \\(RCTs?\\))? in men|restricted to men)\\b",
      "i",
    ).pattern_test(q),
  ).and_then(fn() {
    flag(
      !pattern("\\b(?:women|female|both sexes|any sex|any gender)\\b", "i").pattern_test(
        q,
      ),
    )
  })
  let females = flag(
    pattern(
      "\\b(?:only women|female participants only|trials?(?: \\(RCTs?\\))? in women|restricted to women)\\b",
      "i",
    ).pattern_test(q),
  ).and_then(fn() {
    flag(
      !pattern("\\b(?:men|male|both sexes|any sex|any gender)\\b", "i").pattern_test(
        q,
      ),
    )
  })
  // Age groups must apply to the entire study. A study about a child
  // and an enrolled parent is not an adult-only study (or vice versa).
  if !pattern(
      "\\b(?:or adults|or children|any age|adults and children|children and adults|maternal|parental|mothers?|pregnan\\w*|prenatal|postpartum|infant feeding|antenatal)\\b",
      "i",
    ).pattern_test(q + text(" ") + ctx.field("all")) {
    let young = flag(
      pattern("\\b(?:in|of|for) (?:infants|children|neonates|newborns)\\b", "i").pattern_test(
        q,
      ),
    ).and_then(fn() { flag(!pattern("\\badults?\\b", "i").pattern_test(q)) })
    let mature = flag(
      pattern("\\b(?:in adults|adults only|restricted to adults)\\b", "i").pattern_test(
        q,
      ),
    ).and_then(fn() {
      flag(
        !pattern("\\b(?:children|infants|adolescents)\\b", "i").pattern_test(q),
      )
    })
    let group = if young.truth() {
      text("adults|adult participants|adult patients|adult volunteers")
    } else if mature.truth() {
      text("infants|newborns|neonates")
    } else {
      empty()
    }
    let disallow = if young.truth() {
      pattern(
        "\\b(?:pediatric|paediatric|child\\w*|adolescents?|infants?|newborns?|neonat\\w*|youths?|minors?)\\b",
        "i",
      )
    } else {
      pattern("\\b(?:adults?|men|women|elderly)\\b", "i")
    }
    if group.truth() &&
      !disallow.pattern_test(ctx.field("all")) &&
      compile_pattern(text("\\b(?:") + group + text(")\\b"), text("i")).pattern_test(
        ctx.field("t"),
      ) {
      let n = compile_pattern(
          text(
            "\\b(?:we (?:enrolled|randomi[sz]ed|recruited|included)|a total of|all) ([1-9]\\d{0,5}) (?:healthy |eligible )?(?:",
          ) +
          group +
          text(")\\b"),
          text("i"),
        )
        .exec(m.field("text"))
        .present(fn(available_3) { available_3.at_index(1) })
      if n.truth() &&
        compile_pattern(
          text("\\b(?:all |of the )?") +
          n +
          text(" (?:") +
          group +
          text("|participants|patients)\\b"),
          text("i"),
        ).pattern_test(r.field("text")) {
        return text("age_group")
      }
    }
  }
  if !males.truth() && !females.truth() {
    return empty()
  }
  let opposite = if males.truth() {
    text("women|female participants|female patients")
  } else {
    text("men|male participants|male patients")
  }
  let conflict = if males.truth() {
    pattern(
      "\\b(?:men|males?|boys?|mixed[- ]sex|transgender|cross[- ]sex)\\b", "i",
    )
  } else {
    pattern(
      "\\b(?:women|females?|girls?|mixed[- ]sex|transgender|cross[- ]sex)\\b", "i",
    )
  }
  if conflict.pattern_test(ctx.field("all")) ||
    !compile_pattern(text("\\b(?:") + opposite + text(")\\b"), text("i")).pattern_test(
      ctx.field("t"),
    ) {
    return empty()
  }
  let n = compile_pattern(
      text(
        "\\b([1-9]\\d{0,5}) (?:adult |eligible |healthy |postmenopausal |pregnant )?(?:",
      ) +
      opposite +
      text(")\\b"),
      text("i"),
    )
    .exec(m.field("text"))
    .present(fn(available_4) { available_4.at_index(1) })
  if !n.truth() ||
    !pattern(
      "\\b(?:we (?:included|recruited|randomi[sz]ed|enrolled)|were (?:randomi[sz]ed|enrolled|assigned|included|recruited))\\b",
      "i",
    ).pattern_test(m.field("text")) {
    return empty()
  }
  return if compile_pattern(
      text("\\b") +
      n +
      text(" (?:") +
      opposite +
      text("|participants|patients)\\b"),
      text("i"),
    ).pattern_test(r.field("text")) {
    text("population_mismatch")
  } else {
    empty()
  }
}

///|
fn trial_selected_role(
  ctx : Wire,
  m : Wire,
  r : Wire,
  p : Wire,
  parts : Wire,
) -> Wire {
  if !p.truth() ||
    !m.field("method").truth() ||
    !r.field("result").truth() ||
    m.field("index").gte(r.field("index")) ||
    trial_review.pattern_test(ctx.field("all")) ||
    trial_trial.pattern_test(ctx.field("all")) {
    return empty()
  }
  let pop = parts.item(p.field("population") - num(1))
  if !pop.present(fn(available_5) { available_5.field("method") }).truth() ||
    pop.field("index").gte(r.field("index")) ||
    !trial_studied.pattern_test(pop.field("text")) ||
    !pattern("\\d", "").pattern_test(r.field("text")) ||
    !trial_actual.pattern_test(r.field("text")) {
    return empty()
  }
  let a = m.field("text")
  let b = r.field("text")
  if p.field("design") == text("observational") &&
    p.field("intervention") == num(0) &&
    pattern(
      "\\b(?:retrospectiv\\w*|cross[- ]sectional|questionnaire|survey|registr(?:y|ies)|cohort|administrative claims|medical records|electronic health records|patient charts|population[- ]based|database|observational)\\b",
      "i",
    ).pattern_test(a) &&
    pattern(
      "\\b(?:analy[sz](?:ed|is)|completed|reviewed|recruited|assessed|collected|surveyed|obtained|extracted|included|recorded|conducted|investigated|examined|participants were)\\b",
      "i",
    ).pattern_test(a) &&
    pattern(
      "\\b(?:patients|participants|respondents|prevalence|associated|risk factors|correlation|adjusted|odds|incidence|predictors?|association|sample|observed|men|women|children)\\b",
      "i",
    ).pattern_test(b) &&
    !pattern(
      "\\b(?:experimental|prospective intervention|assigned|treatment arms?|treated with|before and after|administered|received treatment|received therapy|interventional|blinded)\\b",
      "i",
    ).pattern_test(ctx.field("all")) {
    return text("observational")
  }
  if p.field("design") == text("qualitative") &&
    trial_interview.pattern_test(a) &&
    pattern("\\b(?:thematic|themes?|categories|qualitative)\\b", "i").pattern_test(
      ctx.field("all"),
    ) &&
    pattern("\\b(?:themes?|categories|participants|interviewed)\\b", "i").pattern_test(
      b,
    ) &&
    !p.field("intervention").truth() {
    return text("qualitative")
  }
  return empty()
}

///|
fn trial_article_types(ctx : Wire, m : Wire, r : Wire) -> Wire {
  let all = ctx.field("all")
  let t = ctx.field("t")
  let meta = ctx.field("meta")
  if !m.field("method").truth() ||
    !r.field("result").truth() ||
    r.field("index").lte(m.field("index")) {
    return empty()
  }
  let a = m.field("text")
  let b = r.field("text")
  if trial_review.pattern_test(t) &&
    !trial_primary.pattern_test(all) &&
    !pattern(
      "\\b(?:clinical trial|randomi[sz]ed controlled trial|observational study)\\b",
      "i",
    ).pattern_test(meta) &&
    !pattern(
      "\\b(?:survey|case report|cohort study|original data|secondary analysis|study protocol|study (?:and|with)|trial (?:and|with))\\b",
      "i",
    ).pattern_test(t) &&
    trial_searches.pattern_test(a) &&
    new_set(
      a
      .match_text(trial_db)
      .fallback(fn() { list([]) })
      .each(fn(x, _) { x.lower() }),
    )
    .field("size")
    .gte(num(2)) &&
    pattern(
      "\\b(?:[1-9]\\d* (?:articles|studies|publications|papers|trials|RCTs) (?:with|involving|comprising|including) [\\d,]+ (?:patients|participants|subjects)|(?:pooled (?:estimate|odds ratio|effect|risk ratio)|pooled prevalence) (?:was|of) \\d+)\\b",
      "i",
    ).pattern_test(b) &&
    pattern(
      "\\b(?:included|pooled|meta[- ]?analysis|heterogeneity|95% CI)\\b", "i",
    ).pattern_test(b) {
    return text("synthesis")
  }
  if trial_trial.pattern_test(all) ||
    trial_review.pattern_test(all) ||
    !pattern("\\d", "").pattern_test(b) ||
    !trial_actual.pattern_test(b) {
    return empty()
  }
  if trial_observational.pattern_test(t) &&
    trial_observational.pattern_test(a) &&
    trial_studied.pattern_test(a) &&
    pattern(
      "\\b(?:participants?|patients?|prevalence|associated|analysis|odds ratio|incidence|correlation)\\b",
      "i",
    ).pattern_test(b) {
    return text("observational")
  }
  if pattern(
      "\\b(?:retrospective|cohort study|cross[- ]sectional|case[- ]control)\\b",
      "i",
    ).pattern_test(t) &&
    pattern(
      "\\b(?:we (?:analy[sz]ed|reviewed|assessed|studied|investigated)|were (?:reviewed|analy[sz]ed|extracted|included)|data from)\\b",
      "i",
    ).pattern_test(a) &&
    trial_studied.pattern_test(a) &&
    pattern(
      "\\b(?:patients?|participants?|prevalence|associated|odds ratio|correlation|adjusted)\\b",
      "i",
    ).pattern_test(b) {
    return text("observational")
  }
  return empty()
}

///|
// Resolve a design stated across separate sentences. Every positive
// attribute is bound to an original span, including the enrollment unit.
// A zero proposal index never proves absence of a clinical intervention.
fn trial_linked_design(ctx : Wire, parts : Wire, proposal : Wire) -> Wire {
  let all = ctx.field("all")
  let t = ctx.field("t")
  let meta = ctx.field("meta")
  if pattern(
      "\\b(?:previously published|accompanying|pooled data from|our (?:clinical )?trial|concurrently|plus a|as well as a|another cohort|we additionally|companion|we also|in parallel|secondary data|follow-up trial|interim analysis|preliminary data)\\b",
      "i",
    ).pattern_test(all) {
    return empty()
  }
  let methods = parts.select(fn(x, _) { x.field("method").truth() })
  let results = parts.select(fn(x, _) { x.field("result").truth() })
  let found = list([])
  fn add(design : Wire, group : Wire) -> Wire {
    let witnesses = new_set(group)
      .to_list()
      .sort_by(fn(a, b) { a.field("index") - b.field("index") })
    if witnesses.field("length").lt(num(2)) ||
      witnesses.field("length").gt(num(4)) {
      return missing()
    }
    ignore(
      found.append(
        object([
          ("design", design),
          (
            "proof",
            list([list([text("title"), t, num(0)])]).concat(
              witnesses.each(fn(x, _) { x.field("span") }).to_list(),
            ),
          ),
        ]),
      ),
    )
    missing()
  }
  let search_title = flag(
    pattern(
      "\\b(?:systematic (?:literature )?review|meta[-‐ ]?analysis|scoping review|umbrella review|review of (?:the )?literature|narrative review)\\b",
      "i",
    ).pattern_test(t),
  )
  let confounded = pattern(
    "\\b(?:new data|original research|empirical|randomi[sz]ed controlled trial|survey|cohort|case (?:series|report)|and (?:an? )?(?:study|trial|experiment|observational)|original study|pilot study|with (?:a |an )?clinical)\\b",
    "i",
  )
  if !trial_primary.pattern_test(all) &&
    !confounded.pattern_test(t + text(" ") + meta) &&
    !pattern(
      "\\b(?:treated with|our patients|we present a case|randomly assigned|were randomi[sz]ed|(?:we|patients) received|recruitment|our (?:study|experiment)|we tested)\\b",
      "i",
    ).pattern_test(all) {
    for m in methods.items() {
      let self_ = flag(
        pattern(
          "\\b(?:we (?:conducted|performed|undertook|carried out) (?:an? )?(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review)|(?:in )?this (?:systematic |narrative |scoping )?review (?:examines|summari[sz]es|aims|provides|evaluates|describes|focuses|presents|discusses)|(?:in this (?:article|paper),? )?we review (?:the |current |published )*(?:literature|evidence|studies))\\b",
          "i",
        ).pattern_test(m.field("text")),
      )
      let database = flag(trial_searches.pattern_test(m.field("text"))).and_then(fn() {
          flag(
            new_set(
              m
              .field("text")
              .match_text(trial_db)
              .fallback(fn() { list([]) })
              .each(fn(x, _) { x.lower() }),
            )
            .field("size")
            .gte(num(2)),
          )
        },
      )
      if !self_.truth() && !database.truth() {
        continue
      }
      for r in results.items() {
        if r.field("index").lte(m.field("index")) {
          continue
        }
        let summary = trial_synthesis_result(r.field("text")).otherwise(fn() {
          flag(
            pattern(
              "\\b(?:[1-9]\\d* (?:studies|articles|publications|trials|RCTs) (?:were (?:identified|retrieved|eligible|included)|met (?:our |the )?(?:criteria|inclusion))|(?:pooled (?:estimate|odds ratio|effect|risk ratio|relative risk)|pooled prevalence) (?:was|of) \\d+)\\b",
              "i",
            ).pattern_test(r.field("text")),
          )
        })
        if search_title.truth() && self_.truth() && summary.truth() {
          ignore(add(text("synthesis"), list([m, r])))
        }
        if !summary.truth() {
          continue
        }
        if self_.truth() || search_title.truth() {
          let search = if database.truth() {
            m
          } else {
            methods.find(fn(x, _) {
              x.field("index").lt(r.field("index")) &&
              trial_searches.pattern_test(x.field("text")) &&
              new_set(
                x
                .field("text")
                .match_text(trial_db)
                .fallback(fn() { list([]) })
                .each(fn(v, _) { v.lower() }),
              )
              .field("size")
              .gte(num(2))
            })
          }
          if search.truth() {
            ignore(add(text("synthesis"), list([m, search, r])))
          }
        }
      }
    }
  }
  if !trial_humans.pattern_test(all) &&
    !trial_review.pattern_test(all) &&
    !pattern(
      "\\b(?:owners?|veterinarians?|case reports?|humanized|tissue samples from|clinical investigation)\\b",
      "i",
    ).pattern_test(all) {
    let animals = trial_species.select(fn(x, _) { x.pattern_test(all) })
    if animals.field("length") == num(1) {
      let animal = animals.at_index(0)
      for m in methods.items() {
        if !animal.pattern_test(m.field("text")) ||
          !pattern("\\b(?:adult|male|female|aged|\\d+)\\b", "i").pattern_test(
            m.field("text"),
          ) ||
          !pattern(
            "\\b(?:we used|we studied|were (?:used|injected|assigned|randomi[sz]ed|divided|administered|treated|given|fed)|underwent|received|were subjected)\\b",
            "i",
          ).pattern_test(m.field("text")) {
          continue
        }
        for r in results.items() {
          if r.field("index").lte(m.field("index")) ||
            !pattern("\\d", "").pattern_test(r.field("text")) ||
            !trial_actual.pattern_test(r.field("text")) {
            continue
          }
          if animal.pattern_test(r.field("text")) &&
            pattern(
              "\\b(?:treated|injected|animals?|control|sham|group|compared|dose|survival|weight|blood|activity)\\b",
              "i",
            ).pattern_test(r.field("text")) {
            ignore(add(text("laboratory"), list([m, r])))
          }
        }
      }
    }
  }
  let blocked = flag(trial_trial.pattern_test(all))
    .otherwise(fn() { flag(trial_review.pattern_test(all)) })
    .otherwise(fn() {
      flag(
        pattern(
          "\\b(?:interventional|pre[- ]?post|unblinded|experimental|intervention (?:group|study)|received (?:therapy|treatment)|administered|assigned to|treated with|randomly|comparison groups?|following treatment|before and after|intervention was|intervention consisted)\\b",
          "i",
        ).pattern_test(all),
      )
    })
  if !blocked.truth() {
    let sample = pattern(
      "\\b(?:respondents?|patients?|participants?|records?|people|adults?|men|women|subjects?|individuals?|children|adolescents?|students?|physicians?|nurses?|households?|volunteers?|cases?|controls?|pregnancies|births?|residents?|survivors?|clinicians?)\\b",
      "i",
    )
    fn population(x : Wire) -> Wire {
      flag(sample.pattern_test(x.field("text")))
      .and_then(fn() {
        flag(
          !pattern(
            "\\b(?:eligible for|eligibility|inclusion criteria|exclusion criteria|estimated sample|sample size calculation|power calculation|would be|were invited)\\b",
            "i",
          ).pattern_test(x.field("text")),
        )
      })
      .and_then(fn() {
        flag(
          pattern(
            "\\b(?:recruited|included|interviewed|selected|surveyed|completed|responded|returned|enrolled|sample of|data (?:of|from)|[1-9]\\d*(?:,\\d{3})*)\\b",
            "i",
          ).pattern_test(x.field("text")),
        )
      })
    }
    for m in methods.items() {
      let explicit = flag(trial_observational.pattern_test(m.field("text"))).and_then(fn() {
          m
          .field("attributed")
          .otherwise(fn() {
            flag(
              pattern(
                "^(?:(?:study )?design[:. ]+|(?:an? |our |this )?(?:prospective |retrospective |descriptive |national |multicenter )?(?:cross[- ]sectional|observational|case[- ]control|retrospective))|(?:was|were) (?:carried out|undertaken|performed|conducted)",
                "i",
              ).pattern_test(m.field("text")),
            )
          })
        },
      )
      let survey = flag(
        pattern("\\b(?:questionnaires?|survey(?:ed|s)?|interviews?)\\b", "i").pattern_test(
          m.field("text"),
        ),
      ).and_then(fn() {
        flag(
          pattern(
            "\\b(?:administered|conducted|returned|responded|completed|surveyed|distributed|mailed|interviewed|analy[sz]ed)\\b",
            "i",
          ).pattern_test(m.field("text")),
        )
      })
      let registry = flag(
        pattern(
          "\\b(?:patient charts|administrative claims|national (?:database|registr\\w+)|medical records|record linkage|registry data|hospital records|insurance claims)\\b",
          "i",
        ).pattern_test(m.field("text")),
      ).and_then(fn() {
        flag(
          pattern(
            "\\b(?:analy[sz]ed|reviewed|extracted|obtained|identified|collected|included)\\b",
            "i",
          ).pattern_test(m.field("text")),
        )
      })
      if !(explicit.truth() || survey.truth() || registry.truth()) {
        continue
      }
      for r in results.items() {
        if r.field("index").lte(m.field("index")) ||
          !pattern("\\d", "").pattern_test(r.field("text")) ||
          !pattern(
            "\\b(?:was|were|reported|completed|observed|had|associated|responded|found|returned|showed|identified|prevalence|incidence)\\b",
            "i",
          ).pattern_test(r.field("text")) {
          continue
        }
        let measured = flag(
          pattern(
            "\\b(?:odds ratio|risk factors?|predictors?|correlation|adjusted|association|associated|prevalence|incidence|hazard ratio|respondents?|responded|response rate|returned|completed (?:the )?(?:survey|questionnaire))\\b",
            "i",
          ).pattern_test(r.field("text")),
        )
        let pop = methods.find(fn(x, _) {
          x.field("index").lt(r.field("index")) &&
          abs(x.field("index") - m.field("index")).lte(num(3)) &&
          population(x).truth()
        })
        if !pop.truth() {
          continue
        }
        if explicit.truth() &&
          (
            measured.truth() ||
            (
              sample.pattern_test(r.field("text")) &&
              pattern("%", "").pattern_test(r.field("text"))
            )
          ) {
          ignore(add(text("observational"), list([m, pop, r])))
        }
        if !proposal.truth() ||
          proposal.field("design") != text("observational") ||
          proposal.field("intervention").truth() ||
          m.field("index") != proposal.field("methods") ||
          r.field("index") != proposal.field("results") ||
          !measured.truth() ||
          !m.field("attributed").truth() {
          continue
        }
        let participant = parts.item(proposal.field("population") - num(1))
        if !participant
          .present(fn(available_6) { available_6.field("method") })
          .truth() ||
          !population(participant).truth() ||
          abs(participant.field("index") - m.field("index")).gt(num(3)) {
          continue
        }
        let intent = pattern(
          "\\b(?:association|associated with|prevalence|risk factors?|predictors?|patterns of|attitudes?|correlates?|epidemiology|incidence|perceptions?|knowledge|experiences?|beliefs?|practices|determinants?|survey|questionnaire|cohort|population-based)\\b",
          "i",
        )
        if (registry.truth() || survey.truth()) &&
          intent.pattern_test(t + text(" ") + m.field("text")) &&
          pattern("\\b(?:we |this study |data (?:were|from)|our )", "i").pattern_test(
            m.field("text"),
          ) {
          ignore(add(text("observational"), list([m, participant, r])))
        }
      }
    }
  }
  if new_set(found.each(fn(x, _) { x.field("design") }))
    .field("size")
    .gt(num(1)) {
    return object([("conflict", flag(true))])
  }
  return found.at_index(0)
}

///|
let trial_pure : Wire = pattern(
  "^(?:we included )?randomi[sz]ed controlled trials?(?: \\(RCTs?\\))?\\.?$", "i",
)

///|
fn trial_contradiction(rule : Wire, design : Wire, proof : Wire) -> Wire {
  let standalone = flag(rule.field("field") == text("design"))
  if design == text("randomized") &&
    !trial_pure.pattern_test(rule.field("quote")) {
    return empty()
  }
  return object([
    ("id", rule.field("id")),
    ("field", rule.field("field")),
    ("proof", proof),
    ("design", design),
    (
      "status",
      if standalone.truth() || design == text("randomized") {
        text("reported")
      } else {
        text("negated")
      },
    ),
    (
      "value",
      if standalone.truth() {
        if design == text("randomized") {
          rule.field("value").at_index(0)
        } else {
          design
        }
      } else if design == text("randomized") {
        flag(true)
      } else {
        empty()
      },
    ),
  ])
}

///|
#export_name("trialEvidence")
pub fn trial_evidence(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
  input_proposal : Wire,
) -> Wire {
  let proposal = input_proposal.default_to(empty())
  let selected = rules.select(fn(r, _) {
    ports.role_enabled(r, scopes.item(r.field("id"))).truth()
  })
  fn rejects(issue : Wire) -> Wire {
    object([("facts", list([])), ("issue", issue)])
  }
  if !selected.field("length").truth() {
    return rejects(text("not_enabled"))
  }
  if !proposal.truth() &&
    selected.field("length") == num(1) &&
    scopes.item(selected.at_index(0).field("id")).field("subject") ==
    ports.field("triageScope") {
    let rule = selected.at_index(0)
    let hit = initial_proof(ports, record, rule)
    if hit.truth() {
      return object([
        (
          "facts",
          list([
            trial_contradiction(rule, hit.field("design"), hit.field("proof")),
          ]),
        ),
        ("issue", empty()),
      ])
    }
  }
  let t = record.field("title")
  let a = record.field("abstract")
  if t.truth() &&
    !a.present(fn(available_7) { available_7.trim() }).truth() &&
    !trial_unsafe.pattern_test(t) &&
    !trial_borrowed.pattern_test(t) {
    // Reuse the established opt-in title rules only on an exact design
    // phrase in the original clause; a review title alone is insufficient.
    let facts = list([])
    for rule in selected.items() {
      let literal = rule
        .field("quote")
        .match_text(pattern("\\brandomi[sz]ed controlled trials?\\b", "i"))
        .present(fn(available_8) { available_8.at_index(0) })
      if !literal.truth() {
        continue
      }
      let gate = object([])
        .merge(rule)
        .merge(
          object([
            ("category", text("design")),
            ("op", text("in_set")),
            ("field", text("design")),
            ("value", list([literal])),
            ("quote", literal),
          ]),
        )
      let hits = direct_proof(
        ports,
        record,
        list([gate]),
        from_entries(
          list([
            list([
              gate.field("id"),
              object([
                ("subject", text("primary_with_title")),
                ("measure", text("category")),
                ("population", text("study")),
                ("arm", text("all")),
              ]),
            ]),
          ]),
        ),
      )
      for hit in hits.items() {
        ignore(
          facts.append(
            trial_contradiction(rule, hit.field("value"), hit.field("proof")),
          ),
        )
      }
    }
    return object([
      ("facts", facts),
      (
        "issue",
        if facts.field("length").truth() {
          empty()
        } else {
          text("incomplete_source")
        },
      ),
    ])
  }
  if !t.truth() ||
    t.field("length").gt(num(500)) ||
    !a.present(fn(available_9) { available_9.trim() }).truth() ||
    a.field("length").gt(num(12000)) ||
    !pattern("[.!?。]\\s*$", "").pattern_test(a) {
    return rejects(text("incomplete_source"))
  }
  let meta = record
    .field("keywords")
    .to_list()
    .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
    .concat(
      record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
    )
    .join(text("\n"))
  let all = list([t, a, meta]).join(text("\n"))
  if trial_unsafe.pattern_test(all) || trial_borrowed.pattern_test(t) {
    return rejects(text("ambiguous_context"))
  }
  let parts = trial_segments(ports, record)
  if parts.field("length").gt(num(100)) {
    return rejects(text("source_limit"))
  }
  if proposal.truth() {
    let m = parts.item(proposal.field("methods") - num(1))
    if !m.truth() ||
      !proposal.field("results").truth() ||
      proposal.field("results").lte(proposal.field("methods")) ||
      !parts.item(proposal.field("results") - num(1)).truth() {
      return rejects(text("incomplete_roles"))
    }
    if !list([proposal.field("population"), proposal.field("intervention")]).all(fn(
          v,
          _,
        ) {
          v == num(0) ||
          (
            parts
            .item(v - num(1))
            .present(fn(available_10) { available_10.field("method") })
            .truth() &&
            v.lt(proposal.field("results"))
          )
        },
      ) {
      return rejects(text("invalid_role_context"))
    }
    if proposal.field("design") == text("unknown") {
      return rejects(text("role_unknown"))
    }
  }
  let ctx = object([("t", t), ("meta", meta), ("all", all)])
  let facts = list([])
  // Reject hybrid investigations or unclear attribution even if a
  // questionnaire, database or observational analysis is also present.
  if pattern(
      "\\b(?:embedded|parent study|follow.up of|interventional (?:trial|study)|(?:both|combining) (?:a |an )?(?:cohort|survey|trial)|two (?:different |separate )?studies|first study|second study|study [12]:|part [12]:)\\b",
      "i",
    ).pattern_test(all) {
    return rejects(text("ambiguous_context"))
  }
  if proposal.truth() &&
    selected.field("length") == num(1) &&
    scopes.item(selected.at_index(0).field("id")).field("subject") ==
    ports.field("triageScope") {
    let hit = verify_proposed_topic(
      ports,
      record,
      selected.at_index(0),
      proposal,
    )
    if hit.truth() {
      return object([
        (
          "facts",
          list([
            trial_contradiction(
              selected.at_index(0),
              hit.field("design"),
              hit.field("proof"),
            ),
          ]),
        ),
        ("issue", empty()),
      ])
    }
  }
  let linked = trial_linked_design(ctx, parts, proposal)
  if linked.present(fn(available_11) { available_11.field("conflict") }).truth() {
    return rejects(text("conflicting_roles"))
  }
  for rule in selected.items() {
    let hits = list([])
    if linked.truth() &&
      (!proposal.truth() || linked.field("design") == proposal.field("design")) {
      ignore(
        hits.append(
          trial_contradiction(
            rule,
            linked.field("design"),
            linked.field("proof"),
          ),
        ),
      )
    }
    let methods = if proposal.truth() {
      list([parts.item(proposal.field("methods") - num(1))])
    } else {
      parts.select(fn(x, _) { x.field("method").truth() })
    }
    let findings = if proposal.truth() {
      list([parts.item(proposal.field("results") - num(1))])
    } else {
      parts.select(fn(x, _) { x.field("result").truth() })
    }
    for m in methods.items() {
      for r in findings.items() {
        if m.field("index").gte(r.field("index")) {
          continue
        }
        let observed = if proposal.truth() {
          object([
            ("design", proposal.field("design")),
            (
              "population",
              parts
              .item(proposal.field("population") - num(1))
              .present(fn(available_12) { available_12.field("text") })
              .fallback(fn() { text("") }),
            ),
            (
              "intervention",
              if proposal.field("intervention") == m.field("index") {
                m.field("text")
              } else {
                text("")
              },
            ),
          ])
        } else {
          empty()
        }
        let type_ = trial_classify(ctx, m, r, observed, rule.field("quote"))
          .fallback(fn() {
            trial_participant_conflict(rule.field("quote"), ctx, m, r)
          })
          .fallback(fn() { trial_article_types(ctx, m, r) })
          .fallback(fn() { trial_anchored_role(ctx, m, r, observed) })
          .fallback(fn() { trial_selected_role(ctx, m, r, proposal, parts) })
          .fallback(fn() {
            if trial_opposed_arms(rule.field("quote"), all, t, m, r, observed).truth() {
              text("different_comparison")
            } else {
              empty()
            }
          })
        if !type_.truth() {
          continue
        }
        let witnesses = if proposal.truth() {
          new_set(
            list([
              m.field("index"),
              proposal.field("population"),
              proposal.field("intervention"),
              r.field("index"),
            ]).select(fn(x, _) { x.truth() }),
          )
          .to_list()
          .sort_by(fn(a, b) { a - b })
          .each(fn(i, _) { parts.item(i - num(1)).field("span") })
        } else {
          list([m.field("span"), r.field("span")])
        }
        let fact = trial_contradiction(
          rule,
          type_,
          list([list([text("title"), t, num(0)])]).concat(witnesses.to_list()),
        )
        if fact.truth() {
          ignore(hits.append(fact))
        }
      }
    }
    if new_set(hits.each(fn(x, _) { x.field("design") }))
      .field("size")
      .gt(num(1)) {
      return rejects(text("conflicting_roles"))
    }
    if hits.at_index(0).truth() {
      ignore(facts.append(hits.at_index(0)))
    }
  }
  return object([
    ("facts", facts),
    (
      "issue",
      if facts.field("length").truth() {
        empty()
      } else {
        text("no_independent_proof")
      },
    ),
  ])
}
