///|
fn main {
  let results : @screen.DecisionCounts = { keep: 1, exclude: 6, review: 3, }
  let online : @screen.DecisionCounts = { keep: 1, exclude: 4, review: 2, }
  let audit = @screen.workload(10, 0, results, online).unwrap()
  println(audit.completed)
  println(audit.live)
  println(audit.live_decisions.review)
}
