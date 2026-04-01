import { writable } from 'svelte/store';
import type { Article, ArticleMetadata } from './utils';

export const currentPage = writable<'home' | 'article'>('home');
export const currentArticleSlug = writable<string>('');
export const articles = writable<Article[]>([]);
export const loading = writable<boolean>(true);
