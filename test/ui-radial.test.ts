import { describe, expect, it } from "vitest";
import { DEFAULT_RADIAL, layoutRadial, radialViewBox, shortLabel, spokeAngle } from "../src/lib/radial";

const dist = (x: number, y: number) =>
  Math.hypot(x - DEFAULT_RADIAL.cx, y - DEFAULT_RADIAL.cy);

describe("layoutRadial", () => {
  it("returns nothing for no roles", () => {
    expect(layoutRadial([])).toEqual([]);
  });

  it("spreads spokes evenly and starts at the top", () => {
    const spokes = layoutRadial([
      { roleId: "a", sectionCount: 1 },
      { roleId: "b", sectionCount: 1 },
      { roleId: "c", sectionCount: 1 },
      { roleId: "d", sectionCount: 1 },
    ]);
    expect(spokes.map((s) => s.roleId)).toEqual(["a", "b", "c", "d"]);
    // First leaf straight up, second to the right (clockwise in screen coordinates).
    expect(spokes[0].leaf).toEqual({ x: 500, y: 500 - DEFAULT_RADIAL.leafRadius });
    expect(spokes[1].leaf).toEqual({ x: 500 + DEFAULT_RADIAL.leafRadius, y: 500 });
    expect(spokes[1].angle - spokes[0].angle).toBeCloseTo(Math.PI / 2);
    expect(spokes[1].leafAnchor).toBe("start");
    expect(spokes[3].leafAnchor).toBe("end");
    expect(spokes[0].leafAnchor).toBe("middle");
  });

  it("places sections in order, moving outward, between inner and outer radius", () => {
    const [spoke] = layoutRadial([{ roleId: "a", sectionCount: 5 }]);
    expect(spoke.nodes.map((n) => n.index)).toEqual([0, 1, 2, 3, 4]);
    const radii = spoke.nodes.map((n) => dist(n.base.x, n.base.y));
    for (let i = 1; i < radii.length; i++) expect(radii[i]).toBeGreaterThan(radii[i - 1]);
    expect(radii[0]).toBeGreaterThan(DEFAULT_RADIAL.innerRadius);
    expect(radii[radii.length - 1]).toBeLessThan(DEFAULT_RADIAL.outerRadius);
    expect(spoke.hiddenCount).toBe(0);
    expect(spoke.toggle).toBeNull();
  });

  it("alternates nodes on both sides of the spoke", () => {
    const [spoke] = layoutRadial([{ roleId: "a", sectionCount: 2 }]);
    // Spoke points up, so the side offset is horizontal.
    expect(spoke.nodes[0].x).toBeGreaterThan(spoke.nodes[0].base.x);
    expect(spoke.nodes[1].x).toBeLessThan(spoke.nodes[1].base.x);
    expect(spoke.nodes[0].anchor).toBe("start");
    expect(spoke.nodes[1].anchor).toBe("end");
  });

  it("caps a long spoke at 10 sections with a +N tag", () => {
    const [spoke] = layoutRadial([{ roleId: "a", sectionCount: 17 }]);
    expect(spoke.nodes).toHaveLength(10);
    expect(spoke.hiddenCount).toBe(7);
    expect(spoke.toggle).not.toBeNull();
    const last = spoke.nodes[9];
    expect(dist(spoke.toggle!.x, spoke.toggle!.y)).toBeGreaterThan(dist(last.base.x, last.base.y));
  });

  it("shows every section of an expanded spoke and keeps a collapse tag", () => {
    const spokes = layoutRadial(
      [
        { roleId: "a", sectionCount: 17 },
        { roleId: "b", sectionCount: 12 },
      ],
      new Set(["a"]),
    );
    expect(spokes[0].nodes).toHaveLength(17);
    expect(spokes[0].hiddenCount).toBe(0);
    expect(spokes[0].toggle).not.toBeNull();
    expect(spokes[1].nodes).toHaveLength(10);
    expect(spokes[1].hiddenCount).toBe(2);
  });

  it("keeps exactly 10 sections without a tag", () => {
    const [spoke] = layoutRadial([{ roleId: "a", sectionCount: 10 }]);
    expect(spoke.nodes).toHaveLength(10);
    expect(spoke.toggle).toBeNull();
  });
});

describe("helpers", () => {
  it("spokeAngle handles a single spoke", () => {
    expect(spokeAngle(0, 1)).toBeCloseTo(-Math.PI / 2);
  });

  it("radialViewBox is a square around the center", () => {
    expect(radialViewBox({}, 100)).toBe("-30 -30 1060 1060");
  });

  it("shortLabel truncates long text", () => {
    expect(shortLabel("Docker")).toBe("Docker");
    expect(shortLabel("Patterns & Design Principles", 10)).toBe("Patterns …");
  });
});
