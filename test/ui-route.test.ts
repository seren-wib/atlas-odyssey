import { describe, expect, it } from "vitest";
import { learningRoute, nextStep, sharedSections } from "../src/lib/route";

const s = (id: number, title: string, partTitle: string) => ({ id, title, partTitle, itemCount: 3, evidencedCount: 0 });

const roles = [
  { id: "devops", title: "DevOps", sections: [s(1, "Linux", "Basics"), s(2, "Git", "Basics"), s(3, "Docker", "Containers")] },
  { id: "devsecops", title: "DevSecOps", sections: [s(4, "Git", "Start"), s(5, "Threat Modeling", "Security")] },
  { id: "network", title: "Network Engineer", sections: [s(6, "Linux", "Start"), s(7, "Git", "Start")] },
];

describe("learningRoute", () => {
  it("keeps the roadmap order and numbers every step", () => {
    const steps = learningRoute(roles[0]).flatMap((p) => p.steps);
    expect(steps.map((x) => [x.order, x.section.title])).toEqual([[1, "Linux"], [2, "Git"], [3, "Docker"]]);
  });

  it("groups consecutive steps under their part", () => {
    expect(learningRoute(roles[0]).map((p) => [p.partTitle, p.steps.length])).toEqual([["Basics", 2], ["Containers", 1]]);
  });
});

describe("sharedSections", () => {
  it("lists section titles found on two or more branches, most shared first", () => {
    expect(sharedSections(roles).map((x) => [x.title, x.roles.length])).toEqual([["Git", 3], ["Linux", 2]]);
  });

  it("points at each branch's own section", () => {
    expect(sharedSections(roles)[0].roles).toEqual([
      { roleId: "devops", roleTitle: "DevOps", sectionId: 2 },
      { roleId: "devsecops", roleTitle: "DevSecOps", sectionId: 4 },
      { roleId: "network", roleTitle: "Network Engineer", sectionId: 7 },
    ]);
  });
});

describe("nextStep", () => {
  it("is the first section that still has unlearned items", () => {
    const role = { sections: [{ ...s(1, "Linux", "Basics"), evidencedCount: 3 }, s(2, "Git", "Basics"), s(3, "Docker", "Containers")] };
    expect(nextStep(role)).toEqual({ order: 2, section: role.sections[1] });
  });

  it("is null when every section is done", () => {
    expect(nextStep({ sections: [{ ...s(1, "Linux", "Basics"), evidencedCount: 3 }] })).toBeNull();
  });
});
