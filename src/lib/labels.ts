// Which branches draw their section labels. Labels appear only on demand so the
// map stays light: the picked role's branch and the branch of the open section.

export function labelledRoles(
  roles: { id: string; sections: { id: number }[] }[],
  selectedRoleId: string | null,
  selectedSectionId: number | null,
): Set<string> {
  const shown = new Set<string>();
  if (selectedRoleId) shown.add(selectedRoleId);
  if (selectedSectionId !== null) {
    const owner = roles.find((r) => r.sections.some((s) => s.id === selectedSectionId));
    if (owner) shown.add(owner.id);
  }
  return shown;
}
