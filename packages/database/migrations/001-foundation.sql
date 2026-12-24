CREATE TABLE projects (
  id TEXT PRIMARY KEY, name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 160),
  created_at TEXT NOT NULL
) STRICT;
CREATE TABLE criteria_documents (
  id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id), filename TEXT NOT NULL,
  sha256 TEXT NOT NULL, created_at TEXT NOT NULL
) STRICT;
CREATE TABLE criteria_versions (
  id TEXT PRIMARY KEY, document_id TEXT NOT NULL REFERENCES criteria_documents(id),
  version INTEGER NOT NULL CHECK(version >= 1), payload TEXT NOT NULL CHECK(json_valid(payload)),
  UNIQUE(document_id, version)
) STRICT;
CREATE TABLE literature_records (
  id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id), external_id TEXT,
  title TEXT NOT NULL, abstract TEXT, payload TEXT NOT NULL CHECK(json_valid(payload))
) STRICT;
CREATE TABLE screening_jobs (
  id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id),
  criteria_version_id TEXT NOT NULL REFERENCES criteria_versions(id), status TEXT NOT NULL, created_at TEXT NOT NULL
) STRICT;
CREATE TABLE screening_decisions (
  id TEXT PRIMARY KEY, job_id TEXT NOT NULL REFERENCES screening_jobs(id),
  record_id TEXT NOT NULL REFERENCES literature_records(id),
  criteria_version_id TEXT NOT NULL REFERENCES criteria_versions(id),
  truth TEXT NOT NULL CHECK(truth IN ('TRUE','FALSE','UNKNOWN')), created_at TEXT NOT NULL
) STRICT;
CREATE TABLE evidence_spans (
  id TEXT PRIMARY KEY, decision_id TEXT NOT NULL REFERENCES screening_decisions(id), field TEXT NOT NULL,
  start INTEGER NOT NULL CHECK(start>=0), end INTEGER NOT NULL CHECK(end>start), quote TEXT NOT NULL
) STRICT;
CREATE TABLE human_reviews (
  id TEXT PRIMARY KEY, decision_id TEXT NOT NULL REFERENCES screening_decisions(id),
  truth TEXT NOT NULL CHECK(truth IN ('TRUE','FALSE','UNKNOWN')), reason TEXT NOT NULL, created_at TEXT NOT NULL
) STRICT;
-- Each save of the embedded Phase 01 demonstration appends a complete recoverable revision.
CREATE TABLE review_revisions (
  dataset TEXT NOT NULL, revision INTEGER NOT NULL, rule_version TEXT NOT NULL,
  state TEXT NOT NULL CHECK(json_valid(state)), PRIMARY KEY(dataset,revision)
) STRICT;

