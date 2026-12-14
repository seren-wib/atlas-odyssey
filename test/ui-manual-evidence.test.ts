import { describe, expect, it } from "vitest";
import { MANUAL_REASON, TUTOR_REASON, manualEvidence, tutorEvidence } from "../src/lib/evidence";

describe("manualEvidence", () => {
  it("turns the learner's note into an evidence request", () => {
    expect(manualEvidence(42, "  Dockerfile 직접 작성, 커밋 3981010 ")).toEqual({
      itemId: 42,
      excerpt: "Dockerfile 직접 작성, 커밋 3981010",
      reason: MANUAL_REASON,
    });
  });

  it("refuses an empty note, since every record needs its evidence", () => {
    expect(manualEvidence(42, "   ")).toBeNull();
  });
});

describe("tutorEvidence", () => {
  it("saves the tutor's summary as evidence marked as an AI check", () => {
    expect(tutorEvidence(7, " DNS 질의 흐름을 설명했어. ")).toEqual({
      itemId: 7,
      excerpt: "DNS 질의 흐름을 설명했어.",
      reason: TUTOR_REASON,
    });
  });
});
