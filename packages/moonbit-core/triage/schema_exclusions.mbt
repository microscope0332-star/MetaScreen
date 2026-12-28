///|
// Only entire, independently decidable exclusion clauses. The dictionary
// describes the protocol, not a bag of words to look for in a record.
let schema_exclusions_clauses : Wire = list([
  list([
    text("systematic"),
    pattern(
      "^(?:systematic (?:literature )?reviews?|系统(?:性)?(?:综述|评价))$",
      "i",
    ),
  ]),
  list([
    text("meta"),
    pattern("^(?:meta[- ]?analys(?:is|es)|荟萃分析|meta分析)$", "i"),
  ]),
  list([
    text("reviews"),
    pattern(
      "^(?:(?:literature )?reviews?(?: articles?)?|综述(?:文献)?)$", "i",
    ),
  ]),
  list([
    text("case"),
    pattern("^(?:case reports?|病例报告|个案报告)$", "i"),
  ]),
  list([text("series"), pattern("^(?:case series|病例系列)$", "i")]),
  list([
    text("animals"),
    pattern(
      "^(?:animal (?:studies|experiments|research)|动物(?:研究|实验))$", "i",
    ),
  ]),
  list([
    text("protocol"),
    pattern("^(?:(?:study|trial) protocols?|研究方案|试验方案)$", "i"),
  ]),
  list([
    text("observational"),
    pattern("^(?:observational studies|观察性研究)$", "i"),
  ]),
  list([
    text("retrospective"),
    pattern("^(?:retrospective studies|回顾性研究)$", "i"),
  ]),
  list([
    text("minimallyInvasive"),
    pattern(
      "^(?:studies (?:enrolling|including) patients undergoing minimally invasive surgery|微创手术患者(?:的研究)?)$",
      "i",
    ),
  ]),
  list([
    text("block"),
    pattern("^(?:studies assessing nerve blocks?|神经阻滞研究)$", "i"),
  ]),
  list([
    text("local"),
    pattern(
      "^(?:studies assessing local an(?:ae|e)sthetics?|局部麻醉药研究)$",
      "i",
    ),
  ]),
  list([
    text("blockAndLocal"),
    pattern(
      "^(?:studies assessing nerve blocks? and local an(?:ae|e)sthetics?|同时评估神经阻滞和局部麻醉药的研究)$",
      "i",
    ),
  ]),
  list([
    text("special"),
    pattern(
      "^(?:studies specifically targeting children with special needs or pre-existing mental health disorders)$",
      "i",
    ),
  ]),
])

///|
#export_name("exclusionKind")
pub fn exclusion_kind(text_ : Wire) -> Wire {
  if text_.kind() != text("string") {
    return empty()
  }
  let clause = text_
    .trim()
    .replace(pattern("[.。]$", ""), text(""))
    .replace(pattern("^(?:exclude\\s+|排除[：:]?\\s*)", "i"), text(""))
  return schema_exclusions_clauses
    .find(fn(input_1, _) {
      let pattern_ = input_1.at_index(1)
      pattern_.pattern_test(clause)
    })
    .present(fn(available_2) { available_2.at_index(0) })
    .fallback(fn() { empty() })
}

///|
#export_name("independentExclusion")
pub fn independent_exclusion(r : Wire) -> Wire {
  return if r.field("required").truth() &&
    r.field("stage") == text("abstract") &&
    r.field("type") == text("exclude") &&
    r.field("mode") == text("hybrid") &&
    r.field("field") == text("concept") &&
    r.field("op") == text("contains_concept") &&
    r.field("unit") == text("") &&
    r.field("value") == r.field("quote") &&
    r.field("description") == r.field("quote") {
    exclusion_kind(r.field("quote"))
  } else {
    empty()
  }
}
