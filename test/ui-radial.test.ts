import { describe, expect, it } from "vitest";
import {
  DEFAULT_RADIAL,
  islandOutline,
  labelBox,
  layoutRadial,
  pathD,
  radialViewBox,
  shortLabel,
  wobblyRing,
  type SpokeInput,
} from "../src/lib/radial";

const { cx, cy } = DEFAULT_RADIAL;
const dist = (p: { x: number; y: number }) => Math.hypot(p.x - cx, p.y - cy);

const eight: SpokeInput[] = Array.from({ length: 8 }, (_, i) => ({
  roleId: `role-${i}`,
  sectionTitles: Array.from({ length: 12 }, (_, k) => `Section title number ${k} of role ${i}`),
}));

describe("layoutRadial", () => {
  it("returns nothing for no roles", () => {
    expect(layoutRadial([])).toEqual([]);
  });

  it("is deterministic for the same roles", () => {
    expect(layoutRadial(eight)).toEqual(layoutRadial(eight));
  });

  it("bends each branch instead of drawing a straight line", () => {
    for (const spoke of layoutRadial(eight)) {
      const { start, leaf, path } = spoke;
      const len = Math.hypot(leaf.x - start.x, leaf.y - start.y);
      // Largest distance of a path point from the straight chord start -> leaf.
      const bulge = Math.max(
        ...path.map((p) => Math.abs((leaf.x - start.x) * (start.y - p.y) - (start.x - p.x) * (leaf.y - start.y)) / len),
      );
      expect(bulge).toBeGreaterThan(8);
    }
  });

  it("varies leaf distance and angle gaps like a hand-drawn map", () => {
    const spokes = layoutRadial(eight);
    const radii = spokes.map((s) => dist(s.leaf));
    expect(new Set(radii.map((r) => Math.round(r))).size).toBeGreaterThan(1);
    for (const r of radii) {
      expect(r).toBeGreaterThan(DEFAULT_RADIAL.leafRadius - 45);
      expect(r).toBeLessThan(DEFAULT_RADIAL.leafRadius + 45);
    }
    // No branch lies exactly horizontal, where labels collide along the line.
    for (const s of spokes) expect(Math.abs(Math.sin(s.angle))).toBeGreaterThan(0.08);
  });

  it("keeps sections in order, moving outward", () => {
    const [spoke] = layoutRadial([{ roleId: "a", sectionTitles: ["a", "b", "c", "d", "e"] }]);
    expect(spoke.nodes.map((n) => n.index)).toEqual([0, 1, 2, 3, 4]);
    const radii = spoke.nodes.map((n) => dist(n.base));
    for (let i = 1; i < radii.length; i++) expect(radii[i]).toBeGreaterThan(radii[i - 1]);
    expect(radii[0]).toBeGreaterThan(DEFAULT_RADIAL.innerRadius - 5);
  });

  it("never draws two visible labels on top of each other", () => {
    const boxes = layoutRadial(eight)
      .flatMap((s) => s.nodes)
      .filter((n) => !n.labelHidden)
      .map((n) => n.box);
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
        expect(overlap, `label ${i} overlaps ${j}`).toBe(false);
      }
    }
    // Most labels still show.
    expect(boxes.length).toBeGreaterThan(eight.length * 10 * 0.6);
  });

  it("hangs each section on a long, bent twig", () => {
    for (const node of layoutRadial(eight).flatMap((s) => s.nodes)) {
      const len = Math.hypot(node.x - node.base.x, node.y - node.base.y);
      expect(len).toBeGreaterThan(20);
      // The control point bends the twig away from the straight base -> node segment.
      const { twig, base } = node;
      const off = Math.abs((node.x - base.x) * (base.y - twig.y) - (base.x - twig.x) * (node.y - base.y)) / len;
      expect(off).toBeGreaterThan(3);
    }
  });

  it("makes twigs of bigger sections longer", () => {
    const [spoke] = layoutRadial([
      { roleId: "a", sectionTitles: ["small", "big", "mid", "tiny"], sectionSizes: [4, 40, 8, 1] },
    ]);
    const len = spoke.nodes.map((n) => Math.hypot(n.x - n.base.x, n.y - n.base.y));
    expect(len[1]).toBeGreaterThan(len[2]);
    expect(len[2]).toBeGreaterThan(len[0]);
    expect(len[0]).toBeGreaterThan(len[3]);
    expect(len[1] / len[3]).toBeGreaterThan(1.8);
  });

  it("caps a long spoke at 10 sections with a +N tag and expands on request", () => {
    const spoke = { roleId: "a", sectionTitles: Array.from({ length: 14 }, (_, i) => `s${i}`) };
    const [collapsed] = layoutRadial([spoke]);
    expect(collapsed.nodes).toHaveLength(10);
    expect(collapsed.hiddenCount).toBe(4);
    expect(collapsed.toggle).not.toBeNull();
    const [open] = layoutRadial([spoke], new Set(["a"]));
    expect(open.nodes).toHaveLength(14);
    expect(open.hiddenCount).toBe(0);
    expect(open.toggle).not.toBeNull();
  });

  it("keeps exactly 10 sections without a tag", () => {
    const [spoke] = layoutRadial([{ roleId: "a", sectionTitles: Array.from({ length: 10 }, (_, i) => `s${i}`) }]);
    expect(spoke.nodes).toHaveLength(10);
    expect(spoke.toggle).toBeNull();
  });
});

describe("helpers", () => {
  it("islandOutline is an irregular blob, not a circle", () => {
    const points = islandOutline({ x: 0, y: 0 }, 20, "role-a");
    const radii = points.map((p) => Math.hypot(p.x, p.y));
    expect(Math.max(...radii) - Math.min(...radii)).toBeGreaterThan(20 * 0.12);
    for (const r of radii) expect(Math.abs(r - 20) / 20).toBeLessThan(0.3);
    expect(islandOutline({ x: 0, y: 0 }, 20, "role-a")).toEqual(points);
    expect(islandOutline({ x: 0, y: 0 }, 20, "role-b")).not.toEqual(points);
  });

  it("wobblyRing is a closed path whose radius varies a little", () => {
    const points = wobblyRing(300, "seed");
    const radii = points.map(dist);
    expect(Math.max(...radii) - Math.min(...radii)).toBeGreaterThan(5);
    for (const r of radii) expect(Math.abs(r - 300) / 300).toBeLessThan(0.08);
    expect(pathD(points, true).endsWith("Z")).toBe(true);
  });

  it("labelBox grows with text length and respects the anchor", () => {
    const short = labelBox({ x: 100, y: 100 }, "start", "abc");
    const long = labelBox({ x: 100, y: 100 }, "start", "abcdefghijkl");
    expect(long.w).toBeGreaterThan(short.w);
    expect(short.x).toBe(100);
    expect(labelBox({ x: 100, y: 100 }, "end", "abc").x + short.w).toBeCloseTo(100);
  });

  it("radialViewBox is centered and wider than tall for side labels", () => {
    const [x, y, w, h] = radialViewBox().split(" ").map(Number);
    expect(w).toBeGreaterThan(h);
    expect(x + w / 2).toBe(cx);
    expect(y + h / 2).toBe(cy);
  });

  it("shortLabel truncates long text", () => {
    expect(shortLabel("short")).toBe("short");
    expect(shortLabel("a very long section title here", 10)).toBe("a very lo…");
  });
});
