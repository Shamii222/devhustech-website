import { ASSET } from '../lib/env.js';

// The exact supplied DA mark with a gradient running through it.
export default function Logo({ className = '', reveal = false }) {
  return (
    <span className={className}>
      <span className={`xlogo${reveal ? ' reveal' : ''}`} role="img" aria-label="DevHusTech logo">
        <img src={ASSET('logo-mark.png')} alt="" />
        <i className="run" />
        <i className="shine" />
      </span>
    </span>
  );
}
