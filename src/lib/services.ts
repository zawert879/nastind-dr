import { parseMarkdown } from './utils';
import type { Article } from './utils';
import { articleFiles } from './articles/index';

/**
 * Load all articles from the articles directory
 */
export async function loadAllArticles(): Promise<Article[]> {
  try {
    const articles: Article[] = [];

    for (const [slug, content] of Object.entries(articleFiles)) {
      try {
        const { metadata, html } = await parseMarkdown(content);

        articles.push({
          ...metadata,
          // Use slug from metadata if available, otherwise use the key from articleFiles
          slug: metadata.slug || slug,
          content,
          html,
        });
      } catch (error) {
        console.error(`Error loading article with slug ${slug}:`, error);
      }
    }

    // Sort by date descending
    articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    console.log('Loaded articles:', articles.length, articles.map(a => a.slug));

    return articles;
  } catch (error) {
    console.error('Error loading articles:', error);
    return [];
  }
}

/**
 * Get a single article by slug
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const articles = await loadAllArticles();
  return articles.find(article => article.slug === slug) || null;
}
