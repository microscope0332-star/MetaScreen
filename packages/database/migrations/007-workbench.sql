ALTER TABLE projects ADD COLUMN topic TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1));
ALTER TABLE human_reviews ADD COLUMN action TEXT CHECK(action IN ('keep','exclude','fulltext','check','undo'));
ALTER TABLE human_reviews ADD COLUMN primary_code TEXT;
ALTER TABLE human_reviews ADD COLUMN secondary TEXT NOT NULL DEFAULT '[]' CHECK(json_valid(secondary));

ALTER TABLE projects ADD COLUMN input_rate REAL CHECK(input_rate>=0);
ALTER TABLE projects ADD COLUMN output_rate REAL CHECK(output_rate>=0);

-- Preserve cancelled review revisions. The effective status falls back to the original decision.
DROP VIEW effective_decisions;
CREATE VIEW effective_decisions AS
  SELECT d.id,d.job_id,j.project_id,d.record_id,d.criteria_version_id,v.document_id,v.version,
    d.snapshot->>'$.decision.status' machine_status,h.id review_id,
    CASE WHEN h.action='undo' THEN d.snapshot->>'$.decision.status'
      WHEN h.truth='TRUE' THEN 'KEEP' WHEN h.truth='FALSE' THEN 'EXCLUDE_SUGGESTED'
      WHEN h.truth='UNKNOWN' THEN 'REVIEW_REQUIRED' ELSE d.snapshot->>'$.decision.status' END effective_status,
    EXISTS(SELECT 1 FROM criteria_versions newer WHERE newer.document_id=v.document_id
      AND newer.version>v.version AND newer.payload->>'status'='locked') needs_reevaluation
  FROM screening_decisions d JOIN screening_jobs j ON j.id=d.job_id
  JOIN criteria_versions v ON v.id=d.criteria_version_id
  LEFT JOIN human_reviews h ON h.rowid=(SELECT rowid FROM human_reviews WHERE decision_id=d.id ORDER BY rowid DESC LIMIT 1);

-- Keep list queries off the (potentially large) immutable evidence snapshots.
CREATE TABLE decision_summary (
  id TEXT PRIMARY KEY REFERENCES screening_decisions(id), machine TEXT, main TEXT, extra TEXT
) STRICT;
INSERT INTO decision_summary SELECT id,snapshot->>'$.decision.status',snapshot->>'$.decision.primaryReason.reasonCode',
  snapshot->'$.decision.secondaryReasons' FROM screening_decisions WHERE snapshot IS NOT NULL;
CREATE TRIGGER summarize AFTER INSERT ON screening_decisions WHEN NEW.snapshot IS NOT NULL BEGIN
  INSERT INTO decision_summary VALUES(NEW.id,NEW.snapshot->>'$.decision.status',NEW.snapshot->>'$.decision.primaryReason.reasonCode',
    NEW.snapshot->'$.decision.secondaryReasons');
END;
CREATE VIEW work_records AS
 SELECT r.rowid seq,r.id,r.project_id,r.title,r.batch_id,r.abstract IS NULL missing,
  d.id run,d.criteria_version_id vid,s.machine,s.main,s.extra,h.id revision,
  coalesce(h.action,CASE h.truth WHEN 'TRUE' THEN 'keep' WHEN 'FALSE' THEN 'exclude' WHEN 'UNKNOWN' THEN 'check' END) human,
  h.primary_code,h.secondary,h.reason,
  (SELECT status FROM screening_job_items WHERE project_id=r.project_id AND record_id=r.id ORDER BY id DESC LIMIT 1) task
 FROM literature_records r
 LEFT JOIN screening_decisions d ON d.rowid=(SELECT rowid FROM screening_decisions WHERE record_id=r.id ORDER BY rowid DESC LIMIT 1)
 LEFT JOIN decision_summary s ON s.id=d.id
 LEFT JOIN human_reviews h ON h.rowid=(SELECT rowid FROM human_reviews WHERE decision_id=d.id ORDER BY rowid DESC LIMIT 1)
 WHERE NOT EXISTS(SELECT 1 FROM literature_links WHERE project_id=r.project_id AND source_id=r.id);
