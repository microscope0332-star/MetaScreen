-- Phase 05 job rows stay intact. Only jobs with a batch_settings row can be dispatched.
CREATE VIEW schema_migrations AS SELECT name,digest FROM migrations;
CREATE VIEW source_documents AS SELECT d.*,s.original,s.blocks FROM criteria_documents d
  LEFT JOIN criteria_sources s ON d.id=s.document_id;
CREATE VIEW criteria_rules AS SELECT v.id criteria_version_id,r.value->>'id' criterion_id,r.value payload
  FROM criteria_versions v,json_each(v.payload,'$.ir.rules') r;
CREATE VIEW reason_labels AS SELECT v.id criteria_version_id,t.value->>'reasonCode' reason_code,t.value payload
  FROM criteria_versions v,json_each(v.payload,'$.ir.tags') t;
CREATE VIEW import_batches AS SELECT * FROM literature_imports;
CREATE VIEW record_sources AS SELECT r.project_id,r.id source_id,coalesce(l.primary_id,r.id) record_id,
  r.batch_id,r.ordinal,r.external_id,r.payload->>'recordHash' record_hash FROM literature_records r
  LEFT JOIN literature_links l ON l.source_id=r.id AND l.project_id=r.project_id;
CREATE VIEW duplicate_groups AS SELECT * FROM literature_events;
CREATE UNIQUE INDEX job_project ON screening_jobs(project_id,id);
CREATE INDEX job_version ON screening_jobs(criteria_version_id);
CREATE INDEX job_status ON screening_jobs(status);
CREATE UNIQUE INDEX one_result_per_item ON screening_decisions(job_id,record_id);
CREATE INDEX decision_version ON screening_decisions(criteria_version_id);
CREATE INDEX decision_evidence ON evidence_spans(decision_id);
CREATE INDEX decision_reviews ON human_reviews(decision_id);
ALTER TABLE human_reviews ADD COLUMN reviewer TEXT;
CREATE TABLE batch_settings (
  job_id TEXT PRIMARY KEY, project_id TEXT NOT NULL, request_id TEXT NOT NULL, request_hash TEXT NOT NULL,
  config TEXT NOT NULL CHECK(json_valid(config)), profile TEXT NOT NULL CHECK(json_valid(profile)),
  call_limit INTEGER NOT NULL CHECK(call_limit>=0), token_limit INTEGER NOT NULL CHECK(token_limit>=0),
  calls INTEGER NOT NULL DEFAULT 0, charged INTEGER NOT NULL DEFAULT 0,
  next_send INTEGER NOT NULL DEFAULT 0, reason TEXT, active_since INTEGER, elapsed INTEGER NOT NULL DEFAULT 0,
  UNIQUE(project_id,request_id), UNIQUE(project_id,job_id),
  FOREIGN KEY(project_id,job_id) REFERENCES screening_jobs(project_id,id)
) STRICT;
CREATE TABLE screening_job_items (
  id INTEGER PRIMARY KEY, project_id TEXT NOT NULL, job_id TEXT NOT NULL, record_id TEXT NOT NULL,
  content_hash TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'QUEUED'
    CHECK(status IN ('QUEUED','RUNNING','SUCCEEDED','FAILED','CANCELLED')),
  attempts INTEGER NOT NULL DEFAULT 0, retries INTEGER NOT NULL DEFAULT 0,
  available INTEGER NOT NULL DEFAULT 0, lease TEXT, expires INTEGER, last_error TEXT,
  decision_id TEXT UNIQUE REFERENCES screening_decisions(id), cache_hit TEXT, deterministic INTEGER,
  CHECK((status='RUNNING')=(lease IS NOT NULL) AND (lease IS NULL)=(expires IS NULL)),
  CHECK((status='SUCCEEDED')=(decision_id IS NOT NULL)),
  UNIQUE(job_id,record_id),
  FOREIGN KEY(project_id,job_id) REFERENCES batch_settings(project_id,job_id),
  FOREIGN KEY(project_id,record_id) REFERENCES literature_records(project_id,id)
) STRICT;
CREATE INDEX queue_ready ON screening_job_items(job_id,status,available,id);
CREATE INDEX queue_leases ON screening_job_items(expires) WHERE status='RUNNING';
CREATE TABLE screening_attempts (
  id TEXT PRIMARY KEY, item_id INTEGER NOT NULL REFERENCES screening_job_items(id), ordinal INTEGER NOT NULL,
  started INTEGER NOT NULL, ended INTEGER, outcome TEXT NOT NULL, UNIQUE(item_id,ordinal)
) STRICT;
CREATE TABLE model_calls (
  attempt_id TEXT PRIMARY KEY REFERENCES screening_attempts(id), job_id TEXT NOT NULL REFERENCES batch_settings(job_id),
  sent INTEGER NOT NULL, ended INTEGER, status TEXT NOT NULL, reserved INTEGER NOT NULL,
  input INTEGER, output INTEGER, reported_model TEXT, facts TEXT CHECK(json_valid(facts)),
  CHECK((input IS NULL)=(output IS NULL))
) STRICT;
CREATE INDEX calls_job ON model_calls(job_id);
CREATE TABLE criterion_evaluations (
  decision_id TEXT NOT NULL REFERENCES screening_decisions(id), criterion_id TEXT NOT NULL,
  truth TEXT NOT NULL CHECK(truth IN ('TRUE','FALSE','UNKNOWN')), reason TEXT NOT NULL,
  evidence_ids TEXT NOT NULL CHECK(json_valid(evidence_ids)), PRIMARY KEY(decision_id,criterion_id)
) STRICT;
INSERT INTO criterion_evaluations
  SELECT d.id,e.value->>'criterionId',e.value->>'truth',e.value->>'reason',e.value->'evidenceIds'
  FROM screening_decisions d,json_each(d.snapshot,'$.decision.evaluations') e;
