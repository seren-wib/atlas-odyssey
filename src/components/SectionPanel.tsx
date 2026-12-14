import { useEffect, useState } from "react";
import type { SectionResponse } from "../../shared/types";
import { errorMessage, getSection, postEvidence } from "../api";
import { manualEvidence } from "../lib/evidence";
import { TutorChat } from "./TutorChat";

interface Props {
  sectionId: number;
  /** Changes when evidence is saved elsewhere, to refetch. */
  revision: number;
  onJump: (sectionId: number, roleId: string) => void;
  /** Called after a record is saved here, so the map refreshes its counts. */
  onSaved: () => void;
  onClose: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("ko-KR");
}

/** "익혔어" form for one item: the learner writes the evidence, nothing is saved without it. */
function MarkLearned({ itemId, onSaved }: { itemId: number; onSaved: () => void }) {
  const [open, setOpen] = useState(false);
  const [tutoring, setTutoring] = useState(false);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const request = manualEvidence(itemId, note);

  const save = () => {
    if (!request) return;
    setSaving(true);
    setError(null);
    postEvidence(request)
      .then(() => {
        setNote("");
        setOpen(false);
        onSaved();
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setSaving(false));
  };

  if (tutoring) return <TutorChat itemId={itemId} onSaved={onSaved} onClose={() => setTutoring(false)} />;
  if (!open) {
    return (
      <div className="mark-actions mark-button">
        <button type="button" className="ink-button" onClick={() => setTutoring(true)}>
          AI랑 학습
        </button>
        <button type="button" className="outline-button small" onClick={() => setOpen(true)}>
          익혔어 · 근거 남기기
        </button>
      </div>
    );
  }
  return (
    <div className="mark-form">
      <textarea
        rows={2}
        value={note}
        autoFocus
        placeholder="근거: 커밋, 링크, 만든 것, 한 줄 메모"
        onChange={(e) => setNote(e.target.value)}
      />
      {error && <p className="error">저장하지 못했어요: {error}</p>}
      <div className="mark-actions">
        <button type="button" className="ink-button" disabled={!request || saving} onClick={save}>
          {saving ? "저장 중…" : "저장"}
        </button>
        <button type="button" className="outline-button small" onClick={() => setOpen(false)}>
          취소
        </button>
      </div>
    </div>
  );
}

export function SectionPanel({ sectionId, revision, onJump, onSaved, onClose }: Props) {
  const [data, setData] = useState<SectionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    getSection(sectionId)
      .then((res) => !cancelled && setData(res))
      .catch((err) => !cancelled && setError(errorMessage(err)));
    return () => {
      cancelled = true;
    };
  }, [sectionId, revision]);

  const evidenced = data?.items.filter((i) => i.evidence.length > 0).length ?? 0;

  return (
    <aside className="panel" aria-label="section 상세">
      {error && <p className="error">section을 불러오지 못했어요: {error}</p>}
      {!data && !error && <p className="loading">불러오는 중…</p>}
      {data && (
        <>
          <div className="panel-crumb">
            {data.section.roleTitle} › {data.section.partTitle}
          </div>
          <h2 className="panel-title">{data.section.title}</h2>
          <div className="panel-meta">
            items {data.items.length} · evidenced {evidenced}
          </div>

          {data.sameTitleIn.length > 0 && (
            <div className="same-title">
              <b>다른 branch에도 있는 기술 · {data.sameTitleIn.length}곳</b>
              <ul>
                {data.sameTitleIn.map((s) => (
                  <li key={s.sectionId}>
                    <button type="button" className="link-button" onClick={() => onJump(s.sectionId, s.roleId)}>
                      {s.roleTitle} › {data.section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="items">
            {data.items.map((item) => (
              <li key={item.id} className="item">
                <div className="item-head">
                  <b className="item-name">{item.name}</b>
                  <span className={item.evidence.length ? "badge on" : "badge"}>
                    {item.evidence.length ? `근거 ${item.evidence.length}` : "근거 없음"}
                  </span>
                </div>
                {item.description && <p className="item-desc">{item.description}</p>}
                {item.evidence.length > 0 && (
                  <ul className="evidence">
                    {item.evidence.map((ev) => (
                      <li key={ev.id}>
                        <blockquote>{ev.excerpt}</blockquote>
                        <div className="evidence-reason">{ev.reason}</div>
                        <time dateTime={ev.createdAt}>{formatDate(ev.createdAt)}</time>
                      </li>
                    ))}
                  </ul>
                )}
                <MarkLearned itemId={item.id} onSaved={onSaved} />
              </li>
            ))}
          </ul>
        </>
      )}
      <button type="button" className="outline-button" onClick={onClose}>
        close
      </button>
    </aside>
  );
}
