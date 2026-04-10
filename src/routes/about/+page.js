import { getAboutContent } from '$lib/content.js';

export const prerender = true;

export function load() {
  return { about: getAboutContent() };
}
