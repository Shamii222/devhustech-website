const PATHS = {
  page: 'M4 6h16v12H4z M4 10h16',
  pages: 'M3 5h8v14H3z M13 5h8v6h-8z M13 13h8v6h-8z',
  business: 'M4 4h16v16H4z M8 8h8v3H8z M8 13h4v3H8z',
  revamp: 'M4 12a8 8 0 1 0 2.3-5.6 M4 4v4h4',
  server: 'M4 6h16v5H4z M4 13h16v5H4z M8 8.5h.01 M8 15.5h.01',
  code: 'M8 6l-5 6 5 6 M16 6l5 6-5 6 M13 4l-2 16',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
  cart: 'M3 4h2l2.4 11h11l2-8H6.2 M9 20h.01 M18 20h.01',
  rocket: 'M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5 M14 4c3 0 6 3 6 6-2 4-6 7-9 8l-5-5c1-3 4-7 8-9z M14.5 9.5h.01',
};
export const ICONS = Object.keys(PATHS);

export default function ServiceIcon({ name = 'page', size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name] || PATHS.page} />
    </svg>
  );
}
