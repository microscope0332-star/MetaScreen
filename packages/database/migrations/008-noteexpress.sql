CREATE TABLE ne_links (
  project_id TEXT NOT NULL, record_id TEXT NOT NULL, library_id TEXT NOT NULL,
  library_key TEXT NOT NULL, external_record_id TEXT NOT NULL, content_hash TEXT NOT NULL,
  PRIMARY KEY(project_id,library_id,external_record_id), UNIQUE(project_id,record_id),
  FOREIGN KEY(project_id,record_id) REFERENCES literature_records(project_id,id)
) STRICT;
CREATE TABLE ne_snapshots (
  id INTEGER PRIMARY KEY, project_id TEXT NOT NULL, record_id TEXT NOT NULL,
  category_id INTEGER NOT NULL, raw TEXT NOT NULL CHECK(json_valid(raw)), at INTEGER NOT NULL,
  FOREIGN KEY(project_id,record_id) REFERENCES ne_links(project_id,record_id)
) STRICT;
CREATE INDEX ne_history ON ne_snapshots(project_id,record_id,id);
CREATE TABLE ne_jobs (
  sync_job_id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id),
  library_id TEXT NOT NULL, library_key TEXT NOT NULL, operation TEXT NOT NULL,
  source_job TEXT REFERENCES ne_jobs(sync_job_id), created_at INTEGER NOT NULL,
  UNIQUE(project_id,sync_job_id)
) STRICT;
CREATE TABLE ne_items (
  project_id TEXT NOT NULL, sync_job_id TEXT NOT NULL, record_id TEXT NOT NULL,
  external_record_id TEXT, plan TEXT NOT NULL CHECK(json_valid(plan)), status TEXT NOT NULL,
  PRIMARY KEY(sync_job_id,record_id),
  FOREIGN KEY(project_id,sync_job_id) REFERENCES ne_jobs(project_id,sync_job_id),
  FOREIGN KEY(project_id,record_id) REFERENCES literature_records(project_id,id)
) STRICT;
ALTER TABLE external_sync_logs ADD COLUMN sync_job_id TEXT REFERENCES ne_jobs(sync_job_id);
ALTER TABLE external_sync_logs ADD COLUMN expected_changes TEXT;
ALTER TABLE external_sync_logs ADD COLUMN actual_changes TEXT;
ALTER TABLE external_sync_logs ADD COLUMN before_state TEXT;
ALTER TABLE external_sync_logs ADD COLUMN after_state TEXT;
ALTER TABLE external_sync_logs ADD COLUMN error_reason TEXT;
CREATE INDEX ne_record_log ON external_sync_logs(project_id,record_id,id);
CREATE INDEX ne_job_log ON external_sync_logs(sync_job_id,record_id,id);
