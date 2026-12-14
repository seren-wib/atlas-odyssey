import { describe, expect, it } from "vitest";
import { handleApi, type Env, type Tutor } from "../worker/api";
import { buildTutorPrompt, parseTutorReply } from "../worker/tutor";
import type { TutorResponse } from "../shared/types";
import { createTestDb } from "./d1-sqlite";

const noSuggester = async () => [];

function tutorCall(body: unknown, tutor: Tutor, env?: Partial<Env>) {
  const e = { DB: createTestDb(), ANTHROPIC_API_KEY: "test", ...env } as Env;
  const req = new Request("http://localhost/api/tutor", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return handleApi(req, e, noSuggester, tutor);
}

describe("POST /api/tutor", () => {
  it("passes the item and the conversation to the tutor and returns its turn", async () => {
    let seen: unknown;
    const tutor: Tutor = async (item, messages) => {
      seen = { item, messages };
      return { reply: "HTTP 메서드 중 멱등한 건?", passed: false };
    };
    const res = await tutorCall({ itemId: 1, messages: [] }, tutor);
    expect(res.status).toBe(200);
    expect((await res.json()) as TutorResponse).toEqual({ reply: "HTTP 메서드 중 멱등한 건?", passed: false });
    expect(seen).toEqual({
      item: { id: 1, name: "HTTP", description: "Web request protocol", sectionTitle: "Networking & Protocols", roleTitle: "DevOps" },
      messages: [],
    });
  });

  it("does not save evidence by itself when the tutor says passed", async () => {
    const db = createTestDb();
    const before = await db.prepare("SELECT COUNT(*) AS n FROM evidence").first("n");
    const tutor: Tutor = async () => ({ reply: "통과", passed: true });
    const res = await tutorCall({ itemId: 2, messages: [{ role: "learner", text: "DNS는 이름을 IP로 바꿔" }] }, tutor, { DB: db });
    expect(((await res.json()) as TutorResponse).passed).toBe(true);
    expect(await db.prepare("SELECT COUNT(*) AS n FROM evidence").first("n")).toBe(before);
  });

  it("rejects a conversation that does not end with the learner", async () => {
    const res = await tutorCall({ itemId: 1, messages: [{ role: "tutor", text: "질문" }] }, async () => ({ reply: "", passed: false }));
    expect(res.status).toBe(400);
  });

  it("returns 404 for an unknown item and 503 without a key", async () => {
    const t: Tutor = async () => ({ reply: "", passed: false });
    expect((await tutorCall({ itemId: 999, messages: [] }, t)).status).toBe(404);
    expect((await tutorCall({ itemId: 1, messages: [] }, t, { ANTHROPIC_API_KEY: "" })).status).toBe(503);
  });
});

describe("tutor prompt and reply", () => {
  it("names the item and replays the conversation in order", () => {
    const p = buildTutorPrompt(
      { id: 1, name: "HTTP", description: "Web request protocol", sectionTitle: "Networking", roleTitle: "Backend" },
      [{ role: "tutor", text: "Q1" }, { role: "learner", text: "A1" }],
    );
    expect(p.item).toContain("Backend > Networking > HTTP");
    expect(p.messages.map((m) => m.role)).toEqual(["user", "assistant", "user"]);
  });

  it("reads reply and passed from the structured output", () => {
    expect(parseTutorReply([{ type: "text", text: '{"reply":"좋아","passed":true}' }])).toEqual({ reply: "좋아", passed: true });
  });
});
