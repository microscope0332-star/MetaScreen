///|
/// A deliberately narrow, stand-alone design screen. These are design
/// declarations, not a prediction that a study meets a full protocol.
#derive(Eq, Debug)
pub(all) enum StudyDesign {
  Randomized
  Retrospective
  Synthesis
  Qualitative
  CaseReport
}

///|
pub fn StudyDesign::code(self : StudyDesign) -> String {
  match self {
    Randomized => "randomized"
    Retrospective => "retrospective"
    Synthesis => "synthesis"
    Qualitative => "qualitative"
    CaseReport => "case_report"
  }
}

///|
/// Exact substring offsets use UTF-16 code units, including on native targets.
#derive(ToJson)
pub(all) struct DesignCitation {
  field : String
  start : Int32
  end : Int32
  quote : String
  design : String
}

///|
#derive(ToJson)
pub(all) struct DesignResult {
  status : String
  reason : String
  evidence : Array[DesignCitation]
}

///|
/// The caller explicitly opts into this gate. It is never installed as a
/// default rule in a review project.
pub struct DesignGate {
  program : Program
}

///|
/// Allow randomized trials and optionally two other primary study types.
/// Synthesis papers and case reports are outside both protocol variants.
pub fn design_gate(
  cohorts~ : Bool = false,
  qualitative~ : Bool = false,
) -> DesignGate raise CompileError {
  let blocked = [Synthesis, CaseReport]
  if !cohorts {
    blocked.push(Retrospective)
  }
  if !qualitative {
    blocked.push(Qualitative)
  }
  let conditions : Array[Condition] = blocked.map(fn(kind) {
    {
      id: kind.code(),
      direction: Forbid,
      stage: TitleAbstract,
      predicate: DesignIs(kind.code()),
    }
  })
  { program: protocol(conditions), }
}

///|
// Fold ASCII only: lowercasing arbitrary Unicode can change string length and
// invalidate source offsets. Always take the final quote from the input.
fn ascii_fold(source : String) -> String {
  let out = StringBuilder()
  for ch in source {
    if ch >= 'A' && ch <= 'Z' {
      out.write_char((ch.to_int() + 32).unsafe_to_char())
    } else {
      out.write_char(ch)
    }
  }
  out.to_string()
}

///|
let title_designs : Array[(String, StudyDesign)] = [
  ("randomized controlled trial", Randomized),
  ("randomised controlled trial", Randomized),
  ("randomized clinical trial", Randomized),
  ("randomised clinical trial", Randomized),
  ("retrospective cohort", Retrospective),
  ("retrospective cohort study", Retrospective),
  ("systematic review", Synthesis),
  ("meta-analysis", Synthesis),
  ("systematic review and meta-analysis", Synthesis),
  ("systematic review and meta-analyses", Synthesis),
  ("qualitative study", Qualitative),
  ("case report", CaseReport),
]

///|
let abstract_designs : Array[(String, StudyDesign)] = [
  ("we randomly assigned ", Randomized),
  ("we randomly allocated ", Randomized),
  ("we conducted a randomized controlled trial", Randomized),
  ("we conducted a randomised controlled trial", Randomized),
  ("we conducted a retrospective cohort study", Retrospective),
  ("we conducted a systematic review", Synthesis),
  ("we performed a systematic review", Synthesis),
  ("we conducted a qualitative study", Qualitative),
  ("we report a case of ", CaseReport),
]

