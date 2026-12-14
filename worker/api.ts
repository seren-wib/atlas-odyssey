import type {
  ErrorResponse,
  EvidenceRequest,
  FamiliesResponse,
  ItemDetail,
  SectionResponse,
  SuggestRequest,
  TreeResponse,
  TutorMessage,
  TutorRequest,
  TutorResponse,
} from "../shared/types";

export interface Env {
  DB: D1Database;
  ANTHROPIC_API_KEY: string;
}

export interface CandidateItem {
  id: number;
  name: string;
  description: string;
  sectionTitle: string;
}

export interface RawSuggestion {
  itemId: number;
  excerpt: string;
  reason: string;
}

/** Reads pasted text and proposes evidence for the given items. Swapped for a fake in tests. */
export type Suggester = (text: string, items: CandidateItem[], env: Env) => Promise<RawSuggestion[]>;

export interface TutorItem {
  id: number;
  name: string;
  description: string;
  sectionTitle: string;
  roleTitle: string;
}

/** Asks the next question about one item and judges whether the learner passed. Swapped for a fake in tests. */
export type Tutor = (item: TutorItem, messages: TutorMessage[], env: Env) => Promise<TutorResponse>;

const MAX_TEXT_LENGTH = 50_000;
const MAX_TUTOR_TURNS = 30;
const MAX_TUTOR_TEXT = 4_000;

const noTutor: Tutor = async () => {
  throw new Error("tutor is not configured");
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8" } });
const error = (message: string, status: number) => json({ error: message } satisfies ErrorResponse, status);

export async function handleApi(
  request: Request,
  env: Env,
  suggester: Suggester,
  tutor: Tutor = noTutor,
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "");
  try {
    if (request.method === "GET" && path === "/api/families") return json(await listFamilies(env.DB));

    let m = path.match(/^\/api\/families\/([\w-]+)\/tree$/);
    if (request.method === "GET" && m) {
      const tree = await getTree(env.DB, m[1]);
      return tree ? json(tree) : error("family not found", 404);
    }

    m = path.match(/^\/api\/sections\/(\d+)$/);
    if (request.method === "GET" && m) {
      const section = await getSection(env.DB, Number(m[1]));
      return section ? json(section) : error("section not found", 404);
    }

    if (request.method === "POST" && path === "/api/tutor") {
      const body = (await request.json().catch(() => null)) as TutorRequest | null;
      const messages = Array.isArray(body?.messages) ? body.messages : null;
      const valid =
        body &&
        Number.isInteger(body.itemId) &&
        messages &&
        messages.length <= MAX_TUTOR_TURNS &&
        messages.every((m) => (m?.role === "tutor" || m?.role === "learner") && typeof m.text === "string" && m.text.trim() && m.text.length <= MAX_TUTOR_TEXT) &&
        (messages.length === 0 || messages[messages.length - 1].role === "learner");
      if (!valid) return error("itemId and a conversation ending with the learner are required", 400);
      if (!env.ANTHROPIC_API_KEY) return error("ANTHROPIC_API_KEY is not set (.dev.vars locally, wrangler secret in production)", 503);
      const item = await tutorItem(env.DB, body.itemId);
      if (!item) return error("item not found", 404);
      const turn = await tutor(item, messages, env);
      // No learner answer yet means nothing to judge.
      return json({ reply: turn.reply, passed: messages.length > 0 && turn.passed } satisfies TutorResponse);
    }

    if (request.method === "POST" && path === "/api/suggest") {
      const body = (await request.json().catch(() => null)) as SuggestRequest | null;
      const text = body?.text?.trim() ?? "";
      if (!body?.roleId || !text) return error("roleId and text are required", 400);
      if (text.length > MAX_TEXT_LENGTH) return error(`text is longer than ${MAX_TEXT_LENGTH} characters`, 400);
      if (!env.ANTHROPIC_API_KEY) return error("ANTHROPIC_API_KEY is not set (.dev.vars locally, wrangler secret in production)", 503);
      const items = await roleItems(env.DB, body.roleId);
      if (items.length === 0) return error("role not found", 404);
      const raw = await suggester(text, items, env);
      return json({ suggestions: joinSuggestions(raw, items, await sectionIds(env.DB, body.roleId)) });
    }

    if (request.method === "POST" && path === "/api/evidence") {
      const body = (await request.json().catch(() => null)) as EvidenceRequest | null;
      if (!body || !Number.isInteger(body.itemId) || !body.excerpt?.trim() || !body.reason?.trim()) {
        return error("itemId, excerpt and reason are required", 400);
      }
      const exists = await env.DB.prepare("SELECT 1 AS ok FROM items WHERE id = ?").bind(body.itemId).first("ok");
      if (!exists) return error("item not found", 404);
      const result = await env.DB.prepare("INSERT INTO evidence (item_id, excerpt, reason) VALUES (?, ?, ?)")
        .bind(body.itemId, body.excerpt.trim(), body.reason.trim())
        .run();
      return json({ id: Number(result.meta.last_row_id) }, 201);
    }

    return error("not found", 404);
  } catch (e) {
    console.error(e);
    return error(e instanceof Error ? e.message : "internal error", 500);
  }
}

