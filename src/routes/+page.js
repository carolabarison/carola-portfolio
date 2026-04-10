import { getPortfolioItems } from '$lib/content.js';

export const prerender = true;

export function load() {
  return { items: getPortfolioItems() };
}
