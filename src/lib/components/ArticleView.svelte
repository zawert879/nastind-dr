<script lang="ts">
  import type { Article } from '../utils';
  import { formatDate } from '../utils';

  export let article: Article;
</script>

<article class="container-main py-8 md:py-12">
  {#if article.image}
    <div class="mb-12 -mx-4 md:mx-0 md:rounded-2xl overflow-hidden h-96 md:h-[500px]">
      <img
        src={article.image}
        alt={article.title}
        class="w-full h-full object-cover"
      />
    </div>
  {/if}

  <div class="max-w-3xl mx-auto">
    <header class="mb-12 pb-8 border-b border-slate-700">
      <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
        {article.title}
      </h1>

      <div class="flex flex-wrap gap-6 text-slate-400">
        <div class="flex items-center gap-2">
          <span class="text-blue-400 font-semibold">{article.author}</span>
        </div>
        <div>•</div>
        <time datetime={article.date} class="hover:text-slate-300 transition-colors">{formatDate(article.date)}</time>
        {#if article.reading_time}
          <div>•</div>
          <span>{article.reading_time} min read</span>
        {/if}
      </div>
    </header>

    <div class="prose prose-invert max-w-none prose-headings:font-bold prose-headings:text-white prose-a:text-blue-400 prose-a:hover:text-blue-300 prose-strong:text-slate-100 prose-code:text-blue-300 prose-pre:bg-slate-800 prose-pre:border prose-pre:border-slate-700 overflow-x-auto">
      {@html article.html}
    </div>
  </div>

  <div class="max-w-3xl mx-auto mt-16 pt-8 border-t border-slate-700">
    <div class="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-xl border border-slate-700/50">
      <p class="text-slate-300 mb-0">
        Thank you for reading. Share this article with someone who appreciates luxury and sophistication.
      </p>
    </div>
  </div>
</article>
