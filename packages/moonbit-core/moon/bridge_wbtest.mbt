///|
fn bridge_fixture() -> Compiled {
  prepare_screening(
    (
      #|{"ir":{"schemaVersion":2,"rules":[{"id":"size","type":"include","field":"count","stage":"abstract","mode":"deterministic","required":true,"op":"greater_or_equal","value":10,"unit":"participants","reasonCode":"min_size"}],"tags":[{"reasonCode":"min_size","relatedCriterionIds":["size"],"status":"enabled","priority":1}],"tree":{"atom":"size"}},"scopes":{"size":{"measure":"sample_size","subject":"study","population":"all","arm":"all"}},"caseReviewIds":[]}
    ),
  )
}

///|
fn bridge_record(
  n : Int32,
  source : String,
  quote : String,
  owner : String,
) -> String {
  let scope : Json = {
    "measure": "sample_size",
    "subject": "study",
    "population": "all",
    "arm": "all",
  }
  let input : Json = {
    "stage": "abstract",
    "evidenceInvalid": false,
    "facts": [
      {
        "criterionId": "size",
        "scope": scope,
        "field": "count",
        "status": "reported",
        "value": @json.to_json(n),
        "unit": "participants",
        "eligible": true,
        "evidenceIds": ["s1"],
      },
    ],
    "hybrid": {
      "recordId": "paper",
      "sources": { "abstract": @json.to_json(source) },
      "evidence": [
        {
          "criterionId": "size",
          "recordId": @json.to_json(owner),
          "id": "s1",
          "field": "abstract",
          "start": 0,
          "end": @json.to_json(quote.length()),
          "quote": @json.to_json(quote),
        },
      ],
      "reviews": [],
      "initial": true,
    },
  }
  input.stringify()
}

///|
test "reusing a compiled JSON protocol keeps records independent at the threshold" {
  let plan = bridge_fixture()
  assert_true(@json.parse(screening_diagnostics(plan)) is { "errors": [], .. })
  let small = "8 participants"
  let at_limit = "10 participants"
  let first = run_screening(plan, bridge_record(8, small, small, "paper"))
  assert_true(
    @json.parse(first)
    is {
      "ok": true,
      "issues": [],
      "decision": { "status": "EXCLUDE_SUGGESTED", "primaryReason": "size", .. },
      ..
    },
  )
  let missing = run_screening(
    plan,
    (
      #|{"stage":"abstract","evidenceInvalid":false,"facts":[]}
    ),
  )
  assert_true(
    @json.parse(missing)
    is { "ok": true, "decision": { "status": "REVIEW_REQUIRED", .. }, .. },
  )
  let last = run_screening(plan, bridge_record(10, at_limit, at_limit, "paper"))
  assert_true(
    @json.parse(last)
    is { "ok": true, "issues": [], "decision": { "status": "KEEP", .. }, .. },
  )
}

///|
test "mismatched quantity, source or record cannot support exclusion via JSON" {
  let plan = bridge_fixture()
  let cited = "8 participants"
  for
    record in [
      bridge_record(7, cited, cited, "paper"),
      bridge_record(8, "9 participants", cited, "paper"),
      bridge_record(8, cited, cited, "another-paper"),
    ] {
    let result = @json.parse(run_screening(plan, record))
    assert_true(
      result
      is { "ok": true, "decision": { "status": "REVIEW_REQUIRED", .. }, .. },
    )
    assert_false(result is { "issues": [], .. })
  }
}

///|
test "duplicate keys and unsupported stages fail before classification" {
  let plan = bridge_fixture()
  let duplicate =
    #|{"stage":"abstract","stage":"fulltext","evidenceInvalid":false,"facts":[]}
  let unknown =
    #|{"stage":"unknown","evidenceInvalid":false,"facts":[]}
  assert_true(
    @json.parse(run_screening(plan, duplicate))
    is { "ok": false, "errors": [{ "code": "invalid_input", .. }], .. },
  )
  assert_true(
    @json.parse(run_screening(plan, unknown))
    is {
      "ok": false,
      "errors": [{ "code": "invalid_evaluation_input", .. }],
      ..
    },
  )
}
