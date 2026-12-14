-- atlas-odyssey D1 schema (ADR-004: job family -> role radial tree; ADR-006: D1)
DROP TABLE IF EXISTS evidence;
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS sections;
DROP TABLE IF EXISTS roles;
DROP TABLE IF EXISTS families;

CREATE TABLE families (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE roles (
  id TEXT PRIMARY KEY,
  family_id TEXT NOT NULL REFERENCES families(id),
  title TEXT NOT NULL,
  sort INTEGER NOT NULL
);

-- A section is one branch node on a role's spoke. Overlapping skills are stored per role (ADR-004).
CREATE TABLE sections (
  id INTEGER PRIMARY KEY,
  role_id TEXT NOT NULL REFERENCES roles(id),
  part_title TEXT NOT NULL,
  title TEXT NOT NULL,
  sort INTEGER NOT NULL
);
CREATE INDEX sections_role ON sections(role_id);

CREATE TABLE items (
  id INTEGER PRIMARY KEY,
  section_id INTEGER NOT NULL REFERENCES sections(id),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  sort INTEGER NOT NULL
);
CREATE INDEX items_section ON items(section_id);

-- Saved only after seren-wib confirms an AI suggestion (CLAUDE.md, ADR-008).
CREATE TABLE evidence (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES items(id),
  excerpt TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX evidence_item ON evidence(item_id);
