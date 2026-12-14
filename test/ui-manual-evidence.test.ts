import { describe, expect, it } from "vitest";
import { MANUAL_REASON, manualEvidence } from "../src/lib/evidence";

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
