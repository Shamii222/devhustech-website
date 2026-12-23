// Kora Store: concept multi-page e-commerce demo by DevHusTech.
// Product data lives here; bag, saved items, orders and recently viewed are kept in localStorage.
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const PRODUCTS = [
  { id: 'terra-trio', name: 'Terra Vase Trio', cat: 'Ceramics', price: 128, img: '1631125915902-d8abe9225ff2', alt: '1631125916276-69bcd14e3980', badge: 'Bestseller', colors: ['#a86b4b', '#c99a7a', '#e8d5c2'], rating: 4.9, material: 'Hand-thrown terracotta', size: '18 / 24 / 30 cm', maker: 'Alder Clay Studio', stock: 7 },
  { id: 'halo-pair', name: 'Halo Bud Vases', cat: 'Ceramics', price: 64, img: '1572853566597-b83cde546912', alt: '1633000116322-d7f5cb7d3ebb', colors: ['#f4f1ea', '#d9d2c5'], rating: 4.8, material: 'Matte stoneware', size: '14 cm', maker: 'Alder Clay Studio', stock: 24 },
  { id: 'dune-jars', name: 'Dune Storage Jars', cat: 'Ceramics', price: 92, was: 115, img: '1631125915973-e0d155a14e4e', alt: '1631125915361-b749fdeea230', badge: 'Sale', colors: ['#f4f1ea'], rating: 4.7, material: 'Glazed porcelain', size: 'Set of 3', maker: 'Lumen Porcelain', stock: 12 },
  { id: 'arc-chair', name: 'Arc Lounge Chair', cat: 'Furniture', price: 690, img: '1617864674494-312a80ac90ae', alt: '1669448782214-faaeddfce7ea', badge: 'New', colors: ['#8b6a4e', '#2f2a24'], rating: 4.9, material: 'Solid oak, linen seat', size: '72 × 78 × 80 cm', maker: 'North Oak Works', stock: 4 },
  { id: 'nord-chair', name: 'Nord Dining Chair', cat: 'Furniture', price: 240, img: '1554104683-c7063687d649', alt: '1647542507291-f0cc63420f46', colors: ['#f4f1ea', '#1c1915'], rating: 4.6, material: 'Powder-coated steel', size: '46 × 52 × 80 cm', maker: 'North Oak Works', stock: 18 },
  { id: 'loom-cushions', name: 'Loom Linen Cushions', cat: 'Textiles', price: 78, img: '1571164860029-856acbc24b4a', alt: '1610307540583-7472788642d6', colors: ['#9c9a94', '#d8cdbd', '#4f5b3f'], rating: 4.8, material: 'Washed European linen', size: '50 × 50 cm, pair', maker: 'Weft & Loom', stock: 30 },
  { id: 'moss-planter', name: 'Moss Floor Planter', cat: 'Living', price: 110, img: '1567225557594-88d73e55f2cb', alt: '1583847268964-b28dc8f51f92', colors: ['#f4f1ea', '#b4552f'], rating: 4.7, material: 'Fibre clay', size: 'Ø 32 cm', maker: 'Lumen Porcelain', stock: 9 },
  { id: 'still-vase', name: 'Still Statement Vase', cat: 'Ceramics', price: 146, img: '1643569556871-91ec60671ed7', alt: '1665512594386-051aad8b9f68', badge: 'Limited', colors: ['#f4f1ea'], rating: 5.0, material: 'Raku-fired stoneware', size: '42 cm', maker: 'Alder Clay Studio', stock: 3 },
  { id: 'tray-set', name: 'Gather Vessel Set', cat: 'Living', price: 168, was: 198, img: '1719513709219-1d6e405ea017', alt: '1631125915902-d8abe9225ff2', badge: 'Sale', colors: ['#c99a7a', '#6f675d'], rating: 4.8, material: 'Stoneware on walnut tray', size: 'Tray 45 cm', maker: 'Lumen Porcelain', stock: 11 },
  { id: 'calm-lamp', name: 'Calm Reading Corner', cat: 'Furniture', price: 520, img: '1743546975731-377864d625ef', alt: '1617864674494-312a80ac90ae', colors: ['#d8cdbd'], rating: 4.7, material: 'Oak frame, paper shade', size: 'Lamp 140 cm', maker: 'North Oak Works', stock: 6 },
  { id: 'sofa-set', name: 'Haven Living Set', cat: 'Living', price: 1890, img: '1747336754870-ca7b10cc75f5', alt: '1772797583328-f83bc3f94f80', badge: 'New', colors: ['#d8cdbd', '#9c9a94'], rating: 4.9, material: 'Boucle, solid ash', size: '3-seater + table', maker: 'North Oak Works', stock: 2 },
  { id: 'sun-chair', name: 'Sunday Accent Chair', cat: 'Furniture', price: 430, img: '1566663409293-585e129d2e71', alt: '1610307540583-7472788642d6', colors: ['#e0b64a', '#4f5b3f'], rating: 4.6, material: 'Velvet, beech legs', size: '70 × 74 × 76 cm', maker: 'Weft & Loom', stock: 8 },
];
const CATS = ['Ceramics', 'Furniture', 'Textiles', 'Living'];
const TONES = ['Natural', 'Earth', 'Deep'];
const FREE_SHIP = 150, EXPRESS = 18, STANDARD = 12;
const CODES = { KORA10: 0.1, WELCOME15: 0.15 };

