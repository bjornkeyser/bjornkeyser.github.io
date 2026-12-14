import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects, newest first. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function projectYear(project: Project): string {
  return project.data.period ?? String(project.data.date.getFullYear());
}

/** Other projects ranked by how many tags they share with this one. */
export function relatedProjects(project: Project, all: Project[], count = 3): Project[] {
  const tags = new Set(project.data.tags);
  return all
    .filter((other) => other.id !== project.id)
    .map((other) => ({ other, shared: other.data.tags.filter((tag) => tags.has(tag)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.other.data.date.valueOf() - a.other.data.date.valueOf())
    .slice(0, count)
    .map(({ other }) => other);
}
