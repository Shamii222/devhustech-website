import { createElement } from 'react';

// Headline that reveals word by word (the .split / .in styles live in styles.css).
export default function Split({ as = 'h2', children, className = '' }) {
  const words = String(children).trim().split(/\s+/);
  return createElement(
    as,
    { className: `split ${className}`, 'aria-label': String(children) },
    words.map((w, i) => (
      <span key={i} aria-hidden="true">
        <span className="w" style={{ perspective: 500 }}>
          <span style={{ '--i': i }}>{w}</span>
        </span>
        {i < words.length - 1 ? ' ' : ''}
      </span>
    ))
  );
}
