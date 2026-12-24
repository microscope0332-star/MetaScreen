-- Bound foreign key checks and lookup of prior decisions to the relevant row(s).
CREATE INDEX cache_source ON screening_cache(source);
CREATE INDEX decision_record ON screening_decisions(record_id);
CREATE INDEX calls_active ON model_calls(job_id,status);
CREATE INDEX items_record ON screening_job_items(project_id,record_id);
CREATE INDEX logs_job_project ON audit_logs(project_id,job_id);
CREATE INDEX batch_item_attempt ON screening_attempts(item_id,ended);
