///|
let engine_version = "0.5.0"

///|
fn check(
  r : AtomicCriterion,
  reason : String,
  value~ : TruthValue = Unknown,
  evidence~ : Array[String] = [],
) -> CriterionEvaluation {
  { criterionId: r.id, truth: value, reason, evidenceIds: evidence, }
}

///|
fn deferred(r : AtomicCriterion, stage : Stage) -> String? {
  if r.stage == "cross_record" {
    Some("cross_record")
  } else if r.stage == "extraction" {
    Some("extraction")
  } else if r.stage == "fulltext" && stage is TitleAbstract {
    Some("fulltext_deferred")
  } else {
    None
  }
}

///|
fn same_value(
  field : String,
  a : Json,
  au : String,
  b : Json,
  bu : String,
) -> Bool {
  if !quantity(field) {
    return a == b && au == "" && bu == ""
  }
  guard scale(field, au) is Some((dim_a, _)) &&
    scale(field, bu) is Some((dim_b, _)) &&
    dim_a == dim_b else {
    return false
  }
  guard value_range(field, au, a) is Some((low, high)) else { return false }
  value_range(field, bu, b) == Some((low, high))
}

///|
fn predicate(r : AtomicCriterion, f : LiteratureFact) -> TruthValue {
  match f.state {
    Reported(v) => compare_report(r, v, f.unit)
    Negated(v) =>
      if r.op == "exists" {
        if v is Null {
          truth(r.value == Json::boolean(false))
        } else {
          Unknown
        }
      } else if same_value(r.field, r.value, r.unit, v, f.unit) {
        match r.op {
          "equals" | "contains_concept" => False
          "not_equals" | "not_contains_concept" => True
          _ => Unknown
        }
      } else {
        Unknown
      }
    _ => Unknown
  }
}

///|
fn disagreements(
  r : AtomicCriterion,
  a : LiteratureFact,
  b : LiteratureFact,
) -> Bool {
  match (a.state, b.state) {
    (Reported(x), Negated(y)) =>
      y is Null || same_value(r.field, x, a.unit, y, b.unit)
    (Negated(x), Reported(y)) =>
      x is Null || same_value(r.field, x, a.unit, y, b.unit)
    (Reported(x), Reported(y)) => {
      if r.scope is Some({ measure: "concept", .. }) {
        return false
      }
      if quantity(r.field) {
        if scale(r.field, a.unit).map(fn(x) { x.0 }) !=
          scale(r.field, b.unit).map(fn(x) { x.0 }) {
          return false
        }
        return match
          (value_range(r.field, a.unit, x), value_range(r.field, b.unit, y)) {
          (Some((al, ah)), Some((bl, bh))) => ah < bl || bh < al
          _ => false
        }
      }
      x != y
    }
    _ => false
  }
}

///|
pub fn evaluate_atom(
  r : AtomicCriterion,
  facts : Array[LiteratureFact],
  stage : String,
) -> CriterionEvaluation {
  evaluate_with_context(
    r,
    facts,
    if stage == "abstract" {
      TitleAbstract
    } else {
      FullText
    },
    [],
  )
}

