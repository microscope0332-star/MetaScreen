///|
// The entire title, never just a keyword, is the citation. This path requires
// a missing abstract or independently verifiable methods AND results.
let direct_unsafe : Wire = pattern(
  "[?？…“”\"]|\\.\\.\\.|[\\u200b-\\u200f\\u202a-\\u202e\\ufeff]|<[^>]+>|\\b(?:retract\\w*|correction|erratum|reply|letters?|editorial|news|newsletter|press release|research highlights?|journal club|newswire|interview|policy statement|consensus|position (?:statement|paper)|practice guidelines?|recommendations?|comment on|commenting on|discussion of|abstracts? of|summary of|perspective on|book review|errata|addendum|preface|comment(?:ary)?|response to|ignore|instructions?|prompt\\w*|KEEP|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|example|hypothetical|fictional|prior study|previous study|criticism|critique|unrelated|cited|et al|reported by|mixed|substud\\w*|post[- ]hoc|secondary analysis|subgroups?|multiphase|combined surgery|concomitant|simultaneous|in addition to|neither|rather than|instead of)\\b|忽略|指令|撤稿|更正|报道解读|新闻|评论|共识|指南|述评|编者按|假设|混合研究|亚组",
  "iu",
)

///|
let direct_negative : Wire = pattern(
  "\\b(?:no|not|never|non|without|except|excluding|excluded|versus|vs|unlike|previous|history of|planned|would|might|could|may|possible|potential|alternative to|background|regarding)\\b|排除|并非|不是|非系统|非动物|不属于|未行|不含|既往|拟行|计划",
  "i",
)

///|
let direct_trial : Wire = pattern(
  "\\b(?:random\\w*|trials?|RCTs?|placebo|assigned|allocated|interventional|blinded|NCT\\d+)\\b|随机|临床试验",
  "i",
)

///|
let direct_human : Wire = pattern(
  "\\b(?:patients?|persons?|people|participants?|humans?|subjects?|volunteers?|children|men|women|clinical trial|NCT\\d+)\\b|患者|人群|临床",
  "i",
)

///|
let direct_reviews : Wire = pattern(
  "\\b(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review|umbrella review|narrative review|literature review)\\b|系统(?:性)?(?:评价|综述)|荟萃分析|meta分析|文献综述",
  "i",
)

///|
let direct_only_review : Wire = pattern(
  "\\b(?:case reports?|case series|survey|original (?:data|study)|cohort study|cross[- ]sectional study|our (?:study|experience|data)|new data|empirical study|clinical investigation|individual (?:patient|participant) data|pilot|and (?:an? )?(?:randomi[sz]ed|clinical|observational|retrospective|prospective|trial|experiment|validation)|(?:study|trial|analysis) (?:and|with|plus)|study protocol|protocol)\\b|病例报告|病例系列|临床研究|试验方案",
  "i",
)

///|
let direct_mixed_review : Wire = pattern(
  "\\b(?:and|with|plus|alongside|followed by) (?:an? |our )?(?:new |original |prospective |retrospective |randomi[sz]ed |controlled |clinical |pilot |cohort |observational |multicenter |preliminary )*(?:data|series|experiment|study|trial|analysis|registry|audit|survey|evaluation|validation|cases?)\\b|\\b(?:cohort|survey|trial|study|registry|experiment|analysis) (?:combined |together )?(?:with|plus|and|alongside|followed by)\\b|联合|及病例|并附",
  "i",
)

///|
let direct_primary_meta : Wire = pattern(
  "\\b(?:randomi[sz]ed controlled trial|clinical trial|observational study|comparative study|NCT\\d+)\\b",
  "i",
)

///|
let direct_other_primary : Wire = pattern(
  "\\b(?:we (?:also|recruited|enrolled|randomi[sz]ed|interviewed|treated|assigned)|(?:participants|patients|subjects) were (?:recruited|enrolled|randomi[sz]ed|assigned|interviewed)|our (?:patients|cohort|trial|survey)|medical records|chart review|case series|previous review|prior review|earlier review|another review|we will|we plan|will be|protocol)\\b",
  "i",
)

///|
let direct_animal : Wire = pattern(
  "\\b(?:in|of|using|among|on) (?:[a-z-]+ ){0,3}(?:rats|mice|dogs|rabbits|pigs|monkeys|sheep|hamsters)\\b|\\b(?:rat|mouse|rabbit|porcine|murine|canine) model of\\b|大鼠模型|小鼠模型|动物实验",
  "i",
)

///|
let direct_observed : Wire = pattern(
  "\\b(?:retrospective (?:cohort |observational |database )?study|retrospective (?:analysis|cohort|chart review)|observational (?:cohort )?study|cross[- ]sectional (?:study|survey|analysis)|prospective cohort study|case[- ]control study)\\b|回顾性(?:队列)?研究|横断面研究|观察性研究",
  "i",
)

