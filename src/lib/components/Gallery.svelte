<script lang="ts">
  import ArticleCard from './ArticleCard.svelte';
  import type { Article } from '../utils';

  export let articles: Article[] = [];
</script>

<section class="py-12 md:py-20">
  <div class="container-main">
    <div class="mb-16">
      <h2 class="text-4xl md:text-5xl font-bold text-white mb-4">
        Featured Stories
      </h2>
      <p class="text-slate-400 text-lg md:text-xl max-w-2xl">
        Discover curated articles about luxury lifestyle, design trends, and modern sophistication
      </p>
      <div class="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-6"></div>
    </div>

    {#if articles.length > 0}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {#each articles as article (article.slug)}
          <ArticleCard {article} />
        {/each}
      </div>
    {:else}
      <div class="text-center py-20">
        <p class="text-slate-400 text-lg">
          No articles found yet. Check back soon for new content!
        </p>
      </div>
    {/if}
  </div>
</section>
