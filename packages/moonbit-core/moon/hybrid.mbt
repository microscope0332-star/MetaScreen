///|
#derive(FromJson)
struct HybridInput {
  recordId : String
  sources : Map[String, String]
  evidence : Array[EvidenceSpan]
  reviews : Array[String]
  initial : Bool?
}

///|
#export_name("locateCitation")
pub fn locate_citation(
  source : String,
  quote : String,
  occurrence : Int32,
) -> Int32 {
  guard occurrence > 0 && occurrence <= 10000 && quote.length() > 0 else {
    return -1
  }
  let mut offset = 0
  for _ in 0..<occurrence {
    guard source[offset:].find(quote[:]) is Some(index) else { return -1 }
    offset = offset + index + quote.length()
  }
  offset - quote.length()
}

///|
fn exact_span(source : String, span : EvidenceSpan) -> Bool {
  span.start >= 0 &&
  span.end > span.start &&
  span.end <= source.length() &&
  source[span.start:span.end].to_owned() == span.quote
}

// Independent of Node's decimal/boundary checks. Accept only source numbers,
// never a quantity the model has already converted into the target unit.

///|
fn quantity_literal(value : Json, unit : String, quote : String) -> Bool {
  let text = quote.trim().to_owned()
  guard text.has_suffix(unit[:]) else { return false }
  let digits = text[:text.length() - unit.length()].trim().to_owned()
  let number = if digits.has_prefix("n=") || digits.has_prefix("N=") {
    digits[2:].trim().to_owned()
  } else {
    digits
  }
  try {
    match value {
      Number(_, ..) => @json.parse(number) == value
      Array([lo, hi]) => {
        for separator in ["–", "—", "-", "至", " to "] {
          if number.split_once(separator[:]) is Some((a, b)) {
            return @json.parse(a.trim().to_owned()) == lo &&
              @json.parse(b.trim().to_owned()) == hi
          }
        }
        false
      }
      _ => false
    }
  } catch {
    _ => false
  }
}

///|
fn check_hybrid(
  program : Program,
  data : HybridInput,
  facts : Array[WireFact],
  errors : Array[ValidationError],
) -> Unit raise CompileError {
  if data.reviews.length() > 32 || data.evidence.length() > 2048 {
    reject("invalid_hybrid_input", "$")
  }
  let spans : Map[String, EvidenceSpan] = Map([])
  let rules : Map[String, AtomicCriterion] = Map([])
  for rule in program.rules {
    rules[rule.id] = rule
  }
  for i, span in data.evidence {
    guard !spans.contains(span.id) &&
      span.recordId == data.recordId &&
      rules.contains(span.criterionId) &&
      data.sources.get(span.field) is Some(source) &&
      exact_span(source, span) else {
      errors.push({
        code: "core_quote_mismatch",
        path: "evidence/" + i.to_string(),
      })
      continue
    }
    spans[span.id] = span
  }
  for i, f in facts {
    let path = "facts/" + i.to_string()
    guard rules.get(f.criterionId) is Some(rule) &&
      rule.field == f.field &&
      ["reported", "negated", "conflict", "unreported", "unparseable"].contains(
        f.status,
      ) else {
      errors.push({ code: "core_invalid_fact", path, })
      continue
    }
    // Independently inspect even the observations Node has already rejected.
    if !f.eligible &&
      !(f.status == "reported" && quantity(f.field) && !f.evidenceIds.is_empty()) {
      continue
    }
    let mut literal = false
    if rule.scope != Some(f.scope) ||
      f.evidenceIds.is_empty() ||
      !["reported", "negated"].contains(f.status) {
      errors.push({ code: "core_scope_or_state", path, })
      continue
    }
    for id in f.evidenceIds {
      guard spans.get(id) is Some(span) && span.criterionId == rule.id else {
        errors.push({ code: "core_invalid_link", path, })
        continue
      }
      if quantity(f.field) && quantity_literal(f.value, f.unit, span.quote) {
        literal = true
      }
    }
    if quantity(f.field) &&
      (!literal || !valid_quantity_observation(rule, f.value, f.unit)) {
      errors.push({ code: "core_quantity_mismatch", path, })
    }
  }
}

///|
test "exact UTF-16 citations and independent number and unit checks" {
  let span : EvidenceSpan = {
    id: "e",
    recordId: "r",
    criterionId: "c",
    field: "abstract",
    start: 2,
    end: 7,
    quote: "12 Gy",
  }
  assert_eq(locate_citation("😀12 Gy / 12 Gy", "12 Gy", 2), 10)
  assert_eq(locate_citation("12 Gy", "12 Gy", 2), -1)
  assert_eq(locate_citation("12 Gy", "10 Gy", 1), -1)
  assert_true(exact_span("😀12 Gy", span))
  assert_false(exact_span("😀13 Gy", span))
  assert_true(quantity_literal(12, "Gy", "12.0 Gy"))
  assert_true(quantity_literal([2, 15], "years", "2–15 years"))
  assert_false(quantity_literal(12, "Gy", "1200 cGy"))
  assert_false(quantity_literal(12, "Gy", "11.9 Gy"))
}
