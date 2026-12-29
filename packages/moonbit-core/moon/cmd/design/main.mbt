///|
fn main {
  let trials = @screen.design_gate() catch { _ => abort("bad design") }
  let broad = @screen.design_gate(cohorts=true) catch {
    _ => abort("bad design")
  }
  let paper = "Sleep in a retrospective cohort"
  println(trials.assess(paper, "").status)
  println(broad.assess(paper, "").status)
  println(broad.assess("Sleep", "").status)
}
