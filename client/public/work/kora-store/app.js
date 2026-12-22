// Kora Store: concept e-commerce demo by DevHusTech. Data lives in this file; the cart is kept in localStorage.
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const PRODUCTS = [
  { id: 'terra-trio', name: 'Terra Vase Trio', cat: 'Ceramics', price: 128, img: '1631125915902-d8abe9225ff2', alt: '1631125916276-69bcd14e3980', badge: 'Bestseller', colors: ['#a86b4b', '#c99a7a', '#e8d5c2'], rating: 4.9, material: 'Hand-thrown terracotta', size: '18 / 24 / 30 cm' },
  { id: 'halo-pair', name: 'Halo Bud Vases', cat: 'Ceramics', price: 64, img: '1572853566597-b83cde546912', alt: '1633000116322-d7f5cb7d3ebb', colors: ['#f4f1ea', '#d9d2c5'], rating: 4.8, material: 'Matte stoneware', size: '14 cm' },
  { id: 'dune-jars', name: 'Dune Storage Jars', cat: 'Ceramics', price: 92, was: 115, img: '1631125915973-e0d155a14e4e', alt: '1631125915361-b749fdeea230', badge: 'Sale', colors: ['#f4f1ea'], rating: 4.7, material: 'Glazed porcelain', size: 'Set of 3' },
  { id: 'arc-chair', name: 'Arc Lounge Chair', cat: 'Furniture', price: 690, img: '1617864674494-312a80ac90ae', alt: '1669448782214-faaeddfce7ea', badge: 'New', colors: ['#8b6a4e', '#2f2a24'], rating: 4.9, material: 'Solid oak, linen seat', size: '72 × 78 × 80 cm' },
  { id: 'nord-chair', name: 'Nord Dining Chair', cat: 'Furniture', price: 240, img: '1554104683-c7063687d649', alt: '1647542507291-f0cc63420f46', colors: ['#f4f1ea', '#1c1915'], rating: 4.6, material: 'Powder-coated steel', size: '46 × 52 × 80 cm' },
  { id: 'loom-cushions', name: 'Loom Linen Cushions', cat: 'Textiles', price: 78, img: '1571164860029-856acbc24b4a', alt: '1610307540583-7472788642d6', colors: ['#9c9a94', '#d8cdbd', '#4f5b3f'], rating: 4.8, material: 'Washed European linen', size: '50 × 50 cm, pair' },
  { id: 'moss-planter', name: 'Moss Floor Planter', cat: 'Living', price: 110, img: '1567225557594-88d73e55f2cb', alt: '1583847268964-b28dc8f51f92', colors: ['#f4f1ea', '#b4552f'], rating: 4.7, material: 'Fibre clay', size: 'Ø 32 cm' },
  { id: 'still-vase', name: 'Still Statement Vase', cat: 'Ceramics', price: 146, img: '1643569556871-91ec60671ed7', alt: '1665512594386-051aad8b9f68', badge: 'Limited', colors: ['#f4f1ea'], rating: 5.0, material: 'Raku-fired stoneware', size: '42 cm' },
  { id: 'tray-set', name: 'Gather Vessel Set', cat: 'Living', price: 168, was: 198, img: '1719513709219-1d6e405ea017', alt: '1631125915902-d8abe9225ff2', badge: 'Sale', colors: ['#c99a7a', '#6f675d'], rating: 4.8, material: 'Stoneware on walnut tray', size: 'Tray 45 cm' },
  { id: 'calm-lamp', name: 'Calm Reading Corner', cat: 'Furniture', price: 520, img: '1743546975731-377864d625ef', alt: '1617864674494-312a80ac90ae', colors: ['#d8cdbd'], rating: 4.7, material: 'Oak frame, paper shade', size: 'Lamp 140 cm' },
  { id: 'sofa-set', name: 'Haven Living Set', cat: 'Living', price: 1890, img: '1747336754870-ca7b10cc75f5', alt: '1772797583328-f83bc3f94f80', badge: 'New', colors: ['#d8cdbd', '#9c9a94'], rating: 4.9, material: 'Boucle, solid ash', size: '3-seater + table' },
  { id: 'sun-chair', name: 'Sunday Accent Chair', cat: 'Furniture', price: 430, img: '1566663409293-585e129d2e71', alt: '1610307540583-7472788642d6', colors: ['#e0b64a', '#4f5b3f'], rating: 4.6, material: 'Velvet, beech legs', size: '70 × 74 × 76 cm' },
];
const money = (n) => '$' + n.toLocaleString('en-US');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};
let cart = store.get('kora-cart', []);
let favs = new Set(store.get('kora-favs', []));
const FREE_SHIP = 150;
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const icon = {
  heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12l5 5 9-10"/></svg>',
};

