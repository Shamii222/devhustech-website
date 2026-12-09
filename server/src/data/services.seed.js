// Starting services. Prices are placeholders in ZAR — change them any time in the admin dashboard.
const p = (amount, opts = {}) => ({ enabled: true, amount, from: true, note: '', ...opts });
const off = () => ({ enabled: false, amount: null, from: false, note: '' });

export default [
  {
    title: 'Single Page Website',
    category: 'package',
    icon: 'page',
    tag: 'One scrolling page',
    summary: 'A fast, polished one-page site — ideal for a launch, a campaign, a personal brand or a small business that needs to look serious online.',
    description:
      'We design and build a single, beautifully structured page that tells your story from top to bottom: hero, services, proof, and a clear call to action. Responsive on every screen, tuned for speed and search, and connected to your contact channels.',
    features: ['Custom design (no templates)', 'Mobile-first & responsive', 'Contact / WhatsApp form', 'Basic SEO & analytics', 'Launch in 1–2 weeks'],
    pricing: { oneTime: p(4500), monthly: p(650, { note: 'Includes hosting & care' }) },
  },
  {
    title: 'Moderate Website',
    category: 'package',
    icon: 'pages',
    tag: 'Up to ~8 pages',
    badge: 'Most requested',
    highlighted: true,
    summary: 'A complete multi-page website with a CMS so your team can update content without calling a developer.',
    description:
      'The right fit for growing businesses: Home, About, Services, Portfolio, Blog and Contact, all on a content management system you control. Includes on-page SEO, speed optimisation, and integrations such as booking, maps and newsletters.',
    features: ['Up to 8 custom pages', 'Content management (CMS)', 'Blog / news section', 'On-page SEO & speed tuning', 'Third-party integrations'],
    pricing: { oneTime: p(12500), monthly: p(1450, { note: 'Includes hosting & care' }) },
  },
  {
    title: 'Business Website',
    category: 'package',
    icon: 'business',
    tag: 'Custom features & scale',
    summary: 'A business-grade platform with custom features, user accounts, dashboards or e-commerce — built to scale with you.',
    description:
      'For companies that need more than pages: client portals, online stores, booking systems, custom admin panels and API integrations. Architected for performance and security, with staging environments and documentation for your team.',
    features: ['Custom features & dashboards', 'E-commerce or portals', 'User accounts & roles', 'API & payment integrations', 'Staging + documentation'],
    pricing: { oneTime: p(28000), monthly: p(3200, { note: 'Includes hosting & priority care' }) },
  },
  {
    title: 'Website Revamp',
    category: 'service',
    icon: 'revamp',
    summary: 'Give your existing website a modern redesign, faster performance and cleaner code — without losing your content or rankings.',
    description:
      'We audit your current site, keep what works, and rebuild what does not: a fresh design, better structure, faster load times and preserved SEO with proper redirects.',
    features: ['Full UX & performance audit', 'Modern redesign', 'Content & SEO preserved', 'Redirects handled'],
    pricing: { oneTime: p(7500), monthly: off() },
  },
  {
    title: 'Hosting, Domain & Backend',
    category: 'service',
    icon: 'server',
    summary: 'Optional domain registration, secure hosting, business email, databases and backend APIs — managed for you.',
    description:
      'We set up and manage the technical side: domain, SSL, hosting, email, backups, databases and server-side logic, so your site stays online, fast and secure.',
    features: ['Domain & SSL setup', 'Managed hosting & backups', 'Business email', 'Databases & APIs'],
    pricing: { oneTime: p(1500, { note: 'Setup' }), monthly: p(350) },
  },
  {
    title: 'Custom Tech on Demand',
    category: 'service',
    icon: 'code',
    summary: 'Need a specific framework or stack? React, Next.js, Laravel, WordPress, MERN and more — we work with the technology you need.',
    description:
      'Tell us the stack you need and we will build in it, or extend an existing codebase. We are comfortable across modern front-end, back-end and CMS technologies.',
    features: ['Any modern framework', 'Work in existing codebases', 'Code reviews & handover'],
    pricing: { oneTime: { enabled: true, amount: null, from: false, note: '' }, monthly: { enabled: true, amount: null, from: false, note: '' } },
  },
  {
    title: 'Maintenance & Support',
    category: 'service',
    icon: 'wrench',
    badge: 'Included',
    summary: 'Updates, backups, security monitoring and small changes — so your website keeps working long after launch.',
    description:
      'Every project we build includes a maintenance period. After that, a monthly care plan keeps software updated, backups running, uptime monitored and small content changes done for you.',
    features: ['Software & security updates', 'Daily backups', 'Uptime monitoring', 'Monthly content changes'],
    pricing: { oneTime: off(), monthly: p(450) },
  },
];