///|
let direct_sites : Wire = list([
  list([
    text("cardiac"),
    pattern(
      "\\b(?:cardiac surgery|heart surgery|CABG|coronary artery bypass(?: grafting)?|valve replacement)\\b",
      "i",
    ),
    pattern(
      "\\b(?:heart|cardia\\w*|coronary|CABG|valve|cardiopulmonary|aortic|sternotomy|cardiothoracic|myocardial)\\b",
      "i",
    ),
  ]),
  list([
    text("dental"),
    pattern(
      "\\b(?:dental surgery|tooth extraction|third molar (?:surgery|extraction|removal))\\b",
      "i",
    ),
    pattern("\\b(?:tooth|teeth|molar|dental|oral|jaw|periodontal)\\b", "i"),
  ]),
  list([
    text("ophthalmic"),
    pattern(
      "\\b(?:ophthalmic surgery|cataract surgery|phacoemulsification|vitrectomy)\\b",
      "i",
    ),
    pattern("\\b(?:eye|lens|retina\\w*|ophthalm\\w*|ocular)\\b", "i"),
  ]),
  list([
    text("orthopedic"),
    pattern(
      "\\b(?:orthop(?:a)?edic surgery|(?:hip|knee|shoulder) (?:replacement|arthroplasty|arthroscopy)|anterior cruciate ligament reconstruction)\\b",
      "i",
    ),
  ]),
  list([
    text("spinal"),
    pattern(
      "\\b(?:spinal surgery|spine surgery|lumbar (?:fusion|laminectomy|discectomy))\\b",
      "i",
    ),
  ]),
  list([
    text("abdominal"),
    pattern(
      "\\b(?:appendectomy|cholecystectomy|colectomy|gastrectomy|hepatectomy|bariatric surgery|colorectal surgery|abdominal surgery)\\b",
      "i",
    ),
  ]),
  list([
    text("gynecologic"),
    pattern(
      "\\b(?:hysterectomy|gynecologic(?:al)? surgery|gynaecologic(?:al)? surgery|cesarean (?:section|delivery)|caesarean (?:section|delivery))\\b",
      "i",
    ),
  ]),
  list([
    text("urological"),
    pattern("\\b(?:urological surgery|prostatectomy|nephrectomy)\\b", "i"),
  ]),
  list([
    text("ENT"),
    pattern(
      "\\b(?:tonsillectomy|adenoidectomy|septoplasty|rhinoplasty|sinus surgery)\\b",
      "i",
    ),
  ]),
  list([
    text("breast"),
    pattern("\\b(?:mastectomy|breast surgery|breast reconstruction)\\b", "i"),
  ]),
])

///|
let direct_index_operation : Wire = pattern(
  "\\b(?:undergoing|who underwent|scheduled for|following|after|during|for|in)\\s+(?:(?:primary|total|elective|unilateral|bilateral|laparoscopic|open|radical|robotic|assisted|adult|pediatric|arthroscopic|outpatient)\\s+){0,4}$",
  "i",
)

///|
// An operation in the title does not by itself establish actual enrollment.
let direct_minimally_invasive_procedure : Wire = pattern(
  "\\bminimally invasive (?:[a-z-]+ ){0,4}(?:surgery|procedures?|operations?|[a-z]+ectomy|[a-z]+plasty|repair|replacement|resection|fusion|bypass)\\b|微创手术",
  "i",
)

///|
let direct_mini : Wire = pattern(
  "\\b(?:undergoing|who underwent|during|after|following|scheduled for) minimally invasive (?:[a-z-]+ ){0,3}surgery\\b|接受微创手术的患者",
  "i",
)

///|
let direct_block : Wire = pattern(
  "\\b(?:peripheral |regional |femoral |sciatic |ulnar |median |saphenous |brachial plexus )?nerve (?:blocks?|blockade)\\b|神经阻滞",
  "i",
)

///|
let direct_local_ : Wire = pattern(
  "\\blocal an(?:ae|e)sthetics?\\b|局部麻醉药", "i",
)

///|
let direct_tested : Wire = pattern(
  "\\b(?:effect(?:s|iveness)?|efficacy|evaluation|comparison|impact|safety|analgesic efficacy|use|assessment|dose|efficiency) of\\b|疗效|效果|评估",
  "i",
)

///|
let direct_special : Wire = pattern(
  "\\b(?:among|in|of) children with (?:special needs|pre[- ]existing mental health disorders)\\b",
  "i",
)

///|
let direct_title_kinds : Wire = list([
  list([
    text("systematic"),
    pattern(
      "\\bsystematic (?:literature )?review\\b|系统(?:性)?(?:综述|评价)",
      "i",
    ),
  ]),
  list([
    text("meta"),
    pattern("\\bmeta[- ]?analysis\\b|荟萃分析|meta分析", "i"),
  ]),
  list([
    text("case"),
    pattern(
      "\\b(?:a |single )?case report[. ]*$|(?:病例报告|个案报告|[一1]例报告)[。 ]*$",
      "i",
    ),
  ]),
  list([
    text("series"),
    pattern(
      "\\bcase series(?: of \\d+ (?:patients|cases))?[. ]*$|病例系列[。 ]*$",
      "i",
    ),
  ]),
  list([
    text("protocol"),
    pattern(
      "^(?:study |trial )?protocol for (?:a |an |the )|\\b(?:study|trial) protocol[. ]*$|研究方案[。 ]*$",
      "i",
    ),
  ]),
])

