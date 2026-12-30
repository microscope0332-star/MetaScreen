# MetaScreen · Evidence-based literature screening

Use the same three-valued rule engine as the [MetaScreen workbench](https://github.com/microscope0332-star/MetaScreen) from a MoonBit program. Compile a protocol once, then evaluate each study independently. The engine has no external dependencies, network requests, patient data, model keys or JavaScript host callbacks.

## Run the example

Version 0.4.0 adds live workload and paired recall audits and retains the 0.3.0 APIs. The CI matrix uses moonc 1.0.0-rc3 with JavaScript, Wasm, Wasm GC and native builds on Linux and macOS.

Install with `moon add microscope0332-star/metascreen@0.4.0`. In a main package, add this import to `moon.pkg`.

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

## Finding duplicate reports

Use the same normalization conventions for every data source. Supply the normalized title, complete author key, lead author, year, journal, DOI and PMID. An unknown year is zero and missing identifiers are empty strings. Pass the actual conference flag, follow-up marker and any known identifier conflict. No study is removed by this operation.

```text
fn main {
  let first : @screen.CitationKey = {
    title: "longitudinalstudy", authors: "lee|chen", lead: "lee", year: 2024,
    journal: "example", doi: "10.0000/example", pmid: "",
    conflict: false, conference: false, followup: "",
  }
  let second = { ..first, conference: true }
  let groups = @screen.duplicate_candidates([first, second])
  println(groups[0].kind)
}
```

Run `moon run cmd/duplicates --target wasm-gc` in the module directory. The example returns `RELATED_REPORT` for input positions 0 and 1. Rows with conflicting identifiers take priority over shared identifiers. The engine considers exact DOI, PMID and title groups before comparing up to eight subsequent titles in each author or journal/year block. A similarity score, when present, ranges from 0 to 1000. Confirm each candidate before merging records. Never assume that overlapping candidate groups identify the same study.

## Try a design screen without a model

Run `moon run cmd/design --target wasm-gc` from the module directory. To embed the same exercise, use the import above.

```text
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
```

The same title returns `EXCLUDE_SUGGESTED` then `KEEP` as the allowed designs change. The last result is `REVIEW_REQUIRED`. The optional `qualitative=true` flag is independent of `cohorts=true`. This English-language exercise recognizes a small set of design declarations in title suffixes and abstract openings. It does not check other eligibility requirements. Plans, conflicting declarations, missing evidence and oversized inputs require review. For each declaration, slice the original field at the half-open UTF-16 range `[start, end)` and compare it to `quote`.

## Compare triage with final reference labels

`triage_audit` pools matrices by record count. Each matrix has reference-excluded then reference-included rows. The columns are kept, suggested for exclusion and awaiting review. The caller must avoid duplicate records across matrices.

```text
let audit = @screen.triage_audit([[[0, 2, 6], [1, 0, 1]]]).unwrap()
println(audit.positive_pending) // 1
println(audit.pending) // 7
```

A malformed matrix, negative count or overflow returns `None`. The methods `miss_rate()` and `review_rate()` return fractions, or `None` if the relevant denominator is zero. An included study awaiting review is still unresolved. See the [public benchmark](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.22/docs/PERFORMANCE.md) for denominators and limitations.

## Monitor online screening

Run `moon run cmd/online --target wasm-gc`. This self-contained example needs no account.

```text
fn main {
  let results : @screen.DecisionCounts = { keep: 1, exclude: 6, review: 3, }
  let online : @screen.DecisionCounts = { keep: 1, exclude: 4, review: 2, }
  let audit = @screen.workload(10, 0, results, online).unwrap()
  println(audit.completed)
  println(audit.live)
  println(audit.live_decisions.review)
}
```

Output is 10 completed records, 7 with a validated response in this run, and 2 of those awaiting review. Count one decision per record. The second set must be a subset of the first in every category. A cache hit is never a new request. `workload` rejects impossible counts. A zero denominator returns `None`. A failed item contributes to unresolved workload, not to the decision denominator.

## Compare versions

`compare_triage` takes an array of `PairedDecision` values aligned by publication. Each contains a Boolean `included` reference and the `before` and `after` actions. Each action is `Advance`, `SuggestExclusion` or `NeedsReview`. An included reference moving into exclusion increments `newly_missed`, even if a different one was rescued. Retention includes referrals. Automatic recall counts only advances.

The string bridge `compare_triage_codes` accepts three aligned strings. Use 0 or 1 for the reference and K, E or R for each action. Mismatched lengths and unsupported actions yield the JSON literal null. Align records before using this interface. Never pass reference answers to a screening provider.

## Reference metrics

Use `audit.metrics()` on a validated `TriageAudit`. Every defined rate carries its numerator, denominator, observed fraction and a descriptive 95% Wilson interval. An undefined rate stays absent. The interval assumes independent observations and does not adjust for clustering within reviews.

- Retention counts positive references advanced or referred for human review. Automatic recall only counts those advanced.
- False omission uses all suggested exclusions as its denominator. A positive reference in that set is a miss even if another study was rescued.
- `audit.without(subset)` subtracts the six cells independently. For example, subtract the title-only matrix to obtain results for records with abstracts. It returns `None` for an impossible subset.
