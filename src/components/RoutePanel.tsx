import type { RoleBranch } from "../../shared/types";
import { learningRoute, nextStep, sharedSections } from "../lib/route";

/** Leaf panel: the role's sections in roadmap order. */
export function RoutePanel({
  role,
  selectedSectionId,
  onOpenSection,
  onClose,
}: {
  role: RoleBranch;
  selectedSectionId: number | null;
  onOpenSection: (sectionId: number, roleId: string) => void;
  onClose: () => void;
}) {
  const parts = learningRoute(role);
  const evidenced = role.sections.filter((s) => s.evidencedCount > 0).length;
  const next = nextStep(role);
  return (
    <aside className="panel" aria-label={`${role.title} 학습 순서`}>
      <div className="panel-crumb">학습 순서</div>
      <h2 className="panel-title">{role.title}</h2>
      <div className="panel-meta">
        section {role.sections.length} · 근거 있는 section {evidenced}
      </div>
      {next ? (
        <button type="button" className="ink-button" onClick={() => onOpenSection(next.section.id, role.id)}>
          {next.order === 1 ? "1단계부터 시작" : `${next.order}단계 이어서`} · {next.section.title}
        </button>
      ) : (
        <p className="hint">모든 단계를 마쳤어요.</p>
      )}
      {parts.map((part, i) => (
        <section key={`${i}-${part.partTitle}`} className="route-part">
          <h3 className="route-part-title">{part.partTitle}</h3>
          <ol className="route-steps">
            {part.steps.map(({ order, section }) => (
              <li key={section.id}>
                <button
                  type="button"
                  className={`route-step${section.evidencedCount > 0 ? " filled" : ""}${
                    section.id === selectedSectionId ? " selected" : ""
                  }`}
                  onClick={() => onOpenSection(section.id, role.id)}
                >
                  <span className="route-order">{order}</span>
                  <span className="route-name">{section.title}</span>
                  <span className="route-count">
                    {section.evidencedCount}/{section.itemCount}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <button type="button" className="outline-button" onClick={onClose}>
        닫기
      </button>
    </aside>
  );
}

/** Root panel: the foundations several branches of this family share. */
export function SharedPanel({
  roles,
  onOpenSection,
  onClose,
}: {
  roles: RoleBranch[];
  onOpenSection: (sectionId: number, roleId: string) => void;
  onClose: () => void;
}) {
  const shared = sharedSections(roles);
  return (
    <aside className="panel" aria-label="공통 기초">
      <div className="panel-crumb">CS Fundamentals</div>
      <h2 className="panel-title">여러 직업이 같이 거치는 section</h2>
      <div className="panel-meta">
        직업 {roles.length}개 중 2개 이상에 있는 section {shared.length}개
      </div>
      {shared.length === 0 && <p className="hint">이 job family엔 겹치는 section이 없어요.</p>}
      <ol className="route-steps">
        {shared.map((s) => (
          <li key={s.title} className="shared-item">
            <div className="shared-head">
              <span className="route-name">{s.title}</span>
              <span className="route-count">직업 {s.roles.length}</span>
            </div>
            <div className="shared-roles">
              {s.roles.map((r) => (
                <button
                  key={r.sectionId}
                  type="button"
                  className="link-button"
                  onClick={() => onOpenSection(r.sectionId, r.roleId)}
                >
                  {r.roleTitle}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className="outline-button" onClick={onClose}>
        닫기
      </button>
    </aside>
  );
}
