///|
#derive(Eq, Debug)
pub(all) enum TruthValue {
  True
  False
  Unknown
}

///|
pub impl ToJson for TruthValue with fn to_json(self) {
  match self {
    True => "TRUE"
    False => "FALSE"
    Unknown => "UNKNOWN"
  }
}

///|
pub fn not3(a : TruthValue) -> TruthValue {
  match a {
    True => False
    False => True
    Unknown => Unknown
  }
}

///|
pub fn and3(a : TruthValue, b : TruthValue) -> TruthValue {
  match (a, b) {
    (False, _) | (_, False) => False
    (True, True) => True
    _ => Unknown
  }
}

///|
pub fn or3(a : TruthValue, b : TruthValue) -> TruthValue {
  match (a, b) {
    (True, _) | (_, True) => True
    (False, False) => False
    _ => Unknown
  }
}

///|
fn truth(b : Bool) -> TruthValue {
  if b {
    True
  } else {
    False
  }
}

///|
#derive(FromJson, ToJson, Eq, Hash)
pub(all) struct Scope {
  measure : String
  subject : String
  population : String
  arm : String
}

///|
#derive(FromJson, ToJson)
pub(all) struct AtomicCriterion {
  id : String
  direction : String
  field : String
  stage : String
  mode : String
  required : Bool
  op : String
  value : Json
  unit : String
  reasonCode : String
  scope : Scope?
  caseReview : Bool
}

///|
pub(all) enum RuleExpression {
  Atom(Int32)
  Composite(CompositeCriterion)
}

///|
pub(all) enum CompositeCriterion {
  And(Array[RuleExpression])
  Or(Array[RuleExpression])
  Not(RuleExpression)
}

///|
#derive(FromJson, ToJson)
pub(all) struct Tag {
  reasonCode : String
  relatedCriterionIds : Array[String]
  status : String
  priority : Int32
}

///|
#derive(FromJson)
pub(all) struct CriteriaIR {
  schemaVersion : Int32
  rules : Array[Json]
  tree : Json
  tags : Array[Tag]
}

///|
#derive(FromJson, ToJson)
pub(all) struct ValidationError {
  code : String
  path : String
}

///|
pub(all) suberror CompileError {
  Invalid(ValidationError)
}

///|
fn reject(code : String, path : String) -> Unit raise CompileError {
  raise Invalid({ code, path, })
}

///|
pub struct Program {
  rules : Array[AtomicCriterion]
  tree : RuleExpression
  tags : Map[String, Tag]
}

///|
pub(all) enum FactState {
  Reported(Json)
  Negated(Json)
  Unreported
  Conflict
  Unparseable
}

///|
pub(all) struct LiteratureFact {
  criterionId : String
  field : String
  scope : Scope
  state : FactState
  unit : String
  eligible : Bool
  evidenceIds : Array[String]
}

///|
#derive(FromJson)
pub(all) struct EvidenceSpan {
  id : String
  recordId : String
  criterionId : String
  field : String
  start : Int32
  end : Int32
  quote : String
}

///|
#derive(ToJson)
pub(all) struct CriterionEvaluation {
  criterionId : String
  truth : TruthValue
  reason : String
  evidenceIds : Array[String]
}

///|
#derive(ToJson)
pub(all) struct ScreeningDecision {
  status : String
  truth : TruthValue
  reasonCodes : Map[String, String]
  primaryReason : String?
  secondaryReasons : Array[String]
  evaluations : Array[CriterionEvaluation]
  reviewReasons : Array[String]
  crossRecord : Array[String]
  engineVersion : String
}
