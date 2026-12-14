// Build db/seed.sql from the my-status role roadmaps.
// Usage: node scripts/build-seed.mjs [roadmapDir]
// roadmapDir defaults to ~/projects/archive/my-status/roadmaps/software/role-based.
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const dir = process.argv[2] ?? join(homedir(), "projects/archive/my-status/roadmaps/software/role-based");
const families = JSON.parse(readFileSync(new URL("./families.json", import.meta.url), "utf8"));
const q = (s) => `'${String(s).replaceAll("'", "''")}'`;

export function splitItem(t) {
  const i = t.indexOf(" / ");
  return i === -1 ? { name: t.trim(), description: "" } : { name: t.slice(0, i).trim(), description: t.slice(i + 3).trim() };
}

const lines = [];
let sectionId = 0;
let itemId = 0;
const counts = { roles: 0, sections: 0, items: 0 };

families.forEach((f, fi) => {
  lines.push(`INSERT INTO families (id, name, sort) VALUES (${q(f.id)}, ${q(f.name)}, ${fi});`);
  f.roles.forEach((roleId, ri) => {
    const road = JSON.parse(readFileSync(join(dir, `${roleId}.json`), "utf8"));
    lines.push(`INSERT INTO roles (id, family_id, title, sort) VALUES (${q(roleId)}, ${q(f.id)}, ${q(road.title)}, ${ri});`);
    counts.roles++;
    let sort = 0;
    for (const part of road.parts) {
      for (const section of part.sections) {
        const items = [...(section.items ?? []), ...(section.subs ?? []).flatMap((s) => s.items ?? [])];
        if (items.length === 0) continue;
        sectionId++;
        counts.sections++;
        lines.push(`INSERT INTO sections (id, role_id, part_title, title, sort) VALUES (${sectionId}, ${q(roleId)}, ${q(part.title)}, ${q(section.title)}, ${sort++});`);
        items.forEach((it, ii) => {
          const { name, description } = splitItem(it.t);
          itemId++;
          counts.items++;
          lines.push(`INSERT INTO items (id, section_id, name, description, sort) VALUES (${itemId}, ${sectionId}, ${q(name)}, ${q(description)}, ${ii});`);
        });
      }
    }
  });
});

writeFileSync(new URL("../db/seed.sql", import.meta.url), lines.join("\n") + "\n");
console.log(counts);
