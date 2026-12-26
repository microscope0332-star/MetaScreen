///|
/// Stage at which facts can influence a decision.
pub(all) enum Stage {
  TitleAbstract
  FullText
}

///|
/// Outcome of the current stage. Keep does not certify full-text eligibility.
pub(all) enum Verdict {
  Keep
  Exclude
  Review
}

///|
fn classify(value : TruthValue, unresolved : Bool) -> Verdict {
  if unresolved {
    return Review
  }
  match value {
    True => Keep
    False => Exclude
    Unknown => Review
  }
}

///|
fn Verdict::code(self : Verdict) -> String {
  match self {
    Keep => "KEEP"
    Exclude => "EXCLUDE_SUGGESTED"
    Review => "REVIEW_REQUIRED"
  }
}

///|
/// Convert the stable desktop status to an exhaustive application type.
pub fn ScreeningDecision::verdict(self : ScreeningDecision) -> Verdict {
  match self.status {
    "KEEP" => Keep
    "EXCLUDE_SUGGESTED" => Exclude
    _ => Review
  }
}

///|
/// A required predicate must hold. A forbidden one must be false.
pub(all) enum Direction {
  Require
  Forbid
}

///|
/// Independent, scoped conditions for common study populations.
pub(all) enum Predicate {
  SampleAtLeast(Int32)
  AgeWithinYears(Int32, Int32)
  DesignIs(String)
  TotalDoseAtLeastGy(Double)
}

///|
/// The rule identifier doubles as its reason code. Priority follows input order.
pub(all) struct Condition {
  id : String
  direction : Direction
  stage : Stage
  predicate : Predicate
}

///|
fn Predicate::definition(
  self : Predicate,
) -> (String, String, String, Json, String) raise CompileError {
  match self {
    SampleAtLeast(n) =>
      (
        "count",
        "sample_size",
        "greater_or_equal",
        @json.to_json(n),
        "participants",
      )
    AgeWithinYears(lo, hi) =>
      ("age", "age_range", "between", @json.to_json([lo, hi]), "years")
    DesignIs(s) => {
      if s.trim().length() == 0 {
        reject("empty_design", "predicate")
      }
      ("design", "category", "equals", @json.to_json(s), "")
    }
    TotalDoseAtLeastGy(dose) => {
      if !dose.is_finite() {
        reject("invalid_dose", "predicate")
      }
      ("dose", "total_dose", "greater_or_equal", @json.to_json(dose), "Gy")
    }
  }
}

///|
/// Compile independent conditions once for reuse across records.
/// For nested alternatives, subgroups or custom scopes use compile with CriteriaIR.
pub fn protocol(conditions : Array[Condition]) -> Program raise CompileError {
  if conditions.is_empty() || conditions.length() > 512 {
    reject("criteria_limit_or_version", "conditions")
  }
  let rules = []
  let tags = []
  let ids = Map([])
  let codes = Map([])
  let clauses : Array[Json] = []
  for i, c in conditions {
    let (field, measure, op, value, unit) = c.predicate.definition()
    let id = c.id
    let scope : Scope = {
      measure,
      subject: "study",
      population: "all",
      arm: "all",
    }
    let atom : Json = { "atom": @json.to_json(id) }
    let direction = match c.direction {
      Require => {
        clauses.push(atom)
        "include"
      }
      Forbid => {
        clauses.push({ "op": "NOT", "child": atom })
        "exclude"
      }
    }
    let stage = match c.stage {
      TitleAbstract => "abstract"
      FullText => "fulltext"
    }
    register_rule(
      {
        id,
        direction,
        stage,
        field,
        mode: "deterministic",
        required: true,
        op,
        value,
        unit,
        reasonCode: id,
        scope: Some(scope),
        caseReview: false,
      },
      rules,
      ids,
      codes,
    )
    tags.push(Tag::{
      reasonCode: id,
      relatedCriterionIds: [id],
      status: "enabled",
      priority: i + 1,
    })
  }
  let tree : Json = if clauses.length() == 1 {
    clauses[0]
  } else {
    { "op": "AND", "children": @json.to_json(clauses) }
  }
  finish_program(rules, ids, codes, tags, tree)
}

///|
/// Values must describe the entire cohort. Missing facts are represented by omission.
pub(all) enum Measurement {
  Participants(Int32)
  AgeYears(Int32, Int32)
  StudyDesign(String)
  Grays(Double)
  Centigrays(Double)
}

///|
/// A structured observation linked to a complete, zero-based source cell.
/// The engine checks the quote and quantity, not the interpretation of prose.
pub(all) struct Observation {
  criterion : String
  measurement : Measurement
  line : Int32
  quote : String
}

///|
fn Measurement::decode(self : Measurement) -> (String, String, FactState) {
  match self {
    Participants(n) => ("count", "participants", Reported(@json.to_json(n)))
    AgeYears(a, b) => ("age", "years", Reported(@json.to_json([a, b])))
    StudyDesign(s) =>
      (
        "design",
        "",
        if s.trim().length() == 0 {
          Unparseable
        } else {
          Reported(@json.to_json(s))
        },
      )
    Grays(n) =>
      (
        "dose",
        "Gy",
        if n.is_finite() {
          Reported(@json.to_json(n))
        } else {
          Unparseable
        },
      )
    Centigrays(n) =>
      (
        "dose",
        "cGy",
        if n.is_finite() {
          Reported(@json.to_json(n))
        } else {
          Unparseable
        },
      )
  }
}

///|
/// Validate the supplied measurement independently against its source cell.
/// Keeping the unit here prevents a caller from claiming an already-converted number.
fn matches_cell(
  field : String,
  measure : String,
  state : FactState,
  unit : String,
  quote : String,
) -> Bool {
  guard state is Reported(value) else { return false }
  match (field, measure) {
    ("design", "category") => value == @json.to_json(quote)
    ("count", "sample_size") | ("age", "age_range") | ("dose", "total_dose") =>
      quantity_literal(value, unit, quote)
    _ => false
  }
}

///|
/// Evaluate one record. A stale quote, unknown criterion or mismatched field
/// makes the entire record reviewable, even if a different rule would exclude it.
pub fn Program::screen(
  self : Program,
  lines : Array[String],
  observations : Array[Observation],
  stage~ : Stage = TitleAbstract,
) -> ScreeningDecision {
  let facts = []
  let mut invalid = observations.length() > 2048
  let rules : Map[String, AtomicCriterion] = Map([])
  for rule in self.rules {
    rules[rule.id] = rule
  }
  if !invalid {
    for obs in observations {
      guard rules.get(obs.criterion) is Some(rule) && rule.scope is Some(scope) else {
        invalid = true
        continue
      }
      let (field, unit, state) = obs.measurement.decode()
      if field != rule.field ||
        obs.line < 0 ||
        obs.line >= lines.length() ||
        obs.quote.trim().length() == 0 ||
        lines[obs.line] != obs.quote ||
        !matches_cell(field, scope.measure, state, unit, obs.quote) ||
        scope.subject != "study" ||
        scope.population != "all" ||
        scope.arm != "all" {
        invalid = true
        continue
      }
      facts.push(LiteratureFact::{
        criterionId: obs.criterion,
        field,
        scope,
        state,
        unit,
        eligible: true,
        evidenceIds: ["line_" + obs.line.to_string()],
      })
    }
  }
  decide_at(self, facts, stage, invalid)
}