const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const qs = new URLSearchParams(location.search);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
let cart = store.get('kora-cart', []);
let favs = new Set(store.get('kora-favs', []));
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const page = document.body.dataset.page;
const ic = {
  heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12l5 5 9-10"/></svg>',
  bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6z M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
};

/* ---------- shared header, footer, drawer ---------- */
const NAV = [['shop.html', 'Shop', 'shop'], ['shop.html?cat=Ceramics', 'Ceramics', ''], ['shop.html?cat=Furniture', 'Furniture', ''], ['shop.html?cat=Textiles', 'Textiles', ''], ['about.html', 'Our makers', 'about'], ['contact.html', 'Help', 'contact']];
document.body.insertAdjacentHTML('afterbegin', `<div class="ribbon">Concept project · Designed &amp; built by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a> · Demo store, no real orders or payments</div>
<header class="hdr"><div class="wrap">
  <button class="icon-btn burger" aria-label="Menu" data-menu>☰</button>
  <a class="logo" href="index.html">kora<span>.</span></a>
  <nav class="nav" id="nav">${NAV.map(([h, t, k]) => `<a href="${h}" class="${k && page === k && !(k === 'shop' && qs.get('cat')) ? 'on' : ''}${qs.get('cat') === t ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="hdr-actions">
    <form class="hsearch" action="shop.html"><input name="q" placeholder="Search vases, chairs…" aria-label="Search" value="${(qs.get('q') || '').replace(/"/g, '')}"><button aria-label="Search">${ic.search}</button></form>
    <a class="icon-btn" href="account.html#saved" aria-label="Saved">${ic.heart}<span class="count fav-count">0</span></a>
    <a class="icon-btn" href="account.html" aria-label="Account">${ic.user}</a>
    <button class="icon-btn" data-cart aria-label="Bag">${ic.bag}<span class="count bag-count">0</span></button>
  </div>
</div></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer class="ftr"><div class="wrap">
  <div class="ftr-grid">
    <div><a class="logo" href="index.html">kora<span>.</span></a><p style="color:var(--mute);margin-top:12px;max-width:320px;font-size:14.5px">Objects for slow living. A concept store designed and built by DevHusTech to show what a full e-commerce website can do.</p></div>
    <div><h4>Shop</h4><ul>${CATS.map((c) => `<li><a href="shop.html?cat=${c}">${c}</a></li>`).join('')}<li><a href="shop.html?sale=1">Sale</a></li></ul></div>
    <div><h4>Help</h4><ul><li><a href="track.html">Track an order</a></li><li><a href="contact.html#faq">Shipping &amp; returns</a></li><li><a href="contact.html">Contact us</a></li></ul></div>
    <div><h4>Kora</h4><ul><li><a href="about.html">Our makers</a></li><li><a href="account.html">My account</a></li><li><a href="cart.html">Bag</a></li></ul></div>
  </div>
  <div class="ftr-bottom"><span>© 2027 Kora (concept brand). Photos: Unsplash.</span><span>Website by <a href="https://devhustech.vercel.app" style="text-decoration:underline">DevHusTech</a></span></div>
</div></footer>
<div class="scrim"></div>
<aside class="drawer" aria-label="Shopping bag">
  <div class="drawer-head"><h3>Your bag</h3><button class="icon-btn drawer-x" aria-label="Close">✕</button></div>
  <div class="ship"><span class="ship-text"></span><div class="bar"><i></i></div></div>
  <div class="items"></div>
  <div class="drawer-foot"><div class="row"><span>Subtotal</span><b class="sub">$0</b></div><p style="font-size:12.5px;color:var(--mute);margin-bottom:14px">Taxes and shipping calculated at checkout.</p><div class="two"><a class="btn btn-line" href="cart.html">View bag</a><a class="btn btn-dark checkout-btn" href="checkout.html">Checkout</a></div></div>
