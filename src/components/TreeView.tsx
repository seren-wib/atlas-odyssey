import { useCallback, useEffect, useState } from "react";
import type { TreeResponse } from "../../shared/types";
import { errorMessage, getTree } from "../api";
import { DEFAULT_RADIAL } from "../lib/radial";
import { Compass } from "./Compass";
import { RadialTree } from "./RadialTree";
import { RoutePanel, SharedPanel } from "./RoutePanel";
import { SectionPanel } from "./SectionPanel";
import { SuggestPanel } from "./SuggestPanel";

type Panel = "section" | "suggest" | "route" | "shared" | null;

export function TreeView({ familyId, onBack }: { familyId: string; onBack: () => void }) {
  const [tree, setTree] = useState<TreeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [roleId, setRoleId] = useState<string | null>(null);
  const [sectionId, setSectionId] = useState<number | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  // Bumped after evidence is saved so the open section panel refetches.
  const [revision, setRevision] = useState(0);

  const loadTree = useCallback(() => {
    return getTree(familyId)
      .then((data) => {
        setTree(data);
        setError(null);
      })
      .catch((err) => setError(errorMessage(err)));
  }, [familyId]);

  useEffect(() => {
    setTree(null);
    setRoleId(null);
    setSectionId(null);
    setPanel(null);
    setExpanded(new Set());
    loadTree();
  }, [loadTree]);

  const toggleSpoke = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  /** Select a section; expands its spoke first when it sits past the visible cap. */
  const openSection = (id: number, owner?: string) => {
    const role = tree?.roles.find((r) => (owner ? r.id === owner : r.sections.some((s) => s.id === id)));
    if (role) {
      setRoleId(role.id);
      const index = role.sections.findIndex((s) => s.id === id);
      if (index >= DEFAULT_RADIAL.maxVisible) setExpanded((prev) => new Set(prev).add(role.id));
    }
    setSectionId(id);
    setPanel("section");
  };

  /** Leaf: pick the role and show its learning route; a second click closes it. */
  const selectRole = (id: string) => {
    if (id === roleId && panel === "route") {
      setRoleId(null);
      setPanel(null);
      return;
    }
    setRoleId(id);
    setSectionId(null);
    setPanel("route");
  };

  const selectRoot = () => {
    setSectionId(null);
    setPanel(panel === "shared" ? null : "shared");
  };

  const closePanel = () => {
    setPanel(null);
    setSectionId(null);
  };

  const onEvidenceSaved = () => {
    loadTree();
    setRevision((r) => r + 1);
  };

  const role = tree?.roles.find((r) => r.id === roleId) ?? null;
  const sectionTotal = tree?.roles.reduce((sum, r) => sum + r.sections.length, 0) ?? 0;
  const itemTotal =
    tree?.roles.reduce((sum, r) => sum + r.sections.reduce((s, x) => s + x.itemCount, 0), 0) ?? 0;

  return (
    <main className={`screen tree-screen${panel ? " with-panel" : ""}`}>
      <div className="tree-area">
        <header className="tree-header">
          <button type="button" className="link-button" onClick={onBack}>
            ← 학습 지도
          </button>
          <h1 className="display">{tree?.family.name ?? "…"}</h1>
          {tree && (
            <div className="meta">
              직업 {tree.roles.length} · section {sectionTotal} · 항목 {itemTotal}
            </div>
          )}
          <div className="tree-actions">
            <button
              type="button"
              className="ink-button"
              disabled={!role}
              onClick={() => setPanel("suggest")}
              title={role ? undefined : "직업 이름을 눌러 먼저 고르세요"}
            >
              AI 제안{role ? ` · ${role.title}` : ""}
            </button>
            {!role && <span className="hint">직업 이름을 눌러 고르면 AI 제안을 쓸 수 있어요</span>}
          </div>
        </header>
        <Compass className="compass compass-tree" />

        {error && <p className="error">트리를 불러오지 못했어요: {error}</p>}
        {!tree && !error && <p className="loading">가지를 그리는 중…</p>}
        {tree && (
          <RadialTree
            familyName={tree.family.name}
            roles={tree.roles}
            expanded={expanded}
            selectedRoleId={roleId}
            selectedSectionId={sectionId}
            onSelectRole={selectRole}
            onSelectRoot={selectRoot}
            rootSelected={panel === "shared"}
            onSelectSection={(id) => openSection(id)}
            onToggleSpoke={toggleSpoke}
          />
        )}

        <ul className="legend">
          <li>
            <span className="dot filled" /> 근거 있는 section
          </li>
          <li>
            <span className="dot" /> 아직 근거 없음
          </li>
          <li>
            <span className="dash" /> 근거로 지나온 길
          </li>
        </ul>
      </div>

      {panel === "section" && sectionId !== null && (
        <SectionPanel
          key={sectionId}
          sectionId={sectionId}
          revision={revision}
          onJump={openSection}
          onSaved={onEvidenceSaved}
          onClose={closePanel}
        />
      )}
      {panel === "route" && role && (
        <RoutePanel
          key={role.id}
          role={role}
          selectedSectionId={sectionId}
          onOpenSection={openSection}
          onClose={closePanel}
        />
      )}
      {panel === "shared" && tree && (
        <SharedPanel roles={tree.roles} onOpenSection={openSection} onClose={closePanel} />
      )}
      {panel === "suggest" && role && (
        <SuggestPanel key={role.id} role={role} onSaved={onEvidenceSaved} onClose={() => setPanel(null)} />
      )}
    </main>
  );
}