///|
fn identify_declaration(
  original : String,
  folded : String,
  title : Bool,
) -> (StudyDesign, DesignCitation)? {
  let cell = folded.trim().to_owned()
  if cell.is_empty() {
    return None
  }
  let offset = folded[:].find(cell[:]).unwrap_or(0)
  let field = if title { "title" } else { "abstract" }
  fn source(
    kind : StudyDesign,
    start : Int32,
    finish : Int32,
  ) -> (StudyDesign, DesignCitation)? {
    let start = start + offset
    let end = finish + offset
    let quote = original[start:end].to_owned()
    Some((kind, { field, start, end, quote, design: kind.code(), }))
  }
  if title {
    let headline = cell
      .strip_suffix(".")
      .map(fn(v) { v.to_owned() })
      .unwrap_or(cell)
    for pair in title_designs {
      let (phrase, kind) = pair
      if headline == phrase {
        return source(kind, 0, headline.length())
      }
      if kind == Retrospective && headline.has_suffix((" in a " + phrase)[:]) {
        return source(
          kind,
          headline.length() - phrase.length(),
          headline.length(),
        )
      }
      for intro in [": a ", ": an ", ": ", " - a ", " — a ", " – a "] {
        if headline.has_suffix((intro + phrase)[:]) {
          return source(
            kind,
            headline.length() - phrase.length(),
            headline.length(),
          )
        }
      }
    }
  } else {
    for prefix in ["", "methods: ", "methods. ", "design: "] {
      for pair in abstract_designs {
        let (phrase, kind) = pair
        let stem = prefix + phrase
        if cell.has_prefix(stem[:]) &&
          (
            phrase.has_suffix(" ") ||
            cell.length() == stem.length() ||
            [" ", ",", "."].contains(
              cell[stem.length():stem.length() + 1].to_owned(),
            )
          ) {
          return source(
            kind,
            prefix.length(),
            prefix.length() + phrase.trim().length(),
          )
        }
      }
    }
  }
  None
}

///|
/// Require an explicit declaration at the end of a title or the start of
/// the abstract. Unknown, mixed and conflicting designs stay reviewable.
pub fn DesignGate::assess(
  self : DesignGate,
  title : String,
  summary : String,
) -> DesignResult {
  let evidence : Array[DesignCitation] = []
  fn defer_result(reason : String) -> DesignResult {
    { status: Review.code(), reason, evidence, }
  }
  if title.length() > 2000 || summary.length() > 30000 {
    return defer_result("length_limit")
  }
  let heading = ascii_fold(title)
  let body = ascii_fold(summary)
  let mut design = None
  for
    entry in [
      identify_declaration(title, heading, true),
      identify_declaration(summary, body, false),
    ] {
    if entry is Some((kind, citation)) {
      evidence.push(citation)
      if design is Some(prior) && prior != kind {
        return defer_result("conflict")
      }
      design = Some(kind)
    }
  }
  guard design is Some(kind) else { return defer_result("unreported") }
  for
    marker in [
      "protocol", "secondary analysis", "secondary report", "mixed method", "post hoc",
      "post-hoc", "retraction", "erratum", "subgroup analysis", "trial registration only",
      "pilot protocol", "study plan", "we will conduct", "not a randomized", "not a randomised",
    ] {
    if heading.contains(marker[:]) || body.contains(marker[:]) {
      return defer_result("qualification")
    }
  }
  // A quoted trial report or a secondary publication can carry two
  // descriptions. A single declaration cannot resolve such a conflict.
  for pair in title_designs {
    if pair.1 != kind &&
      (heading.contains(pair.0[:]) || body.contains(pair.0[:])) {
      return defer_result("conflict")
    }
  }
  let code = kind.code()
  let measurements : Array[Observation] = self.program.rules.map(fn(rule) {
    {
      criterion: rule.id,
      measurement: StudyDesign(code),
      line: 0,
      quote: code,
    }
  })
  let decision = self.program.screen([code], measurements)
  { status: decision.status, reason: code, evidence, }
}

///|
#export_name("createDesignGate")
pub fn create_design_gate(cohorts : Bool, qualitative : Bool) -> DesignGate {
  design_gate(cohorts~, qualitative~) catch {
    _ => abort("Invalid built-in design protocol")
  }
}

///|
#export_name("screenDesign")
pub fn screen_design(
  gate : DesignGate,
  title : String,
  summary : String,
) -> String {
  @json.to_json(gate.assess(title, summary)).stringify()
}