async function listFamilies(db: D1Database): Promise<FamiliesResponse> {
  const { results: families } = await db
    .prepare(
      `SELECT f.id, f.name,
         (SELECT COUNT(*) FROM items i JOIN sections s ON s.id = i.section_id JOIN roles r ON r.id = s.role_id WHERE r.family_id = f.id) AS totalItems,
         (SELECT COUNT(DISTINCT e.item_id) FROM evidence e JOIN items i ON i.id = e.item_id JOIN sections s ON s.id = i.section_id
            JOIN roles r ON r.id = s.role_id WHERE r.family_id = f.id) AS evidencedItems
       FROM families f ORDER BY f.sort`,
    )
    .all<{ id: string; name: string; totalItems: number; evidencedItems: number }>();
  const { results: roles } = await db
    .prepare("SELECT id, family_id AS familyId, title FROM roles ORDER BY sort")
    .all<{ id: string; familyId: string; title: string }>();
  return families.map((f) => ({
    ...f,
    roles: roles.filter((r) => r.familyId === f.id).map(({ id, title }) => ({ id, title })),
  }));
}

async function getTree(db: D1Database, familyId: string): Promise<TreeResponse | null> {
  const family = await db.prepare("SELECT id, name FROM families WHERE id = ?").bind(familyId).first<{ id: string; name: string }>();
  if (!family) return null;
  const { results: roles } = await db
    .prepare("SELECT id, title FROM roles WHERE family_id = ? ORDER BY sort")
    .bind(familyId)
    .all<{ id: string; title: string }>();
  const { results: sections } = await db
    .prepare(
      `SELECT s.id, s.role_id AS roleId, s.title, s.part_title AS partTitle,
         (SELECT COUNT(*) FROM items i WHERE i.section_id = s.id) AS itemCount,
         (SELECT COUNT(DISTINCT e.item_id) FROM evidence e JOIN items i ON i.id = e.item_id WHERE i.section_id = s.id) AS evidencedCount
       FROM sections s JOIN roles r ON r.id = s.role_id
       WHERE r.family_id = ? ORDER BY s.sort`,
    )
    .bind(familyId)
    .all<{ id: number; roleId: string; title: string; partTitle: string; itemCount: number; evidencedCount: number }>();
  return {
    family,
    roles: roles.map((r) => ({
      ...r,
      sections: sections.filter((s) => s.roleId === r.id).map(({ roleId: _, ...s }) => s),
    })),
  };
}

async function getSection(db: D1Database, sectionId: number): Promise<SectionResponse | null> {
  const section = await db
    .prepare(
      `SELECT s.id, s.title, s.part_title AS partTitle, r.id AS roleId, r.title AS roleTitle
       FROM sections s JOIN roles r ON r.id = s.role_id WHERE s.id = ?`,
    )
    .bind(sectionId)
    .first<SectionResponse["section"]>();
  if (!section) return null;
  const { results: items } = await db
    .prepare("SELECT id, name, description FROM items WHERE section_id = ? ORDER BY sort")
    .bind(sectionId)
    .all<Omit<ItemDetail, "evidence">>();
  const { results: evidence } = await db
    .prepare(
      `SELECT e.id, e.item_id AS itemId, e.excerpt, e.reason, e.created_at AS createdAt
       FROM evidence e JOIN items i ON i.id = e.item_id WHERE i.section_id = ? ORDER BY e.created_at DESC, e.id DESC`,
    )
    .bind(sectionId)
    .all<{ id: number; itemId: number; excerpt: string; reason: string; createdAt: string }>();
  const { results: sameTitleIn } = await db
    .prepare(
      `SELECT s.id AS sectionId, r.id AS roleId, r.title AS roleTitle
       FROM sections s JOIN roles r ON r.id = s.role_id
       WHERE s.title = ? AND s.id <> ? ORDER BY r.sort, s.id`,
    )
    .bind(section.title, sectionId)
    .all<SectionResponse["sameTitleIn"][number]>();
  return {
    section,
    items: items.map((i) => ({
      ...i,
      evidence: evidence.filter((e) => e.itemId === i.id).map(({ itemId: _, ...e }) => e),
    })),
    sameTitleIn,
  };
}

async function tutorItem(db: D1Database, itemId: number): Promise<TutorItem | null> {
  return db
    .prepare(
      `SELECT i.id, i.name, i.description, s.title AS sectionTitle, r.title AS roleTitle
       FROM items i JOIN sections s ON s.id = i.section_id JOIN roles r ON r.id = s.role_id
       WHERE i.id = ?`,
    )
    .bind(itemId)
    .first<TutorItem>();
}

async function roleItems(db: D1Database, roleId: string): Promise<(CandidateItem & { sectionId: number })[]> {
  const { results } = await db
    .prepare(
      `SELECT i.id, i.name, i.description, s.title AS sectionTitle, s.id AS sectionId
       FROM items i JOIN sections s ON s.id = i.section_id WHERE s.role_id = ? ORDER BY s.sort, i.sort`,
    )
    .bind(roleId)
    .all<CandidateItem & { sectionId: number }>();
  return results;
}

async function sectionIds(db: D1Database, roleId: string) {
  return new Set(
    (await db.prepare("SELECT id FROM sections WHERE role_id = ?").bind(roleId).all<{ id: number }>()).results.map((r) => r.id),
  );
}

function joinSuggestions(raw: RawSuggestion[], items: (CandidateItem & { sectionId: number })[], sections: Set<number>) {
  const byId = new Map(items.map((i) => [i.id, i]));
  return raw.flatMap((s) => {
    const item = byId.get(s.itemId);
    if (!item || !sections.has(item.sectionId)) return [];
    return [{ itemId: item.id, itemName: item.name, sectionId: item.sectionId, sectionTitle: item.sectionTitle, excerpt: s.excerpt, reason: s.reason }];
  });
}