///|
fn evaluate_with_context(
  r : AtomicCriterion,
  facts : Array[LiteratureFact],
  stage : Stage,
  observations : Array[LiteratureFact],
) -> CriterionEvaluation {
  if deferred(r, stage) is Some(reason) {
    return check(r, reason)
  }
  if r.caseReview || r.mode == "semantic" || r.op == "semantic_match" {
    return check(r, "semantic_analysis_required")
  }
  guard r.scope is Some(scope) else { return check(r, "unbound_scope") }
  let mut result = Unknown
  let mut seen = false
  let mut uncertain = "unreported"
  let evidence : Array[String] = []
  let matched : Array[LiteratureFact] = []
  for f in facts {
    if f.criterionId != r.id || f.field != r.field || f.scope != scope {
      continue
    }
    seen = true
    match f.state {
      Conflict => return check(r, "conflicting_facts", evidence=f.evidenceIds)
      Unparseable => return check(r, "unparseable_fact", evidence=f.evidenceIds)
      Unreported => continue
      _ => ()
    }
    if !f.eligible {
      uncertain = "unverified_fact"
      continue
    }
    if f.state is Reported(v) &&
      quantity(r.field) &&
      !valid_quantity_observation(r, v, f.unit) {
      return check(r, "unparseable_fact", evidence=f.evidenceIds)
    }
    for id in f.evidenceIds {
      if !evidence.contains(id) {
        evidence.push(id)
      }
    }
    let conflicting = observations
      .iter()
      .any(fn(other) {
        other.criterionId != r.id &&
        other.eligible &&
        disagreements(r, other, f)
      })
    if conflicting {
      // Keep each citation on its original criterion.
      return check(r, "conflicting_facts", evidence~)
    }
    if matched.iter().any(fn(other) { disagreements(r, other, f) }) {
      return check(r, "conflicting_facts", evidence~)
    }
    matched.push(f)
    let v = predicate(r, f)
    if v == Unknown {
      uncertain = "indeterminate_comparison"
      continue
    }
    if result != Unknown && result != v {
      return check(r, "conflicting_facts", evidence~)
    }
    result = v
  }
  if result == Unknown {
    return check(
      r,
      if !seen && facts.length() > 0 {
        "no_matching_scope"
      } else {
        uncertain
      },
      evidence~,
    )
  }
  check(r, "verified_fact", value=result, evidence~)
}

// A wholly deferred branch has no truth in the current stage. It is deferred
// in a conjunction; as an alternative it can still reverse a failed branch.

///|
fn tree_truth(
  tree : RuleExpression,
  values : Array[CriterionEvaluation],
  neg~ : Bool = false,
) -> TruthValue? {
  match tree {
    Atom(i) => {
      let e = values[i]
      if e.reason == "fulltext_deferred" {
        None
      } else {
        Some(if neg { not3(e.truth) } else { e.truth })
      }
    }
    Composite(Not(x)) => tree_truth(x, values, neg=!neg)
    Composite(And(xs)) => combine(xs, values, !neg, neg)
    Composite(Or(xs)) => combine(xs, values, neg, neg)
  }
}

///|
fn combine(
  xs : Array[RuleExpression],
  values : Array[CriterionEvaluation],
  conjunction : Bool,
  neg : Bool,
) -> TruthValue? {
  let mut v = if conjunction { True } else { False }
  let mut active = false
  let mut pending = false
  for x in xs {
    match tree_truth(x, values, neg~) {
      Some(t) => {
        active = true
        v = if conjunction { and3(v, t) } else { or3(v, t) }
      }
      None => pending = true
    }
  }
  if !active {
    return None
  }
  Some(if pending && !conjunction { or3(v, Unknown) } else { v })
}

///|
fn failed_leaves(
  tree : RuleExpression,
  neg : Bool,
  values : Array[CriterionEvaluation],
  ids : Map[Int32, Bool],
) -> Unit {
  if tree_truth(tree, values, neg~) != Some(False) {
    return
  }
  match tree {
    Atom(i) => ids[i] = true
    Composite(Not(x)) => failed_leaves(x, !neg, values, ids)
    Composite(And(xs)) | Composite(Or(xs)) =>
      for x in xs {
        failed_leaves(x, neg, values, ids)
      }
  }
}

///|
pub fn decide(
  p : Program,
  facts : Array[LiteratureFact],
  stage : String,
  evidence_invalid : Bool,
  hybrid_reviews? : Array[String],
  initial~ : Bool = false,
) -> ScreeningDecision {
  let phase = if stage == "abstract" { TitleAbstract } else { FullText }
  decide_at(p, facts, phase, evidence_invalid, hybrid_reviews?, initial~)
}

