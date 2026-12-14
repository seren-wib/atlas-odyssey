// API contract shared by the Worker (worker/) and the frontend (src/).

export interface FamilySummary {
  id: string;
  name: string;
  roles: { id: string; title: string }[];
  /** Items that have at least one evidence row, across the family. */
  evidencedItems: number;
  totalItems: number;
}

/** GET /api/families */
export type FamiliesResponse = FamilySummary[];

export interface SectionNode {
  id: number;
  title: string;
  partTitle: string;
  itemCount: number;
  evidencedCount: number;
}

export interface RoleBranch {
  id: string;
  title: string;
  sections: SectionNode[];
}

/** GET /api/families/:id/tree — one radial skill tree (ADR-004). */
export interface TreeResponse {
  family: { id: string; name: string };
  roles: RoleBranch[];
}

export interface Evidence {
  id: number;
  excerpt: string;
  reason: string;
  createdAt: string;
}

export interface ItemDetail {
  id: number;
  name: string;
  description: string;
  evidence: Evidence[];
}

/** GET /api/sections/:id */
export interface SectionResponse {
  section: { id: number; title: string; partTitle: string; roleId: string; roleTitle: string };
  items: ItemDetail[];
  /** The same section title on other roles' branches (overlapping skills are shown separately, ADR-004). */
  sameTitleIn: { sectionId: number; roleId: string; roleTitle: string }[];
}

/** POST /api/suggest body (ADR-008). */
export interface SuggestRequest {
  roleId: string;
  text: string;
}

export interface Suggestion {
  itemId: number;
  itemName: string;
  sectionId: number;
  sectionTitle: string;
  excerpt: string;
  reason: string;
}

export interface SuggestResponse {
  suggestions: Suggestion[];
}

/** POST /api/evidence body: saved only when seren-wib confirms a suggestion. */
export interface EvidenceRequest {
  itemId: number;
  excerpt: string;
  reason: string;
}

export interface EvidenceResponse {
  id: number;
}

export interface ErrorResponse {
  error: string;
}

/** One turn of the AI tutor conversation about a single item. */
export interface TutorMessage {
  role: "tutor" | "learner";
  text: string;
}

/** POST /api/tutor body: the conversation so far; empty to get the first question. */
export interface TutorRequest {
  itemId: number;
  messages: TutorMessage[];
}

/** The tutor's next turn. passed only reports the judgement; saving is the learner's click. */
export interface TutorResponse {
  reply: string;
  passed: boolean;
}
