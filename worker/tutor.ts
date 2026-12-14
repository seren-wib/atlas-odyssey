import Anthropic from "@anthropic-ai/sdk";
import type { TutorMessage, TutorResponse } from "../shared/types";
import type { Tutor, TutorItem } from "./api";

const MODEL = "claude-opus-5-5";

const SYSTEM = `You are a tutor who checks whether a learner understands one skill item from a developer roadmap.
Talk in Korean, briefly, like a patient senior developer.
Ask one question at a time. Start from the core idea of the item, then one practical question (how or when it is used).
When an answer is wrong or vague, explain the point in two or three sentences and ask again in a different way.
Set passed to true only when the learner has explained the core idea and its practical use correctly in their own words. One correct answer is not enough.
When passed is true, the reply is a two-sentence summary of what the learner showed, written so it can be saved as their evidence.
Otherwise passed is false and the reply ends with your next question.`;

const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    passed: { type: "boolean" },
  },
  required: ["reply", "passed"],
  additionalProperties: false,
} as const;

export function buildTutorPrompt(item: TutorItem, messages: TutorMessage[]) {
  const itemText = `${item.roleTitle} > ${item.sectionTitle} > ${item.name}${item.description ? ` — ${item.description}` : ""}`;
  const start = `<item>\n${itemText}\n</item>\n\n이 항목을 익혔는지 확인하고 싶어. 첫 질문부터 해줘.`;
  return {
    item: itemText,
    messages: [
      { role: "user" as const, content: start },
      ...messages.map((m) => ({ role: m.role === "tutor" ? ("assistant" as const) : ("user" as const), content: m.text })),
    ],
  };
}

export function parseTutorReply(content: { type: string; text?: string }[]): TutorResponse {
  const block = content.find((b) => b.type === "text" && typeof b.text === "string");
  if (!block?.text) throw new Error("Claude returned no reply");
  const parsed = JSON.parse(block.text) as Partial<TutorResponse>;
  return { reply: String(parsed.reply ?? ""), passed: parsed.passed === true };
}

/** Calls the Claude API from the Worker with the key in the ANTHROPIC_API_KEY secret (ADR-008). */
export const claudeTutor: Tutor = async (item, messages, env) => {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const prompt = buildTutorPrompt(item, messages);
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM,
    output_config: { effort: "low", format: { type: "json_schema", schema: OUTPUT_SCHEMA } },
    messages: prompt.messages,
  } as Parameters<typeof client.beta.messages.create>[0] & { stream?: false });
  if (response.stop_reason === "refusal") throw new Error("Claude declined this conversation");
  return parseTutorReply(response.content as { type: string; text?: string }[]);
};
