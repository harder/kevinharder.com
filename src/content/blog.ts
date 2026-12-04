import { getCollection } from 'astro:content';

export const blogDescription =
  'Notes on software, the open web, and what I’m building.';

const postDateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC'
});

export function formatPostDate(date: string) {
  return postDateFormatter.format(new Date(date));
}

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  return posts.sort(
    (left, right) =>
      right.data.published.localeCompare(left.data.published) ||
      left.id.localeCompare(right.id)
  );
}
