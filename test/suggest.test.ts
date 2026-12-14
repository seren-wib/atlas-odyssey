import { describe, expect, it } from "vitest";
import { buildPrompt, parseSuggestions } from "../worker/suggest";

describe("buildPrompt", () => {
  it("lists each candidate item with its id and section", () => {
    const prompt = buildPrompt("note text", [{ id: 7, name: "DNS", description: "Name resolution", sectionTitle: "Networking" }]);
    expect(prompt).toContain("[7] Networking > DNS — Name resolution");
    expect(prompt).toContain("note text");
  });
});

describe("parseSuggestions", () => {
  it("reads the structured output text block", () => {
    const out = parseSuggestions([{ type: "text", text: '{"suggestions":[{"itemId":7,"excerpt":"dig","reason":"uses DNS"}]}' }]);
    expect(out).toEqual([{ itemId: 7, excerpt: "dig", reason: "uses DNS" }]);
  });

  it("returns an empty list when there is no text block", () => {
    expect(parseSuggestions([{ type: "thinking" }])).toEqual([]);
  });
});
