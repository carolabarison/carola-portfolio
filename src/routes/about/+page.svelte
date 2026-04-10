<script>
  import { lang } from '$lib/lang.js';

  let { data } = $props();
  let about = $derived(data.about);

  let currentLang = $state('en');
  lang.subscribe((v) => (currentLang = v));

  const ui = {
    en: { heading: 'About Me' },
    es: { heading: 'Sobre Mí' }
  };

  let info = $derived(about[currentLang] ?? about.en ?? about.es);
</script>

<section class="px-6 md:px-12 py-12">
  <h1 class="font-display text-5xl md:text-7xl font-light italic mb-12 text-ink">
    {ui[currentLang].heading}
  </h1>

  <div class="flex flex-col md:flex-row gap-12 md:gap-20 items-start max-w-5xl">
    <!-- Photo -->
    <div class="w-full md:w-5/12 shrink-0">
      {#if about.image}
        <img
          src={about.image}
          alt={info?.name ?? 'Carola Barison'}
          class="w-full object-cover"
        />
      {:else}
        <div class="w-full aspect-[3/4] bg-ink/5 flex items-center justify-center text-muted text-sm italic">
          Photo coming soon
        </div>
      {/if}
    </div>

    <!-- Text -->
    <div class="flex flex-col justify-center gap-4">
      {#if info}
        <div>
          <h2 class="font-display text-4xl md:text-5xl font-light">{info.name}</h2>
          <p class="text-xs tracking-widest uppercase text-accent mt-1">{info.role}</p>
        </div>
        {#if info.html}
          <div class="prose prose-lg leading-relaxed text-ink/80 mt-4">{@html info.html}</div>
        {/if}
      {:else}
        <p class="text-muted italic">Content coming soon.</p>
      {/if}
    </div>
  </div>
</section>
