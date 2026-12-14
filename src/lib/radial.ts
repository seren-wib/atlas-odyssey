// Pure geometry for the radial skill tree (ADR-004). No DOM, no React.
//
// One branch per role starts at the root and ends at the role leaf. To read like a
// hand-drawn map rather than a chart, every branch is bent, spaced unevenly and
// jittered with a random generator seeded by the role id, so the same roles always
// get the same map. Section labels are placed greedily: a label that would overlap
// one already placed tries the other side and a wider gap, and is hidden (shown on
// hover) when nothing fits. Long branches show the first `maxVisible` sections and
// a "+N" tag in the next slot until expanded.

export interface RadialOptions {
  cx: number;
  cy: number;
  /** Distance where section slots start (outside the root circle). */
  innerRadius: number;
  /** Distance where section slots end. */
  outerRadius: number;
  /** Average distance of the role leaf. */
  leafRadius: number;
  /** Sections shown on a collapsed branch. */
  maxVisible: number;
  /** Average perpendicular offset of a section node from its branch. */
  sideOffset: number;
  /** Gap between a node and its label. */
  labelGap: number;
}

export const DEFAULT_RADIAL: RadialOptions = {
  cx: 500,
  cy: 500,
  innerRadius: 140,
  outerRadius: 480,
  leafRadius: 530,
  maxVisible: 10,
  sideOffset: 30,
  labelGap: 13,
};

export type Anchor = "start" | "middle" | "end";

