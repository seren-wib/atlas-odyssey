import Anthropic from "@anthropic-ai/sdk";
import type { CandidateItem, RawSuggestion, Suggester } from "./api";

const MODEL = "claude-opus-5-5";

const SYSTEM = `You read a learner's own writing (a blog post or class notes) and find evidence that they learned specific skill items.
Only suggest an item when the text shows the learner actually studied, used or explained it. Do not suggest items that are only mentioned in passing.
For each suggestion give the item id from the list, a short excerpt copied from the text (at most 200 characters), and a one-sentence reason in Korean.
Return at most 10 suggestions. Return an empty list when nothing in the text is evidence.`;

const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    suggestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          itemId: { type: "integer" },
          excerpt: { type: "string" },
          reason: { type: "string" },
        },
        required: ["itemId", "excerpt", "reason"],
        additionalProperties: false,
      },
    },
  },
  required: ["suggestions"],
  additionalProperties: false,
} as const;

export function buildPrompt(text: string, items: CandidateItem[]): string {
  const list = items.map((i) => `[${i.id}] ${i.sectionTitle} > ${i.name}${i.description ? ` — ${i.description}` : ""}`).join("\n");
  return `<items>\n${list}\n</items>\n\n<text>\n${text}\n</text>`;
}

export function parseSuggestions(content: { type: string; text?: string }[]): RawSuggestion[] {
  const block = content.find((b) => b.type === "text" && typeof b.text === "string");
  if (!block?.text) return [];
  const parsed = JSON.parse(block.text) as { suggestions?: RawSuggestion[] };
  return (parsed.suggestions ?? []).filter((s) => Number.isInteger(s.itemId) && s.excerpt && s.reason);
}

/** Calls the Claude API from the Worker; the key comes from the Worker secret ANTHROPIC_API_KEY (ADR-008). */
export const claudeSuggester: Suggester = async (text, items, env) => {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM,
    output_config: { effort: "low", format: { type: "json_schema", schema: OUTPUT_SCHEMA } },
    messages: [{ role: "user", content: buildPrompt(text, items) }],
  } as Parameters<typeof client.beta.messages.create>[0] & { stream?: false });
  if (response.stop_reason === "refusal") throw new Error("Claude declined this text");
  return parseSuggestions(response.content as { type: string; text?: string }[]);
};