function toast(msg) {
  const t = $('.toast');
  if (!t) return;
  t.innerHTML = icon.check + msg;
  t.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('on'), 2400);
}

function saveCart() {
  store.set('kora-cart', cart);
  const n = cart.reduce((a, i) => a + i.qty, 0);
  $$('.count').forEach((c) => { c.textContent = n; c.classList.toggle('on', n > 0); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  renderCart();
}

function addToCart(id, opts = {}) {
  const key = id + '|' + (opts.color || '');
  const line = cart.find((i) => i.key === key);
  if (line) line.qty += opts.qty || 1; else cart.push({ key, id, color: opts.color || '', qty: opts.qty || 1 });
  saveCart();
  toast(`${byId(id).name} added to your bag`);
}

function subtotal() { return cart.reduce((a, i) => a + byId(i.id).price * i.qty, 0); }

function renderCart() {
  const box = $('.items');
  if (!box) return;
  if (!cart.length) {
    box.innerHTML = '<div class="drawer-empty"><p class="serif" style="font-size:26px;color:var(--ink)">Your bag is empty</p><p style="margin-top:8px">Pieces you add will appear here.</p></div>';
  } else {
    box.innerHTML = cart.map((i) => {
      const p = byId(i.id);
      return `<div class="item"><img src="${IMG(p.img, 200)}" alt=""><div><h4>${p.name}</h4><small>${p.cat}${i.color ? ' · <i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + i.color + ';vertical-align:-1px"></i>' : ''}</small><div class="qty"><button data-q="-1" data-k="${i.key}">−</button><span>${i.qty}</span><button data-q="1" data-k="${i.key}">+</button></div><button class="rm" data-rm="${i.key}">Remove</button></div><div class="price">${money(p.price * i.qty)}</div></div>`;
    }).join('');
  }
  const s = subtotal();
  const left = Math.max(0, FREE_SHIP - s);
  $('.ship-text').textContent = left ? `You're ${money(left)} away from free shipping` : 'You unlocked free shipping 🎉';
  $('.bar i').style.width = Math.min(100, (s / FREE_SHIP) * 100) + '%';
  $('.sub').textContent = money(s);
  $('.checkout-btn').classList.toggle('disabled', !cart.length);
}

function openDrawer(on = true) { $('.drawer').classList.toggle('on', on); $('.scrim').classList.toggle('on', on); }

function cardHTML(p, i) {
  return `<article class="card" style="animation-delay:${i * 60}ms">
    <div class="card-media">
      ${p.badge ? `<span class="badge ${p.badge === 'Sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
      <button class="fav ${favs.has(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="Save">${icon.heart}</button>
      <img src="${IMG(p.img, 700)}" alt="${p.name}" loading="lazy"><img class="alt" src="${IMG(p.alt, 700)}" alt="" loading="lazy">
      <div class="quick"><button data-view="${p.id}">Quick view</button><button class="add" data-add="${p.id}">Add to bag</button></div>
    </div>
    <div class="card-info"><div><h3>${p.name}</h3><p>${p.cat} · ★ ${p.rating}</p><div class="swatches">${p.colors.map((c) => `<i style="background:${c}"></i>`).join('')}</div></div>
    <div class="price">${p.was ? `<s>${money(p.was)}</s>` : ''}${money(p.price)}</div></div>
  </article>`;
}

let filter = 'All', sort = 'featured';
function renderGrid() {
  const g = $('.grid');
  if (!g) return;
  let list = PRODUCTS.filter((p) => filter === 'All' || (filter === 'Saved' ? favs.has(p.id) : p.cat === filter));
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
  g.innerHTML = list.length ? list.map(cardHTML).join('') : '<p class="empty">Nothing here yet. Tap ♡ on a product to save it.</p>';
}

function openModal(id) {
  const p = byId(id);
  const m = $('.modal');
  let color = p.colors[0], qty = 1;
  m.innerHTML = `<div class="modal-card">
    <button class="modal-x" aria-label="Close">✕</button>
    <div class="modal-media"><img class="main" src="${IMG(p.img, 1100)}" alt="${p.name}"><div class="thumbs"><img class="on" src="${IMG(p.img, 160)}" data-big="${p.img}" alt=""><img src="${IMG(p.alt, 160)}" data-big="${p.alt}" alt=""></div></div>
    <div class="modal-body"><span class="eyebrow">${p.cat}</span><h2 class="serif">${p.name}</h2>
      <div class="price">${p.was ? `<s>${money(p.was)}</s>` : ''}${money(p.price)}</div>
      <p>Made in small batches by independent makers. Every piece is a little different, which is exactly the point. Designed to live with you for years.</p>
      <div class="opt-label">Colour</div><div class="opts">${p.colors.map((c, i) => `<button class="opt ${i ? '' : 'on'}" data-color="${c}"><i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${c};vertical-align:-1px;margin-right:6px;border:1px solid rgba(0,0,0,.15)"></i>${['Natural', 'Earth', 'Deep'][i] || 'Tone ' + (i + 1)}</button>`).join('')}</div>
      <div class="opt-label">Quantity</div><div class="qty" style="margin:0;width:max-content"><button data-mq="-1">−</button><span class="mq">1</span><button data-mq="1">+</button></div>
      <button class="btn btn-dark" style="margin-top:24px" data-madd>Add to bag · ${money(p.price)}</button>
      <div class="details"><div><span>Material</span>${p.material}</div><div><span>Size</span>${p.size}</div><div><span>Delivery</span>3–5 working days</div><div><span>Returns</span>Free within 30 days</div></div>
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
  const a = e.target.closest('[data-add]'); if (a) { addToCart(a.dataset.add); return; }
  const v = e.target.closest('[data-view]'); if (v) { openModal(v.dataset.view); return; }
  const f = e.target.closest('[data-fav]');
  if (f) { const id = f.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id); store.set('kora-favs', [...favs]); f.classList.toggle('on'); toast(favs.has(id) ? 'Saved to your list' : 'Removed from saved'); if (filter === 'Saved') renderGrid(); return; }
  const q = e.target.closest('[data-q]'); if (q) { const l = cart.find((i) => i.key === q.dataset.k); l.qty += Number(q.dataset.q); if (l.qty < 1) cart = cart.filter((i) => i !== l); saveCart(); return; }
  const r = e.target.closest('[data-rm]'); if (r) { cart = cart.filter((i) => i.key !== r.dataset.rm); saveCart(); return; }
  if (e.target.closest('[data-cart]')) { e.preventDefault(); openDrawer(); return; }
  if (e.target.closest('.drawer-x') || e.target.classList.contains('scrim')) { openDrawer(false); closeModal(); return; }
  const ch = e.target.closest('[data-filter]');
  if (ch) { filter = ch.dataset.filter; $$('[data-filter]').forEach((x) => x.classList.toggle('on', x.dataset.filter === filter && x.classList.contains('chip'))); renderGrid(); if (!ch.classList.contains('chip')) document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { openDrawer(false); closeModal(); } });

// header + reveal
addEventListener('scroll', () => $('.hdr')?.classList.toggle('scrolled', scrollY > 10), { passive: true });
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.15 });
$$('.rv').forEach((el) => io.observe(el));
addEventListener('load', () => document.body.classList.add('loaded'));
requestAnimationFrame(() => document.body.classList.add('loaded'));