export interface Point {
  x: number;
  y: number;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PathPoint extends Point {
  /** Distance from the center. */
  r: number;
}

export interface NodeLayout extends Point {
  /** Index into the role's sections array. */
  index: number;
  /** Distance of `base` from the center. */
  r: number;
  /** Point on the branch the node hangs from. */
  base: Point;
  /** Control point of the curved twig from `base` to the node. */
  twig: Point;
  label: Point;
  anchor: Anchor;
  box: Box;
  /** True when no free spot was found; the label shows only on hover or selection. */
  labelHidden: boolean;
}

export interface SpokeLayout {
  roleId: string;
  /** Radians of the leaf direction, 0 = right, -PI/2 = up. */
  angle: number;
  start: Point;
  /** Bent branch from `start` to `leaf`, ordered outward. */
  path: PathPoint[];
  leaf: Point;
  leafLabel: Point;
  leafAnchor: Anchor;
  nodes: NodeLayout[];
  hiddenCount: number;
  /** Where the "+N" / collapse tag goes; null when the branch needs no tag. */
  toggle: Point | null;
}

export interface SpokeInput {
  roleId: string;
  /** Label text of each section in order; used to size labels for overlap checks. */
  sectionTitles: string[];
  /** Item count of each section; bigger sections hang on longer twigs. */
  sectionSizes?: number[];
  /** Leaf title, kept clear of section labels when given. */
  roleTitle?: string;
}

const round = (n: number) => Math.round(n * 10) / 10;

/** Deterministic 32-bit hash of a string (FNV-1a). */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Seeded generator in [0, 1) (mulberry32). */
function rng(seed: string): () => number {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const spread = (rand: () => number, amount: number) => (rand() * 2 - 1) * amount;

function anchorFor(dx: number): Anchor {
  if (dx > 0.3) return "start";
  if (dx < -0.3) return "end";
  return "middle";
}

const CHAR_W = 6.9;
const LABEL_H = 16;

/** Estimated box of an 11px label drawn at `at` with the given anchor. */
export function labelBox(at: Point, anchor: Anchor, text: string): Box {
  const w = round(text.length * CHAR_W + 4);
  const x = anchor === "start" ? at.x : anchor === "end" ? at.x - w : at.x - w / 2;
  return { x: round(x), y: round(at.y - LABEL_H / 2), w, h: LABEL_H };
}

const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

interface Branch {
  angle: number;
  bend: number;
  leafR: number;
  startR: number;
}

function branchPoint(o: RadialOptions, b: Branch, r: number): PathPoint {
  const t = Math.min(Math.max((r - b.startR) / (b.leafR - b.startR), 0), 1);
  // The branch leaves the root and reaches the leaf on `angle`, bowing sideways in between.
  const theta = b.angle + b.bend * Math.sin(Math.PI * t) + b.bend * 0.35 * Math.sin(2 * Math.PI * t);
  return { x: round(o.cx + Math.cos(theta) * r), y: round(o.cy + Math.sin(theta) * r), r: round(r) };
}

/** Unit normal of the branch at distance r. */
function normalAt(o: RadialOptions, b: Branch, r: number): Point {
  const p = branchPoint(o, b, r - 2);
  const q = branchPoint(o, b, r + 2);
  const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
  return { x: -(q.y - p.y) / len, y: (q.x - p.x) / len };
}

export function layoutRadial(
  spokes: SpokeInput[],
  expanded: ReadonlySet<string> = new Set(),
  options: Partial<RadialOptions> = {},
): SpokeLayout[] {
  const o = { ...DEFAULT_RADIAL, ...options };
  const n = spokes.length;
  const gap = (2 * Math.PI) / Math.max(n, 1);

  // Obstacles every label must avoid: the root disc and the leaf titles.
  const placed: Box[] = [{ x: o.cx - 76, y: o.cy - 76, w: 152, h: 152 }];

  const layouts = spokes.map((spoke, i) => {
    const rand = rng(spoke.roleId);
    let angle = -Math.PI / 2 + gap * i + gap * 0.18 + spread(rand, gap * 0.16);
    // A nearly horizontal branch stacks its labels on one line; tilt it a little.
    if (Math.abs(Math.sin(angle)) < 0.12) angle += Math.sign(Math.cos(angle) || 1) * 0.16;
    const bendSign = rand() < 0.5 ? -1 : 1;
    const branch: Branch = {
      angle,
      bend: bendSign * (0.12 + rand() * 0.1),
      leafR: o.leafRadius + spread(rand, 34),
      startR: 68, // edge of the root disc, so every branch grows out of it
    };

    const count = spoke.sectionTitles.length;
    const isExpanded = expanded.has(spoke.roleId);
    const overflow = count > o.maxVisible;
    const visible = isExpanded || !overflow ? count : o.maxVisible;
    const slots = visible + (overflow ? 1 : 0);
    const outer = Math.min(o.outerRadius, branch.leafR - 45);
    const step = slots > 0 ? (outer - o.innerRadius) / slots : 0;

    const radii: number[] = [];
    for (let k = 0; k < visible; k++) radii.push(o.innerRadius + step * (k + 0.5) + spread(rand, step * 0.28));
    const sides = radii.map((_, k) => (k % 2 === 0 ? 1 : -1) * (rand() < 0.2 ? -1 : 1));
    const offsets = radii.map((_, k) => {
      const jitter = 0.9 + rand() * 0.2;
      const size = spoke.sectionSizes?.[k];
      if (size === undefined) return o.sideOffset * (0.75 + rand() * 0.6);
      // Log scale: 1 item ~20, 4 ~33, 8 ~42, 50+ capped at 64.
      return Math.min(10 + 10 * Math.log2(1 + size), 64) * jitter;
    });

    const path: PathPoint[] = [];
    const STEPS = 28;
    for (let s = 0; s <= STEPS; s++) path.push(branchPoint(o, branch, branch.startR + ((branch.leafR - branch.startR) * s) / STEPS));

    const leaf = branchPoint(o, branch, branch.leafR);
    const leafAngle = Math.atan2(leaf.y - o.cy, leaf.x - o.cx);
    const leafLabel = {
      x: round(o.cx + Math.cos(leafAngle) * (branch.leafR + 42)),
      y: round(o.cy + Math.sin(leafAngle) * (branch.leafR + 42)),
    };
    const leafAnchor = anchorFor(Math.cos(leafAngle));
    placed.push({ x: leaf.x - 46, y: leaf.y - 46, w: 92, h: 92 });
    if (spoke.roleTitle) {
      const b = labelBox(leafLabel, leafAnchor, spoke.roleTitle);
      placed.push({ ...b, w: b.w * 1.5, x: leafAnchor === "end" ? b.x - b.w * 0.5 : leafAnchor === "middle" ? b.x - b.w * 0.25 : b.x, h: 20, y: b.y - 4 });
    }

    return {
      spoke,
      branch,
      radii,
      sides,
      offsets,
      layout: {
        roleId: spoke.roleId,
        angle: leafAngle,
        start: branchPoint(o, branch, branch.startR),
        path,
        leaf,
        leafLabel,
        leafAnchor,
        nodes: [] as NodeLayout[],
        hiddenCount: count - visible,
        toggle: overflow ? branchPoint(o, branch, o.innerRadius + step * (visible + 0.5)) : null,
      } satisfies SpokeLayout,
    };
  });

  for (const l of layouts) {
    if (l.layout.toggle) placed.push({ x: l.layout.toggle.x - 18, y: l.layout.toggle.y - 11, w: 36, h: 22 });
  }

  // Place labels inner ring first, round-robin across branches, so the crowded
  // center gets first pick and no branch hogs the space.
  const maxVisible = Math.max(0, ...layouts.map((l) => l.radii.length));
  for (let k = 0; k < maxVisible; k++) {
    for (const l of layouts) {
      if (k >= l.radii.length) continue;
      const r = l.radii[k];
      const base = branchPoint(o, l.branch, r);
      const normal = normalAt(o, l.branch, r);
      const text = l.spoke.sectionTitles[k];
      let chosen: NodeLayout | null = null;
      let fallback: NodeLayout | null = null;
      for (const side of [l.sides[k], -l.sides[k]]) {
        for (const extra of [0, 12, 26]) {
          // Twigs grow forward along the branch and curve out to the node, like a real sprig.
          const tangent = { x: normal.y, y: -normal.x };
          const off = l.offsets[k] * side;
          const fwd = l.offsets[k] * 0.45;
          const node = {
            x: round(base.x + normal.x * off + tangent.x * fwd),
            y: round(base.y + normal.y * off + tangent.y * fwd),
          };
          const twig = {
            x: round(base.x + tangent.x * fwd * 1.1 + normal.x * off * 0.3),
            y: round(base.y + tangent.y * fwd * 1.1 + normal.y * off * 0.3),
          };
          const labelOff = (o.labelGap + extra) * side;
          const label = { x: round(node.x + normal.x * labelOff), y: round(node.y + normal.y * labelOff) };
          const anchor = anchorFor(normal.x * side);
          const box = labelBox(label, anchor, text);
          const dot = { x: node.x - 12, y: node.y - 12, w: 24, h: 24 };
          const candidate: NodeLayout = { index: k, r: round(r), base: { x: base.x, y: base.y }, twig, ...node, label, anchor, box, labelHidden: false };
          fallback ??= candidate;
          if (!placed.some((p) => overlaps(p, box) || overlaps(p, dot))) {
            chosen = candidate;
            break;
          }
        }
        if (chosen) break;
      }
      const node = chosen ?? { ...fallback!, labelHidden: true };
      if (chosen) placed.push(chosen.box);
      placed.push({ x: node.x - 12, y: node.y - 12, w: 24, h: 24 });
      l.layout.nodes.push(node);
    }
  }

  return layouts.map((l) => l.layout);
}

/** A slightly uneven circle, like a coastline drawn by hand. */
export function wobblyRing(radius: number, seed: string, options: Partial<RadialOptions> = {}): Point[] {
  const o = { ...DEFAULT_RADIAL, ...options };
  const rand = rng(seed);
  const a = rand() * Math.PI * 2;
  const b = rand() * Math.PI * 2;
  const points: Point[] = [];
  const N = 72;
  for (let i = 0; i < N; i++) {
    const t = (2 * Math.PI * i) / N;
    const r = radius * (1 + 0.035 * Math.sin(3 * t + a) + 0.02 * Math.sin(7 * t + b));
    points.push({ x: round(o.cx + Math.cos(t) * r), y: round(o.cy + Math.sin(t) * r) });
  }
  return points;
}

/** Irregular closed outline around `center`, shaped like the islands on the family map. */
export function islandOutline(center: Point, radius: number, seed: string): Point[] {
  const rand = rng(seed);
  const phases = [rand(), rand(), rand()].map((p) => p * Math.PI * 2);
  const amps = [0.1 + rand() * 0.06, 0.05 + rand() * 0.04, 0.03 + rand() * 0.02];
  const points: Point[] = [];
  const N = 28;
  for (let i = 0; i < N; i++) {
    const t = (2 * Math.PI * i) / N;
    const r =
      radius *
      (1 + amps[0] * Math.sin(2 * t + phases[0]) + amps[1] * Math.sin(3 * t + phases[1]) + amps[2] * Math.sin(5 * t + phases[2]));
    points.push({ x: round(center.x + Math.cos(t) * r), y: round(center.y + Math.sin(t) * r) });
  }
  return points;
}

/** Smooth SVG path through the points (quadratic curves through midpoints). */
export function pathD(points: Point[], closed = false): string {
  if (points.length === 0) return "";
  if (points.length < 3) return `M${points.map((p) => `${p.x} ${p.y}`).join(" L")}${closed ? " Z" : ""}`;
  const mid = (p: Point, q: Point) => ({ x: round((p.x + q.x) / 2), y: round((p.y + q.y) / 2) });
  if (closed) {
    const all = [...points, points[0]];
    let d = `M${mid(all[0], all[1]).x} ${mid(all[0], all[1]).y}`;
    for (let i = 1; i < all.length; i++) {
      const next = all[(i + 1) % all.length] ?? all[1];
      const m = mid(all[i], i + 1 < all.length ? next : all[1]);
      d += ` Q${all[i].x} ${all[i].y} ${m.x} ${m.y}`;
    }
    return `${d} Z`;
  }
  let d = `M${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const m = mid(points[i], points[i + 1]);
    d += ` Q${points[i].x} ${points[i].y} ${m.x} ${m.y}`;
  }
  const last = points[points.length - 1];
  return `${d} L${last.x} ${last.y}`;
}

/** ViewBox centered on the root; wider than tall so leaf titles on the left and right fit. */
export function radialViewBox(options: Partial<RadialOptions> = {}, margin = 130, sideMargin = 300): string {
  const o = { ...DEFAULT_RADIAL, ...options };
  const ry = o.leafRadius + margin;
  const rx = o.leafRadius + sideMargin;
  return `${o.cx - rx} ${o.cy - ry} ${rx * 2} ${ry * 2}`;
}

/** Shorten a label for the map; the full text goes into a tooltip. */
export function shortLabel(text: string, max = 18): string {
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`;
}
