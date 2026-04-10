<script>
  import { browser } from '$app/environment';
  import { PUBLIC_SHOW_PORTFOLIO_IMAGE_NUMBERS } from '$env/static/public';
  import { lang } from '$lib/lang.js';

  let { data } = $props();

  const showPortfolioImageNumbers = ['1', 'true', 'yes', 'on'].includes(
    String(PUBLIC_SHOW_PORTFOLIO_IMAGE_NUMBERS ?? '').toLowerCase()
  );

  let currentLang = $state('en');
  lang.subscribe((v) => (currentLang = v));

  let items = $derived(data.items);

  let innerWidth = $state(browser ? window.innerWidth : 1024);
  let columnCount = $derived(innerWidth >= 768 ? 4 : innerWidth >= 640 ? 3 : 2);
  let itemsByColumn = $derived.by(() => {
    const columns = Array.from({ length: columnCount }, () => []);
    items.forEach((item, index) => {
      columns[index % columnCount].push(item);
    });
    return columns;
  });

  /** @type {(typeof items)[0] | null} */
  let selected = $state(null);

  function open(item) {
    selected = item;
  }

  function close() {
    selected = null;
  }

  function handleKey(e) {
    if (e.key === 'Escape') close();
  }

  function getDisplayNumber(item) {
    const match = item.slug.match(/^(\d+)/);
    return match ? match[1] : item.slug;
  }

  const ui = {
    en: { heading: 'Portfolio', noContent: 'No images yet.' },
    es: { heading: 'Portafolio', noContent: 'Sin imágenes aún.' }
  };
</script>

<svelte:window bind:innerWidth onkeydown={handleKey} />

<section class="px-6 md:px-12 py-12">
  <h1 class="font-display text-5xl md:text-7xl font-light italic mb-12 text-ink">
    {ui[currentLang].heading}
  </h1>

  {#if items.length === 0}
    <p class="text-muted">{ui[currentLang].noContent}</p>
  {:else}
    <div class="max-w-5xl mx-auto flex gap-3 items-start">
      {#each itemsByColumn as column, columnIndex (columnIndex)}
        <div class="flex-1 space-y-3">
          {#each column as item (item.slug)}
            {@const info = item[currentLang] ?? item.en ?? item.es}
            <button
              class="group relative w-full overflow-hidden block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              onclick={() => open(item)}
              aria-label={info?.title ?? item.slug}
            >
              <img
                src={item.image}
                alt={info?.title ?? item.slug}
                class="w-full h-auto object-cover box-border p-[10%] transition-transform duration-700 group-hover:scale-[1.02]"
                loading="lazy"
              />
              {#if showPortfolioImageNumbers}
                <div class="absolute top-2 left-2 md:top-3 md:left-3 pointer-events-none">
                  <span
                    class="font-display text-4xl md:text-6xl leading-none italic text-canvas bg-ink/60 px-2 md:px-3 py-1"
                  >
                    {getDisplayNumber(item)}
                  </span>
                </div>
              {/if}
              <!-- Subtle hover shimmer — no text visible until click -->
              <div
                class="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-400 pointer-events-none"
              ></div>
            </button>
          {/each}
        </div>
      {/each}
    </div>
  {/if}
</section>

<!-- ── Modal ─────────────────────────────────────────────────────────────── -->
{#if selected}
  {@const info = selected[currentLang] ?? selected.en ?? selected.es}
  <!-- Backdrop -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4 md:p-10"
    onclick={close}
  >
    <!-- Panel — stop propagation so clicks inside don't close -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="relative bg-canvas max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl"
      onclick={(e) => e.stopPropagation()}
    >
      <!-- Close button -->
      <button
        class="absolute top-4 right-4 z-10 text-muted hover:text-ink transition-colors text-2xl leading-none"
        onclick={close}
        aria-label="Close"
      >
        ✕
      </button>

      <!-- Image -->
      <div class="md:w-1/2 shrink-0">
        <img
          src={selected.image}
          alt={info?.title ?? selected.slug}
          class="w-full h-full object-cover box-border p-[10%]"
        />
      </div>

      <!-- Text -->
      <div class="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
        {#if info}
          <h2 class="font-display text-3xl md:text-4xl font-light italic mb-3">{info.title}</h2>
          {#if info.year || info.medium}
            <p class="text-xs tracking-widest uppercase text-muted mb-6">
              {[info.year, info.medium].filter(Boolean).join(' · ')}
            </p>
          {/if}
          {#if info.html}
            <div class="prose prose-sm text-ink/80 leading-relaxed">{@html info.html}</div>
          {/if}
        {:else}
          <p class="text-muted italic">No description available.</p>
        {/if}
      </div>
    </div>
  </div>
{/if}
