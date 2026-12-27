import { getCollection, type CollectionEntry } from 'astro:content';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2024-09" -> "Sep 2024"; "present" -> "present". */
export function formatMonth(value: string): string {
  if (value === 'present') return 'present';
  const [year, month] = value.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

export function formatRange(start: string, end: string): string {
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

/** Sortable key where "present" sorts after every real month. */
const endKey = (end: string) => (end === 'present' ? '9999-99' : end);

/** Roles, newest first: ongoing roles on top, then by end date, then start date. */
export async function getRoles(): Promise<CollectionEntry<'roles'>[]> {
  const roles = await getCollection('roles');
  return roles.sort(
    (a, b) =>
      endKey(b.data.end).localeCompare(endKey(a.data.end)) ||
      b.data.start.localeCompare(a.data.start),
  );
}

export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getCertificates(): Promise<CollectionEntry<'certificates'>[]> {
  const certs = await getCollection('certificates');
  return certs.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export interface MatrixColumn {
  /** Anchor of the role or project this column describes. */
  id: string;
  label: string;
  kind: 'role' | 'project';
  tools: Set<string>;
}

/**
 * Skills-against-work matrix, built only from the `tools` lists of roles and
 * projects. Rows: every tool used at least once, most used first.
 */
export async function getSkillMatrix() {
  const [roles, projects] = await Promise.all([getRoles(), getProjects()]);
  const columns: MatrixColumn[] = [
    ...roles.map((r) => ({ id: r.id, label: r.data.short, kind: 'role' as const, tools: new Set(r.data.tools) })),
    ...projects.map((p) => ({ id: p.id, label: p.data.short, kind: 'project' as const, tools: new Set(p.data.tools) })),
  ];
  const counts = new Map<string, number>();
  for (const col of columns) for (const tool of col.tools) counts.set(tool, (counts.get(tool) ?? 0) + 1);
  const rows = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en', { sensitivity: 'base' }))
    .map(([tool]) => tool);
  return { columns, rows };
}
