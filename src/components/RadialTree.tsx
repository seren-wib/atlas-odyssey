import { useMemo } from "react";
import type { RoleBranch } from "../../shared/types";
import { DEFAULT_RADIAL, islandOutline, layoutRadial, pathD, radialViewBox, shortLabel, wobblyRing, type Point } from "../lib/radial";

interface Props {
  roles: RoleBranch[];
  expanded: ReadonlySet<string>;
  selectedRoleId: string | null;
  selectedSectionId: number | null;
  onSelectRole: (roleId: string) => void;
  onSelectSection: (sectionId: number) => void;
  onToggleSpoke: (roleId: string) => void;
}

const ROOT_R = 56;
const NODE_R = 7;
const LEAF_R = 26;

/** Island-shaped node with contour lines, matching the family map islands. */
function Island({ at, r, seed, className, contours = 0 }: { at: Point; r: number; seed: string; className: string; contours?: number }) {
  return (
    <>
      {Array.from({ length: contours }, (_, i) => (
        <path
          key={i}
          d={pathD(islandOutline(at, r + 5 + i * 5, seed), true)}
          className={`contour${i > 0 ? " faint" : ""}`}
        />
      ))}
      <path d={pathD(islandOutline(at, r, seed), true)} className={className} />
    </>
  );
}

/** Run a handler on Enter/Space so SVG groups work as keyboard buttons. */
function onKey(handler: () => void) {
  return (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handler();
    }
  };
}

export function RadialTree(props: Props) {
  const { roles, expanded, selectedRoleId, selectedSectionId } = props;
  const { cx, cy } = DEFAULT_RADIAL;

  const spokes = useMemo(
    () =>
      layoutRadial(
        roles.map((r) => ({
          roleId: r.id,
          roleTitle: r.title,
          sectionTitles: r.sections.map((s) => `${shortLabel(s.title)} ${s.evidencedCount}/${s.itemCount}`),
          sectionSizes: r.sections.map((s) => s.itemCount),
        })),
        expanded,
      ),
    [roles, expanded],
  );
  const seed = roles.map((r) => r.id).join(",");
  const rings = useMemo(
    () => ({
      outer: pathD(wobblyRing(DEFAULT_RADIAL.outerRadius + 20, `${seed}:outer`), true),
      inner: pathD(wobblyRing(DEFAULT_RADIAL.innerRadius + 70, `${seed}:inner`), true),
    }),
    [seed],
  );

  return (
    <svg className="radial" viewBox={radialViewBox()} role="group" aria-label="직업별 skill tree">
      <path d={rings.outer} className="ring" />
      <path d={rings.inner} className="ring faint" />

      {spokes.map((spoke, i) => {
        const role = roles[i];
        const isRole = role.id === selectedRoleId;
        // Red dashed trail from the root to the farthest evidenced section.
        const lastEvidenced = [...spoke.nodes].reverse().find((n) => role.sections[n.index].evidencedCount > 0);
        const evidencedSections = role.sections.filter((s) => s.evidencedCount > 0).length;

        return (
          <g key={role.id} className={`spoke${isRole ? " active" : ""}`}>
            <path d={pathD(spoke.path)} className="branch" />
            {lastEvidenced && (
              <path
                d={pathD([...spoke.path.filter((p) => p.r < lastEvidenced.r), lastEvidenced.base])}
                className="trail"
              />
            )}

            {spoke.nodes.map((node) => {
              const section = role.sections[node.index];
              const filled = section.evidencedCount > 0;
              const selected = section.id === selectedSectionId;
              const select = () => props.onSelectSection(section.id);
              return (
                <g
                  key={section.id}
                  className={`section-node${filled ? " filled" : ""}${selected ? " selected" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${role.title} › ${section.title}, 항목 ${section.itemCount}개 중 근거 ${section.evidencedCount}개`}
                  aria-pressed={selected}
                  onClick={select}
                  onKeyDown={onKey(select)}
                >
                  <title>{`${section.partTitle} › ${section.title} (${section.evidencedCount}/${section.itemCount})`}</title>
                  <path d={`M${node.base.x} ${node.base.y} Q${node.twig.x} ${node.twig.y} ${node.x} ${node.y}`} className="twig" />
                  {selected && <path d={pathD(islandOutline(node, NODE_R + 6, `s${section.id}`), true)} className="halo" />}
                  <Island at={node} r={NODE_R} seed={`s${section.id}`} className="dot" contours={filled ? 1 : 0} />
                  <circle cx={node.x} cy={node.y} r={NODE_R + 6} className="hit" />
                  <text x={node.label.x} y={node.label.y} textAnchor={node.anchor} dominantBaseline="middle" className={`section-label${node.labelHidden ? " hidden" : ""}`}>
                    {shortLabel(section.title)}
                    <tspan className={filled ? "count on" : "count"}> {section.evidencedCount}/{section.itemCount}</tspan>
                  </text>
                </g>
              );
            })}

            {spoke.toggle && (
              <g
                className="more-tag"
                role="button"
                tabIndex={0}
                aria-label={
                  spoke.hiddenCount > 0
                    ? `${role.title}의 나머지 section ${spoke.hiddenCount}개 펼치기`
                    : `${role.title} section 접기`
                }
                onClick={() => props.onToggleSpoke(role.id)}
                onKeyDown={onKey(() => props.onToggleSpoke(role.id))}
              >
                <rect x={spoke.toggle.x - 17} y={spoke.toggle.y - 10} width={34} height={20} rx={10} />
                <text x={spoke.toggle.x} y={spoke.toggle.y} textAnchor="middle" dominantBaseline="central">
                  {spoke.hiddenCount > 0 ? `+${spoke.hiddenCount}` : "−"}
                </text>
              </g>
            )}

            <g
              className={`leaf${isRole ? " selected" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`${role.title} 고르기, section ${role.sections.length}개 중 근거 있는 section ${evidencedSections}개`}
              aria-pressed={isRole}
              onClick={() => props.onSelectRole(role.id)}
              onKeyDown={onKey(() => props.onSelectRole(role.id))}
            >
              <Island at={spoke.leaf} r={LEAF_R} seed={role.id} className="leaf-disc" contours={2} />
              <text x={spoke.leaf.x} y={spoke.leaf.y} textAnchor="middle" dominantBaseline="central" className="leaf-count">
                {evidencedSections}/{role.sections.length}
              </text>
              <text
                x={spoke.leafLabel.x}
                y={spoke.leafLabel.y}
                textAnchor={spoke.leafAnchor}
                dominantBaseline="middle"
                className="leaf-title display"
              >
                {role.title}
              </text>
            </g>
          </g>
        );
      })}

      <g className="root" aria-label="CS Fundamentals">
        <Island at={{ x: cx, y: cy }} r={ROOT_R} seed="cs-fundamentals" className="root-disc" contours={2} />
        <text x={cx} y={cy - 8} textAnchor="middle" className="root-title display">
          CS
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" className="root-title display">
          Fundamentals
        </text>
      </g>
    </svg>
  );
}
