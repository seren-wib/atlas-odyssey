// Evidence the learner records by hand, without an AI suggestion.
import type { EvidenceRequest } from "../../shared/types";

export const MANUAL_REASON = "직접 기록";

/** A note is required: a record without evidence is not saved (ADR-003). */
export function manualEvidence(itemId: number, note: string): EvidenceRequest | null {
  const excerpt = note.trim();
  return excerpt ? { itemId, excerpt, reason: MANUAL_REASON } : null;
}

export const TUTOR_REASON = "AI 문답 통과";

/** The tutor's pass summary becomes the evidence, saved only when the learner clicks save (ADR-008). */
export function tutorEvidence(itemId: number, summary: string): EvidenceRequest {
  return { itemId, excerpt: summary.trim(), reason: TUTOR_REASON };
}
