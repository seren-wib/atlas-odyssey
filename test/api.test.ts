import { describe, expect, it, vi } from "vitest";
import { handleApi, type Env, type Suggester } from "../worker/api";
import type {
  EvidenceResponse,
  FamiliesResponse,
  SectionResponse,
  SuggestResponse,
  TreeResponse,
} from "../shared/types";
import { createTestDb } from "./d1-sqlite";

const noSuggester: Suggester = async () => [];

function call(path: string, init?: RequestInit, suggester: Suggester = noSuggester, env?: Env) {
  const e = env ?? { DB: createTestDb(), ANTHROPIC_API_KEY: "test" };
  return handleApi(new Request(`http://localhost${path}`, init), e, suggester);
}

const post = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

describe("GET /api/families", () => {
  it("lists families with roles and evidence counts", async () => {
    const res = await call("/api/families");
    expect(res.status).toBe(200);
    const body = (await res.json()) as FamiliesResponse;
    expect(body.map((f) => f.id)).toEqual(["infra-security", "game"]);
    expect(body[0].roles.map((r) => r.id)).toEqual(["devops", "devsecops"]);
    expect(body[0].totalItems).toBe(4);
    expect(body[0].evidencedItems).toBe(1);
  });
});

describe("GET /api/families/:id/tree", () => {
  it("returns one branch per role with section counts", async () => {
    const res = await call("/api/families/infra-security/tree");
    const body = (await res.json()) as TreeResponse;
    expect(body.family.name).toBe("Infra·Security");
    const devops = body.roles.find((r) => r.id === "devops")!;
    expect(devops.sections.map((s) => s.title)).toEqual(["Networking & Protocols", "Containers"]);
    expect(devops.sections[0]).toMatchObject({ itemCount: 2, evidencedCount: 1 });
  });

  it("returns 404 for an unknown family", async () => {
    const res = await call("/api/families/nope/tree");
    expect(res.status).toBe(404);
  });
});

describe("GET /api/sections/:id", () => {
  it("returns items with evidence and the same section on other branches", async () => {
    const res = await call("/api/sections/1");
    const body = (await res.json()) as SectionResponse;
    expect(body.section).toMatchObject({ title: "Networking & Protocols", roleTitle: "DevOps" });
    expect(body.items[0].evidence[0].excerpt).toBe("GET /index.html");
    expect(body.items[1].evidence).toEqual([]);
    expect(body.sameTitleIn).toEqual([{ sectionId: 3, roleId: "devsecops", roleTitle: "DevSecOps" }]);
  });
});

describe("POST /api/suggest", () => {
  it("sends the role's items to the suggester and keeps only known item ids", async () => {
    const suggester = vi.fn<Suggester>(async () => [
      { itemId: 3, excerpt: "docker run", reason: "Runs a container" },
      { itemId: 999, excerpt: "x", reason: "unknown item" },
      { itemId: 5, excerpt: "x", reason: "item of another role" },
    ]);
    const res = await call("/api/suggest", post({ roleId: "devops", text: "I ran docker run today" }), suggester);
    expect(res.status).toBe(200);
    expect(suggester).toHaveBeenCalledOnce();
    const [text, items] = suggester.mock.calls[0];
    expect(text).toBe("I ran docker run today");
    expect(items.map((i) => i.id)).toEqual([1, 2, 3]);
    const body = (await res.json()) as SuggestResponse;
    expect(body.suggestions).toEqual([
      { itemId: 3, itemName: "Docker", sectionId: 2, sectionTitle: "Containers", excerpt: "docker run", reason: "Runs a container" },
    ]);
  });

  it("returns 503 when the API key is not set", async () => {
    const env = { DB: createTestDb(), ANTHROPIC_API_KEY: "" };
    const res = await call("/api/suggest", post({ roleId: "devops", text: "docker" }), noSuggester, env);
    expect(res.status).toBe(503);
  });

  it("rejects empty text", async () => {
    const res = await call("/api/suggest", post({ roleId: "devops", text: "  " }));
    expect(res.status).toBe(400);
  });
});

describe("POST /api/evidence", () => {
  it("saves confirmed evidence", async () => {
    const env = { DB: createTestDb(), ANTHROPIC_API_KEY: "test" };
    const res = await call("/api/evidence", post({ itemId: 2, excerpt: "dig example.com", reason: "DNS lookup" }), noSuggester, env);
    expect(res.status).toBe(201);
    const body = (await res.json()) as EvidenceResponse;
    expect(body.id).toBeGreaterThan(1);
    const section = (await (await call("/api/sections/1", undefined, noSuggester, env)).json()) as SectionResponse;
    expect(section.items[1].evidence[0].reason).toBe("DNS lookup");
  });

  it("rejects an unknown item", async () => {
    const res = await call("/api/evidence", post({ itemId: 999, excerpt: "a", reason: "b" }));
    expect(res.status).toBe(404);
  });
});