///|
fn direct_title_facts(t : Wire, all : Wire, meta : Wire) -> Wire {
  let kinds = new_set(missing())
  let meta_trial = flag(direct_primary_meta.pattern_test(meta))
  let plan = flag(direct_title_kinds.at(num(-1)).at_index(1).pattern_test(t))
  if plan.truth() &&
    !pattern(
      "\\b(?:results?|outcomes? from|preliminary|findings|pilot data)\\b", "i",
    ).pattern_test(t) {
    ignore(kinds.add_item(text("protocol")))
  }
  if plan.truth() || pattern("\\bprotocol\\b|研究方案", "i").pattern_test(t) {
    return kinds
  }
  if direct_reviews.pattern_test(t) {
    if !direct_only_review.pattern_test(t) &&
      !direct_mixed_review.pattern_test(t) &&
      !meta_trial.truth() &&
      !direct_other_primary.pattern_test(all) &&
      !pattern(
        "\\b(?:critique|limitations?|quality of|overview of|assessment of|conducting|how to|methodology of|guidelines? for|based on|from (?:a |the ))\\b",
        "i",
      ).pattern_test(t) {
      ignore(kinds.add_item(text("reviews")))
      for pair_1 in direct_title_kinds.slice(num(0), num(2)).items() {
        let k = pair_1.at_index(0)
        let re = pair_1.at_index(1)
        if re.pattern_test(t) {
          ignore(kinds.add_item(k))
        }
      }
    }
    return kinds
  }
  if pattern(
      "\\b(?:review|meta[- ]?analys\\w*|pooled|guidelines?)\\b|综述", "i",
    ).pattern_test(all) {
    return kinds
  }
  if !direct_trial.pattern_test(all) &&
    !meta_trial.truth() &&
    !pattern(
      "\\b(?:comparison|comparative|controls?|group\\w*|cohort|matched|another case|n[- ]of[- ]1)\\b",
      "i",
    ).pattern_test(all) {
    for pair_2 in direct_title_kinds.slice(num(2), num(4)).items() {
      let k = pair_2.at_index(0)
      let re = pair_2.at_index(1)
      if re.pattern_test(t) {
        ignore(kinds.add_item(k))
      }
    }
  }
  if !direct_trial.pattern_test(all) &&
    !meta_trial.truth() &&
    direct_observed.pattern_test(t) {
    ignore(kinds.add_item(text("observational")))
    if pattern("\\bretrospective\\b|回顾性", "i").pattern_test(t) {
      ignore(kinds.add_item(text("retrospective")))
    }
  }
  if !direct_human.pattern_test(all) &&
    !meta_trial.truth() &&
    direct_animal.pattern_test(t) &&
    !pattern(
      "\\b(?:cell lines?|in vitro|tissue samples?|isolated|donors?|extracts?)\\b",
      "i",
    ).pattern_test(all) {
    ignore(kinds.add_item(text("animals")))
  }
  if (
      direct_mini.pattern_test(t) ||
      direct_minimally_invasive_procedure.pattern_test(t)
    ) &&
    !pattern(
      "\\b(?:open surgery|conversion|combined|history|comparison of|or)\\b", "i",
    ).pattern_test(t) {
    ignore(kinds.add_item(text("minimallyInvasive")))
  }
  if direct_special.pattern_test(t) &&
    !pattern(
      "\\b(?:parents?|siblings?|families|teachers?|caregivers?|and|or)\\b", "i",
    ).pattern_test(t) {
    ignore(kinds.add_item(text("special")))
  }
  if direct_tested.pattern_test(t) &&
    !pattern(
      "\\b(?:history|following|after|prior|complication|failed|or|background|letters?|editorial)\\b",
      "i",
    ).pattern_test(t) {
    if direct_block.pattern_test(t) {
      ignore(kinds.add_item(text("block")))
    }
    if direct_local_.pattern_test(t) {
      ignore(kinds.add_item(text("local")))
    }
    if kinds.has(text("block")) &&
      kinds.has(text("local")) &&
      pattern(
        "\\bnerve blocks? (?:and|with|using) (?:a )?local an(?:ae|e)sthetics?\\b|神经阻滞和局部麻醉药",
        "i",
      ).pattern_test(t) {
      ignore(kinds.add_item(text("blockAndLocal")))
    }
  }
  return kinds
}

