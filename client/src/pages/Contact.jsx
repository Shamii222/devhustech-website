import { Link } from '../lib/router.jsx';
import Split from '../components/Split.jsx';
import Logo from '../components/Logo.jsx';
import { WaIcon } from '../components/Footer.jsx';
import { SITE } from '../config/site.js';
import EmailLink from '../components/EmailLink.jsx';

export default function Contact() {
  return (
    <>
      <section className="px-5 md:px-10 pt-36 md:pt-40 pb-12 md:pb-16">
        <p className="mono text-silver eyebrow mb-7 rise">Contact</p>
        <Split as="h1" className="display d-xl max-w-[14ch]">Let’s talk about your website.</Split>
        <p className="mt-7 text-[16px] md:text-[17px] text-silver/90 max-w-xl rise">Email us, call, or message us on WhatsApp, or send a quote request and we’ll come back with a scope and price.</p>
      </section>
      <section className="px-5 md:px-10 pb-24 grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 grid gap-4 content-start">
          <EmailLink email={SITE.email} subject="Website enquiry" className="card card-hover p-7 md:p-8 flex flex-wrap items-center justify-between gap-5 rise">
            <div className="flex items-center gap-5 min-w-0">
              <span className="w-14 h-14 shrink-0 rounded-2xl grid place-items-center text-white bg-gradient-to-br from-indigo to-blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" /></svg>
              </span>
              <div className="min-w-0"><p className="mono text-mute">Email</p><p className="font-display text-xl md:text-2xl mt-1 break-all">{SITE.email}</p></div>
            </div>
            <span className="text-silver">Write to us <span aria-hidden="true">↗</span></span>
          </EmailLink>

          <div className="card p-7 md:p-8 rise">
            <div className="flex items-center gap-5">
              <span className="w-14 h-14 shrink-0 rounded-2xl grid place-items-center text-white bg-gradient-to-br from-indigo to-blue">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
              </span>
              <div><p className="mono text-mute">Phone & WhatsApp</p><p className="font-display text-xl md:text-2xl mt-1">{SITE.phoneDisplay}</p></div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn btn-grad btn-primary"><WaIcon size={18} /> WhatsApp us</a>
              <a href={SITE.phoneHref} className="btn btn-ghost">Call us</a>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 card relative overflow-hidden p-8 flex flex-col justify-between gap-10 min-h-[340px] rise">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_80%_100%,rgba(59,130,246,.3),transparent)]" />
          <Logo className="relative w-32 block" />
          <div className="relative">
            <h2 className="display d-md">Need a price for your project?</h2>
            <p className="mt-3 text-silver/85">Share a few details and we’ll prepare a quote.</p>
            <Link to="/quote" className="btn btn-grad btn-primary mt-6">Get a Quote →</Link>
          </div>
        </aside>
      </section>
    </>
  );
}
