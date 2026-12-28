///|
#export_name("trialParagraph")
pub fn trial_paragraph(document : Wire) -> Wire {
  let blocks = document.field("blocks")
  if blocks.field("length") != num(1) ||
    blocks.at_index(0).field("heading").truth() {
    return empty()
  }
  let quote = blocks.at_index(0).field("text").trim()
  if !trial_clause(quote).truth() {
    return empty()
  }
  let id = text("trial_eligibility")
  return object([
    ("framework", text("PICOS")),
    ("tree", object([("atom", id)])),
    (
      "rules",
      list([
        object([
          ("id", id),
          ("p", num(0)),
          ("quote", quote),
          ("description", quote),
          ("type", text("include")),
          ("field", text("concept")),
          ("category", text("design")),
          ("mode", text("hybrid")),
          ("op", text("exists")),
          ("value", flag(true)),
          ("unit", text("")),
          ("stage", text("abstract")),
          ("required", flag(true)),
          ("en", text("Required trial eligibility condition contradicted")),
        ]),
      ]),
    ),
    (
      "questions",
      list([
        object([
          ("p", num(0)),
          (
            "text",
            text(
              "请核对全文，确认只纳入报告原始随机对照试验的人体研究。若需保留综述、方案、混合设计或其他例外，请关闭医学语义核验。",
            ),
          ),
        ]),
        object([
          ("p", num(0)),
          (
            "text",
            text(
              "人群、干预、比较和结局限制按原文保留。请确认年龄范围是否适用于所有受试者，是否存在其他可接受的人群或干预。",
            ),
          ),
        ]),
      ]),
    ),
  ])
}
