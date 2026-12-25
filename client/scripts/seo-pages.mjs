// Runs after `vite build`. Gives every page its own HTML file with the right title,
// description, canonical link and some plain text, so search engines and link previews
// can read each page without running JavaScript. Also writes sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { INSIGHTS } from '../src/data/insights.js';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE = 'https://devhustech.com';
const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const base = readFileSync(join(dist, 'index.html'), 'utf8');

const NAV = `<nav><a href="/">Home</a> · <a href="/about">About</a> · <a href="/services">Services &amp; pricing</a> · <a href="/contact">Contact</a> · <a href="/quote">Get a quote</a> · <a href="/insights/">Insights</a></nav>`;
const FOOT = `<p>Email <a href="mailto:info@devhustech.com">info@devhustech.com</a> · WhatsApp <a href="https://wa.me/27792974487">+27 79 297 4487</a> · <a href="https://www.instagram.com/dev_hustech/">Instagram</a> · <a href="https://www.linkedin.com/in/devhus-tech-447981457/">LinkedIn</a></p>`;

const PAGES = [
  {
    path: '/',
    file: 'index.html',
    title: 'DevHusTech | Web Development',
    description: 'DevHusTech designs, builds and hosts fast, modern websites for every level: single-page, business and e-commerce sites, revamps and custom web apps.',
    body: `<h1>Websites for every level, built by DevHusTech</h1>
<p>DevHusTech is a web development company. We design, build, host and look after websites for small businesses, growing companies and online stores, from a one-page site to a full e-commerce store or custom web application.</p>
<h2>What we build</h2>
<ul><li>Single-page and multi-page business websites</li><li>E-commerce stores with payments</li><li>Website revamps and redesigns</li><li>Custom web applications, portals and dashboards</li></ul>
<p>Every plan includes hosting and an SSL certificate. Pay per month or once, your choice. <a href="/services">See packages and pricing</a> or <a href="/quote">ask for a free quote</a>.</p>`,
    schema: true,
    priority: '1.0',
  },
  {
    path: '/services',
    file: 'services.html',
    title: 'Website Packages & Pricing | DevHusTech',
    description: 'Website packages from one-page sites to business, e-commerce and custom web apps. Hosting and SSL included. Pay per month or once. See prices.',
    body: `<h1>Website packages and pricing</h1>
<p>Choose the website package that fits your goals: Starter, Standard, Business Standard, Business Gold, Business Premium, E-Commerce, or a custom website or web application built to your brief.</p>
<p>Hosting and an SSL certificate are included in every plan. Pay per month (domain included) or one time. <a href="/quote">Get a free quote</a>.</p>`,
    priority: '0.9',
  },
  {
    path: '/about',
    file: 'about.html',
    title: 'About DevHusTech | Web Design & Development',
    description: 'Meet DevHusTech: one team that designs, builds, hosts and maintains websites, so you have a single partner from first idea to launch and beyond.',
    body: `<h1>About DevHusTech</h1>
<p>DevHusTech is one team that designs, builds, hosts and maintains websites. You work with the same people from the first idea to launch and afterwards, with clear prices and no surprises.</p>`,
    priority: '0.7',
  },
  {
    path: '/contact',
    file: 'contact.html',
    title: 'Contact DevHusTech | Web Development',
    description: 'Talk to DevHusTech about your website. Email info@devhustech.com or message us on WhatsApp at +27 79 297 4487. We reply quickly.',
    body: `<h1>Contact DevHusTech</h1>
<p>Tell us about your website project. Email <a href="mailto:info@devhustech.com">info@devhustech.com</a> or message us on <a href="https://wa.me/27792974487">WhatsApp (+27 79 297 4487)</a>.</p>`,
    priority: '0.7',
  },
  {
    path: '/quote',
    file: 'quote.html',
    title: 'Get a Free Website Quote | DevHusTech',
    description: 'Ask DevHusTech for a free website quote. Tell us what you need and we reply with a clear scope and price for your new website or web app.',
    body: `<h1>Get a free website quote</h1>
<p>Tell us what you need: a new website, an online store, a revamp or a custom web app. We review your brief and reply with a clear scope and price.</p>`,
    priority: '0.8',
  },
];