</aside>
<div class="modal"></div>
<div class="toast"></div>`);

function toast(msg) {
  const t = $('.toast');
  t.innerHTML = ic.check + msg;
  t.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('on'), 2400);
}
const subtotal = () => cart.reduce((a, i) => a + byId(i.id).price * i.qty, 0);
function counts() {
  const n = cart.reduce((a, i) => a + i.qty, 0);
  $$('.bag-count').forEach((c) => { c.textContent = n; c.classList.toggle('on', n > 0); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  $$('.fav-count').forEach((c) => { c.textContent = favs.size; c.classList.toggle('on', favs.size > 0); });
}
function saveCart() { store.set('kora-cart', cart); counts(); renderDrawer(); if (page === 'cart') renderCartPage(); }
function addToCart(id, opts = {}) {
  const key = id + '|' + (opts.color || '');
  const line = cart.find((i) => i.key === key);
  if (line) line.qty += opts.qty || 1; else cart.push({ key, id, color: opts.color || '', qty: opts.qty || 1 });
  saveCart();
  toast(`${byId(id).name} added to your bag`);
}
function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  store.set('kora-favs', [...favs]);
  $$(`[data-fav="${id}"]`).forEach((f) => f.classList.toggle('on', favs.has(id)));
  counts();
  toast(favs.has(id) ? 'Saved to your list' : 'Removed from saved');
}
const swatch = (c) => `<i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c};vertical-align:-1px;border:1px solid rgba(0,0,0,.15)"></i>`;
function renderDrawer() {
  const box = $('.items');
  box.innerHTML = !cart.length
    ? '<div class="drawer-empty"><p class="serif" style="font-size:26px;color:var(--ink)">Your bag is empty</p><p style="margin-top:8px">Pieces you add will appear here.</p><a class="btn btn-dark" style="margin-top:20px" href="shop.html">Start shopping</a></div>'
    : cart.map((i) => { const p = byId(i.id); return `<div class="item"><a href="product.html?id=${p.id}"><img src="${IMG(p.img, 200)}" alt=""></a><div><h4><a href="product.html?id=${p.id}">${p.name}</a></h4><small>${p.cat}${i.color ? ' · ' + swatch(i.color) : ''}</small><div class="qty"><button data-q="-1" data-k="${i.key}">−</button><span>${i.qty}</span><button data-q="1" data-k="${i.key}">+</button></div><button class="rm" data-rm="${i.key}">Remove</button></div><div class="price">${money(p.price * i.qty)}</div></div>`; }).join('');
  const s = subtotal(), left = Math.max(0, FREE_SHIP - s);
  $('.ship-text').textContent = left ? `You're ${money(left)} away from free shipping` : 'You unlocked free shipping 🎉';
  $('.bar i').style.width = Math.min(100, (s / FREE_SHIP) * 100) + '%';
  $('.sub').textContent = money(s);
  $$('.checkout-btn').forEach((b) => b.classList.toggle('disabled', !cart.length));
}
const openDrawer = (on = true) => { $('.drawer').classList.toggle('on', on); $('.scrim').classList.toggle('on', on); };

