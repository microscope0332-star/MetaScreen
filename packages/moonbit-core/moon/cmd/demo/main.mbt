///|
fn main {
  let plan = @screen.protocol([
    {
      id: "size",
      direction: Require,
      stage: TitleAbstract,
      predicate: SampleAtLeast(10),
    },
    {
      id: "review",
      direction: Forbid,
      stage: TitleAbstract,
      predicate: DesignIs("review"),
    },
  ]) catch {
    _ => abort("Invalid protocol")
  }
  let lines = ["42 participants", "cohort"]
  let size : @screen.Observation = {
    criterion: "size",
    measurement: Participants(42),
    line: 0,
    quote: lines[0],
  }
  let design : @screen.Observation = {
    criterion: "review",
    measurement: StudyDesign("cohort"),
    line: 1,
    quote: lines[1],
  }
  println(plan.screen(lines, [size, design]).status)
  println(plan.screen(lines, [size]).status)
  let small : @screen.Observation = {
    criterion: "size",
    measurement: Participants(8),
    line: 0,
    quote: "8 participants",
  }
  println(plan.screen([small.quote], [small]).status)
}