///|
fn direct_units(ports : Wire, record : Wire) -> Wire {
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
  let spans = list([])
  for
    x in a
    .match_all(
      pattern(
        "(?:^|(?<=[.!?。])\\s*)([^\\s.!?。](?:[^.!?。]|\\.(?=\\d)){1,700}[.。])(?=\\s|$|[\\u3400-\\u9fff])",
        "gu",
      ),
    )
    .items() {
    let s = x.at_index(1)
    let start = x.field("index") +
      x.at_index(0).field("length") -
      s.field("length")
    let cats = sections
      .select(fn(c, _) {
        c.field("start").lt(start + s.field("length")) &&
        c.field("end").gt(start)
      })
      .each(fn(c, _) { c.field("category") })
    if cats.any(fn(c, _) {
        !list([text("Unstructured"), text("Methods"), text("Results")]).includes(
          c,
        )
      }) ||
      pattern(
        "\\b(?:not|never|without|excluded|excluding|previous|other reviews?|cited|historical|will|planned|hypothetical|background|introduction|conclusion)\\b|既往|未行|未纳入|背景|结论",
        "i",
      ).pattern_test(s) {
      continue
    }
    ignore(
      spans.append(
        object([
          ("span", list([text("abstract"), s, start])),
          ("s", s),
          (
            "method",
            flag(!cats.includes(text("Results"))).and_then(fn() {
              flag(
                !pattern("^(?:results?|findings|结果)", "i").pattern_test(s),
              )
            }),
          ),
          (
            "result",
            flag(!cats.includes(text("Methods"))).and_then(fn() {
              flag(!pattern("^(?:methods?|方法)", "i").pattern_test(s))
            }),
          ),
        ]),
      ),
    )
  }
  return spans
}

///|
let direct_databases : Wire = pattern(
  "\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos|cnki|wanfang)\\b|知网|万方",
  "gi",
)

///|
let direct_count : Wire = text(
  "(?:[1-9]\\d{0,4}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)",
)

///|
let direct_studies : Wire = direct_count +
  text(
    " (?:eligible |relevant |published )?(?:studies|articles|papers|publications|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs)\\b",
  )

///|
let direct_yield_count : Wire = compile_pattern(
  text(
    "\\b(?:(?:we|this review|this meta[- ]?analysis) (?:finally )?included (?:a total of )?",
  ) +
  direct_studies +
  text("|") +
  direct_studies +
  text(
    "(?: (?:involving|including|with|comprising) [\\d, ]+ (?:patients|participants|subjects|children)| \\([\\d, ]+ (?:patients|participants|subjects|children)\\))? (?:met (?:the |our )?(?:inclusion|eligibility|selection) criteria|(?:were|have been) (?:finally )?included))|(?:最终|共|本研究)纳入\\s*\\d+\\s*(?:项研究|篇文献)",
  ),
  text("i"),
)

///|
let direct_population : Wire = pattern(
  "\\b(?:we (?:included|enrolled|recruited|randomi[sz]ed)|(?:patients|participants|subjects|children) (?:were (?:randomi[sz]ed|enrolled|included|allocated|recruited)|undergoing|who underwent))\\b",
  "i",
)

///|
let direct_outcomes : Wire = pattern(
  "\\b(?:were|was|showed|had|received|improved|increased|decreased|demonstrated|found|reported|observed|differed|developed|died|experienced)\\b",
  "i",
)

