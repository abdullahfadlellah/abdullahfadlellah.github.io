-- exam-results · D1 schema
CREATE TABLE IF NOT EXISTS codes (
  code       TEXT PRIMARY KEY,
  note       TEXT,
  created_at TEXT NOT NULL,
  used_at    TEXT,
  student_id INTEGER
);

CREATE TABLE IF NOT EXISTS students (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  mobile     TEXT NOT NULL UNIQUE,
  code       TEXT NOT NULL,
  grade_id   TEXT,
  token      TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS banks (
  grade_id   TEXT PRIMARY KEY,
  data       TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_students_mobile ON students(mobile);
CREATE INDEX IF NOT EXISTS idx_codes_used ON codes(used_at);
