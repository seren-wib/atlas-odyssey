// Pure geometry for the radial skill tree (ADR-004). No DOM, no React.
//
// One spoke per role starts at the root circle and ends at the role leaf.
// Sections sit along the spoke in order, nudged left/right of it so their
// labels do not stack on the line. Long spokes show the first `maxVisible`
// sections and a "+N" tag in the next slot until expanded.

export interface RadialOptions {
  cx: number;
  cy: number;
  /** Distance where section slots start (outside the root circle). */
  innerRadius: number;
  /** Distance where section slots end. */
  outerRadius: number;
  /** Distance of the role leaf. */
  leafRadius: number;
  /** Sections shown on a collapsed spoke. */
  maxVisible: number;
  /** Perpendicular offset of a section node from the spoke line. */
  sideOffset: number;
  /** Extra gap between a node and its label. */
  labelGap: number;
}

export const DEFAULT_RADIAL: RadialOptions = {
  cx: 500,
  cy: 500,
  innerRadius: 80,
  outerRadius: 380,
  leafRadius: 430,
  maxVisible: 10,
  sideOffset: 16,
  labelGap: 10,
};

export type Anchor = "start" | "middle" | "end";

export interface Point {
  x: number;
  y: number;
}

export interface NodeLayout extends Point {
  /** Index into the role's sections array. */
  index: number;
  /** Point on the spoke the node hangs from. */
  base: Point;
  label: Point;
  anchor: Anchor;
}

export interface SpokeLayout {
  roleId: string;
  /** Radians, 0 = pointing right, -PI/2 = pointing up. */
  angle: number;
  start: Point;
  leaf: Point;
  leafLabel: Point;
  leafAnchor: Anchor;
  nodes: NodeLayout[];
  hiddenCount: number;
  /** Where the "+N" / "접기" tag goes; null when the spoke needs no tag. */
  toggle: Point | null;
}

export interface SpokeInput {
  roleId: string;
  sectionCount: number;
}

const round = (n: number) => Math.round(n * 10) / 10;

function polar(o: RadialOptions, angle: number, r: number): Point {
  return { x: round(o.cx + Math.cos(angle) * r), y: round(o.cy + Math.sin(angle) * r) };
}

function anchorFor(dx: number): Anchor {
  if (dx > 0.3) return "start";
  if (dx < -0.3) return "end";
  return "middle";
}

/** Angle of spoke i out of n; the first spoke points straight up, then clockwise. */
export function spokeAngle(i: number, n: number): number {
  return -Math.PI / 2 + (2 * Math.PI * i) / Math.max(n, 1);
}

export function layoutRadial(
  spokes: SpokeInput[],
  expanded: ReadonlySet<string> = new Set(),
  options: Partial<RadialOptions> = {},
): SpokeLayout[] {
  const o = { ...DEFAULT_RADIAL, ...options };
  const n = spokes.length;

  return spokes.map((spoke, i) => {
    const angle = spokeAngle(i, n);
    const dir = { x: Math.cos(angle), y: Math.sin(angle) };
    const perp = { x: -dir.y, y: dir.x };

    const isExpanded = expanded.has(spoke.roleId);
    const overflow = spoke.sectionCount > o.maxVisible;
    const visible = isExpanded || !overflow ? spoke.sectionCount : o.maxVisible;
    const hiddenCount = spoke.sectionCount - visible;
    // A tag slot follows the visible nodes when the spoke can be expanded or collapsed.
    const slots = visible + (overflow ? 1 : 0);
    const step = slots > 0 ? (o.outerRadius - o.innerRadius) / slots : 0;

    const nodes: NodeLayout[] = [];
    for (let k = 0; k < visible; k++) {
      const r = o.innerRadius + step * (k + 0.5);
      const side = k % 2 === 0 ? 1 : -1;
      const base = polar(o, angle, r);
      const off = o.sideOffset * side;
      const labelOff = (o.sideOffset + o.labelGap) * side;
      nodes.push({
        index: k,
        base,
        x: round(base.x + perp.x * off),
        y: round(base.y + perp.y * off),
        label: { x: round(base.x + perp.x * labelOff), y: round(base.y + perp.y * labelOff) },
        anchor: anchorFor(perp.x * side),
      });
    }

    const leaf = polar(o, angle, o.leafRadius);
    return {
      roleId: spoke.roleId,
      angle,
      start: polar(o, angle, o.innerRadius - 20),
      leaf,
      leafLabel: polar(o, angle, o.leafRadius + 40),
      leafAnchor: anchorFor(dir.x),
      nodes,
      hiddenCount,
      toggle: overflow ? polar(o, angle, o.innerRadius + step * (visible + 0.5)) : null,
    };
  });
}

/** Square viewBox that fits every spoke including leaf labels. */
export function radialViewBox(options: Partial<RadialOptions> = {}, margin = 140): string {
  const o = { ...DEFAULT_RADIAL, ...options };
  const r = o.leafRadius + margin;
  return `${o.cx - r} ${o.cy - r} ${r * 2} ${r * 2}`;
}

/** Shorten a label for the map; the full text goes into a tooltip. */
export function shortLabel(text: string, max = 18): string {
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`;
}
