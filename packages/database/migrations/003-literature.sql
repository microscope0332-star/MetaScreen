CREATE TABLE literature_imports (
  id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id),
  filename TEXT NOT NULL, format TEXT NOT NULL, encoding TEXT NOT NULL,
  created_at TEXT NOT NULL, sha256 TEXT NOT NULL, original BLOB NOT NULL,
  total INTEGER NOT NULL, imported INTEGER NOT NULL, failures TEXT NOT NULL CHECK(json_valid(failures)),
  UNIQUE(project_id,id)
) STRICT;

ALTER TABLE literature_records ADD COLUMN batch_id TEXT REFERENCES literature_imports(id);
ALTER TABLE literature_records ADD COLUMN ordinal INTEGER;
ALTER TABLE literature_records ADD COLUMN match_data TEXT CHECK(json_valid(match_data) OR match_data IS NULL);
CREATE UNIQUE INDEX literature_ordinal ON literature_records(project_id,batch_id,ordinal);
CREATE UNIQUE INDEX literature_project_key ON literature_records(project_id,id);
CREATE INDEX literature_missing ON literature_records(project_id,abstract IS NULL);

CREATE TABLE literature_events (
  project_id TEXT NOT NULL, group_id TEXT NOT NULL, revision INTEGER NOT NULL,
  action TEXT NOT NULL CHECK(action IN ('confirm','undo')), primary_id TEXT NOT NULL,
  snapshot TEXT NOT NULL CHECK(json_valid(snapshot)), reason TEXT NOT NULL, reviewer TEXT NOT NULL,
  created_at TEXT NOT NULL, PRIMARY KEY(project_id,group_id,revision),
  FOREIGN KEY(project_id,primary_id) REFERENCES literature_records(project_id,id)
) STRICT;
CREATE TABLE literature_links (
  project_id TEXT NOT NULL, source_id TEXT NOT NULL, primary_id TEXT NOT NULL,
  group_id TEXT NOT NULL, revision INTEGER NOT NULL, PRIMARY KEY(project_id,source_id),
  CHECK(source_id != primary_id),
  FOREIGN KEY(project_id,source_id) REFERENCES literature_records(project_id,id),
  FOREIGN KEY(project_id,primary_id) REFERENCES literature_records(project_id,id),
  FOREIGN KEY(project_id,group_id,revision) REFERENCES literature_events(project_id,group_id,revision)
) STRICT;
CREATE INDEX literature_primary ON literature_links(project_id,primary_id);
