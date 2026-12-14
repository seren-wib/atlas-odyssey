import { useMemo } from "react";
import type { RoleBranch } from "../../shared/types";
import { DEFAULT_RADIAL, layoutRadial, pathD, radialViewBox, shortLabel, wobblyRing } from "../lib/radial";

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
                  <line x1={node.base.x} y1={node.base.y} x2={node.x} y2={node.y} className="twig" />
                  {selected && <circle cx={node.x} cy={node.y} r={NODE_R + 5} className="halo" />}
                  <circle cx={node.x} cy={node.y} r={NODE_R} className="dot" />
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
              <circle cx={spoke.leaf.x} cy={spoke.leaf.y} r={LEAF_R} className="leaf-disc" />
              <circle cx={spoke.leaf.x} cy={spoke.leaf.y} r={LEAF_R - 5} className="leaf-inner" />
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
        <circle cx={cx} cy={cy} r={ROOT_R} className="root-disc" />
        <circle cx={cx} cy={cy} r={ROOT_R - 6} className="root-inner" />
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
