// Side-panel data for the leaf (a role's learning route) and the root
// (sections that several branches of the family share).
import type { RoleBranch, SectionNode } from "../../shared/types";

export interface RoutePart {
  partTitle: string;
  steps: { order: number; section: SectionNode }[];
}

/** A role's sections in roadmap order, numbered and grouped by consecutive part. */
export function learningRoute(role: Pick<RoleBranch, "sections">): RoutePart[] {
  const parts: RoutePart[] = [];
  role.sections.forEach((section, i) => {
    const last = parts[parts.length - 1];
    const step = { order: i + 1, section };
    if (last && last.partTitle === section.partTitle) last.steps.push(step);
    else parts.push({ partTitle: section.partTitle, steps: [step] });
  });
  return parts;
}

export interface SharedSection {
  title: string;
  roles: { roleId: string; roleTitle: string; sectionId: number }[];
}

/** Section titles that appear on two or more branches, most shared first. */
export function sharedSections(roles: Pick<RoleBranch, "id" | "title" | "sections">[]): SharedSection[] {
  const byTitle = new Map<string, SharedSection>();
  for (const role of roles) {
    for (const section of role.sections) {
      const entry = byTitle.get(section.title) ?? { title: section.title, roles: [] };
      if (!entry.roles.some((r) => r.roleId === role.id)) {
        entry.roles.push({ roleId: role.id, roleTitle: role.title, sectionId: section.id });
      }
      byTitle.set(section.title, entry);
    }
  }
  return [...byTitle.values()]
    .filter((x) => x.roles.length >= 2)
    .sort((a, b) => b.roles.length - a.roles.length || a.title.localeCompare(b.title));
}

/** Where to continue: the first section that still has items without evidence. */
export function nextStep(role: Pick<RoleBranch, "sections">): { order: number; section: SectionNode } | null {
  const index = role.sections.findIndex((s) => s.evidencedCount < s.itemCount);
  return index < 0 ? null : { order: index + 1, section: role.sections[index] };
}
