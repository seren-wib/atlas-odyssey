import { describe, expect, it } from "vitest";
import { labelledRoles } from "../src/lib/labels";

const roles = [
  { id: "devops", sections: [{ id: 1 }, { id: 2 }] },
  { id: "devsecops", sections: [{ id: 3 }] },
];

describe("labelledRoles", () => {
  it("shows no section labels until something is picked", () => {
    expect(labelledRoles(roles, null, null)).toEqual(new Set());
  });

  it("shows the labels of the picked role's branch", () => {
    expect(labelledRoles(roles, "devsecops", null)).toEqual(new Set(["devsecops"]));
  });

  it("also shows the branch that holds the open section", () => {
    expect(labelledRoles(roles, "devsecops", 2)).toEqual(new Set(["devsecops", "devops"]));
  });
});