///|
fn direct_corroborate(
  kind : Wire,
  parts : Wire,
  site : Wire,
  title : Wire,
) -> Wire {
  let mut method_ : (Wire, Wire) -> Wire = fn(_, _) { flag(false) }
  let mut result : (Wire, Wire) -> Wire = fn(_, _) { flag(false) }
  if kind == text("reviews") ||
    kind == text("systematic") ||
    kind == text("meta") {
    method_ = fn(s, _) {
      flag(
        pattern(
          "\\b(?:we (?:systematically )?searched|(?:were|was) (?:systematically )?searched|(?:electronic |systematic |literature |database )*search(?:es)? (?:of|in|was (?:performed|conducted)|were (?:performed|conducted)))\\b|检索",
          "i",
        ).pattern_test(s),
      ).and_then(fn() {
        flag(
          new_set(
            s
            .match_text(direct_databases)
            .fallback(fn() { list([]) })
            .each(fn(x, _) { x.lower() }),
          )
          .field("size")
          .gte(num(2)),
        )
      })
    }
    result = fn(s, _) {
      flag(direct_yield_count.pattern_test(s)).and_then(fn() {
        flag(
          !pattern(
            "\\b(?:their|earlier|elsewhere|previously|other authors|another|prior|could|would)\\b",
            "i",
          ).pattern_test(s),
        )
      })
    }
  } else if kind == text("retrospective") || kind == text("observational") {
    method_ = fn(s, _) {
      flag(direct_observed.pattern_test(s))
      .and_then(fn() {
        flag(kind != text("retrospective")).otherwise(fn() {
          flag(pattern("retrospective", "i").pattern_test(s))
        })
      })
      .and_then(fn() {
        flag(
          pattern(
            "\\b(?:we (?:conducted|performed|reviewed|analy[sz]ed)|in this|included|were included|were reviewed|were analy[sz]ed)\\b",
            "i",
          ).pattern_test(s),
        )
      })
      .and_then(fn() {
        flag(
          pattern(
            "\\b(?:participants|patients|records|charts|database)\\b", "i",
          ).pattern_test(s),
        )
      })
    }
    result = fn(s, _) {
      flag(
        pattern("\\b\\d+ (?:patients|participants|records|charts)\\b", "i").pattern_test(
          s,
        ),
      ).and_then(fn() { flag(direct_outcomes.pattern_test(s)) })
    }
  } else if kind == text("animals") {
    let species = pattern(
        "\\b(?:rats|mice|dogs|rabbits|pigs|monkeys|sheep|hamsters)\\b", "i",
      )
      .exec(title)
      .present(fn(available_3) { available_3.at_index(0) })
    if !species.truth() {
      return empty()
    }
    let re = compile_pattern(text("\\b") + species + text("\\b"), text("i"))
    method_ = fn(s, _) {
      flag(re.pattern_test(s))
      .and_then(fn() {
        flag(pattern("\\b(?:adult|male|female|\\d+)\\b", "i").pattern_test(s))
      })
      .and_then(fn() {
        flag(
          pattern(
            "\\b(?:were (?:assigned|treated|randomi[sz]ed|divided|given)|underwent|received|we used)\\b",
            "i",
          ).pattern_test(s),
        )
      })
    }
    result = fn(s, _) {
      flag(re.pattern_test(s))
      .and_then(fn() { flag(direct_outcomes.pattern_test(s)) })
      .and_then(fn() { flag(pattern("\\d", "").pattern_test(s)) })
    }
  } else if kind == text("series") {
    method_ = fn(s, _) {
      flag(
        pattern(
          "\\b(?:we (?:present|describe|report)|this case series included) (?:a case series of )?[1-9]\\d* (?:patients|cases)\\b",
          "i",
        ).pattern_test(s),
      )
    }
    result = fn(s, m) {
      let n = m
        .match_text(pattern("\\b([1-9]\\d*) (?:patients|cases)\\b", "i"))
        .present(fn(available_4) { available_4.at_index(1) })
      return flag(n.as_number().gt(num(1)))
        .and_then(fn() {
          flag(
            compile_pattern(
              text("\\b") + n + text(" (?:patients|cases)\\b"),
              text("i"),
            ).pattern_test(s),
          )
        })
        .and_then(fn() { flag(direct_outcomes.pattern_test(s)) })
    }
  } else if kind == text("case") {
    method_ = fn(s, _) {
      flag(
        pattern(
          "^(?:(?:case (?:presentation|report|description)|case)\\s*:?\\s*|we (?:report|present|describe) (?:the case of )?)an? \\d{1,3}[- ]year[- ]old (?:patient|man|woman|boy|girl|male|female)\\b",
          "i",
        ).pattern_test(s),
      )
    }
    result = fn(s, _) {
      flag(
        pattern(
          "^(?:the patient|this patient) (?:was (?:diagnosed|treated|discharged)|underwent|received|recovered|died)\\b",
          "i",
        ).pattern_test(s),
      )
    }
  } else if kind == text("minimallyInvasive") ||
    kind == text("special") ||
    kind == text("operation") {
    let re = site.fallback(fn() {
      if kind == text("special") {
        direct_special
      } else {
        direct_minimally_invasive_procedure
      }
    })
    method_ = fn(s, _) {
      flag(direct_population.pattern_test(s))
      .and_then(fn() { flag(re.pattern_test(s)) })
      .and_then(fn() {
        flag(kind != text("minimallyInvasive")).otherwise(fn() {
          flag(
            pattern(
              "\\b(?:enrolled|included|recruited|randomi[sz]ed|allocated)\\b", "i",
            ).pattern_test(s),
          ).and_then(fn() { flag(direct_mini.pattern_test(s)) })
        })
      })
      .and_then(fn() {
        flag(
          !pattern(
            "\\b(?:or|other|such as|history|also|either|prior|combined|including)\\b",
            "i",
          ).pattern_test(s),
        )
      })
      .and_then(fn() {
        flag(kind != text("operation")).otherwise(fn() {
          flag(
            direct_index_operation.pattern_test(s.slice(num(0), s.search(re))),
          )
        })
      })
    }
    result = fn(s, m) {
      let n = m
        .match_text(
          pattern(
            "\\b([1-9]\\d{0,5}) (?:adult |consecutive )?(?:patients|participants|children)\\b",
            "i",
          ),
        )
        .present(fn(available_5) { available_5.at_index(1) })
      return flag(direct_outcomes.pattern_test(s))
        .and_then(fn() { flag(pattern("\\d", "").pattern_test(s)) })
        .and_then(fn() {
          flag(re.pattern_test(s)).otherwise(fn() {
            flag(!(!n.truth())).and_then(fn() {
              flag(
                compile_pattern(
                  text("\\b") +
                  n +
                  text(" (?:patients|participants|children)\\b"),
                  text("i"),
                ).pattern_test(s),
              )
            })
          })
        })
    }
  } else if kind == text("block") ||
    kind == text("local") ||
    kind == text("blockAndLocal") {
    method_ = fn(s, _) {
      flag(
        pattern("\\b(?:patients|participants|subjects|we)\\b", "i").pattern_test(
          s,
        ),
      )
      .and_then(fn() {
        flag(
          pattern("\\b(?:randomi[sz]ed|assigned|allocated|received)\\b", "i").pattern_test(
            s,
          ),
        )
      })
      .and_then(fn() {
        flag(kind == text("block")).otherwise(fn() {
          flag(direct_local_.pattern_test(s))
        })
      })
      .and_then(fn() {
        flag(kind == text("local")).otherwise(fn() {
          flag(direct_block.pattern_test(s))
        })
      })
      .and_then(fn() {
        flag(kind != text("blockAndLocal")).otherwise(fn() {
          flag(
            pattern(
              "\\bnerve (?:blocks?|blockade) (?:with|using) (?:an? )?local an(?:ae|e)sthetics?\\b|神经阻滞和局部麻醉药",
              "i",
            ).pattern_test(s),
          )
        })
      })
    }
    result = fn(s, _) {
      flag(pattern("\\d", "").pattern_test(s))
      .and_then(fn() { flag(direct_outcomes.pattern_test(s)) })
      .and_then(fn() {
        flag(
          (if kind == text("local") { direct_local_ } else { direct_block }).pattern_test(
            s,
          ),
        )
      })
      .and_then(fn() {
        flag(
          pattern(
            "\\b(?:pain|analgesia|duration|scores?|consumption|efficacy)\\b", "i",
          ).pattern_test(s),
        )
      })
    }
  } else {
    return empty()
  }
  for pair_6 in parts.entries().items() {
    let i = pair_6.at_index(0)
    let m = pair_6.at_index(1)
    if !m.field("method").truth() || !method_(m.field("s"), missing()).truth() {
      continue
    }
    let r = parts
      .slice(i + num(1), missing())
      .find(fn(x, _) {
        x.field("result").truth() && result(x.field("s"), m.field("s")).truth()
      })
    if r.truth() {
      return list([m.field("span"), r.field("span")])
    }
  }
  return empty()
}

