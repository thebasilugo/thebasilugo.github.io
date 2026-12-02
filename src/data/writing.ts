// Articles are Markdown files in src/content/writing/. Frontmatter: title, date (YYYY-MM-DD), summary.
const mods = import.meta.glob('../content/writing/*.md', { eager: true }) as Record<string, any>;
export const posts = Object.entries(mods)
  .map(([f, m]) => ({
    slug: f.split('/').pop()!.replace(/\.md$/, ''),
    title: m.frontmatter.title as string,
    summary: m.frontmatter.summary as string,
    date: new Date(m.frontmatter.date).toISOString().slice(0, 10),
    Content: m.Content,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));
