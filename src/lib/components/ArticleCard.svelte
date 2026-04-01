<script lang="ts">
  import { currentPage, currentArticleSlug } from '../store';
  import type { Article } from '../utils';
  import { formatDate } from '../utils';

  export let article: Article;

  function viewArticle() {
    currentArticleSlug.set(article.slug);
    currentPage.set('article');
    window.scrollTo(0, 0);
  }
</script>

<button
  on:click={viewArticle}
  class="article-card group text-left transition-all hover:no-underline"
  aria-label={`Read article: ${article.title}`}
>
  <div class="relative overflow-hidden h-48 md:h-56 lg:h-64">
    {#if article.image}
      <img
        src={article.image}
        alt={article.title}
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    {:else}
      <div class="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-5xl">
        📰
      </div>
    {/if}
    <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
  </div>

  <div class="article-card-content">
    <div class="flex items-center justify-between mb-3">
      <div class="article-card-date">
        {formatDate(article.date)}
      </div>
      {#if article.reading_time}
        <span class="text-xs px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30">
          {article.reading_time} min
        </span>
      {/if}
    </div>

    <h2 class="article-card-title line-clamp-2 group-hover:text-blue-300 transition-colors">
      {article.title}
    </h2>

    <p class="article-card-excerpt">
      {article.excerpt}
    </p>

    <div class="mt-5 flex items-center text-blue-400 group-hover:text-blue-300 transition-colors font-semibold text-sm">
      <span>Read Article</span>
      <span class="ml-2 group-hover:translate-x-1 transition-transform">→</span>
    </div>
  </div>
</button>

<style>
  :global(.line-clamp-2) {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  :global(.line-clamp-3) {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  button {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
  }
</style>
