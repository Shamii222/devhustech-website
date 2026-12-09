import { API_URL } from './env.js';

// Project categories, in display order (keys match the server's Project.type).
export const PROJECT_TYPES = [
  ['single', 'Single-page'],
  ['multi', 'Multi-page'],
  ['moderate', 'Moderate'],
  ['business', 'Business-level'],
  ['revamp', 'Revamp'],
];
export const TYPE_LABEL = Object.fromEntries(PROJECT_TYPES);

export const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };

// Screenshot of a live website (free WordPress mShots service), used when a project is set to "preview from link".
export const shotOf = (url, w = 1200) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=${w}&h=${Math.round(w * 0.625)}`;

// What to show in a project's preview box: an uploaded image, a screenshot of its link, or a built-in design.
export function previewOf(p) {
  if (p.previewMode === 'image' && (p.image || p.hasImage)) {
    return { kind: 'img', src: p.image || `${API_URL}/api/projects/${p.id}/image?v=${Date.parse(p.updatedAt) || 0}` };
  }
  if (p.previewMode === 'auto' && p.url) return { kind: 'shot', src: shotOf(p.url) };
  if (p.mock) return { kind: 'mock', key: p.mock };
  if (p.url) return { kind: 'shot', src: shotOf(p.url) };
  return { kind: 'none' };
}
