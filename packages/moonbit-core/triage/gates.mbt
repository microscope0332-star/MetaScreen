// A top-level conjunct can be decided independently. Never split an OR
// or turn part of a disabled, mixed-stage or deferred branch into a gate.

///|
priv struct GateSource {
  rules : Map[String, Wire]
  tags : Wire
  questions : FixedArray[Wire]
  deferred : Set[String]
  legacy : Wire
}

///|
priv struct Leaf {
  rule : Wire
  tag : Wire
}

///|
fn review_kind(q : Wire) -> Wire {
  q.field("review").present(fn(r) { r.field("kind") })
}

///|
fn gate_source(ir : Wire, legacy : Wire) -> GateSource {
  let rules : Map[String, Wire] = Map([])
  for r in ir.field("rules").items() {
    rules[r.field("id").as_string()] = r
  }
  let questions = ir.field("questions").items()
  let deferred : Set[String] = Set([])
  let later = pattern(
    "^(待复核|逐篇复核|逐篇判断|需要全文|REVIEW_REQUIRED)$", "i",
  )
  for q in questions {
    if review_kind(q) == text("case_review") ||
      later.pattern_test(q.field("answer").trim()) {
      deferred.insert(q.field("id").as_string())
    }
  }
  for q in questions {
    if review_kind(q) == text("linked") &&
      deferred.contains(q.field("review").field("decisionId").as_string()) {
      deferred.insert(q.field("id").as_string())
    }
  }
  { rules, tags: ir.field("tags"), questions, deferred, legacy, }
}

///|
fn GateSource::decisions(self : GateSource, rule : Wire) -> Wire {
  let items = list([])
  for q in self.questions {
    if q.field("p") != rule.field("p") || q.field("text") == self.legacy {
      continue
    }
    let mut answer = q.field("answer")
    if review_kind(q) == text("linked") {
      let id = q.field("review").field("decisionId")
      answer = missing()
      for lead in self.questions {
        if lead.field("id") == id {
          answer = lead.field("answer")
          break
        }
      }
    }
    if !answer.absent() && answer.trim().truth() {
      ignore(items.append(list([q.field("text"), answer])))
    }
  }
  items
}

///|
extern "js" fn encode_json(obj : Wire) -> String =
  #| x=>JSON.stringify(x)

///|
fn GateSource::render(
  self : GateSource,
  node : Wire,
  leaves : Array[Leaf],
) -> String {
  let atom = node.field("atom")
  if atom.truth() {
    let rule = self.rules.get(atom.as_string()).unwrap()
    let tag = self.tags.find(fn(t, _) {
      t.field("reasonCode") == rule.field("reasonCode")
    })
    leaves.push({ rule, tag, })
    let clause = object([
      ("condition", rule.field("quote")),
      ("label", tag.present(fn(t) { t.field("labelZh") })),
      ("type", rule.field("type")),
    ])
    let decisions = self.decisions(rule)
    if decisions.size() > 0 {
      clause.assign(text("decisions"), decisions)
    }
    return encode_json(clause)
  }
  let op = node.field("op").as_string()
  if op == "NOT" {
    let child = node.field("child")
    let id = child.field("atom")
    let exclude = id.truth() &&
      self.rules.get(id.as_string()) is Some(r) &&
      r.field("type") == text("exclude")
    return (if exclude { "AVOID " } else { "NOT " }) +
      self.render(child, leaves)
  }
  let parts : Array[String] = []
  for child in node.field("children").items() {
    parts.push(self.render(child, leaves))
  }
  "(" + parts.join(" " + op + " ") + ")"
}

///|
fn Leaf::available(self : Leaf, deferred : Set[String]) -> Bool {
  let r = self.rule
  let t = self.tag
  let quote = r.field("quote")
  if !r.field("required").truth() ||
    r.field("stage") != text("abstract") ||
    quote.absent() ||
    !quote.trim().truth() ||
    t.absent() ||
    t.field("status") != text("enabled") {
    return false
  }
  let labels = t.field("initialLabels")
  if !labels.absent() &&
    labels.any(fn(label, _) { !label.field("enabled").truth() }) {
    return false
  }
  !r
  .field("ambiguityFlags")
  .any(fn(id, _) { deferred.contains(id.as_string()) })
}

///|
#export_name("compileGates")
pub fn compile_gates(ir : Wire, legacy : Wire) -> Wire {
  let context = gate_source(ir, legacy)
  let tree = ir.field("tree")
  let branches = if tree.field("op") == text("AND") {
    tree.field("children").items()
  } else {
    [tree]
  }
  let ids = new_object()
  let clauses = new_object()
  let reasons = new_object()
  let groups = new_object()
  let blocks = list([])
  let mut complete = true
  let mut has_include = false
  for branch in branches {
    let leaves : Array[Leaf] = []
    let clause = context.render(branch, leaves)
    if !leaves.any(fn(l) { l.rule.field("stage") == text("abstract") }) {
      continue
    }
    if leaves.any(fn(l) { !l.available(context.deferred) }) {
      complete = false
      continue
    }
    let index = blocks.size()
    if index >= 50 {
      return missing()
    }
    let key = text("G" + (index + 1).to_string())
    let rule_ids = list([])
    let labels = list([])
    let quotes = list([])
    for leaf in leaves {
      ignore(rule_ids.append(leaf.rule.field("id")))
      ignore(labels.append(leaf.tag.field("labelZh")))
      ignore(quotes.append(leaf.rule.field("quote")))
      if leaf.rule.field("type") == text("include") {
        has_include = true
      }
    }
    let single_exclusion = leaves.length() == 1 &&
      leaves[0].rule.field("type") == text("exclude")
    let prefix = if single_exclusion {
      "命中排除条件 · "
    } else {
      "不符合必要条件 · "
    }
    ids.assign(key, rule_ids)
    clauses.assign(key, text(clause))
    reasons.assign(key, text(prefix) + labels.join(text(" / ")))
    groups.assign(key, list([num(index)]))
    ignore(blocks.append(object([("text", quotes.join(text("\n")))])))
  }
  if blocks.size() == 0 || encode_json(clauses).length() > 12000 {
    return missing()
  }
  object([
    ("clauses", clauses),
    ("reasons", reasons),
    ("ids", ids),
    ("groups", groups),
    ("required", keys(ids)),
    ("blocks", blocks),
    ("canKeep", flag(complete && has_include)),
  ])
}
