import { marked } from 'marked';

marked.use({ breaks: true });

/**
 * Minimal front-matter parser — supports `key: value` lines between --- delimiters.
 * @param {string} raw
 * @returns {{ data: Record<string,string>, body: string }}
 */
function parseMd(raw) {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (fmMatch) {
    /** @type {Record<string,string>} */
    const data = {};
    for (const line of fmMatch[1].split('\n')) {
      const colon = line.indexOf(':');
      if (colon > 0) {
        const key = line.slice(0, colon).trim();
        const val = line.slice(colon + 1).trim().replace(/^["']|["']$/g, '');
        data[key] = val;
      }
    }
    return { data, body: fmMatch[2] };
  }
  return { data: {}, body: raw };
}

// ── Portfolio ────────────────────────────────────────────────────────────────

const portfolioImages = import.meta.glob('/src/content/portfolio/*.{jpg,jpeg,png,gif,webp,svg}', {
  query: '?url',
  import: 'default',
  eager: true
});

const portfolioThumbnails = import.meta.glob('/src/content/portfolio/.thumbs/*.webp', {
  query: '?url',
  import: 'default',
  eager: true
});

const portfolioMd = import.meta.glob('/src/content/portfolio/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

/**
 * Returns portfolio items sorted by slug.
 * Each item: { slug, image, thumbnail, en, es }
 * Each lang entry: { title, year, medium, html }
 * @returns {Array<{slug:string, image:string|null, thumbnail:string|null, en:object|null, es:object|null}>}
 */
export function getPortfolioItems() {
  /** @type {Record<string, {slug:string, image:string|null, thumbnail:string|null, en:object|null, es:object|null}>} */
  const items = {};

  for (const [path, url] of Object.entries(portfolioImages)) {
    const filename = path.split('/').pop() ?? '';
    const slug = filename.replace(/\.[^.]+$/, '');
    items[slug] = {
      slug,
      image: /** @type {string} */ (url),
      thumbnail: null,
      en: null,
      es: null
    };
  }

  for (const [path, url] of Object.entries(portfolioThumbnails)) {
    const filename = path.split('/').pop() ?? '';
    const slug = filename.replace(/\.[^.]+$/, '');
    if (!items[slug]) {
      items[slug] = { slug, image: null, thumbnail: null, en: null, es: null };
    }
    items[slug].thumbnail = /** @type {string} */ (url);
  }

  for (const [path, raw] of Object.entries(portfolioMd)) {
    const filename = path.split('/').pop() ?? '';
    const match = filename.match(/^(.+)\.(en|es)\.md$/);
    if (match) {
      const [, slug, language] = match;
      if (!items[slug]) items[slug] = { slug, image: null, thumbnail: null, en: null, es: null };
      const { data, body } = parseMd(/** @type {string} */ (raw));
      items[slug][language] = {
        title: data.title ?? slug,
        year: data.year ?? null,
        medium: data.medium ?? null,
        html: marked(body)
      };
    }
  }

  return Object.values(items)
    .filter((item) => item.image)
    .map((item) => ({
      ...item,
      thumbnail: item.thumbnail ?? item.image
    }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

// ── About ────────────────────────────────────────────────────────────────────

const aboutImages = import.meta.glob('/src/content/about/*.{jpg,jpeg,png,gif,webp,svg}', {
  query: '?url',
  import: 'default',
  eager: true
});

const aboutMd = import.meta.glob('/src/content/about/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

/**
 * Returns about-page content.
 * { image, en, es }
 * Each lang entry: { name, role, html }
 * @returns {{image:string|null, en:object|null, es:object|null}}
 */
export function getAboutContent() {
  const result = { image: null, en: null, es: null };

  const imgs = Object.values(aboutImages);
  if (imgs.length) result.image = /** @type {string} */ (imgs[0]);

  for (const [path, raw] of Object.entries(aboutMd)) {
    const filename = path.split('/').pop() ?? '';
    const match = filename.match(/^(en|es)\.md$/);
    if (match) {
      const language = match[1];
      const { data, body } = parseMd(/** @type {string} */ (raw));
      result[language] = {
        name: data.name ?? 'Carola Barison',
        role: data.role ?? 'Visual Artist',
        html: marked(body)
      };
    }
  }

  return result;
}
