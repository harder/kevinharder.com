import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects');

  return projects.sort(
    (left, right) =>
      left.data.order - right.data.order || left.id.localeCompare(right.id)
  );
}