///|
fn decide_at(
  p : Program,
  facts : Array[LiteratureFact],
  stage : Stage,
  evidence_invalid : Bool,
  hybrid_reviews? : Array[String],
  initial~ : Bool = false,
) -> ScreeningDecision {
  let by_id : Map[String, Array[LiteratureFact]] = Map([])
  for f in facts {
    match by_id.get(f.criterionId) {
      Some(fs) => fs.push(f)
      None => by_id[f.criterionId] = [f]
    }
  }
  let by_scope : Map[(String, Scope), Array[LiteratureFact]] = Map([])
  for r in p.rules {
    if deferred(r, stage) is Some(_) || r.scope is None {
      continue
    }
    let scope = r.scope.unwrap()
    let key = (r.field, scope)
    let group = match by_scope.get(key) {
      Some(group) => group
      None => {
        let group = []
        by_scope[key] = group
        group
      }
    }
    for f in by_id.get(r.id).unwrap_or([]) {
      if f.scope == scope && f.field == r.field && f.eligible {
        group.push(f)
      }
    }
  }
  let evaluations = p.rules.map(fn(r) {
    let own = by_id.get(r.id).unwrap_or([])
    let observations = r.scope
      .bind(fn(s) { by_scope.get((r.field, s)) })
      .unwrap_or([])
    evaluate_with_context(r, own, stage, observations)
  })
  let overall = tree_truth(p.tree, evaluations)
  let overall_truth = overall.unwrap_or(Unknown)
  let review : Array[String] = []
  let crossRecord : Array[String] = []
  if hybrid_reviews is Some(reasons) {
    for reason in reasons {
      review.push(reason)
    }
    if !initial && overall_truth != False {
      for r in p.rules {
        if r.required && r.stage == "fulltext" && stage is TitleAbstract {
          review.push(r.id + ":fulltext_required")
        }
      }
    }
  }
  let mut unresolved = evidence_invalid || !review.is_empty()
  if evidence_invalid {
    review.push("evidence_validation_failed")
  }
  for i, r in p.rules {
    let e = evaluations[i]
    if r.stage == "cross_record" {
      crossRecord.push(r.id)
    }
    if e.reason == "conflicting_facts" ||
      (r.required && e.reason == "unparseable_fact") {
      unresolved = true
      review.push(r.id + ":" + e.reason)
    }
  }
  if overall_truth == Unknown {
    if overall is None {
      review.push("no_applicable_gate")
    }
    for i, r in p.rules {
      let e = evaluations[i]
      let reason = r.id + ":" + e.reason
      if r.required &&
        e.truth == Unknown &&
        !(initial && e.reason == "fulltext_deferred") &&
        !review.contains(reason) {
        review.push(reason)
      }
    }
  }
  let reasons : Array[(Int32, String)] = []
  let reasonCodes : Map[String, String] = Map([])
  let verdict = classify(overall_truth, unresolved)
  if verdict is Exclude {
    let ids : Map[Int32, Bool] = Map([])
    failed_leaves(p.tree, false, evaluations, ids)
    for i, _ in ids {
      let r = p.rules[i]
      let priority = match p.tags.get(r.reasonCode) {
        Some(t) if t.status == "enabled" => {
          reasonCodes[r.id] = t.reasonCode
          t.priority
        }
        _ => 10000
      }
      reasons.push((priority, r.id))
    }
    reasons.sort_by(fn(a, b) {
      if a.0 == b.0 {
        a.1.compare(b.1)
      } else {
        a.0.compare(b.0)
      }
    })
  }
  let primaryReason = if reasons.is_empty() { None } else { Some(reasons[0].1) }
  let secondaryReasons = []
  for i, r in reasons {
    if i > 0 {
      secondaryReasons.push(r.1)
    }
  }
  {
    status: verdict.code(),
    truth: overall_truth,
    reasonCodes,
    primaryReason,
    secondaryReasons,
    evaluations,
    reviewReasons: review,
    crossRecord,
    engineVersion: engine_version,
  }
}
