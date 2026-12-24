ALTER TABLE screening_decisions ADD COLUMN snapshot TEXT CHECK(snapshot IS NULL OR json_valid(snapshot));
CREATE INDEX decision_history ON screening_decisions(record_id,created_at);
