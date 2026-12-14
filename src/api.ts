// Typed fetch helpers for the Worker API. The contract lives in shared/types.ts.
import type {
  ErrorResponse,
  EvidenceRequest,
  EvidenceResponse,
  FamiliesResponse,
  SectionResponse,
  SuggestRequest,
  SuggestResponse,
  TreeResponse,
  TutorRequest,
  TutorResponse,
} from "../shared/types";

/** Thrown for any non-2xx response; message is the API's {error} text when present. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, init);
  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    // Non-JSON body; handled below.
  }
  if (!res.ok) {
    const message =
      body && typeof body === "object" && "error" in body
        ? String((body as ErrorResponse).error)
        : `요청 실패 (${res.status})`;
    throw new ApiError(message, res.status);
  }
  if (body === null) throw new ApiError("응답을 읽을 수 없어요", res.status);
  return body as T;
}

function postJson<T>(path: string, data: unknown): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export const getFamilies = () => request<FamiliesResponse>("/api/families");

export const getTree = (familyId: string) =>
  request<TreeResponse>(`/api/families/${encodeURIComponent(familyId)}/tree`);

export const getSection = (sectionId: number) =>
  request<SectionResponse>(`/api/sections/${sectionId}`);

export const postSuggest = (body: SuggestRequest) =>
  postJson<SuggestResponse>("/api/suggest", body);

export const postTutor = (body: TutorRequest) => postJson<TutorResponse>("/api/tutor", body);

export const postEvidence = (body: EvidenceRequest) =>
  postJson<EvidenceResponse>("/api/evidence", body);

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