// sort + newsletter
$('.sort')?.addEventListener('change', (e) => { sort = e.target.value; renderGrid(); });
$('.news form')?.addEventListener('submit', (e) => { e.preventDefault(); const v = e.target.email.value; $('.news .ok').textContent = /\S+@\S+\.\S+/.test(v) ? 'Welcome to Kora. Your 10% code is on its way (demo).' : 'Please enter a valid email.'; });

// checkout page
const summary = $('.summary');
if (summary) {
  const list = $('.sum-items');
  const draw = () => {
    if (!cart.length) { list.innerHTML = '<p style="color:var(--mute)">Your bag is empty. <a href="./" style="text-decoration:underline">Continue shopping</a></p>'; }
    else list.innerHTML = cart.map((i) => { const p = byId(i.id); return `<div class="item"><img src="${IMG(p.img, 160)}" alt=""><div><h4>${p.name}</h4><small>Qty ${i.qty}</small></div><div class="price">${money(p.price * i.qty)}</div></div>`; }).join('');
    const s = subtotal(), ship = s >= FREE_SHIP || !s ? 0 : 12, tax = Math.round(s * 0.08);
    $('.s-sub').textContent = money(s); $('.s-ship').textContent = ship ? money(ship) : 'Free'; $('.s-tax').textContent = money(tax); $('.s-total').textContent = money(s + ship + tax);
  };
  draw();
  $('#co-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cart.length) { toast('Add something to your bag first'); return; }
    const order = 'KR-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    cart = []; store.set('kora-cart', cart);
    $('.co').outerHTML = `<div class="done wrap"><div class="check">${icon.check.replace('16', '38').replace('16', '38')}</div><h1 class="serif">Thank you!</h1><p>Order <b>${order}</b> is confirmed. This is a demo store, so nothing was charged.</p><a class="btn btn-dark" href="./">Back to the shop</a></div>`;
    scrollTo({ top: 0, behavior: 'smooth' });
  });
}

renderGrid();
saveCart();
