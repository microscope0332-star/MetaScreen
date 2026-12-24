CREATE TABLE criteria_sources (
  document_id TEXT PRIMARY KEY REFERENCES criteria_documents(id),
  original BLOB NOT NULL,
  blocks TEXT NOT NULL CHECK(json_valid(blocks))
) STRICT;
CREATE INDEX criteria_project_hash ON criteria_documents(project_id,sha256);
