import { useState } from "react";
import type { RoleBranch, Suggestion } from "../../shared/types";
import { errorMessage, postEvidence, postSuggest } from "../api";

type Status = "pending" | "saving" | "saved" | "skipped";

interface Row {
  suggestion: Suggestion;
  status: Status;
  error: string | null;
}

interface Props {
  role: RoleBranch;
  onSaved: () => void;
  onClose: () => void;
}

// AI reads pasted text and proposes evidence; nothing is saved until "확인" (ADR-008).
export function SuggestPanel({ role, onSaved, onClose }: Props) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[] | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    setLoading(true);
    setError(null);
    setRows(null);
    try {
      const res = await postSuggest({ roleId: role.id, text });
      setRows(res.suggestions.map((suggestion) => ({ suggestion, status: "pending", error: null })));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const update = (index: number, patch: Partial<Row>) =>
    setRows((prev) => prev && prev.map((row, i) => (i === index ? { ...row, ...patch } : row)));

  const confirm = async (index: number) => {
    const row = rows?.[index];
    if (!row || row.status !== "pending") return;
    update(index, { status: "saving", error: null });
    try {
      const { itemId, excerpt, reason } = row.suggestion;
      await postEvidence({ itemId, excerpt, reason });
      update(index, { status: "saved" });
      onSaved();
    } catch (err) {
      update(index, { status: "pending", error: errorMessage(err) });
    }
  };

  return (
    <aside className="panel" aria-label="AI 제안">
      <div className="panel-crumb">AI 제안 · {role.title}</div>
      <h2 className="panel-title">새 자료 읽히기</h2>
      <form className="suggest-form" onSubmit={submit}>
        <label htmlFor="suggest-text">블로그 글이나 수업 노트를 붙여넣으세요</label>
        <textarea
          id="suggest-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder="예: 오늘 Docker로 Postgres 컨테이너를 띄우고 volume을 붙였다…"
        />
        <button type="submit" className="ink-button" disabled={loading || !text.trim()}>
          {loading ? "읽는 중…" : "제안 받기"}
        </button>
      </form>

      {error && <p className="error">제안을 받지 못했어요: {error}</p>}
      {rows && rows.length === 0 && <p className="loading">이 글에서 찾은 근거가 없어요.</p>}
      {rows && rows.length > 0 && (
        <ul className="suggestions">
          {rows.map((row, i) => {
            const s = row.suggestion;
            return (
              <li key={`${s.itemId}-${i}`} className={`suggestion ${row.status}`}>
                <div className="item-head">
                  <b className="item-name">{s.itemName}</b>
                  <span className="badge">{s.sectionTitle}</span>
                </div>
                <blockquote>{s.excerpt}</blockquote>
                <div className="evidence-reason">{s.reason}</div>
                {row.error && <p className="error">저장 실패: {row.error}</p>}
                {row.status === "saved" && <div className="status-note on">근거로 저장했어요</div>}
                {row.status === "skipped" && <div className="status-note">건너뜀</div>}
                {(row.status === "pending" || row.status === "saving") && (
                  <div className="suggestion-actions">
                    <button
                      type="button"
                      className="ink-button"
                      disabled={row.status === "saving"}
                      onClick={() => confirm(i)}
                    >
                      {row.status === "saving" ? "저장 중…" : "확인"}
                    </button>
                    <button
                      type="button"
                      className="outline-button small"
                      disabled={row.status === "saving"}
                      onClick={() => update(i, { status: "skipped", error: null })}
                    >
                      건너뛰기
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <button type="button" className="outline-button" onClick={onClose}>
        close
      </button>
    </aside>
  );
}