CREATE TRIGGER evaluations AFTER INSERT ON screening_decisions WHEN NEW.snapshot IS NOT NULL BEGIN
  INSERT INTO criterion_evaluations
    SELECT NEW.id,value->>'criterionId',value->>'truth',value->>'reason',value->'evidenceIds'
    FROM json_each(NEW.snapshot,'$.decision.evaluations');
END;
CREATE TABLE screening_cache (
  project_id TEXT NOT NULL REFERENCES projects(id), kind TEXT NOT NULL CHECK(kind IN ('facts','decision')),
  key TEXT NOT NULL, source TEXT NOT NULL REFERENCES screening_decisions(id), checksum TEXT NOT NULL,
  PRIMARY KEY(project_id,kind,key)
) STRICT;
CREATE TABLE audit_logs (
  id INTEGER PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id), job_id TEXT,
  at INTEGER NOT NULL, event TEXT NOT NULL, details TEXT NOT NULL CHECK(json_valid(details)),
  FOREIGN KEY(project_id,job_id) REFERENCES screening_jobs(project_id,id)
) STRICT;
CREATE INDEX audit_project ON audit_logs(project_id,id);
CREATE INDEX audit_job ON audit_logs(job_id,id);
CREATE TABLE external_sync_logs (
  id INTEGER PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id), record_id TEXT,
  system TEXT NOT NULL, operation TEXT NOT NULL, external_id TEXT, status TEXT NOT NULL, at INTEGER NOT NULL,
  FOREIGN KEY(project_id,record_id) REFERENCES literature_records(project_id,id)
) STRICT;
CREATE VIEW effective_decisions AS
  SELECT d.id,d.job_id,j.project_id,d.record_id,d.criteria_version_id,v.document_id,v.version,
    d.snapshot->>'$.decision.status' machine_status,h.id review_id,
    CASE h.truth WHEN 'TRUE' THEN 'KEEP' WHEN 'FALSE' THEN 'EXCLUDE_SUGGESTED'
      WHEN 'UNKNOWN' THEN 'REVIEW_REQUIRED' ELSE d.snapshot->>'$.decision.status' END effective_status,
    EXISTS(SELECT 1 FROM criteria_versions newer WHERE newer.document_id=v.document_id
      AND newer.version>v.version AND newer.payload->>'status'='locked') needs_reevaluation
  FROM screening_decisions d JOIN screening_jobs j ON j.id=d.job_id
  JOIN criteria_versions v ON v.id=d.criteria_version_id
  LEFT JOIN human_reviews h ON h.rowid=(SELECT rowid FROM human_reviews WHERE decision_id=d.id ORDER BY rowid DESC LIMIT 1);
CREATE TRIGGER decision_scope BEFORE INSERT ON screening_decisions BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM screening_jobs j JOIN literature_records r ON j.project_id=r.project_id
    JOIN criteria_versions v ON j.criteria_version_id=v.id JOIN criteria_documents c ON c.id=v.document_id
    WHERE j.id=NEW.job_id AND r.id=NEW.record_id AND v.id=NEW.criteria_version_id AND c.project_id=j.project_id)
    THEN RAISE(ABORT,'decision_scope') END;
END;
CREATE TRIGGER item_result BEFORE UPDATE OF decision_id ON screening_job_items WHEN NEW.decision_id IS NOT NULL BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM screening_decisions d WHERE d.job_id=NEW.job_id
    AND d.record_id=NEW.record_id AND d.id=NEW.decision_id) THEN RAISE(ABORT,'item_scope') END;
END;
CREATE TRIGGER protect_screening_decisions_UPDATE BEFORE UPDATE ON screening_decisions BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_screening_decisions_DELETE BEFORE DELETE ON screening_decisions BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_human_reviews_UPDATE BEFORE UPDATE ON human_reviews BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_human_reviews_DELETE BEFORE DELETE ON human_reviews BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_criteria_versions_UPDATE BEFORE UPDATE ON criteria_versions BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_criteria_versions_DELETE BEFORE DELETE ON criteria_versions BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_literature_records_UPDATE BEFORE UPDATE ON literature_records BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_literature_records_DELETE BEFORE DELETE ON literature_records BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_audit_logs_UPDATE BEFORE UPDATE ON audit_logs BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_audit_logs_DELETE BEFORE DELETE ON audit_logs BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_evidence_spans_UPDATE BEFORE UPDATE ON evidence_spans BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_evidence_spans_DELETE BEFORE DELETE ON evidence_spans BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_criterion_evaluations_UPDATE BEFORE UPDATE ON criterion_evaluations BEGIN SELECT RAISE(ABORT,'append_only'); END;
CREATE TRIGGER protect_criterion_evaluations_DELETE BEFORE DELETE ON criterion_evaluations BEGIN SELECT RAISE(ABORT,'append_only'); END;