/* ---------- product card + quick view ---------- */
function cardHTML(p, i = 0) {
  return `<article class="card" style="animation-delay:${(i % 8) * 60}ms">
    <div class="card-media">
      ${p.badge ? `<span class="badge ${p.badge === 'Sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
      <button class="fav ${favs.has(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="Save">${ic.heart}</button>
      <a href="product.html?id=${p.id}" aria-label="${p.name}"><img src="${IMG(p.img, 700)}" alt="${p.name}" loading="lazy"><img class="alt" src="${IMG(p.alt, 700)}" alt="" loading="lazy"></a>
      <div class="quick"><button data-view="${p.id}">Quick view</button><button class="add" data-add="${p.id}">Add to bag</button></div>
    </div>
    <a class="card-info" href="product.html?id=${p.id}"><div><h3>${p.name}</h3><p>${p.cat} · ★ ${p.rating}</p><div class="swatches">${p.colors.map((c) => `<i style="background:${c}"></i>`).join('')}</div></div>
    <div class="price">${p.was ? `<s>${money(p.was)}</s>` : ''}${money(p.price)}</div></a>
  </article>`;
}
function openModal(id) {
  const p = byId(id), m = $('.modal');
  let color = p.colors[0], qty = 1;
  m.innerHTML = `<div class="modal-card">
    <button class="modal-x" aria-label="Close">✕</button>
    <div class="modal-media"><img class="main" src="${IMG(p.img, 1100)}" alt="${p.name}"><div class="thumbs"><img class="on" src="${IMG(p.img, 160)}" data-big="${p.img}" alt=""><img src="${IMG(p.alt, 160)}" data-big="${p.alt}" alt=""></div></div>
    <div class="modal-body"><span class="eyebrow">${p.cat}</span><h2 class="serif">${p.name}</h2>
      <div class="price">${p.was ? `<s>${money(p.was)}</s>` : ''}${money(p.price)}</div>
      <p>Made in small batches by ${p.maker}. Every piece is a little different, which is exactly the point.</p>
      <div class="opt-label">Colour</div><div class="opts">${p.colors.map((c, i) => `<button class="opt ${i ? '' : 'on'}" data-color="${c}">${swatch(c)} ${TONES[i] || 'Tone ' + (i + 1)}</button>`).join('')}</div>
      <div class="opt-label">Quantity</div><div class="qty" style="margin:0;width:max-content"><button data-mq="-1">−</button><span class="mq">1</span><button data-mq="1">+</button></div>
      <button class="btn btn-dark" style="margin-top:24px" data-madd>Add to bag · ${money(p.price)}</button>
      <a href="product.html?id=${p.id}" style="margin-top:14px;text-align:center;text-decoration:underline;font-size:14px">View full details →</a>
    </div></div>`;
  m.classList.add('on'); $('.scrim').classList.add('on');
  m.onclick = (e) => {
    if (e.target === m || e.target.closest('.modal-x')) return closeModal();
    const t = e.target.closest('[data-big]');
    if (t) { $('.main', m).src = IMG(t.dataset.big, 1100); $$('.thumbs img', m).forEach((x) => x.classList.toggle('on', x === t)); }
    const c = e.target.closest('[data-color]');
    if (c) { color = c.dataset.color; $$('[data-color]', m).forEach((x) => x.classList.toggle('on', x === c)); }
    const q = e.target.closest('[data-mq]');
    if (q) { qty = Math.max(1, qty + Number(q.dataset.mq)); $('.mq', m).textContent = qty; $('[data-madd]', m).textContent = `Add to bag · ${money(p.price * qty)}`; }
    if (e.target.closest('[data-madd]')) { addToCart(p.id, { color, qty }); closeModal(); setTimeout(() => openDrawer(), 250); }
  };
}
function closeModal() { $('.modal').classList.remove('on'); if (!$('.drawer').classList.contains('on')) $('.scrim').classList.remove('on'); }

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addToCart(a.dataset.add); return; }
  const v = e.target.closest('[data-view]'); if (v) { e.preventDefault(); openModal(v.dataset.view); return; }
  const f = e.target.closest('[data-fav]'); if (f) { e.preventDefault(); toggleFav(f.dataset.fav); if (page === 'account') renderSaved(); return; }
  const q = e.target.closest('[data-q]'); if (q) { const l = cart.find((i) => i.key === q.dataset.k); l.qty += Number(q.dataset.q); if (l.qty < 1) cart = cart.filter((i) => i !== l); saveCart(); return; }
  const r = e.target.closest('[data-rm]'); if (r) { cart = cart.filter((i) => i.key !== r.dataset.rm); saveCart(); return; }
  if (e.target.closest('[data-cart]')) { e.preventDefault(); openDrawer(); return; }
  if (e.target.closest('[data-menu]')) { $('#nav').classList.toggle('open'); return; }
  if (e.target.closest('.drawer-x') || e.target.classList.contains('scrim')) { openDrawer(false); closeModal(); return; }
  const acc = e.target.closest('.acc-h'); if (acc) { const b = acc.parentElement; const o = b.classList.toggle('open'); const c = acc.nextElementSibling; c.style.maxHeight = o ? c.scrollHeight + 'px' : 0; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { openDrawer(false); closeModal(); } });
addEventListener('scroll', () => $('.hdr').classList.toggle('scrolled', scrollY > 10), { passive: true });
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
const reveal = () => $$('.rv:not(.in)').forEach((el) => io.observe(el));
requestAnimationFrame(() => document.body.classList.add('loaded'));
$$('[data-grid]').forEach((g) => {
  const k = g.dataset.grid;
  const list = k === 'featured' ? ['arc-chair', 'terra-trio', 'loom-cushions', 'still-vase'].map(byId) : k === 'sale' ? PRODUCTS.filter((p) => p.was) : PRODUCTS.slice(0, 8);
  g.innerHTML = list.map(cardHTML).join('');
});
$$('.news form').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const v = f.email.value; $('.ok', f.parentElement).textContent = /\S+@\S+\.\S+/.test(v) ? 'Welcome to Kora. Use code KORA10 for 10% off (demo).' : 'Please enter a valid email.'; }));

/* ---------- orders (saved in this browser) ---------- */
const orders = () => store.get('kora-orders', []);
const DEMO_ORDER = { id: 'KR-DEMO1', date: Date.now() - 2 * 86400000, items: [{ id: 'terra-trio', qty: 1, color: '#a86b4b' }, { id: 'loom-cushions', qty: 2, color: '#d8cdbd' }], ship: 'standard', sub: 284, shipCost: 0, disc: 0, tax: 23, total: 307, name: 'Demo customer', city: 'Lisbon', country: 'Portugal', email: 'demo@kora.demo' };
const findOrder = (id) => (id || '').toUpperCase() === DEMO_ORDER.id ? DEMO_ORDER : orders().find((o) => o.id === (id || '').toUpperCase());
const day = (ms) => new Date(ms).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
function stagesOf(o) {
  const age = (Date.now() - o.date) / 60000; // minutes, so the demo moves while you watch
  const n = age > 2880 ? 3 : age > 10 ? 2 : age > 2 ? 1 : 0;
  const fast = o.ship === 'express';
  const steps = [['Order placed', day(o.date)], ['Packed by the maker', day(o.date + 86400000)], ['Shipped', day(o.date + 2 * 86400000)], ['Delivered', 'Est. ' + day(o.date + (fast ? 3 : 5) * 86400000)]];
  return { n, steps, label: ['Placed', 'Packing', 'On the way', 'Delivered'][n] };
}
const timelineHTML = (o) => { const s = stagesOf(o); return `<ol class="tline">${s.steps.map((st, i) => `<li class="${i < s.n ? 'tdone' : i === s.n ? 'now' : ''}"><i>${i < s.n ? '✓' : i + 1}</i><b>${st[0]}</b><span>${st[1]}</span></li>`).join('')}</ol>`; };
const itemsHTML = (items) => items.map((i) => { const p = byId(i.id); return `<div class="item"><a href="product.html?id=${p.id}"><img src="${IMG(p.img, 160)}" alt=""></a><div><h4>${p.name}</h4><small>Qty ${i.qty}${i.color ? ' · ' + swatch(i.color) : ''}</small></div><div class="price">${money(p.price * i.qty)}</div></div>`; }).join('');
const totalsHTML = (o) => `<div class="row"><span>Subtotal</span><span>${money(o.sub)}</span></div>${o.disc ? `<div class="row"><span>Discount</span><span>−${money(o.disc)}</span></div>` : ''}<div class="row"><span>Shipping</span><span>${o.shipCost ? money(o.shipCost) : 'Free'}</span></div><div class="row"><span>Tax</span><span>${money(o.tax)}</span></div><div class="row total"><span>Total</span><span>${money(o.total)}</span></div>`;

/* ---------- shop ---------- */
if (page === 'shop') {
  const st = { cat: qs.get('cat') || 'All', q: qs.get('q') || '', sale: qs.get('sale') === '1', max: 2000, sort: 'featured', tone: '' };
  $('#f-cats').innerHTML = ['All', ...CATS].map((c) => `<label class="fl"><input type="radio" name="cat" value="${c}" ${st.cat === c ? 'checked' : ''}><span>${c}</span><em>${c === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c).length}</em></label>`).join('');
  $('#f-sale').checked = st.sale; $('#f-q').value = st.q;
  const draw = () => {
    let list = PRODUCTS.filter((p) => (st.cat === 'All' || p.cat === st.cat) && (!st.sale || p.was) && p.price <= st.max && (!st.q || (p.name + ' ' + p.cat + ' ' + p.material).toLowerCase().includes(st.q.toLowerCase())));
    if (st.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (st.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (st.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    $('.grid').innerHTML = list.length ? list.map(cardHTML).join('') : `<div class="empty"><p class="serif" style="font-size:28px;color:var(--ink)">No pieces match</p><p>Try another category or a higher price.</p><button class="btn btn-line" style="margin-top:18px" id="reset">Clear filters</button></div>`;
    $('#count').textContent = `${list.length} piece${list.length === 1 ? '' : 's'}`;
    $('#shop-title').textContent = st.q ? `Results for “${st.q}”` : st.sale ? 'Sale' : st.cat === 'All' ? 'All pieces' : st.cat;
    $('#crumb').textContent = st.cat === 'All' ? 'Shop' : st.cat;
    $('#maxv').textContent = st.max >= 2000 ? 'Any price' : 'Up to ' + money(st.max);
    const u = new URLSearchParams(); if (st.cat !== 'All') u.set('cat', st.cat); if (st.q) u.set('q', st.q); if (st.sale) u.set('sale', '1');
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
    $('#reset')?.addEventListener('click', () => { Object.assign(st, { cat: 'All', q: '', sale: false, max: 2000 }); $('#f-q').value = ''; $('#f-sale').checked = false; $('#f-max').value = 2000; $$('[name=cat]')[0].checked = true; draw(); });
  };
  $('#filters').addEventListener('input', (e) => {
    if (e.target.name === 'cat') st.cat = e.target.value;
    if (e.target.id === 'f-sale') st.sale = e.target.checked;
    if (e.target.id === 'f-max') st.max = +e.target.value;
    if (e.target.id === 'f-q') st.q = e.target.value.trim();
    draw();
  });
  $('.sort').addEventListener('change', (e) => { st.sort = e.target.value; draw(); });
  $('#ftoggle').addEventListener('click', () => $('#filters').classList.toggle('open'));
  draw();
}

/* ---------- product page ---------- */
if (page === 'product') {
  const p = byId(qs.get('id')) || PRODUCTS[0];
  document.title = `${p.name} · Kora`;
  let color = p.colors[0], qty = 1;
  const rec = [p.id, ...store.get('kora-recent', []).filter((x) => x !== p.id)].slice(0, 6); store.set('kora-recent', rec);
  const shipBy = day(Date.now() + 3 * 86400000), shipTo = day(Date.now() + 5 * 86400000);
  $('#pd').innerHTML = `
    <nav class="crumbs"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?cat=${p.cat}">${p.cat}</a> / <span>${p.name}</span></nav>
    <div class="pd-grid">
      <div class="gallery">
        <div class="g-thumbs">${[p.img, p.alt, p.img].map((im, i) => `<button class="${i ? '' : 'on'}" data-img="${im}" data-pos="${i === 2 ? 'zoom' : ''}"><img src="${IMG(im, 200)}" alt=""></button>`).join('')}</div>
        <div class="g-main" id="gmain">${p.badge ? `<span class="badge ${p.badge === 'Sale' ? 'sale' : ''}">${p.badge}</span>` : ''}<img id="gimg" src="${IMG(p.img, 1400)}" alt="${p.name}"></div>
      </div>
      <div class="pd-info">
        <span class="eyebrow">${p.cat} · by ${p.maker}</span>
        <h1 class="serif">${p.name}</h1>
        <div class="pd-price">${p.was ? `<s>${money(p.was)}</s>` : ''}${money(p.price)}${p.was ? `<em>Save ${money(p.was - p.price)}</em>` : ''}</div>
        <p class="pd-rate">★ ${p.rating} average rating · ${p.stock <= 5 ? `<b class="low">Only ${p.stock} left</b>` : 'In stock'}</p>
        <p class="pd-desc">${p.material}, made in small batches by ${p.maker}. Every piece carries small marks of the hand that made it, so no two are exactly alike. Built to be used every day and kept for years.</p>
        <div class="opt-label">Colour: <b id="tone">${TONES[0]}</b></div>
        <div class="opts">${p.colors.map((c, i) => `<button class="opt ${i ? '' : 'on'}" data-color="${c}" data-tone="${TONES[i] || 'Tone ' + (i + 1)}">${swatch(c)} ${TONES[i] || 'Tone ' + (i + 1)}</button>`).join('')}</div>
        <div class="opt-label">Quantity</div>
        <div class="buy"><div class="qty big"><button data-pq="-1">−</button><span id="pq">1</span><button data-pq="1">+</button></div><button class="btn btn-dark grow" id="padd">Add to bag · ${money(p.price)}</button><button class="fav big ${favs.has(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="Save">${ic.heart}</button></div>
        <button class="btn btn-line" style="width:100%;margin-top:10px" id="pbuy">Buy now</button>
        <div class="eta">🚚 Order today, arrives <b>${shipBy} – ${shipTo}</b>. Free shipping over ${money(FREE_SHIP)}.</div>
        <div class="acc">
          <div class="acc-b open"><button class="acc-h">Details <i>+</i></button><div class="acc-c" style="max-height:400px"><div class="details"><div><span>Material</span>${p.material}</div><div><span>Size</span>${p.size}</div><div><span>Maker</span>${p.maker}</div><div><span>Product code</span>${p.id.toUpperCase()}</div></div></div></div>
          <div class="acc-b"><button class="acc-h">Care <i>+</i></button><div class="acc-c"><p>Wipe with a soft, dry cloth. Avoid harsh cleaners and long direct sunlight. Natural materials age beautifully, and small variations are part of their character.</p></div></div>
          <div class="acc-b"><button class="acc-h">Shipping &amp; returns <i>+</i></button><div class="acc-c"><p>Standard delivery in 3–5 working days, express in 1–2. Free returns within 30 days. Every piece ships in plastic-free, recycled packaging.</p></div></div>
        </div>
      </div>
    </div>`;
  const setImg = (im) => { const g = $('#gimg'); g.style.opacity = 0; setTimeout(() => { g.src = IMG(im, 1400); g.style.opacity = 1; }, 180); };
  $('#pd').addEventListener('click', (e) => {
    const t = e.target.closest('[data-img]'); if (t) { $$('.g-thumbs button').forEach((x) => x.classList.toggle('on', x === t)); setImg(t.dataset.img); $('#gmain').classList.toggle('zoomed', t.dataset.pos === 'zoom'); }
    const c = e.target.closest('[data-color]'); if (c) { color = c.dataset.color; $('#tone').textContent = c.dataset.tone; $$('[data-color]').forEach((x) => x.classList.toggle('on', x === c)); }
    const q = e.target.closest('[data-pq]'); if (q) { qty = Math.max(1, Math.min(p.stock, qty + Number(q.dataset.pq))); $('#pq').textContent = qty; $('#padd').textContent = `Add to bag · ${money(p.price * qty)}`; }
  });
  $('#padd').onclick = () => { addToCart(p.id, { color, qty }); setTimeout(() => openDrawer(), 300); };
  $('#pbuy').onclick = () => { addToCart(p.id, { color, qty }); location.href = 'checkout.html'; };
  const gm = $('#gmain');
  gm.addEventListener('mousemove', (e) => { const r = gm.getBoundingClientRect(); $('#gimg').style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; });
  const rel = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).concat(PRODUCTS.filter((x) => x.cat !== p.cat)).slice(0, 4);
  $('#related').innerHTML = rel.map(cardHTML).join('');
  const recent = rec.slice(1).map(byId).filter(Boolean);
  if (recent.length) { $('#recent-wrap').hidden = false; $('#recent').innerHTML = recent.slice(0, 4).map(cardHTML).join(''); }
}

/* ---------- cart page ---------- */
let promo = store.get('kora-promo', '');
const shipCostFor = (s, method) => (method === 'express' ? EXPRESS : s >= FREE_SHIP || !s ? 0 : STANDARD);
function totals(method = 'standard') {
  const sub = subtotal(), disc = Math.round(sub * (CODES[promo] || 0)), shipCost = shipCostFor(sub - disc, method), tax = Math.round((sub - disc) * 0.08);
  return { sub, disc, shipCost, tax, total: sub - disc + shipCost + tax };
}
function renderCartPage() {
  const box = $('#cart-lines');
  if (!cart.length) {
    $('#cart-main').innerHTML = `<div class="empty-big"><p class="serif">Your bag is empty</p><p>Here are a few pieces people love right now.</p><a class="btn btn-dark" href="shop.html">Shop all pieces</a></div><div class="grid" style="margin-top:40px">${['arc-chair', 'terra-trio', 'loom-cushions', 'still-vase'].map(byId).map(cardHTML).join('')}</div>`;
    return;
  }
  box.innerHTML = cart.map((i) => { const p = byId(i.id); return `<div class="cline"><a href="product.html?id=${p.id}"><img src="${IMG(p.img, 240)}" alt=""></a><div><h4><a href="product.html?id=${p.id}">${p.name}</a></h4><small>${p.cat} · ${i.color ? swatch(i.color) + ' ' : ''}${p.material}</small><div class="cl-actions"><div class="qty"><button data-q="-1" data-k="${i.key}">−</button><span>${i.qty}</span><button data-q="1" data-k="${i.key}">+</button></div><button class="rm" data-rm="${i.key}">Remove</button><button class="rm" data-later="${i.key}">Save for later</button></div></div><div class="price">${money(p.price * i.qty)}<small>${money(p.price)} each</small></div></div>`; }).join('');
  const t = totals();
  $('#cart-sum').innerHTML = `${t.sub < FREE_SHIP ? `<div class="ship" style="padding:0 0 16px;border:0">${`Add ${money(FREE_SHIP - t.sub)} more for free shipping`}<div class="bar"><i style="width:${(t.sub / FREE_SHIP) * 100}%"></i></div></div>` : '<p class="ok-line">✓ Free standard shipping</p>'}${totalsHTML(t)}`;
  $('#promo-msg').textContent = promo ? `Code ${promo} applied: ${CODES[promo] * 100}% off` : '';
}
if (page === 'cart') {
  renderCartPage();
  $('#promo')?.addEventListener('submit', (e) => { e.preventDefault(); const c = e.target.code.value.trim().toUpperCase(); if (CODES[c]) { promo = c; store.set('kora-promo', c); toast(`Code ${c} applied`); } else { $('#promo-msg').textContent = 'That code isn’t valid. Try KORA10.'; return; } renderCartPage(); });
  document.addEventListener('click', (e) => { const l = e.target.closest('[data-later]'); if (l) { const line = cart.find((i) => i.key === l.dataset.later); favs.add(line.id); store.set('kora-favs', [...favs]); cart = cart.filter((i) => i !== line); saveCart(); toast('Moved to your saved list'); } });
}

/* ---------- checkout ---------- */
if (page === 'checkout') {
  if (!cart.length) $('#co-main').innerHTML = `<div class="empty-big"><p class="serif">Your bag is empty</p><p>Add something before checking out.</p><a class="btn btn-dark" href="shop.html">Go to the shop</a></div>`;
  else {
    let step = 1, method = 'standard';
    const sum = () => { const t = totals(method); $('.sum-items').innerHTML = itemsHTML(cart); $('#co-totals').innerHTML = totalsHTML(t); $$('.ship-opt b[data-cost]').forEach((b) => { b.textContent = b.dataset.cost === 'express' ? money(EXPRESS) : shipCostFor(t.sub - t.disc, 'standard') ? money(STANDARD) : 'Free'; }); };
    const go = (n) => { step = n; $$('.co-step').forEach((s, i) => s.classList.toggle('on', i + 1 === n)); $$('.co-steps span').forEach((s, i) => { s.classList.toggle('on', i + 1 === n); s.classList.toggle('done', i + 1 < n); }); scrollTo({ top: 0, behavior: 'smooth' }); if (n === 3) $('#review').innerHTML = `<div><span>Contact</span>${$('#em').value}</div><div><span>Ship to</span>${$('#fn').value} ${$('#ln').value}, ${$('#ad').value}, ${$('#ci').value}, ${$('#co').value}</div><div><span>Delivery</span>${method === 'express' ? 'Express, 1–2 days' : 'Standard, 3–5 days'}</div>`; };
    $('#co-main').addEventListener('click', (e) => {
      const n = e.target.closest('[data-next]'); if (n) { const box = n.closest('.co-step'); const bad = $$('input[required],select[required]', box).find((x) => !x.reportValidity()); if (!bad) go(step + 1); }
      const b = e.target.closest('[data-back]'); if (b) go(step - 1);
      const s = e.target.closest('[data-goto]'); if (s && +s.dataset.goto < step) go(+s.dataset.goto);
    });
    $$('[name=ship]').forEach((r) => r.addEventListener('change', () => { method = r.value; sum(); }));
    $('#place').addEventListener('click', () => {
      const t = totals(method), id = 'KR-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      const o = { id, date: Date.now(), items: cart.map(({ id: pid, qty, color }) => ({ id: pid, qty, color })), ship: method, ...t, name: `${$('#fn').value} ${$('#ln').value}`, city: $('#ci').value, country: $('#co').value, email: $('#em').value, pay: $('[name=pay]:checked').value };
      store.set('kora-orders', [o, ...orders()]); cart = []; promo = ''; store.set('kora-promo', ''); store.set('kora-cart', []);
      location.href = 'order.html?id=' + id;
    });
    sum(); go(1);
  }
}

/* ---------- order confirmation ---------- */
if (page === 'order') {
  const o = findOrder(qs.get('id')) || orders()[0];
  $('#order').innerHTML = !o ? `<div class="empty-big"><p class="serif">Order not found</p><a class="btn btn-dark" href="shop.html">Go to the shop</a></div>` : `
    <div class="ok-hero"><div class="check">${ic.check.replace(/16/g, '38')}</div><span class="eyebrow">Order ${o.id}</span><h1 class="serif">Thank you, ${o.name.split(' ')[0]}!</h1><p>Your order is confirmed. A receipt would be sent to <b>${o.email}</b>. This is a demo store, so nothing was charged.</p></div>
    <div class="order-grid"><div class="panel"><h3>Where it is now</h3>${timelineHTML(o)}<div class="two" style="margin-top:20px"><a class="btn btn-dark" href="track.html?id=${o.id}">Track this order</a><a class="btn btn-line" href="shop.html">Keep shopping</a></div></div>
    <div class="panel sand"><h3>Summary</h3>${itemsHTML(o.items)}<div style="margin-top:16px">${totalsHTML(o)}</div><p class="small">Shipping to ${o.city}, ${o.country} · ${o.ship === 'express' ? 'Express' : 'Standard'} delivery</p></div></div>`;
}

/* ---------- track ---------- */
if (page === 'track') {
  const show = (id) => {
    const o = findOrder(id), out = $('#track-out');
    if (!id) { out.innerHTML = ''; return; }
    out.innerHTML = !o ? `<div class="panel"><p class="serif" style="font-size:26px">We couldn’t find ${id.toUpperCase()}</p><p class="small">Check the number in your confirmation email. To try the demo, use <button class="link" data-try="KR-DEMO1">KR-DEMO1</button>${orders()[0] ? ` or your order <button class="link" data-try="${orders()[0].id}">${orders()[0].id}</button>` : ''}.</p></div>`
      : `<div class="order-grid"><div class="panel"><span class="eyebrow">Order ${o.id} · ${stagesOf(o).label}</span><h2 class="serif" style="font-size:34px;margin:6px 0 4px">${stagesOf(o).label === 'Delivered' ? 'Delivered' : 'On its way to ' + o.city}</h2><p class="small">Placed ${day(o.date)} · ${o.ship === 'express' ? 'Express' : 'Standard'} delivery</p>${timelineHTML(o)}</div><div class="panel sand"><h3>In this order</h3>${itemsHTML(o.items)}<div style="margin-top:16px">${totalsHTML(o)}</div></div></div>`;
  };
  $('#track-form').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#tid').value.trim(); history.replaceState(null, '', 'track.html?id=' + encodeURIComponent(v)); show(v); });
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-try]'); if (t) { $('#tid').value = t.dataset.try; $('#track-form').requestSubmit(); } });
  $('#hint').innerHTML = `Try <button class="link" data-try="KR-DEMO1">KR-DEMO1</button>${orders()[0] ? ` or your last order <button class="link" data-try="${orders()[0].id}">${orders()[0].id}</button>` : ''}`;
  if (qs.get('id')) { $('#tid').value = qs.get('id'); show(qs.get('id')); }
}

/* ---------- account ---------- */
function renderSaved() {
  const g = $('#saved-grid'); if (!g) return;
  const list = [...favs].map(byId).filter(Boolean);
  g.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="empty"><p>No saved pieces yet. Tap ♡ on anything you like.</p><a class="btn btn-line" style="margin-top:14px" href="shop.html">Browse the shop</a></div>';
  $('#saved-n').textContent = list.length;
}
if (page === 'account') {
  const os = orders(), last = os[0];
  $('#hello').textContent = last ? `Hi, ${last.name.split(' ')[0]}` : 'Hi there';
  $('#orders-n').textContent = os.length;
  $('#orders-list').innerHTML = os.length ? os.map((o) => `<div class="orow"><div><b>${o.id}</b><small>${day(o.date)} · ${o.items.reduce((a, i) => a + i.qty, 0)} items</small></div><div class="o-imgs">${o.items.slice(0, 3).map((i) => `<img src="${IMG(byId(i.id).img, 120)}" alt="">`).join('')}</div><span class="status s${stagesOf(o).n}">${stagesOf(o).label}</span><b>${money(o.total)}</b><a class="btn btn-line sm" href="track.html?id=${o.id}">Track</a></div>`).join('')
    : `<div class="empty"><p>No orders yet. Orders you place in this demo appear here.</p><a class="btn btn-dark" style="margin-top:14px" href="shop.html">Start shopping</a></div>`;
  if (last) { $('#d-name').value = last.name; $('#d-email').value = last.email; $('#d-city').value = `${last.city}, ${last.country}`; }
  renderSaved();
  const tab = (k) => { $$('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === k)); $$('.tab').forEach((t) => t.classList.toggle('on', t.id === 'tab-' + k)); };
  $$('.tabs button').forEach((b) => b.onclick = () => { tab(b.dataset.tab); history.replaceState(null, '', '#' + b.dataset.tab); });
  tab(['saved', 'details'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'orders');
  addEventListener('hashchange', () => tab(location.hash.slice(1) || 'orders'));
  $('#details-form').addEventListener('submit', (e) => { e.preventDefault(); toast('Details saved (demo)'); });
}

/* ---------- contact ---------- */
if (page === 'contact') {
  $('#contact-form').addEventListener('submit', (e) => { e.preventDefault(); e.target.innerHTML = `<div class="ok-hero" style="padding:40px 0"><div class="check">${ic.check.replace(/16/g, '38')}</div><h2 class="serif" style="font-size:34px;margin-top:16px">Message received</h2><p>We usually reply within a few hours. (Demo form: nothing was sent.)</p></div>`; });
}

counts();
renderDrawer();
reveal();
