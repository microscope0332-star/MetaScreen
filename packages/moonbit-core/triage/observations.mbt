///|
// A closed grammar of current-study statements. Only a complete sentence can
// attest to context. The model cannot choose a fragment that hides a qualifier.
#export_name("observations")
pub fn observations(ports : Wire, record : Wire) -> Wire {
  let results = list([])
  let abstract_ = record.field("abstract")
  if !abstract_.truth() {
    return results
  }
  let sections = if record
    .field("abstractSections")
    .present(fn(available_1) { available_1.field("length") })
    .truth() {
    record.field("abstractSections")
  } else {
    ports
    .assemble_abstract(
      list([
        object([("text", abstract_), ("map", list([])), ("field", object([]))]),
      ]),
    )
    .field("abstractSections")
  }
  for section in sections.items() {
    if !list([text("Methods"), text("Results"), text("Unstructured")]).includes(
        section.field("category"),
      ) {
      continue
    }
    let text_ = abstract_.slice(section.field("start"), section.field("end"))
    // Cross-sentence attribution (protocols, prior publications, quotations)
    // cannot be safely resolved by the bounded sentence grammar.
    if pattern(
        "\\b(?:earlier (?:study|trial)|previous(?:ly)?|prior (?:study|trial|work)|hypothetical|hypothesized|proposed|planned|protocol|would|will|reported by|et al)\\b|既往|以往|假设|计划|拟开展|前人|[\"“”]",
        "iu",
      ).pattern_test(text_) {
      continue
    }
    let boundary = pattern("(?<!\\d)\\.|\\.(?!\\d)|[。!?！？]", "gu")
    let mut pos = num(0)
    fn sentence(end : Wire) -> Wire {
      let raw = text_.slice(pos, end)
      let s = raw
        .replace(
          pattern(
            "^\\s*(?:(?:methods?|results?|方法|结果)\\s*[:：]\\s*)?", "iu",
          ),
          text(""),
        )
        .trim()
      if !s.truth() || s.field("length").gt(num(500)) {
        return missing()
      }
      let start = section.field("start") + pos + raw.index_of(s)
      fn add(
        field : Wire,
        measure : Wire,
        subject : Wire,
        literal : Wire,
        input_2 : Wire,
      ) -> Wire {
        let population = input_2
          .default_to(object([]))
          .field("population")
          .default_to(text("study"))
        let arm = input_2
          .default_to(object([]))
          .field("arm")
          .default_to(text("all"))
        let value = input_2.default_to(object([])).field("value")
        let negated = input_2
          .default_to(object([]))
          .field("negated")
          .default_to(flag(false))
        let offset = start + s.index_of(literal)
        ignore(
          results.append(
            object([
              ("field", field),
              (
                "scope",
                object([
                  ("measure", measure),
                  ("subject", subject),
                  ("population", population),
                  ("arm", arm),
                ]),
              ),
              ("value", value),
              ("negated", negated),
              ("literal", literal),
              ("start", offset),
              ("end", offset + literal.field("length")),
              ("context", s),
              ("contextStart", start),
            ]),
          ),
        )
        missing()
      }
      let mut m = missing()
      if ({
          m = pattern(
            "^(?:The )?(total|single|fraction) (?:TBI|total body irradiation) dose was (\\d+(?:\\.\\d+)?\\s*(?:cGy|mGy|Gy))(?: in the (intervention|control) (?:group|arm))?$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("dose"),
            m.at_index(1).lower() + text("_dose"),
            text("TBI"),
            m.at_index(2),
            object([
              (
                "arm",
                m
                .at_index(3)
                .present(fn(available_3) { available_3.lower() })
                .fallback(fn() { text("all") }),
              ),
            ]),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:All patients|All participants) received (?:a )?total (?:TBI dose|dose of TBI) of (\\d+(?:\\.\\d+)?\\s*(?:cGy|mGy|Gy))$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("dose"),
            text("total_dose"),
            text("TBI"),
            m.at_index(1),
            missing(),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:本研究)?(?:TBI|全身照射)总剂量(?:为|是)(\\d+(?:\\.\\d+)?\\s*(?:Gy|cGy|mGy))$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("dose"),
            text("total_dose"),
            text("TBI"),
            m.at_index(1),
            missing(),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:The )?(minimum|median|mean) follow[- ]?up(?: duration)? was (\\d+(?:\\.\\d+)?\\s*(?:months?|years?|days?|weeks?))$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("duration"),
            m.at_index(1).lower() + text("_followup"),
            text("followup"),
            m.at_index(2),
            missing(),
          ),
        )
      } else if ({
          m = pattern(
            "^(最短|中位|平均)随访(?:时间)?为(\\d+(?:\\.\\d+)?\\s*(?:个月|年|周|天))$",
            "u",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("duration"),
            object([
              ("最短", text("minimum")),
              ("中位", text("median")),
              ("平均", text("mean")),
            ]).item(m.at_index(1)) +
            text("_followup"),
            text("followup"),
            m.at_index(2),
            missing(),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:The age range was|(?:All )?(?:patients|participants) were aged|本研究患者年龄为)\\s*(\\d+(?:\\.\\d+)?\\s*(?:-|–|—|至| to )\\s*\\d+(?:\\.\\d+)?\\s*(?:years?|months?|岁|个月))$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("age"),
            text("age_range"),
            text("age"),
            m.at_index(1),
            missing(),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:The )?mean age was (\\d+(?:\\.\\d+)?\\s*years?)$", "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("age"),
            text("mean_age"),
            text("age"),
            m.at_index(1),
            missing(),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:We enrolled|We included|The (pediatric subgroup|intervention group|control group) included) (\\d+) (?:participants|patients|children)$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        let group = m
          .at_index(1)
          .present(fn(available_4) { available_4.lower() })
        ignore(
          add(
            text("count"),
            text("sample_size"),
            text("participants"),
            m.at_index(2),
            object([
              (
                "population",
                if group == text("pediatric subgroup") {
                  text("pediatric")
                } else {
                  text("study")
                },
              ),
              (
                "arm",
                if group
                  .present(fn(available_5) {
                    flag(available_5.ends_with(text(" group")))
                  })
                  .truth() {
                  group.split(text(" ")).at_index(0)
                } else {
                  text("all")
                },
              ),
            ]),
          ),
        )
      } else if ({
          m = pattern(
            "^(All patients|No patients|The intervention group|The control group) received (busulfan)$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        let who = m.at_index(1).lower()
        ignore(
          add(
            text("concept"),
            text("concept"),
            text("busulfan"),
            m.at_index(2),
            object([
              ("value", text("busulfan")),
              ("negated", flag(who == text("no patients"))),
              (
                "arm",
                if who.starts_with(text("the ")) {
                  who.split(text(" ")).at_index(1)
                } else {
                  text("all")
                },
              ),
            ]),
          ),
        )
      } else if ({
          m = pattern(
            "^(所有患者均接受了|所有患者均未接受)(白消安)(?:治疗)?$",
            "",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("concept"),
            text("concept"),
            text("busulfan"),
            m.at_index(2),
            object([
              ("value", text("busulfan")),
              ("negated", flag(m.at_index(1).includes(text("未")))),
            ]),
          ),
        )
      } else if ({
          m = pattern(
            "^(?:We enrolled|We studied|This study included) (?:only )?(human participants|mice|rats|rabbits|humans)$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("other"),
            text("category"),
            text("species"),
            m.at_index(1),
            object([
              (
                "value",
                if m.at_index(1).lower().starts_with(text("human")) {
                  text("human")
                } else {
                  text("animal")
                },
              ),
            ]),
          ),
        )
      } else if ({
          m = pattern(
            "^We (?:conducted|performed) a (systematic review|narrative review|retrospective cohort study|prospective cohort study|randomized controlled trial)$",
            "i",
          ).exec(s)
          m.truth()
        }) {
        ignore(
          add(
            text("design"),
            text("category"),
            text("design"),
            m.at_index(1),
            object([("value", m.at_index(1).lower())]),
          ),
        )
      } else if ({
          m = pattern(
            "^We enrolled only patients with (AML|ALL|asthma|diabetes)$", "i",
          ).exec(s)
          m.truth()
        }) {
        let value = if list([text("aml"), text("all")]).includes(
            m.at_index(1).lower(),
          ) {
          m.at_index(1).upper()
        } else {
          m.at_index(1).lower()
        }
        ignore(
          add(
            text("other"),
            text("category"),
            text("diagnosis"),
            m.at_index(1),
            object([("value", value)]),
          ),
        )
      } else if ({
          m = pattern(
            "^We (observed|did not observe) (cataracts|mortality|relapse)$", "i",
          ).exec(s)
          m.truth()
        }) {
        let value = m.at_index(2).lower()
        ignore(
          add(
            text("concept"),
            text("concept"),
            value,
            m.at_index(2),
            object([
              ("value", value),
              ("negated", flag(m.at_index(1).lower().starts_with(text("did")))),
            ]),
          ),
        )
      }
      missing()
    }
    for match_ in text_.match_all(boundary).items() {
      ignore(sentence(match_.field("index")))
      pos = match_.field("index") + match_.at_index(0).field("length")
    }
    ignore(sentence(text_.field("length")))
  }
  return results
}

///|
#export_name("sameScope")
pub fn same_scope(a : Wire, b : Wire) -> Wire {
  return a
    .and_then(fn() { b })
    .and_then(fn() {
      flag(
        list([text("subject"), text("measure"), text("population"), text("arm")]).all(fn(
            k,
            _,
          ) {
            a.item(k) == b.item(k)
          },
        ),
      )
    })
}