// Insights: the list page and one page per article (full text for crawlers).
const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
PAGES.push({
  path: '/insights/',
  file: 'insights/index.html',
  title: 'Insights: Website Guides for South African Businesses | DevHusTech',
  description: 'Straight answers about websites: costs, payment gateways, SEO and running a website in South Africa, from the DevHusTech team.',
  body: `<h1>Insights: straight answers about websites</h1>
<ul>${INSIGHTS.map((a) => `<li><a href="/insights/${a.slug}">${a.title}</a> (${fmtDate(a.date)}): ${a.excerpt}</li>`).join('')}</ul>`,
  priority: '0.6',
});
for (const a of INSIGHTS) {
  const url = `https://devhustech.com/insights/${a.slug}`;
  PAGES.push({
    path: `/insights/${a.slug}`,
    file: `insights/${a.slug}.html`,
    title: `${a.seoTitle} | DevHusTech`,
    description: a.description,
    ogType: 'article',
    body: `<p><a href="/insights/">Insights</a></p><article><h1>${a.title}</h1><p>DevHusTech · ${fmtDate(a.date)}</p>${a.body}</article>`,
    extraSchema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          dateModified: a.updated || a.date,
          mainEntityOfPage: url,
          url,
          image: 'https://devhustech.com/og-image.jpg',
          inLanguage: 'en-ZA',
          author: { '@type': 'Organization', name: 'DevHusTech', url: 'https://devhustech.com/' },
          publisher: { '@type': 'Organization', name: 'DevHusTech', logo: { '@type': 'ImageObject', url: 'https://devhustech.com/favicon-192.png' } },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://devhustech.com/' },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://devhustech.com/insights/' },
            { '@type': 'ListItem', position: 3, name: a.title, item: url },
          ],
        },
      ],
    },
    lastmod: a.updated || a.date,
    priority: '0.6',
  });
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'DevHusTech',
      url: `${SITE}/`,
      logo: `${SITE}/logo-mark.png`,
      image: `${SITE}/og-image.jpg`,
      email: 'info@devhustech.com',
      telephone: '+27792974487',
      description: 'Web development company that designs, builds, hosts and maintains websites for every level.',
      sameAs: ['https://www.instagram.com/dev_hustech/', 'https://www.linkedin.com/in/devhus-tech-447981457/'],
      contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: 'info@devhustech.com', telephone: '+27792974487', availableLanguage: ['English'] }],
      knowsAbout: ['Web design', 'Web development', 'E-commerce websites', 'Website hosting', 'Website maintenance'],
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'DevHusTech', publisher: { '@id': `${SITE}/#organization` }, inLanguage: 'en' },
  ],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const set = (html, re, value, label) => {
  if (!re.test(html)) throw new Error(`seo-pages: ${label} not found in index.html`);
  return html.replace(re, value);
};

for (const p of PAGES) {
  const url = `${SITE}${p.path === '/' ? '/' : p.path}`;
  let h = base;
  h = set(h, /<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`, 'title');
  h = set(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(p.description)}" />\n    <link rel="canonical" href="${url}" />`, 'description');
  h = set(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(p.title)}" />`, 'og:title');
  h = set(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(p.description)}" />`, 'og:description');
  h = set(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  h = set(h, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(p.title)}" />`, 'twitter:title');
  h = set(h, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(p.description)}" />`, 'twitter:description');
  if (p.schema) h = h.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(SCHEMA)}</script>\n  </head>`);
  if (p.extraSchema) h = h.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(p.extraSchema)}</script>\n  </head>`);
  if (p.ogType) h = h.replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${p.ogType}" />`);
  // Plain text for crawlers; React replaces it as soon as the app starts
  // (it only becomes visible if the app has not started after 4 seconds).
  h = set(h, /<div id="root"><\/div>/, `<div id="root"><style>.seo-fallback{max-width:760px;margin:0 auto;padding:48px 20px;font-family:Inter,Arial,sans-serif;color:#c9cfdc;opacity:0;animation:seo-show 0s 4s forwards}.seo-fallback a{color:#a78bfa}@keyframes seo-show{to{opacity:1}}</style><div class="seo-fallback">${NAV}${p.body}${FOOT}</div></div>`, 'root');
  mkdirSync(dirname(join(dist, p.file)), { recursive: true });
  writeFileSync(join(dist, p.file), h);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${p.lastmod || today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log(`seo-pages: wrote ${PAGES.length} pages and sitemap.xml`);
