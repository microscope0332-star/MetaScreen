// Public reply contract. Evidence line numbers are one-based. Never round,
// coerce a string to a number or reinterpret zero as a title citation.

///|
priv enum Vote {
  Supports(Int32)
  Against(Int32)
  Unknown
}

///|
priv enum ReplyIssue {
  Shape
  Line
  Conflict
}

///|
fn vote(line : Int32) -> Vote {
  if line < 0 {
    Against(-line)
  } else if line > 0 {
    Supports(line)
  } else {
    Unknown
  }
}

///|
fn disagree(a : Vote, b : Vote) -> Bool {
  match (a, b) {
    (Supports(_), Against(_)) | (Against(_), Supports(_)) => true
    _ => false
  }
}

///|
extern "js" fn Wire::plain_record(self : Wire) -> Bool =
  #| x => x !== null && typeof x === "object" && !Array.isArray(x)

///|
extern "js" fn Wire::owns(self : Wire, key : Wire) -> Bool =
  #| (x,k) => Object.hasOwn(x,k)

///|
extern "js" fn Wire::as_int(self : Wire) -> Int32 =
  #| n => n

///|
extern "js" fn Wire::as_string(self : Wire) -> String =
  #| s => s

///|
fn Wire::size(self : Wire) -> Int32 {
  self.field("length").as_int()
}

// The range check happens in JS number precision, before conversion to Int.

///|
fn in_range(raw : Wire, low : Int32, high : Int32) -> Bool {
  safe_integer(raw) && raw.gte(num(low)) && raw.lte(num(high))
}

///|
fn check_reply(
  answer : Wire,
  fields : FixedArray[Wire],
  limit : Int32,
  labels : Bool,
) -> ReplyIssue? {
  guard answer.plain_record() else { return Some(Shape) }
  let expected = fields.length() + (if labels { 1 } else { 0 })
  if keys(answer).size() != expected || fields.any(fn(k) { !answer.owns(k) }) {
    return Some(Shape)
  }
  if labels &&
    (!answer.owns(text("eligible")) || !is_array(answer.field("eligible"))) {
    return Some(Shape)
  }
  let minimum = if labels { 0 } else { -limit }
  for field in fields {
    if !in_range(answer.item(field), minimum, limit) {
      return Some(Line)
    }
  }
  if labels {
    let evidence = answer.field("eligible")
    if evidence.size() > 0 {
      if evidence.size() != fields.length() ||
        fields.any(fn(k) { answer.item(k) != num(0) }) ||
        evidence.items().any(fn(line) { !in_range(line, 1, limit) }) {
        return Some(Conflict)
      }
    }
  }
  None
}

///|
#export_name("replyIssue")
pub fn reply_issue(
  answer : Wire,
  fields : Wire,
  limit : Int32,
  labels : Bool,
) -> Wire {
  match check_reply(answer, fields.items(), limit, labels) {
    Some(Shape) => text("initial_shape")
    Some(Line) => text("initial_line")
    Some(Conflict) => text("initial_conflict")
    None => empty()
  }
}

// Preserve the protocol's field order, including its project-specific minimum.
// This decoder runs only after validating the entire response.

///|
#export_name("decodeLabels")
pub fn decode_labels(answer : Wire, fields : Wire, labels : Wire) -> Wire {
  let result = new_object()
  let positive = answer.field("eligible")
  for i, key in fields.items() {
    let line = if positive.size() == 0 {
      let n = answer.item(labels.item(key)).as_int()
      if n == 0 {
        0
      } else {
        -n
      }
    } else {
      positive.at_index(i).as_int()
    }
    result.assign(key, num(line))
  }
  result
}
