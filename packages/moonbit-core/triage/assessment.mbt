// Contract between the asynchronous adapter and the pure decision engine.
// A second read is a request for corroboration, never a vote count.

///|
priv enum Route {
  ReadAgain
  Insufficient
  Unverified
  Disagreement
  Verified
  DirectExclusion
  DirectSupport
}

///|
fn Route::code(self : Route) -> String {
  match self {
    ReadAgain => "read_again"
    Insufficient => "insufficient_evidence"
    Unverified => "unverified_contrast"
    Disagreement => "reviewer_disagreement"
    Verified => "verified"
    DirectExclusion => "model_direct"
    DirectSupport => "model_support"
  }
}

///|
priv struct Assessment {
  findings : Wire
  rejected : Wire
  checks : Wire
}

///|
fn Assessment::finish(self : Assessment, route : Route) -> Wire {
  object([
    ("findings", self.findings),
    ("rejected", self.rejected),
    ("checks", self.checks),
    ("validation", text(route.code())),
    ("decide", flag(route is (Verified | DirectExclusion | DirectSupport))),
  ])
}

///|
fn domain_reason(plan : Wire, key : Wire) -> Wire {
  let reason = plan.field("reasons").present(fn(map) { map.item(key) })
  if !reason.absent() {
    return reason
  }
  match key.as_string() {
    "P" => text("研究人群不符")
    "I" => text("干预方案不符")
    "C" => text("对照条件不符")
    "O" => text("主题或结局不符")
    "D" => text("研究设计不符")
    "N" => text("研究总人数不足")
    _ => missing()
  }
}

///|
fn direct_route(
  plan : Wire,
  fields : FixedArray[Wire],
  answer : Wire,
  log : Assessment,
) -> Route? {
  let mut complete = true
  for key in fields {
    match vote(answer.item(key).as_int()) {
      Against(line) => {
        let reason = text("模型直接排除 · ") + domain_reason(plan, key)
        ignore(
          log.findings.append(
            object([
              ("key", key),
              ("support", flag(false)),
              ("indices", list([num(line - 1)])),
              ("reason", reason),
              ("basis", text("model_direct")),
            ]),
          ),
        )
        ignore(
          log.checks.append(
            object([
              ("key", key),
              ("lines", list([num(line)])),
              ("status", text("model_direct")),
            ]),
          ),
        )
      }
      Unknown => complete = false
      Supports(_) => ()
    }
  }
  if log.findings.size() > 0 {
    return Some(DirectExclusion)
  }
  // Specialised panels still require two verified observations to retain.
  guard plan.field("generic").truth() else { return None }
  if !plan.field("canKeep").truth() || !complete {
    return Some(Insufficient)
  }
  for key in fields {
    guard vote(answer.item(key).as_int()) is Supports(n) else {
      return Some(Insufficient)
    }
    ignore(
      log.findings.append(
        object([
          ("key", key),
          ("support", flag(true)),
          ("indices", list([num(n - 1)])),
          ("reason", text("模型判断符合该项")),
          ("basis", text("model_support")),
        ]),
      ),
    )
  }
  Some(DirectSupport)
}

///|
priv struct EvidenceRequest {
  ports : Wire
  study : Wire
  plan : Wire
}

///|
fn EvidenceRequest::verify(
  self : EvidenceRequest,
  key : Wire,
  a : Int32,
  b : Int32,
  positive : Bool,
  check : Wire,
) -> Wire {
  let indices = list([num(a - 1), num(b - 1)])
  if self.plan.field("minimumCount").truth() {
    priority_witness(
      self.ports,
      self.study,
      self.plan,
      key,
      indices,
      flag(positive),
      check,
    )
  } else {
    verify_domain(
      self.ports,
      self.study,
      self.plan,
      key,
      indices,
      flag(positive),
    )
  }
}

///|
fn Assessment::attach(
  self : Assessment,
  key : Wire,
  support : Bool,
  proof : Wire,
) -> Unit {
  let finding = object([("key", key), ("support", flag(support))]).merge(proof)
  ignore(self.findings.append(finding))
}

///|
fn corroborate_reads(
  request : EvidenceRequest,
  fields : FixedArray[Wire],
  first : Wire,
  second : Wire,
  log : Assessment,
) -> Route {
  let mut complete = true
  let mut conflict = false
  for key in fields {
    let a = vote(first.item(key).as_int())
    let b = vote(second.item(key).as_int())
    if disagree(a, b) {
      conflict = true
    }
    match (a, b) {
      (Supports(_), Supports(_)) => continue
      (Against(i), Against(j)) => {
        let check = object([("key", key), ("lines", list([num(i), num(j)]))])
        let proof = request.verify(key, i, j, false, check)
        let status = if proof.truth() {
          log.attach(key, false, proof)
          text("verified")
        } else {
          ignore(log.rejected.append(key))
          check.field("issue").fallback(fn() { text("unverified_anchor") })
        }
        ignore(log.checks.append(check.merge(object([("status", status)]))))
      }
      (Against(n), _) | (_, Against(n)) =>
        ignore(
          log.checks.append(
            object([
              ("key", key),
              ("status", text("not_confirmed")),
              ("lines", list([num(n)])),
            ]),
          ),
        )
      _ => ()
    }
    complete = false
  }
  if log.findings.size() > 0 {
    return Verified
  }
  if complete {
    // Collect every proof before adding any positive finding. A partial set
    // of witnesses cannot make a study eligible.
    let yes = fields.map(fn(key) {
      request.verify(
        key,
        first.item(key).as_int(),
        second.item(key).as_int(),
        true,
        missing(),
      )
    })
    if fields.length() > 0 && !yes.any(fn(w) { !w.truth() }) {
      for i, key in fields {
        log.attach(key, true, yes[i])
      }
      return Verified
    }
  }
  if log.rejected.size() > 0 {
    Unverified
  } else if conflict {
    Disagreement
  } else {
    Insufficient
  }
}

///|
#export_name("assessRead")
pub fn assess_read(
  ports : Wire,
  study : Wire,
  plan : Wire,
  responses : Wire,
  direct : Bool,
) -> Wire {
  let fields = keys(plan.field("ids")).items()
  let first = responses.at_index(0)
  let log : Assessment = {
    findings: list([]),
    rejected: list([]),
    checks: list([]),
  }
  if direct {
    let response = responses.at_index(responses.size() - 1)
    if direct_route(plan, fields, response, log) is Some(route) {
      return log.finish(route)
    }
  }
  if responses.size() == 1 {
    let votes = fields.map(fn(k) { vote(first.item(k).as_int()) })
    let need_more = votes.any(fn(v) { v is Against(_) }) ||
      !votes.any(fn(v) { v is Unknown })
    return log.finish(if need_more { ReadAgain } else { Insufficient })
  }
  let request : EvidenceRequest = { ports, study, plan, }
  log.finish(
    corroborate_reads(request, fields, first, responses.at_index(1), log),
  )
}
