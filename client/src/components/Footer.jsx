import { Link } from '../lib/router.jsx';
import { NAV, SITE } from '../config/site.js';
import Logo from './Logo.jsx';
import FitText from './FitText.jsx';
import EmailLink from './EmailLink.jsx';

export default function Footer() {
  return (
    <footer className="over border-t border-line px-5 md:px-10 pt-16 pb-8 mt-10">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <Logo className="w-40 sm:w-44 block" />
          <p className="mt-6 text-silver/80 max-w-sm">{SITE.tagline}</p>
          <div className="mt-6 flex items-center gap-3">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="DevHusTech on Instagram" title="Instagram" className="w-11 h-11 rounded-full border border-line grid place-items-center text-silver hover:text-ink hover:border-silver/60 transition"><IgIcon size={18} /></a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="DevHusTech on LinkedIn" title="LinkedIn" className="w-11 h-11 rounded-full border border-line grid place-items-center text-silver hover:text-ink hover:border-silver/60 transition"><LiIcon size={18} /></a>
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer" aria-label="DevHusTech on WhatsApp" title="WhatsApp" className="w-11 h-11 rounded-full border border-line grid place-items-center text-silver hover:text-ink hover:border-silver/60 transition"><WaIcon size={18} /></a>
          </div>
        </div>
        <div className="lg:col-span-3">
          <p className="mono text-mute mb-4">Pages</p>
          <ul className="grid gap-2 text-silver">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-ink">{n.label}</Link></li>)}
            <li><Link to="/quote" className="hover:text-ink">Get a Quote</Link></li>
            <li><Link to="/insights" className="hover:text-ink">Insights</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-4">
          <p className="mono text-mute mb-4">Contact</p>
          <ul className="grid gap-2 text-silver">
            <li><EmailLink email={SITE.email} className="hover:text-ink" /></li>
            <li><a href={SITE.phoneHref} className="hover:text-ink">{SITE.phoneDisplay}</a></li>
            <li><a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="hover:text-ink inline-flex items-center gap-2"><WaIcon /> WhatsApp us</a></li>
            <li><a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-ink inline-flex items-center gap-2"><IgIcon /> {SITE.instagramHandle}</a></li>
            <li><a href={SITE.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink inline-flex items-center gap-2"><LiIcon /> LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-16">
        <FitText className="font-display grad-text">DEVHUSTECH</FitText>
      </div>
      <div className="mt-6 flex flex-wrap justify-between gap-4 mono text-mute">
        <span>© {new Date().getFullYear()} DevHusTech. All rights reserved.</span>
        <span>Web development · Hosting · Maintenance</span>
      </div>
    </footer>
  );
}

export function WaIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

export function IgIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LiIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" />
    </svg>
  );
}