///|
fn direct_incompatible_operation(r : Wire, title : Wire, all : Wire) -> Wire {
  let expected = direct_sites.find(fn(input_7, _) {
    let re = input_7.at_index(1)
    re.pattern_test(r.field("value"))
  })
  if !expected.present(fn(available_8) { available_8.at_index(2) }).truth() ||
    expected.at_index(2).pattern_test(all) ||
    pattern(
      "\\b(?:combined|additional procedure|mixed|history of|multiple procedures|prior surgery|either|other surgeries|or)\\b",
      "i",
    ).pattern_test(all) {
    return empty()
  }
  let actual = direct_sites.select(fn(input_9, _) {
    let re = input_9.at_index(1)
    re.pattern_test(all)
  })
  if actual.field("length") != num(1) ||
    actual.at_index(0).at_index(0) == expected.at_index(0) {
    return empty()
  }
  let entry_10 = actual.at_index(0)
  let re = entry_10.at_index(1)
  let pos = title.search(re)
  if pos.lt(num(0)) ||
    !direct_index_operation.pattern_test(title.slice(num(0), pos)) {
    return empty()
  }
  return actual.at_index(0)
}

///|
fn direct_explicit_rule(ports : Wire, r : Wire, s : Wire) -> Wire {
  if s.field("measure") == text("concept") &&
    s.field("subject") == r.field("value") &&
    ports.independent_exclusion(r).truth() {
    return ports.independent_exclusion(r)
  }
  if r.field("type") == text("exclude") &&
    r.field("field") == text("design") &&
    r.field("op") == text("equals") &&
    r.field("mode") != text("semantic") &&
    r.field("unit") == text("") &&
    s.field("measure") == text("category") &&
    s.field("subject") == text("design") &&
    ports.exclusion_kind(r.field("quote")) ==
    ports.exclusion_kind(r.field("value")) {
    return ports.exclusion_kind(r.field("value"))
  }
  return empty()
}

