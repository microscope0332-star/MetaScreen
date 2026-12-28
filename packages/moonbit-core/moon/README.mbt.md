# MetaScreen · Evidence-based literature screening

Use the same three-valued rule engine as the [MetaScreen workbench](https://github.com/microscope0332-star/MetaScreen) from a MoonBit program. Compile a protocol once, then evaluate each study independently. The engine has no external dependencies, network requests, patient data, model keys or JavaScript host callbacks.

## Run the example

Version 0.1.1 is tested with moonc 1.0.0-rc3 on JavaScript, Wasm, Wasm GC and Linux native. This patch preserves the 0.1.0 public interface and adds regression tests for the JSON interface used by the desktop workbench.

Install with `moon add microscope0332-star/metascreen@0.1.1`. In a main package, add this import to `moon.pkg`.

```text
import {
  "microscope0332-star/metascreen" @screen,
}

pkgtype(kind: "executable")
```

Use the following program in `main.mbt`. The facts describe one cohort. A missing design stays unresolved. A sample below the minimum fails even when the design is unknown.

```text
fn main {
  let plan = @screen.protocol([
    {id:"size", direction:Require, stage:TitleAbstract, predicate:SampleAtLeast(10)},
    {id:"review", direction:Forbid, stage:TitleAbstract, predicate:DesignIs("review")},
  ]) catch { _ => abort("Invalid protocol") }
  let lines = ["We enrolled 42 participants.", "A cohort study."]
  let size : @screen.Observation = {criterion:"size",measurement:Participants(42),line:0,quote:lines[0]}
  let design : @screen.Observation = {criterion:"review",measurement:StudyDesign("cohort"),line:1,quote:lines[1]}
  println(plan.screen(lines, [size, design]).status)
  println(plan.screen(lines, [size]).status)
  let small : @screen.Observation = {criterion:"size",measurement:Participants(8),line:0,quote:"Eight participants."}
  println(plan.screen([small.quote], [small]).status)
}
```

Expected output from `moon run --target wasm-gc` or `moon run --target js`

```text
KEEP
REVIEW_REQUIRED
EXCLUDE_SUGGESTED
```

From a source checkout, enter `packages/moonbit-core/moon`, run `moon test --target wasm-gc` and `moon run cmd/demo --target wasm-gc`. The demo is also part of the package.

## Data contract

- `protocol` accepts 1–512 independent conditions. Identifiers are unique ASCII names starting with a letter. Each condition is required or forbidden. All active gates must pass to keep a study. A forbidden condition is negated before combining. Contradictory mandatory constraints fail compilation.
- Pass one record per `Program::screen` call. The first argument contains exact source cells, such as entries in an extraction table. The second links typed observations to their zero-based cell index and complete quote. Empty arrays mean there is no evidence. Use whole-cohort facts only. Keep the original units and spelling. This API does not infer a measurement from unrestricted prose.
- `SampleAtLeast(10)` uses `Participants(12)` and a cell like `12 participants`. `AgeWithinYears(0, 21)` accepts `AgeYears(5, 19)` with `5 to 19 years`. An overlapping age interval is unknown. `DesignIs("review")` expects a literal design label, case-sensitive. `TotalDoseAtLeastGy(12.0)` accepts `Grays(12.0)` or `Centigrays(1200.0)` with their matching source units.
- A missing fact is unknown. Contradictions, invalid evidence, stale quotes and mismatched units trigger review. The default stage is `TitleAbstract`. Pass `stage=FullText` with all relevant evidence to evaluate full-text gates. Retention at the first stage is provisional.
- Match `decision.verdict()` on `Keep`, `Exclude` or `Review`. `primaryReason` and `secondaryReasons` preserve rule identifiers in priority order. Per-rule `evaluations` carry truth, reason and evidence identifiers. Each `line_N` identifies the corresponding source cell.
- For arbitrary AND, OR and NOT trees, use `compile` with a schema-v2 `CriteriaIR` and scoped observations through `decide`. This low-level API expects the caller to verify evidence and pass the validation flag. The desktop JSON adapter shares the same compiler and decision path.

## Scope and license

The module implements deterministic eligibility and bibliographic matching. The desktop application supplies file import, free-text interpretation, interactive review and optional model integration. Validate rules and inspect exclusions before use in a systematic review.

Apache-2.0 · Copyright 2026 MetaScreen contributors.
