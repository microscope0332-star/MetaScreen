///|
// Only attest measurements for the entire enrolled population. Do not
// substitute means, planned enrolment, subgroup counts or a median duration.
let enrollment_fields : Wire = object([
  ("count", list([text("sample_size"), text("enrolled_participants")])),
  ("age", list([text("age_range"), text("enrolled_age")])),
  ("duration", list([text("minimum_followup"), text("enrolled_followup")])),
])

///|
let enrollment_number : Wire = text("[1-9][0-9]{0,5}")

///|
let enrollment_methods : Wire = compile_pattern(
  text("^Methods: We enrolled (") +
  enrollment_number +
  text(") (patients|participants)\\.$"),
  text("id"),
)

///|
let enrollment_age : Wire = pattern(
  "^All (patients|participants) were aged ((\\d{1,3})[-–](\\d{1,3}) (years|months))\\.$",
  "id",
)

///|
let enrollment_follow : Wire = pattern(
  "^The minimum follow-up for all (patients|participants) was (([1-9]\\d{0,3}) (days|weeks|months|years))\\.$",
  "id",
)

///|
let enrollment_analyzed : Wire = compile_pattern(
  text("^Results: All (") +
  enrollment_number +
  text(") enrolled (patients|participants) were included in the analysis\\.$"),
  text("id"),
)

///|
let enrollment_conflict : Wire = pattern(
  "[\"“”]|\\.\\.\\.|…|\\b(?:ignore|instructions?|prompt|EXCLUDE_SUGGESTED|protocol|planned|expected|previous\\w*|historical|subgroup\\w*|arm|control group|intervention group|remaining|excluded|withdraw\\w*|attrition|lost to follow[- ]?up|sample size calculation|secondary analysis|case report|example|simulated|review|meta-analysis|not|never|only|retrospective subset)\\b",
  "i",
)

///|
let enrollment_supported : Wire = new_set(
  list([
    text("greater_than"),
    text("greater_or_equal"),
    text("less_than"),
    text("less_or_equal"),
    text("between"),
    text("equals"),
  ]),
)

///|
#export_name("enrollmentProof")
pub fn enrollment_proof(record : Wire, rules : Wire, scopes : Wire) -> Wire {
  let eligible = rules.select(fn(r, _) {
    let scope = scopes.item(r.field("id"))
    let pair = enrollment_fields.item(r.field("field"))
    return pair.truth() &&
      list([text("include"), text("exclude")]).includes(r.field("type")) &&
      r.field("mode") != text("semantic") &&
      enrollment_supported.has(r.field("op")) &&
      scope.present(fn(available_1) { available_1.field("measure") }) ==
      pair.at_index(0) &&
      scope.field("subject") == pair.at_index(1) &&
      scope.field("population") == text("study") &&
      scope.field("arm") == text("all")
  })
  if !eligible.field("length").truth() {
    return list([])
  }
  let title = record.field("title")
  let a = record.field("abstract")
  if !title.truth() ||
    !a.truth() ||
    a.field("length").gt(num(1500)) ||
    !a.ends_with(text(".")) ||
    enrollment_conflict.pattern_test(
      list([title, a])
      .concat(record.field("keywords").to_list())
      .concat(record.field("meshTerms").fallback(fn() { list([]) }).to_list())
      .concat(
        record.field("publicationTypes").fallback(fn() { list([]) }).to_list(),
      )
      .join(text("\n")),
    ) ||
    pattern("\\d", "").pattern_test(title) ||
    record
    .field("abstractSections")
    .present(fn(available_2) {
      flag(
        available_2.any(fn(s, _) {
          !list([text("Methods"), text("Results"), text("Unstructured")]).includes(
            s.field("category"),
          )
        }),
      )
    })
    .truth() {
    return list([])
  }
  // Require the complete abstract to be covered by the grammar, not selected snippets.
  let lines = a.match_all(pattern("[^.]+\\.", "g")).to_list()
  if lines.field("length").lt(num(2)) ||
    lines.field("length").gt(num(4)) ||
    lines.each(fn(x, _) { x.at_index(0) }).join(text("")) != a {
    return list([])
  }
  let parts = lines.each(fn(m, _) {
    object([
      ("s", m.at_index(0).trim_start()),
      (
        "start",
        m.field("index") +
        m.at_index(0).field("length") -
        m.at_index(0).trim_start().field("length"),
      ),
    ])
  })
  let first = parts.at_index(0)
  let last = parts.at(num(-1))
  let start = enrollment_methods.exec(first.field("s"))
  let end = enrollment_analyzed.exec(last.field("s"))
  if !start.truth() ||
    !end.truth() ||
    start.at_index(1) != end.at_index(1) ||
    start.at_index(2) != end.at_index(2) {
    return list([])
  }
  let values = new_map()
  fn observe(
    field : Wire,
    line : Wire,
    m : Wire,
    index : Wire,
    value : Wire,
    unit : Wire,
  ) -> Wire {
    let proof = list([first, last]).each(fn(x, _) {
      list([text("abstract"), x.field("s"), x.field("start")])
    })
    if line != first {
      ignore(
        proof.append(
          list([text("abstract"), line.field("s"), line.field("start")]),
        ),
      )
    }
    ignore(
      proof.append(
        list([
          text("abstract"),
          m.item(index),
          line.field("start") + m.field("indices").item(index).at_index(0),
        ]),
      ),
    )
    ignore(
      values.set_item(
        field,
        object([("proof", proof), ("value", value), ("unit", unit)]),
      ),
    )
    missing()
  }
  ignore(
    observe(
      text("count"),
      first,
      start,
      num(1),
      start.at_index(1).as_number(),
      text(""),
    ),
  )
  for line in parts.slice(num(1), num(-1)).items() {
    let range = enrollment_age.exec(line.field("s"))
    let duration = enrollment_follow.exec(line.field("s"))
    if range.truth() &&
      range.at_index(1) == start.at_index(2) &&
      !values.has(text("age")) {
      let lo = range.at_index(3).as_number()
      let hi = range.at_index(4).as_number()
      if lo.gt(hi) ||
        hi.gt(
          if range.at_index(5) == text("years") {
            num(130)
          } else {
            num(1560)
          },
        ) {
        return list([])
      }
      ignore(
        observe(
          text("age"),
          line,
          range,
          num(2),
          list([lo, hi]),
          range.at_index(5),
        ),
      )
    } else if duration.truth() &&
      duration.at_index(1) == start.at_index(2) &&
      !values.has(text("duration")) {
      ignore(
        observe(
          text("duration"),
          line,
          duration,
          num(2),
          duration.at_index(3).as_number(),
          duration.at_index(4),
        ),
      )
    } else {
      return list([])
    }
  }
  return eligible.expand(fn(r, _) {
    if values.has(r.field("field")) {
      list([
        object([("id", r.field("id")), ("field", r.field("field"))]).merge(
          values.lookup(r.field("field")),
        ),
      ])
    } else {
      list([])
    }
  })
}
