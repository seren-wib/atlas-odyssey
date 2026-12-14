import { useEffect, useState } from "react";
import type { SectionResponse } from "../../shared/types";
import { errorMessage, getSection } from "../api";

interface Props {
  sectionId: number;
  /** Changes when evidence is saved elsewhere, to refetch. */
  revision: number;
  onJump: (sectionId: number, roleId: string) => void;
  onClose: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("ko-KR");
}

export function SectionPanel({ sectionId, revision, onJump, onClose }: Props) {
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
