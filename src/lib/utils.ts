import { marked } from 'marked';

export interface ArticleMetadata {
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  image?: string;
  reading_time?: number;
}

export interface Article extends ArticleMetadata {
  content: string;
  html: string;
}

/**
 * Simple frontmatter parser that doesn't require Buffer
 */
function parseFrontmatter(content: string): { metadata: Record<string, any>; body: string } {
  const lines = content.split('\n');
  if (lines[0].trim() !== '---') {
    return { metadata: {}, body: content };
  }

  let endIndex = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      endIndex = i;
      break;
    }
  }

  if (endIndex === -1) {
    return { metadata: {}, body: content };
  }

  const frontmatterLines = lines.slice(1, endIndex);
  const metadata: Record<string, any> = {};

  for (const line of frontmatterLines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex > -1) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();

      // Remove quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      // Try to parse as number
      if (!isNaN(Number(value)) && value !== '') {
        metadata[key] = Number(value);
      } else {
        metadata[key] = value;
      }
    }
  }

  const body = lines.slice(endIndex + 1).join('\n');
  return { metadata, body };
}

/**
 * Parse markdown content with frontmatter
 */
export async function parseMarkdown(content: string): Promise<{
  metadata: ArticleMetadata;
  html: string;
}> {
  try {
    const { metadata, body } = parseFrontmatter(content);

    // Use marked.parse (synchronous version)
    let html = '';
    try {
      html = marked.parse(body) as string;
    } catch (e) {
      console.log('Marked parse error:', e);
      // Fallback to simple HTML conversion
      html = body
        .replace(/^### (.*?)$/gm, '<h3>$1</h3>')
        .replace(/^## (.*?)$/gm, '<h2>$1</h2>')
        .replace(/^# (.*?)$/gm, '<h1>$1</h1>')
        .replace(/\n\n/gm, '</p><p>')
        .replace(/^(?!<)/, '<p>')
        .replace(/(?!>)$/, '</p>');
    }

    return {
      metadata: {
        title: metadata.title || 'Untitled',
        slug: metadata.slug || '',
        date: metadata.date || new Date().toISOString().split('T')[0],
        author: metadata.author || 'Anonymous',
        excerpt: metadata.excerpt || '',
        image: metadata.image,
        reading_time: metadata.reading_time || calculateReadingTime(body),
      },
      html,
    };
  } catch (error) {
    console.error('Error parsing markdown:', error, 'Error string:', String(error));
    throw error;
  }
}

/**
 * Calculate reading time in minutes
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Format date to readable format
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Create a URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Extract excerpt from content
 */
export function extractExcerpt(content: string, length: number = 150): string {
  return content.substring(0, length).replace(/<[^>]*>/g, '') + '...';
}
