<script lang="ts">
  import { onMount } from 'svelte';
  import Header from './lib/components/Header.svelte';
  import Gallery from './lib/components/Gallery.svelte';
  import ArticleView from './lib/components/ArticleView.svelte';
  import { currentPage, currentArticleSlug, articles, loading } from './lib/store';
  import { loadAllArticles } from './lib/services';
  import type { Article } from './lib/utils';

  let currentArticle: Article | null = null;
  let displayedArticles: Article[] = [];
  let allLoadedArticles: Article[] = [];
  let isInitialized = false;

  onMount(async () => {
    // Load all articles on mount
    const loadedArticles = await loadAllArticles();
    allLoadedArticles = loadedArticles;
    articles.set(loadedArticles);
    displayedArticles = loadedArticles;

    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }

    // Handle URL-based routing based on current pathname
    const path = window.location.pathname;
    const slug = path.split('/article/')[1];
    
    if (slug) {
      // Find article from loaded articles
      const article = loadedArticles.find(a => a.slug === slug);
      if (article) {
        currentArticle = article;
        currentArticleSlug.set(slug);
        currentPage.set('article');
      } else {
        // Article not found, go home
        currentPage.set('home');
      }
    } else {
      // No article in URL, go home
      currentPage.set('home');
    }

    // Mark as initialized so subscriptions work correctly after this point
    isInitialized = true;
    loading.set(false);
  });

  // Subscribe to page changes (only after initialization)
  const unsubscribePage = currentPage.subscribe((page) => {
    if (!isInitialized) return; // Skip until after onMount
    
    if (page === 'home') {
      currentArticle = null;
      window.history.pushState({}, '', '/');
    }
  });

  // Subscribe to article slug changes (only after initialization)
  const unsubscribeSlug = currentArticleSlug.subscribe((slug) => {
    if (!isInitialized) return; // Skip until after onMount
    
    if (slug) {
      // Try to find in already loaded articles first
      const article = allLoadedArticles.find(a => a.slug === slug);
      if (article) {
        currentArticle = article;
        window.history.pushState({}, article.title, `/article/${slug}`);
      }
    } else {
      currentArticle = null;
    }
  });

  // Subscribe to articles changes
  const unsubscribeArticles = articles.subscribe((newArticles) => {
    displayedArticles = newArticles;
  });

  function getCurrentArticle(): Article | null {
    return currentArticle;
  }

  // Update page title based on current page
  $: if (typeof document !== 'undefined') {
    document.title = $currentPage === 'article' && currentArticle 
      ? `${currentArticle.title} - Luxury Magazine`
      : 'Luxury Magazine';
  }
</script>

<div class="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
  <Header />

  <main>
    {#if $loading}
      <div class="container-main py-16 text-center">
        <p class="text-lg text-gray-600 dark:text-gray-400">Loading magazine...</p>
      </div>
    {:else if $currentPage === 'article'}
      {#if getCurrentArticle()}
        <ArticleView article={getCurrentArticle() || { title: '', slug: '', date: '', author: '', excerpt: '', content: '', html: '' }} />
      {:else}
        <div class="container-main py-20 text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Article Not Found</h2>
          <p class="text-slate-400 mb-8 text-lg">
            Sorry, the article you're looking for doesn't exist.
          </p>
          <button
            on:click={() => currentPage.set('home')}
            class="btn-primary"
          >
            ← Return to Magazine
          </button>
        </div>
      {/if}
    {:else}
      <Gallery articles={displayedArticles} />
    {/if}
  </main>

  <footer class="border-t border-slate-700/30 bg-gradient-to-t from-slate-900 to-slate-800/50 mt-24 md:mt-32">
    <div class="container-main py-12 md:py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h3 class="text-white font-bold mb-4">Luxury Magazine</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            A modern digital publication celebrating luxury, design, and lifestyle excellence.
          </p>
        </div>
        <div>
          <h3 class="text-white font-bold mb-4">Categories</h3>
          <ul class="space-y-2 text-sm text-slate-400">
            <li><a href="#" class="hover:text-blue-400 transition-colors">Interior Design</a></li>
            <li><a href="#" class="hover:text-blue-400 transition-colors">Fashion</a></li>
            <li><a href="#" class="hover:text-blue-400 transition-colors">Lifestyle</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold mb-4">Connect</h3>
          <ul class="space-y-2 text-sm text-slate-400">
            <li><a href="#" class="hover:text-blue-400 transition-colors">Twitter</a></li>
            <li><a href="#" class="hover:text-blue-400 transition-colors">Instagram</a></li>
            <li><a href="#" class="hover:text-blue-400 transition-colors">Newsletter</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-slate-700/30 pt-8 text-center text-slate-400 text-sm">
        <p class="mb-2">© 2026 Luxury Magazine. All rights reserved.</p>
        <p>
          Crafted with ✨ using Svelte + Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
</div>


<style>
  :global(* ) {
    box-sizing: border-box;
  }

  :global(::-webkit-scrollbar) {
    width: 10px;
  }

  :global(::-webkit-scrollbar-track) {
    background: #0f172a;
  }

  :global(::-webkit-scrollbar-thumb) {
    background: linear-gradient(180deg, #3b82f6 0%, #a855f7 100%);
    border-radius: 5px;
  }

  :global(::-webkit-scrollbar-thumb:hover) {
    background: linear-gradient(180deg, #60a5fa 0%, #c084fc 100%);
  }
</style>

