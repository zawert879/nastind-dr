<script lang="ts">
  import { currentPage, articles } from '../store';

  let isDarkMode = false;

  function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  function goHome() {
    currentPage.set('home');
  }
</script>

<header class="sticky top-0 z-50 backdrop-blur-md border-b border-slate-700/30">
  <div class="bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-xl">
    <div class="container-main py-4 md:py-6">
      <div class="flex items-center justify-between">
        <button 
          on:click={goHome} 
          class="flex items-center gap-3 group hover:opacity-80 transition-opacity"
        >
          <div class="text-3xl">✨</div>
          <div>
            <h1 class="text-xl md:text-2xl font-bold m-0 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Luxury Magazine
            </h1>
            <p class="text-xs text-slate-500 m-0">Modern Digital Edition</p>
          </div>
        </button>

        <button
          on:click={toggleDarkMode}
          class="p-3 rounded-lg bg-slate-800/50 text-yellow-400 hover:bg-slate-700/50 transition-colors border border-slate-700/30 hover:border-slate-600/50"
          aria-label="Toggle dark mode"
        >
          {#if isDarkMode}
            ☀️
          {:else}
            🌙
          {/if}
        </button>
      </div>

      {#if $currentPage !== 'home'}
        <nav class="mt-4 md:mt-6">
          <button
            on:click={goHome}
            class="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm md:text-base font-medium"
          >
            ← Back to Magazine
          </button>
        </nav>
      {/if}
    </div>
  </div>
</header>

<style>
  :global(h1) {
    letter-spacing: -0.02em;
  }
</style>