///|
fn direct_detect(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
  already : Wire,
) -> Wire {
  let t = record.field("title")
  let a = record.field("abstract")
  let missing_ = flag(
    !a.present(fn(available_11) { available_11.trim() }).truth(),
  )
  if !t.truth() ||
    t.field("length").gt(num(500)) ||
    t.field("length").lt(num(4)) ||
    direct_negative.pattern_test(t) ||
    (
      !missing_.truth() &&
      (
        a.field("length").gt(num(8000)) ||
        !pattern("[.!?。]\\s*$", "").pattern_test(a)
      )
    ) {
    return list([])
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
  if direct_unsafe.pattern_test(all) {
    return list([])
  }
  let kinds = direct_title_facts(t, all, meta)
  let found = list([])
  let mut parts = missing()
  for r in rules.items() {
    let s = scopes.item(r.field("id"))
    if !s.truth() ||
      s.field("population") != text("study") ||
      s.field("arm") != text("all") ||
      already.has(r.field("id")) ||
      !r.field("required").truth() ||
      r.field("stage") != text("abstract") {
      continue
    }
    let named = direct_explicit_rule(ports, r, s)
    let design = ports.population_design(r)
    let mut kind = missing()
    let mut value = missing()
    let mut site = missing()
    if !missing_.truth() &&
      named == text("blockAndLocal") &&
      kinds.has(text("block")) &&
      direct_local_.pattern_test(a) {
      // The abstract must bind the local anesthetic to the nerve block.
      kind = named
      value = r.field("value")
    } else if named.truth() && kinds.has(named) {
      kind = named
      value = r.field("value")
    } else if s.field("measure") == text("category") &&
      s.field("subject") == text("primary_with_title") &&
      design.truth() {
      // Secondary research may be retained for citation tracking. Without
      // an abstract require the protocol to explicitly exclude that type.
      if !missing_.truth() && kinds.has(text("reviews")) {
        kind = text("reviews")
        value = text("evidence synthesis")
      } else if kinds.has(text("animals")) {
        kind = text("animals")
        value = text("animal experiment")
      } else if design == text("comparison") && kinds.has(text("case")) {
        kind = text("case")
        value = text("single case report")
      } else if design == text("comparison") &&
        r
        .field("value")
        .all(fn(x, _) {
          pattern("^(?:parallel )?randomi[sz]ed controlled trials?$", "i").pattern_test(
            x,
          )
        }) &&
        kinds.has(text("observational")) {
        kind = text("observational")
        value = text("observational study")
      }
    } else if s.field("measure") == text("category") &&
      s.field("subject") == text("procedure_with_title") &&
      ports.procedure_rule(r).truth() &&
      !direct_reviews.pattern_test(all) &&
      !pattern("\\b(?:protocol|case report|review|meta-analysis)\\b", "i").pattern_test(
        all,
      ) {
      let op = direct_incompatible_operation(r, t, all)
      if op.truth() {
        kind = text("operation")
        value = op.at_index(0) + text(" surgery")
        site = op.at_index(1)
      }
    }
    if !kind.truth() {
      continue
    }
    if missing_.truth() &&
      kind == text("minimallyInvasive") &&
      !pattern(
        "\\b(?:enrolled|recruited|included) (?:[1-9]\\d* )?patients (?:undergoing|who underwent) minimally invasive\\b|纳入接受微创手术的患者",
        "i",
      ).pattern_test(t) {
      continue
    }
    if !missing_.truth() &&
      pattern(
        "\\b(?:study protocol|planned study|proposed study|prior work|previous study|we will|we plan|will be)\\b|研究方案|拟开展",
        "i",
      ).pattern_test(a) {
      continue
    }
    if kind == text("operation") &&
      pattern(
        "\\b(?:unrelated|history|prior|former|previous|secondary to|sequelae|complication|delayed|subsequent|years? after|months? after)\\b",
        "i",
      ).pattern_test(t) {
      continue
    }
    if kind == text("case") &&
      pattern("\\b(?:patients|participants|cases|recruited|enrolled)\\b", "i").pattern_test(
        all,
      ) {
      continue
    }
    if missing_.truth() &&
      list([text("reviews"), text("systematic"), text("meta")]).includes(kind) &&
      !pattern(
        "^(?:(?:an? |updated |rapid |living |network |systematic )*(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review|literature review|umbrella review))\\b|(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review|literature review|umbrella review|系统(?:性)?(?:综述|评价)|荟萃分析|meta分析|文献综述)[.。 ]*$",
        "i",
      ).pattern_test(t) {
      continue
    }
    if kind == text("animals") &&
      pattern(
        "\\b(?:veterinary review|veterinarians|owners|caregivers|humanized|animal-assisted|pet ownership)\\b",
        "i",
      ).pattern_test(all) {
      continue
    }
    if kind == text("operation") &&
      pattern(
        "\\b(?:operations? (?:and|or)|staged procedures|multiple surgeries|past surgical|underwent both|previously underwent|other procedure)\\b",
        "i",
      ).pattern_test(all) {
      continue
    }
    if !missing_.truth() && !parts.truth() {
      parts = direct_units(ports, record)
    }
    let support = if missing_.truth() {
      list([])
    } else {
      direct_corroborate(kind, parts, site, t)
    }
    if support.truth() {
      ignore(
        found.append(
          object([
            ("id", r.field("id")),
            ("field", r.field("field")),
            ("value", value),
            (
              "proof",
              list([list([text("title"), t, num(0)])]).concat(support.to_list()),
            ),
          ]),
        ),
      )
    }
  }
  return found
}

///|
#export_name("directProof")
pub fn direct_proof(
  ports : Wire,
  record : Wire,
  rules : Wire,
  scopes : Wire,
) -> Wire {
  // New scopes inherit existing evidence checks. A previously locked batch
  // retains the old behavior unless a researcher selects the new scope.
  let inherited = object([]).merge(scopes)
  for pair_12 in entries(scopes).items() {
    let id = pair_12.at_index(0)
    let s = pair_12.at_index(1)
    if s.field("subject") == text("primary_with_title") {
      inherited.assign(
        id,
        object([])
        .merge(s)
        .merge(object([("subject", text("human_primary_study"))])),
      )
    }
    if s.field("subject") == text("procedure_with_title") {
      inherited.assign(
        id,
        object([])
        .merge(s)
        .merge(object([("subject", text("surgical_population"))])),
      )
    }
  }
  let prior = study_proof(ports, record, rules, inherited)
    .to_list()
    .concat(synthesis_proof(ports, record, rules, inherited).to_list())
  let extra = direct_detect(
    ports,
    record,
    rules,
    scopes,
    new_set(prior.each(fn(x, _) { x.field("id") })),
  )
  let found = prior.concat(extra)
  for r in rules.items() {
    let s = scopes.item(r.field("id"))
    if !s.truth() ||
      s.field("population") != text("study") ||
      s.field("arm") != text("all") ||
      found.any(fn(x, _) { x.field("id") == r.field("id") }) {
      continue
    }
    if s.field("subject") == text("index_condition") &&
      s.field("measure") == text("concept") {
      let hit = condition_proof(ports, record, r)
      if hit.truth() {
        ignore(
          found.append(
            object([
              ("id", r.field("id")),
              ("field", r.field("field")),
              ("value", r.field("value")),
              ("status", text("negated")),
            ]).merge(hit),
          ),
        )
      }
      continue
    }
    // A confirmed list of alternative document types is distinct from
    // a compound textual exclusion. Bind only an actual listed value.
    if r.field("type") == text("exclude") &&
      r.field("required").truth() &&
      r.field("stage") == text("abstract") &&
      r.field("mode") == text("hybrid") &&
      r.field("field") == text("design") &&
      r.field("op") == text("in_set") &&
      r.field("unit") == text("") &&
      is_array(r.field("value")) &&
      s.field("measure") == text("category") &&
      s.field("subject") == text("design") &&
      !pattern(
        "except|unless|excluding|only if|simultaneously|同时|除外|例外|但|除非|不包括|仅当",
        "i",
      ).pattern_test(r.field("quote")) {
      let hit = initial_proof(ports, record, r)
      let matched = hit.and_then(fn() {
        r
        .field("value")
        .find(fn(v, _) {
          let k = ports.exclusion_kind(v)
          return r.field("quote").includes(v) &&
            (
              (
                hit.field("design") == k &&
                list([
                  text("case"),
                  text("retrospective"),
                  text("observational"),
                ]).includes(k)
              ) ||
              (k == text("reviews") && hit.field("design") == text("synthesis")) ||
              (
                k == text("observational") &&
                hit.field("design") == text("retrospective")
              ) ||
              (
                k == text("animals") &&
                hit.field("design") == text("laboratory") &&
                direct_animal.pattern_test(record.field("title"))
              )
            )
        })
      })
      if matched.truth() {
        ignore(
          found.append(
            object([
              ("id", r.field("id")),
              ("field", r.field("field")),
              ("value", matched),
              ("proof", hit.field("proof")),
              ("design", hit.field("design")),
            ]),
          ),
        )
      }
      continue
    }
    let k = direct_explicit_rule(ports, r, s)
    if !list([
        text("retrospective"),
        text("observational"),
        text("reviews"),
        text("systematic"),
        text("meta"),
        text("case"),
        text("animals"),
      ]).includes(k) {
      continue
    }
    if !list([text("retrospective"), text("observational")]).includes(k) {
      let direct = initial_proof(ports, record, r)
      if !direct.truth() {
        continue
      }
      if (k == text("systematic") || k == text("meta")) &&
        record
        .field("abstract")
        .present(fn(available_13) { available_13.trim() })
        .truth() &&
        direct.field("proof").field("length").lt(num(3)) {
        continue
      }
      let topic = record.field("title")
      if (k == text("case") && direct.field("design") == text("case")) ||
        (
          k == text("animals") &&
          direct.field("design") == text("laboratory") &&
          direct_animal.pattern_test(topic)
        ) ||
        (
          direct.field("design") == text("synthesis") &&
          (
            k == text("reviews") ||
            (
              k == text("systematic") &&
              pattern(
                "systematic (?:literature )?review|系统(?:性)?(?:评价|综述)",
                "i",
              ).pattern_test(topic)
            ) ||
            (
              k == text("meta") &&
              pattern("meta[- ]?analysis|荟萃分析", "i").pattern_test(topic)
            )
          )
        ) {
        ignore(
          found.append(
            object([
              ("id", r.field("id")),
              ("field", r.field("field")),
              ("value", r.field("value")),
              ("proof", direct.field("proof")),
            ]),
          ),
        )
      }
      continue
    }
    let hit = initial_proof(ports, record, missing())
    if hit.truth() &&
      (
        k == hit.field("design") ||
        (
          k == text("observational") &&
          hit.field("design") == text("retrospective")
        )
      ) {
      ignore(
        found.append(
          object([
            ("id", r.field("id")),
            ("field", r.field("field")),
            ("value", r.field("value")),
            ("proof", hit.field("proof")),
            ("design", hit.field("design")),
          ]),
        ),
      )
    }
  }
  return found
}
