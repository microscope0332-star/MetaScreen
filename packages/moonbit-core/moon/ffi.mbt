///|
#derive(FromJson)
struct CompileRequest {
  ir : CriteriaIR
  scopes : Map[String, Scope]
  caseReviewIds : Array[String]
}

///|
#derive(FromJson)
struct EvaluationRequest {
  facts : Array[WireFact]
  stage : String
  evidenceInvalid : Bool
  hybrid : HybridInput?
}

///|
#derive(FromJson)
struct WireFact {
  criterionId : String
  field : String
  scope : Scope
  status : String
  value : Json
  unit : String
  eligible : Bool
  evidenceIds : Array[String]
}

///|
fn WireFact::decode(f : WireFact) -> LiteratureFact {
  let state = match f.status {
    "reported" => Reported(f.value)
    "negated" => Negated(f.value)
    "unreported" => Unreported
    "conflict" => Conflict
    _ => Unparseable
  }
  {
    criterionId: f.criterionId,
    field: f.field,
    scope: f.scope,
    state,
    unit: f.unit,
    eligible: f.eligible,
    evidenceIds: f.evidenceIds,
  }
}

///|
pub struct Compiled {
  program : Program?
  errors : Array[ValidationError]
}

///|
fn read(input : String) -> Json raise {
  guard input.length() <= 4000000 else {
    raise Invalid({ code: "payload_limit", path: "$", })
  }
  @json.parse(input, reject_duplicate_keys=true)
}

///|
#export_name("prepareScreening")
pub fn prepare_screening(input : String) -> Compiled {
  try {
    let request : CompileRequest = @json.from_json(read(input))
    let cases : Map[String, Bool] = Map([])
    for id in request.caseReviewIds {
      cases[id] = true
    }
    { program: Some(compile(request.ir, request.scopes, cases)), errors: [], }
  } catch {
    Invalid(issue) => { program: None, errors: [issue], }
    _ => { program: None, errors: [{ code: "invalid_input", path: "$", }], }
  }
}

///|
#export_name("screeningDiagnostics")
pub fn screening_diagnostics(compiled : Compiled) -> String {
  let payload : Json = {
    "errors": @json.to_json(compiled.errors),
    "engineVersion": engine_version,
  }
  payload.stringify()
}

///|
#export_name("runScreening")
pub fn run_screening(compiled : Compiled, input : String) -> String {
  let result : Json = try {
    guard compiled.program is Some(program) else {
      raise Invalid({ code: "invalid_program", path: "$", })
    }
    let request : EvaluationRequest = @json.from_json(read(input))
    let stage = match request.stage {
      "abstract" => TitleAbstract
      "fulltext" => FullText
      _ => raise Invalid({ code: "invalid_evaluation_input", path: "$", })
    }
    if request.facts.length() > 2048 {
      reject("invalid_evaluation_input", "$")
    }
    let errors : Array[ValidationError] = []
    if request.hybrid is Some(data) {
      check_hybrid(program, data, request.facts, errors)
    }
    let decision = decide_at(
      program,
      request.facts.map(WireFact::decode),
      stage,
      request.evidenceInvalid || !errors.is_empty(),
      hybrid_reviews?=request.hybrid.map(fn(h) { h.reviews }),
      initial?=request.hybrid.bind(fn(h) { h.initial }),
    )
    {
      "ok": true,
      "decision": @json.to_json(decision),
      "issues": @json.to_json(errors),
    }
  } catch {
    Invalid(issue) => { "ok": false, "errors": [@json.to_json(issue)] }
    _ => { "ok": false, "errors": [{ "code": "invalid_input", "path": "$" }] }
  }
  result.stringify()
}
