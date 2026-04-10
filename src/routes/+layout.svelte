<script>
  import '../app.css';
  import { page } from '$app/state';
  import { base } from '$app/paths';
  import { lang, toggleLang } from '$lib/lang.js';

  let { children } = $props();

  let currentLang = $state('en');
  lang.subscribe((v) => (currentLang = v));

  const labels = {
    en: { portfolio: 'Portfolio', about: 'About', toggle: 'ES' },
    es: { portfolio: 'Portafolio', about: 'Sobre mí', toggle: 'EN' }
  };

  $effect(() => {
    document.documentElement.lang = currentLang;
  });
</script>

<header
  class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-canvas/90 backdrop-blur-sm border-b border-ink/5"
>
  <a href="{base}/" class="font-display text-xl tracking-wide italic text-ink hover:text-accent transition-colors duration-300">
    Carola Barison
  </a>

  <nav class="flex items-center gap-8">
    <a
      href="{base}/"
      class="nav-link {page.url.pathname === base + '/' || page.url.pathname === base ? 'active' : ''}"
    >
      {labels[currentLang].portfolio}
    </a>
    <a
      href="{base}/about"
      class="nav-link {page.url.pathname.startsWith(base + '/about') ? 'active' : ''}"
    >
      {labels[currentLang].about}
    </a>
    <button
      onclick={() => toggleLang(currentLang)}
      class="text-xs tracking-widest uppercase border border-ink/20 hover:border-accent text-ink/60 hover:text-accent px-3 py-1.5 transition-all duration-300"
      aria-label="Switch language"
    >
      {labels[currentLang].toggle}
    </button>
  </nav>
</header>

<main class="pt-20 min-h-screen">
  {@render children()}
</main>

<footer class="border-t border-ink/10 py-8 text-center text-xs tracking-widest uppercase text-muted">
  <div class="flex items-center justify-center gap-4 mb-3">
    <a
      href="https://www.instagram.com/cari.barison"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors duration-300"
      aria-label="Instagram"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <circle cx="12" cy="12" r="4"></circle>
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"></circle>
      </svg>
      Instagram
    </a>
  </div>
  © {new Date().getFullYear()} Carola Barison
</footer>
