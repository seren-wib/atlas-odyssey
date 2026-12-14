// A small D1Database stand-in backed by node:sqlite, so the Worker API can be tested without Cloudflare.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function createTestDb(): D1Database {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(fileURLToPath(new URL("../db/schema.sql", import.meta.url).href), "utf8"));
  db.exec(`
    INSERT INTO families (id, name, sort) VALUES ('infra-security', 'Infra·Security', 0), ('game', 'Game', 1);
    INSERT INTO roles (id, family_id, title, sort) VALUES
      ('devops', 'infra-security', 'DevOps', 0),
      ('devsecops', 'infra-security', 'DevSecOps', 1),
      ('game-developer', 'game', 'Game Developer', 0);
    INSERT INTO sections (id, role_id, part_title, title, sort) VALUES
      (1, 'devops', 'Building Foundations', 'Networking & Protocols', 0),
      (2, 'devops', 'Building Foundations', 'Containers', 1),
      (3, 'devsecops', 'Basics', 'Networking & Protocols', 0),
      (4, 'game-developer', 'Basics', 'Game Math', 0);
    INSERT INTO items (id, section_id, name, description, sort) VALUES
      (1, 1, 'HTTP', 'Web request protocol', 0),
      (2, 1, 'DNS', 'Name resolution', 1),
      (3, 2, 'Docker', 'Container runtime', 0),
      (4, 3, 'HTTP', 'Web request protocol', 0),
      (5, 4, 'Vectors', 'Linear algebra basics', 0);
    INSERT INTO evidence (id, item_id, excerpt, reason, created_at) VALUES
      (1, 1, 'GET /index.html', 'Explains an HTTP request', '2026-12-14 00:00:00');
  `);

  const statement = (sql: string, params: unknown[] = []): D1PreparedStatement => {
    const s = {
      bind: (...p: unknown[]) => statement(sql, p),
      all: async () => ({ results: db.prepare(sql).all(...(params as never[])), success: true, meta: {} }),
      first: async (col?: string) => {
        const row = db.prepare(sql).get(...(params as never[])) as Record<string, unknown> | undefined;
        if (!row) return null;
        return col ? row[col] : row;
      },
      run: async () => {
        const r = db.prepare(sql).run(...(params as never[]));
        return { success: true, results: [], meta: { last_row_id: Number(r.lastInsertRowid), changes: Number(r.changes) } };
      },
      raw: async () => db.prepare(sql).all(...(params as never[])).map((r) => Object.values(r as object)),
    };
    return s as unknown as D1PreparedStatement;
  };

  return { prepare: (sql: string) => statement(sql) } as unknown as D1Database;
}
