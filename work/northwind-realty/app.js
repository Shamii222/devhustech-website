// Northwind Realty: concept multi-page property portal by DevHusTech. Listings, agents and offices are fictional.
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const INT = ['1564078516393-cf04bd966897', '1613545325278-f24b0cae1224', '1757524552833-4dba4949a5b2', '1682184805271-11671b7ecf4c', '1778731660397-6a66493be391', '1502005229762-cf1b2da7c5d6', '1507089947368-19c1da9775ae', '1613545325268-9265e1609167'];
const HOMES = [
  { id: 1, t: 'The Glasshouse', city: 'Hillcrest', type: 'Villa', deal: 'buy', price: 2450000, beds: 5, baths: 4, size: 4200, year: 2021, img: '1613977257363-707ba9348227', x: 34, y: 34, isNew: true, f: ['Pool', 'Smart home', 'Garden', 'Double garage'] },
  { id: 2, t: 'Cedar Court', city: 'Old Town', type: 'House', deal: 'buy', price: 1180000, beds: 4, baths: 3, size: 2800, year: 1998, img: '1580587771525-78b9dba3b914', x: 80, y: 30, f: ['Fireplace', 'Home office', 'Patio'] },
  { id: 3, t: 'Lumen Residence', city: 'Lakeside', type: 'Villa', deal: 'buy', price: 3200000, beds: 6, baths: 5, size: 5100, year: 2019, img: '1748063578185-3d68121b11ff', x: 18, y: 64, f: ['Lake view', 'Wine cellar', 'Cinema room', 'Pool'] },
  { id: 4, t: 'Harbor Loft 12', city: 'Harbor District', type: 'Apartment', deal: 'buy', price: 640000, beds: 2, baths: 2, size: 1150, year: 2016, img: '1600596542815-ffad4c1539a9', x: 72, y: 78, isNew: true, f: ['Balcony', 'Concierge', 'Gym'] },
  { id: 5, t: 'Willow Terrace', city: 'Riverside', type: 'Townhouse', deal: 'buy', price: 890000, beds: 3, baths: 2, size: 1900, year: 2012, img: '1628744448840-55bdb2497bd4', x: 44, y: 55, f: ['Roof terrace', 'EV charger', 'Storage'] },
  { id: 6, t: 'Palm Crest Estate', city: 'Hillcrest', type: 'Villa', deal: 'buy', price: 1950000, beds: 5, baths: 4, size: 3900, year: 2008, img: '1706808849780-7a04fbac83ef', x: 26, y: 26, f: ['Pool', 'Outdoor kitchen', 'Guest suite'] },
  { id: 7, t: 'Dusk House', city: 'Old Town', type: 'House', deal: 'rent', price: 6800, beds: 4, baths: 3, size: 2600, year: 2004, img: '1757524492552-d47a66a2b63e', x: 86, y: 40, f: ['Furnished', 'Garden', 'Pets allowed'] },
  { id: 8, t: 'Meadow Villa', city: 'Lakeside', type: 'Villa', deal: 'rent', price: 9500, beds: 5, baths: 4, size: 4100, year: 2017, img: '1783125127199-860da9744dcc', x: 12, y: 72, isNew: true, f: ['Pool', 'Lawn', 'Lake access'] },
  { id: 9, t: 'White Line Modern', city: 'Riverside', type: 'House', deal: 'rent', price: 4200, beds: 3, baths: 2, size: 2100, year: 2020, img: '1771366260867-7e07094579d7', x: 52, y: 50, f: ['Garage', 'Open plan', 'Solar'] },
  { id: 10, t: 'Quay Apartment 4B', city: 'Harbor District', type: 'Apartment', deal: 'rent', price: 2900, beds: 2, baths: 1, size: 980, year: 2014, img: '1600596542815-ffad4c1539a9', x: 64, y: 82, f: ['Sea view', 'Furnished', 'Gym'] },
];
const AGENTS = [
  { id: 'elena', name: 'Elena Ruiz', ini: 'ER', color: '#1b3150', areas: ['Hillcrest'], yrs: 12, langs: 'English, Spanish', role: 'Senior partner', bio: 'Elena has sold homes in Hillcrest for over a decade and knows every street, school and view. She is known for calm negotiations and honest advice.' },
  { id: 'marcus', name: 'Marcus Osei', ini: 'MO', color: '#c8a25c', areas: ['Harbor District'], yrs: 9, langs: 'English, French', role: 'Apartments specialist', bio: 'Marcus focuses on waterfront apartments and lofts. Buyers and landlords trust him for fast, transparent deals.' },
  { id: 'hana', name: 'Hana Kimura', ini: 'HK', color: '#1f8a5b', areas: ['Lakeside'], yrs: 7, langs: 'English, Japanese', role: 'Lakeside lead', bio: 'Hana handles lake-view homes and family villas, with a sharp eye for value and a big network of local buyers.' },
  { id: 'omar', name: 'Omar Haddad', ini: 'OH', color: '#7a4b2a', areas: ['Old Town'], yrs: 15, langs: 'English, Arabic', role: 'Heritage homes', bio: 'Omar loves character homes in Old Town and guides buyers through renovations, permits and history.' },
  { id: 'sofia', name: 'Sofia Lind', ini: 'SL', color: '#3d5a80', areas: ['Riverside'], yrs: 6, langs: 'English, Swedish', role: 'New builds & rentals', bio: 'Sofia matches young families and professionals with modern homes and rentals along the river.' },
  { id: 'james', name: 'James Carter', ini: 'JC', color: '#5b3d80', areas: ['Hillcrest', 'Lakeside'], yrs: 10, langs: 'English', role: 'Valuations', bio: 'James leads our valuation team. If you are thinking of selling, he will tell you what your home is really worth.' },
];
const CITIES = [['Hillcrest', '1706808849780-7a04fbac83ef', 'Hilltop villas and views'], ['Old Town', '1580587771525-78b9dba3b914', 'Character homes, cafés'], ['Lakeside', '1748063578185-3d68121b11ff', 'Water, space and calm'], ['Harbor District', '1600596542815-ffad4c1539a9', 'Lofts by the sea'], ['Riverside', '1628744448840-55bdb2497bd4', 'Modern family living']];
const PSF = { Hillcrest: 560, 'Old Town': 420, Lakeside: 610, 'Harbor District': 540, Riverside: 465 };

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const qs = new URLSearchParams(location.search);
const page = document.body.dataset.page;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
let favs = new Set(store.get('nw-favs', []));
const homeById = (id) => HOMES.find((h) => h.id === +id);
const agentFor = (h) => AGENTS.find((a) => a.areas[0] === h.city) || AGENTS[0];
const cmpct = (x) => x >= 1e6 ? '$' + (x / 1e6).toFixed(2) + 'M' : '$' + Math.round(x / 1000) + 'k';
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
const fmt = (h) => h.deal === 'rent' ? usd(h.price) + '<small class="per"> /mo</small>' : usd(h.price);
const short = (h) => h.deal === 'rent' ? '$' + (h.price / 1000).toFixed(1) + 'k' : '$' + (h.price >= 1e6 ? (h.price / 1e6).toFixed(2) + 'M' : Math.round(h.price / 1000) + 'k');
const heart = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/></svg>';
const MAP_SVG = '<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"><rect width="400" height="600" fill="#e6ecee"/><path d="M0 420 C80 380 120 460 200 430 S320 360 400 390 V600 H0Z" fill="#b9d7e6"/><path d="M-10 120 Q120 160 180 90 T420 60" stroke="#fff" stroke-width="14" fill="none"/><path d="M60 0 V600 M250 0 C240 160 300 300 260 600" stroke="#fff" stroke-width="10" fill="none"/><path d="M0 300 H400" stroke="#fff" stroke-width="8"/><g fill="#d3ddd0"><rect x="90" y="170" width="120" height="90" rx="10"/><rect x="290" y="150" width="90" height="120" rx="10"/><circle cx="330" cy="500" r="40"/></g><g fill="#7d8b96" font-family="DM Sans" font-size="11" font-weight="600"><text x="96" y="160">Hillcrest</text><text x="292" y="140">Old Town</text><text x="20" y="400">Lakeside</text><text x="270" y="460">Harbor District</text><text x="140" y="330">Riverside</text></g></svg>';
const LOGO = '<svg viewBox="0 0 30 30" fill="none"><rect width="30" height="30" rx="8" fill="#0f1f33"/><path d="M7 21V12l8-5 8 5v9" stroke="#c8a25c" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 21v-5h6v5" stroke="#fff" stroke-width="2.2"/></svg>';

/* ---------- shared chrome ---------- */
const NAV = [['listings.html?deal=buy', 'Buy', 'buy'], ['listings.html?deal=rent', 'Rent', 'rent'], ['sell.html', 'Sell', 'sell'], ['mortgage.html', 'Mortgage', 'mortgage'], ['agents.html', 'Agents', 'agents'], ['contact.html', 'Contact', 'contact']];
const navKey = page === 'listings' ? (qs.get('deal') === 'rent' ? 'rent' : 'buy') : page === 'agent' ? 'agents' : page;
document.body.insertAdjacentHTML('afterbegin', `<div class="ribbon">Concept project · Designed &amp; built by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a> · Listings and agents are fictional</div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="index.html">${LOGO}Northwind</a>
  <nav class="links" id="nav">${NAV.map(([h, t, k]) => `<a href="${h}" class="${navKey === k ? 'on' : ''}">${t}</a>`).join('')}</nav>
  <div class="h-r"><a class="fav-count" href="saved.html">♥ Saved <b class="favn">0</b></a><a class="btn btn-n" href="sell.html" style="height:42px">Free valuation</a><button class="burger" aria-label="Menu" onclick="document.getElementById('nav').classList.toggle('open')">☰</button></div>
</div></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer class="ftr"><div class="wrap">
  <div class="fgrid">
    <div><a class="logo" href="index.html">${LOGO}Northwind</a><p>Hand-picked homes, honest pricing and local agents. A concept property portal designed and built by DevHusTech.</p></div>
    <div><h4>Find</h4><a href="listings.html?deal=buy">Homes for sale</a><a href="listings.html?deal=rent">Homes to rent</a><a href="saved.html">Saved homes</a></div>
    <div><h4>Owners</h4><a href="sell.html">Free valuation</a><a href="mortgage.html">Mortgage calculator</a><a href="agents.html">Find an agent</a></div>
    <div><h4>Company</h4><a href="contact.html">Contact &amp; offices</a><a href="contact.html#faq">FAQ</a></div>
  </div>
  <div class="fbot"><span>© 2027 Northwind Realty (concept brand). Photos: Unsplash. Listings are fictional.</span><span>Website by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a></span></div>
</div></footer>
<div class="modal" id="lb"><button class="x" data-lbx aria-label="Close">✕</button><img id="lbimg" alt=""><button class="lbn prev" data-lb="-1">‹</button><button class="lbn next" data-lb="1">›</button></div>
<div class="toast" id="toast"></div>`);

function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }
const favCount = () => $$('.favn').forEach((b) => (b.textContent = favs.size));
function toggleFav(id) {
  id = +id; favs.has(id) ? favs.delete(id) : favs.add(id); store.set('nw-favs', [...favs]);
  $$(`[data-fav="${id}"]`).forEach((b) => b.classList.toggle('on', favs.has(id)));
  favCount(); toast(favs.has(id) ? '♥ Saved to your homes' : 'Removed from saved');
  if (page === 'saved') renderSaved();
}
const cardHTML = (h, i = 0) => `<article class="card" data-id="${h.id}" style="animation-delay:${(i % 6) * 60}ms"><a href="property.html?id=${h.id}" class="card-img"><img src="${IMG(h.img, 800)}" alt="${h.t}" loading="lazy">${h.isNew ? '<span class="tag new">New</span>' : `<span class="tag">${h.deal === 'rent' ? 'For rent' : h.type}</span>`}</a><button class="heart ${favs.has(h.id) ? 'on' : ''}" data-fav="${h.id}" aria-label="Save">${heart}</button><a href="property.html?id=${h.id}" class="card-b"><div class="price">${fmt(h)}</div><h3>${h.t}</h3><p>${h.city} · ${h.type}</p><div class="specs"><span><b>${h.beds}</b> beds</span><span><b>${h.baths}</b> baths</span><span><b>${h.size.toLocaleString('en-US')}</b> sq ft</span></div></a></article>`;
const avatar = (a, s = 64) => `<span class="av" style="background:${a.color};width:${s}px;height:${s}px;font-size:${s * 0.34}px">${a.ini}</span>`;
function monthly(price, depPct, rate, years) { const P = price * (1 - depPct / 100), r = rate / 100 / 12, n = years * 12; return r ? (P * r) / (1 - Math.pow(1 + r, -n)) : P / n; }

// lightbox
let LB = [], li = 0;
function openLB(list, i) { LB = list; li = i; $('#lbimg').src = IMG(LB[li], 1800); $('#lb').classList.add('on'); }
document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-fav]'); if (f) { e.preventDefault(); e.stopPropagation(); toggleFav(f.dataset.fav); return; }
  const n = e.target.closest('[data-lb]'); if (n) { li = (li + +n.dataset.lb + LB.length) % LB.length; $('#lbimg').src = IMG(LB[li], 1800); return; }
  if (e.target.closest('[data-lbx]') || e.target.id === 'lb') $('#lb').classList.remove('on');
  const acc = e.target.closest('.acc-h'); if (acc) { const b = acc.parentElement, c = acc.nextElementSibling, o = b.classList.toggle('open'); c.style.maxHeight = o ? c.scrollHeight + 'px' : 0; }
});
document.addEventListener('keydown', (e) => { if (!$('#lb').classList.contains('on')) return; if (e.key === 'Escape') $('#lb').classList.remove('on'); if (e.key === 'ArrowRight') $('[data-lb="1"]').click(); if (e.key === 'ArrowLeft') $('[data-lb="-1"]').click(); });
document.addEventListener('mouseover', (e) => { const c = e.target.closest('.card,.pin'); if (c && c.dataset.id) $$(`[data-id="${c.dataset.id}"]`).forEach((x) => x.classList.add('hl')); });
document.addEventListener('mouseout', (e) => { const c = e.target.closest('.card,.pin'); if (c && c.dataset.id) $$(`[data-id="${c.dataset.id}"]`).forEach((x) => x.classList.remove('hl')); });
addEventListener('scroll', () => $('.hdr').classList.toggle('s', scrollY > 10), { passive: true });
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
const reveal = () => $$('.rv:not(.in)').forEach((el) => io.observe(el));
const sentOK = (form, msg) => { form.innerHTML = `<div class="okbox"><b>✓ ${msg}</b><span>This is a demo by DevHusTech, so nothing was sent.</span></div>`; };

/* ---------- home ---------- */
if (page === 'home') {
  const cs = [...new Set(HOMES.map((h) => h.city))];
  $('#s-city').insertAdjacentHTML('beforeend', cs.map((c) => `<option>${c}</option>`).join(''));
  $$('#hdeal button').forEach((b) => b.onclick = () => { $$('#hdeal button').forEach((x) => x.classList.toggle('on', x === b)); $('#s-deal').value = b.dataset.v; $('#s-max').innerHTML = b.dataset.v === 'rent' ? '<option value="">Any</option><option value="3000">$3,000 /mo</option><option value="5000">$5,000 /mo</option><option value="8000">$8,000 /mo</option>' : '<option value="">Any</option><option value="750000">$750k</option><option value="1500000">$1.5M</option><option value="2500000">$2.5M</option>'; });
  $('#featured').innerHTML = HOMES.filter((h) => h.deal === 'buy').slice(0, 3).concat(HOMES.filter((h) => h.deal === 'rent').slice(0, 3)).map(cardHTML).join('');
  $('#hoods').innerHTML = CITIES.map(([c, im, d]) => `<a class="hood rv" href="listings.html?city=${encodeURIComponent(c)}"><img src="${IMG(im, 700)}" alt="${c}" loading="lazy"><div><b>${c}</b><span>${d} · ${HOMES.filter((h) => h.city === c).length} homes</span></div></a>`).join('');
  $('#home-agents').innerHTML = AGENTS.slice(0, 3).map((a) => `<a class="agent rv" href="agent.html?id=${a.id}">${avatar(a, 64)}<div><h4>${a.name}</h4><p>${a.areas.join(' & ')} · ${a.yrs} yrs</p><span class="lnk">View profile →</span></div></a>`).join('');
  const mc = () => { const p = +$('#hc-p').value, d = +$('#hc-d').value; $('#hc-pv').textContent = usd(p); $('#hc-dv').textContent = d + '%'; $('#hc-m').textContent = usd(monthly(p, d, 5.2, 30)); };
  ['#hc-p', '#hc-d'].forEach((s) => $(s).addEventListener('input', mc)); mc();
}

/* ---------- listings ---------- */
if (page === 'listings') {
  const st = { deal: qs.get('deal') === 'rent' ? 'rent' : 'buy', city: qs.get('city') || '', type: qs.get('type') || '', beds: +(qs.get('beds') || 0), max: +(qs.get('max') || 0), sort: 'new' };
  if (qs.get('city') && !qs.get('deal')) st.deal = HOMES.some((h) => h.city === st.city && h.deal === 'buy') ? 'buy' : 'rent';
  const cs = [...new Set(HOMES.map((h) => h.city))];
  $('#f-city').insertAdjacentHTML('beforeend', cs.map((c) => `<option ${c === st.city ? 'selected' : ''}>${c}</option>`).join(''));
  $('#f-type').value = st.type; $('#f-beds').value = st.beds;
  $('#map').insertAdjacentHTML('afterbegin', MAP_SVG);
  const range = () => { const p = HOMES.filter((h) => h.deal === st.deal).map((h) => h.price); return [Math.min(...p), Math.max(...p)]; };
  const setMaxUI = () => { const [mn, mx] = range(); const r = $('#f-max'); r.min = mn; r.max = mx; r.step = st.deal === 'rent' ? 100 : 50000; r.value = st.max && st.max < mx ? st.max : mx; $('#f-max-l').textContent = !st.max || st.max >= mx ? 'Any' : short({ deal: st.deal, price: st.max }); };
  function draw() {
    let r = HOMES.filter((h) => h.deal === st.deal && (!st.city || h.city === st.city) && (!st.type || h.type === st.type) && h.beds >= st.beds && (!st.max || h.price <= st.max));
    if (st.sort === 'low') r.sort((a, b) => a.price - b.price);
    if (st.sort === 'high') r.sort((a, b) => b.price - a.price);
    if (st.sort === 'size') r.sort((a, b) => b.size - a.size);
    if (st.sort === 'new') r.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    $('#cards').innerHTML = r.length ? r.map(cardHTML).join('') : `<div class="empty"><p style="font-size:18px;color:var(--ink);margin-bottom:6px">No homes match these filters</p>Try a higher price, fewer bedrooms or another area.<br><br><button class="btn btn-o" id="clear">Clear filters</button></div>`;
    $('#count').textContent = `${r.length} home${r.length === 1 ? '' : 's'} ${st.deal === 'rent' ? 'to rent' : 'for sale'}${st.city ? ' in ' + st.city : ''}`;
    $('#ltitle').textContent = st.deal === 'rent' ? 'Homes to rent' : 'Homes for sale';
    $$('.pin').forEach((p) => p.remove());
    r.forEach((h) => $('#map').insertAdjacentHTML('beforeend', `<a class="pin" href="property.html?id=${h.id}" data-id="${h.id}" style="left:${h.x}%;top:${h.y}%">${short(h)}</a>`));
    $$('#deal button').forEach((b) => b.classList.toggle('on', b.dataset.v === st.deal));
    const u = new URLSearchParams({ deal: st.deal }); if (st.city) u.set('city', st.city); if (st.type) u.set('type', st.type); if (st.beds) u.set('beds', st.beds); if (st.max) u.set('max', st.max);
    history.replaceState(null, '', 'listings.html?' + u);
    $('#clear')?.addEventListener('click', () => { Object.assign(st, { city: '', type: '', beds: 0, max: 0 }); $('#f-city').value = ''; $('#f-type').value = ''; $('#f-beds').value = 0; setMaxUI(); draw(); });
  }
  $$('#deal button').forEach((b) => b.onclick = () => { st.deal = b.dataset.v; st.max = 0; setMaxUI(); draw(); });
  $('#f-city').onchange = (e) => { st.city = e.target.value; draw(); };
  $('#f-type').onchange = (e) => { st.type = e.target.value; draw(); };
  $('#f-beds').onchange = (e) => { st.beds = +e.target.value; draw(); };
  $('#f-sort').onchange = (e) => { st.sort = e.target.value; draw(); };
  $('#f-max').oninput = (e) => { const mx = +e.target.max; st.max = +e.target.value >= mx ? 0 : +e.target.value; $('#f-max-l').textContent = st.max ? short({ deal: st.deal, price: st.max }) : 'Any'; draw(); };
  setMaxUI(); draw();
}

/* ---------- property ---------- */
if (page === 'property') {
  const h = homeById(qs.get('id')) || HOMES[0], a = agentFor(h);
  document.title = `${h.t}, ${h.city} · Northwind Realty`;
  const imgs = [h.img, ...INT.slice(h.id % 4, h.id % 4 + 4)];
  const psf = Math.round(h.price / h.size);
  $('#prop').innerHTML = `
    <nav class="crumbs"><a href="index.html">Home</a> / <a href="listings.html?deal=${h.deal}">${h.deal === 'rent' ? 'Rent' : 'Buy'}</a> / <a href="listings.html?deal=${h.deal}&city=${encodeURIComponent(h.city)}">${h.city}</a> / <span>${h.t}</span></nav>
    <div class="pgal">${imgs.map((im, i) => `<button class="g${i}" data-gi="${i}"><img src="${IMG(im, i ? 800 : 1600)}" alt="${h.t} photo ${i + 1}"></button>`).join('')}<button class="btn btn-o allp" data-gi="0">▦ View all ${imgs.length} photos</button></div>
    <div class="pgrid">
      <div>
        <div class="phead2"><div><span class="eyebrow">${h.deal === 'rent' ? 'For rent' : 'For sale'} · ${h.city}</span><h1 class="serif">${h.t}</h1><p class="mute">${h.type} · Built ${h.year} · Ref NW-${String(h.id).padStart(4, '0')}</p></div><div class="pprice">${fmt(h)}${h.deal === 'buy' ? `<small>${usd(psf)} per sq ft</small>` : ''}</div></div>
        <div class="facts"><div><b>${h.beds}</b><span>Bedrooms</span></div><div><b>${h.baths}</b><span>Bathrooms</span></div><div><b>${h.size.toLocaleString('en-US')}</b><span>Sq ft</span></div><div><b>${h.year}</b><span>Built</span></div></div>
        <div class="pactions"><button class="btn btn-o ${favs.has(h.id) ? 'on' : ''}" data-fav="${h.id}">♥ Save</button><button class="btn btn-o" id="share">↗ Share</button><a class="btn btn-o" href="#book">📅 Book a viewing</a></div>
        <h2 class="h2s">About this home</h2>
        <p class="lead">${h.t} is a ${h.beds}-bedroom ${h.type.toLowerCase()} in ${h.city}, with ${h.size.toLocaleString('en-US')} sq ft of bright, well-planned space. ${h.f[0]} and ${h.f[1].toLowerCase()} make it stand out, and it is close to schools, shops and transport.</p>
        <h2 class="h2s">Features</h2>
        <div class="feat">${[...h.f, 'Air conditioning', 'Fitted kitchen', 'Parking'].map((x) => `<span>✓ ${x}</span>`).join('')}</div>
        <h2 class="h2s">Location</h2>
        <div class="minimap">${MAP_SVG}<span class="pin hl" style="left:${h.x}%;top:${h.y}%">${short(h)}</span></div>
        <div class="near"><div><b>4 min</b><span>to the nearest school</span></div><div><b>6 min</b><span>to shops and cafés</span></div><div><b>12 min</b><span>to the city centre</span></div></div>
        ${h.deal === 'buy' ? `<h2 class="h2s">Monthly cost</h2><div class="mini-calc"><div><label>Deposit <b id="pc-dv">20%</b></label><input type="range" id="pc-d" min="5" max="50" value="20"></div><div><label>Interest rate <b id="pc-rv">5.2%</b></label><input type="range" id="pc-r" min="2" max="9" step="0.1" value="5.2"></div><div class="mc-out"><span>Estimated monthly payment (30 years)</span><b id="pc-m"></b><a href="mortgage.html?price=${h.price}" class="lnk">Full calculator →</a></div></div>` : ''}
      </div>
      <aside class="pside" id="book">
        <div class="side-box"><div class="agent-mini">${avatar(a, 56)}<div><b>${a.name}</b><span>${a.role}</span><a class="lnk" href="agent.html?id=${a.id}">View profile →</a></div></div>
        <h4>Book a viewing</h4>
        <form id="view-form"><div class="days" id="days"></div><div class="f"><label>Time</label><select id="v-time"><option>10:00</option><option>12:00</option><option>15:00</option><option>17:30</option></select></div><div class="f"><label>Name</label><input required></div><div class="f"><label>Email</label><input type="email" required></div><div class="f"><label>Phone</label><input type="tel" required></div><button class="btn btn-n" style="width:100%">Request viewing</button></form></div>
      </aside>
    </div>`;
  const days = Array.from({ length: 6 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; });
  let pick = 0;
  const drawDays = () => { $('#days').innerHTML = days.map((d, i) => `<button type="button" class="${i === pick ? 'on' : ''}" data-day="${i}"><small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${d.getDate()}</b></button>`).join(''); };
  drawDays();
  $('#days').addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (b) { pick = +b.dataset.day; drawDays(); } });
  $('#view-form').addEventListener('submit', (e) => { e.preventDefault(); sentOK(e.target, `Viewing requested for ${days[pick].toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })} at ${$('#v-time').value}. ${a.name.split(' ')[0]} will confirm.`); });
  $$('[data-gi]').forEach((b) => b.onclick = () => openLB(imgs, +b.dataset.gi));
  $('#share').onclick = () => { try { navigator.clipboard.writeText(location.href); } catch {} toast('Link copied'); };
  if (h.deal === 'buy') { const c = () => { const d = +$('#pc-d').value, r = +$('#pc-r').value; $('#pc-dv').textContent = d + '%'; $('#pc-rv').textContent = r.toFixed(1) + '%'; $('#pc-m').textContent = usd(monthly(h.price, d, r, 30)) + ' /mo'; }; ['#pc-d', '#pc-r'].forEach((s) => $(s).addEventListener('input', c)); c(); }
  $('#similar').innerHTML = HOMES.filter((x) => x.id !== h.id && x.deal === h.deal).sort((x, y) => (y.city === h.city) - (x.city === h.city) || Math.abs(x.price - h.price) - Math.abs(y.price - h.price)).slice(0, 3).map(cardHTML).join('');
}

/* ---------- agents ---------- */
if (page === 'agents') {
  const draw = (area) => { $('#agent-grid').innerHTML = AGENTS.filter((a) => !area || a.areas.includes(area)).map((a) => `<a class="acard rv" href="agent.html?id=${a.id}">${avatar(a, 84)}<h3>${a.name}</h3><p>${a.role}</p><div class="atags">${a.areas.map((x) => `<span>${x}</span>`).join('')}</div><div class="astats"><div><b>${a.yrs}</b><span>years</span></div><div><b>${HOMES.filter((h) => a.areas.includes(h.city)).length}</b><span>listings</span></div></div><span class="lnk">View profile →</span></a>`).join(''); reveal(); };
  $('#area-chips').innerHTML = ['', ...CITIES.map((c) => c[0])].map((c) => `<button class="chip ${c ? '' : 'on'}" data-area="${c}">${c || 'All areas'}</button>`).join('');
  $('#area-chips').addEventListener('click', (e) => { const b = e.target.closest('[data-area]'); if (!b) return; $$('#area-chips .chip').forEach((x) => x.classList.toggle('on', x === b)); draw(b.dataset.area); });
  draw('');
}
if (page === 'agent') {
  const a = AGENTS.find((x) => x.id === qs.get('id')) || AGENTS[0];
  document.title = `${a.name} · Northwind Realty`;
  const hs = HOMES.filter((h) => a.areas.includes(h.city));
  $('#agent').innerHTML = `<nav class="crumbs"><a href="index.html">Home</a> / <a href="agents.html">Agents</a> / <span>${a.name}</span></nav>
    <div class="aprof"><div class="aprof-l">${avatar(a, 120)}<div><span class="eyebrow">${a.role}</span><h1 class="serif">${a.name}</h1><p class="mute">${a.areas.join(' & ')} · ${a.yrs} years with Northwind · Speaks ${a.langs}</p><p class="lead" style="margin-top:14px">${a.bio}</p><div class="astats big"><div><b>${a.yrs}</b><span>years</span></div><div><b>${hs.length}</b><span>active listings</span></div><div><b>${a.areas.length}</b><span>area${a.areas.length > 1 ? 's' : ''} covered</span></div></div></div></div>
    <form class="side-box" id="agent-form"><h4>Contact ${a.name.split(' ')[0]}</h4><div class="f"><label>Name</label><input required></div><div class="f"><label>Email</label><input type="email" required></div><div class="f"><label>I'm interested in</label><select><option>Buying</option><option>Renting</option><option>Selling</option><option>A valuation</option></select></div><div class="f"><label>Message</label><textarea required></textarea></div><button class="btn btn-n" style="width:100%">Send message</button></form></div>
    <div class="sec-h" style="margin-top:60px"><div><span class="eyebrow">Listings</span><h2>${a.name.split(' ')[0]}'s homes</h2></div></div>
    <div class="cards three">${hs.map(cardHTML).join('') || '<p class="mute">No active listings right now.</p>'}</div>`;
  $('#agent-form').addEventListener('submit', (e) => { e.preventDefault(); sentOK(e.target, `Message sent to ${a.name.split(' ')[0]}`); });
}

/* ---------- saved + compare ---------- */
let cmp = new Set();
function renderSaved() {
  const list = [...favs].map(homeById).filter(Boolean);
  $('#saved-n').textContent = list.length;
  if (!list.length) { $('#saved-grid').innerHTML = `<div class="empty"><p style="font-size:18px;color:var(--ink);margin-bottom:6px">No saved homes yet</p>Tap ♥ on any home to keep it here and compare.<br><br><a class="btn btn-n" href="listings.html">Browse homes</a></div>`; $('#cmp').innerHTML = ''; return; }
  $('#saved-grid').innerHTML = list.map((h, i) => `<div class="scard">${cardHTML(h, i)}<label class="cmpchk"><input type="checkbox" data-cmp="${h.id}" ${cmp.has(h.id) ? 'checked' : ''}> Compare</label></div>`).join('');
  const sel = list.filter((h) => cmp.has(h.id));
  $('#cmp').innerHTML = sel.length < 2 ? `<p class="mute cmp-hint">Tick “Compare” on 2 or 3 homes to see them side by side.</p>` : `<div class="cmptable"><table><tr><th></th>${sel.map((h) => `<th><img src="${IMG(h.img, 300)}" alt=""><a href="property.html?id=${h.id}">${h.t}</a></th>`).join('')}</tr>${[['Price', (h) => fmt(h)], ['Area', (h) => h.city], ['Type', (h) => h.type], ['Bedrooms', (h) => h.beds], ['Bathrooms', (h) => h.baths], ['Size', (h) => h.size.toLocaleString('en-US') + ' sq ft'], ['Price / sq ft', (h) => h.deal === 'buy' ? usd(h.price / h.size) : '—'], ['Built', (h) => h.year], ['Highlights', (h) => h.f.slice(0, 3).join(', ')]].map(([k, fn]) => `<tr><td>${k}</td>${sel.map((h) => `<td>${fn(h)}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
if (page === 'saved') {
  renderSaved();
  document.addEventListener('change', (e) => { const c = e.target.closest('[data-cmp]'); if (!c) return; const id = +c.dataset.cmp; if (c.checked) { if (cmp.size >= 3) { c.checked = false; toast('Compare up to 3 homes'); return; } cmp.add(id); } else cmp.delete(id); renderSaved(); });
}

/* ---------- sell / valuation ---------- */
if (page === 'sell') {
  let step = 1; const V = {};
  const go = (n) => { step = n; $$('.vstep').forEach((s, i) => s.classList.toggle('on', i + 1 === n)); $$('.vprog i').forEach((s, i) => s.classList.toggle('on', i < n)); };
  $('#val').addEventListener('click', (e) => {
    const o = e.target.closest('[data-set]'); if (o) { const [k, v] = o.dataset.set.split(':'); V[k] = v; $$(`[data-set^="${k}:"]`).forEach((x) => x.classList.toggle('on', x === o)); }
    if (e.target.closest('[data-vnext]')) {
      const box = $('.vstep.on'); if ($$('input[required],select[required]', box).some((x) => !x.reportValidity())) return;
      if (step === 2 && !V.type) return toast('Pick a property type');
      if (step === 3) {
        const city = $('#v-city').value, size = +$('#v-size').value || 1500, beds = +($('#v-beds').value || 3);
        const cond = { New: 1.12, Good: 1, Needs: 0.86 }[V.cond || 'Good'], tf = { Villa: 1.15, House: 1, Townhouse: 0.95, Apartment: 0.92 }[V.type];
        const mid = PSF[city] * size * cond * tf * (1 + (beds - 3) * 0.02);
        $('#v-res').innerHTML = `<span class="eyebrow">Instant estimate · ${city}</span><div class="vrange"><b>${cmpct(mid * 0.94)}</b><i></i><b>${cmpct(mid * 1.06)}</b></div><p class="mute">Most likely around <b style="color:var(--ink)">${usd(mid)}</b>, based on ${usd(PSF[city])} per sq ft for similar ${V.type.toLowerCase()}s in ${city}. Rental value about <b style="color:var(--ink)">${usd(mid * 0.0042)}/mo</b>.</p><p class="small">Estimate only. Book a free visit for an exact figure.</p>`;
      }
      go(step + 1);
    }
    if (e.target.closest('[data-vback]')) go(step - 1);
  });
  $('#v-book').addEventListener('submit', (e) => { e.preventDefault(); sentOK(e.target, 'Valuation visit requested. James Carter will call you within one working day.'); });
  $('#v-city').insertAdjacentHTML('beforeend', Object.keys(PSF).map((c) => `<option>${c}</option>`).join(''));
  go(1);
}

/* ---------- mortgage ---------- */
if (page === 'mortgage') {
  const P0 = +(qs.get('price') || 950000);
  $('#m-p').value = Math.min(5000000, Math.max(100000, P0));
  const calc = () => {
    const price = +$('#m-p').value, dep = +$('#m-d').value, rate = +$('#m-r').value, yrs = +$('#m-y').value;
    const loan = price * (1 - dep / 100), m = monthly(price, dep, rate, yrs), total = m * yrs * 12, interest = total - loan;
    $('#m-pv').textContent = usd(price); $('#m-dv').textContent = `${dep}% · ${usd(price * dep / 100)}`; $('#m-rv').textContent = rate.toFixed(1) + '%'; $('#m-yv').textContent = yrs + ' years';
    $('#m-out').textContent = usd(m); $('#m-loan').textContent = usd(loan); $('#m-int').textContent = usd(interest); $('#m-tot').textContent = usd(total + price * dep / 100);
    $('#m-split').style.setProperty('--p', (loan / (loan + interest)) * 100 + '%');
    // yearly balance bars
    const r = rate / 100 / 12; let bal = loan; const bars = [];
    for (let y = 1; y <= yrs; y++) { for (let k = 0; k < 12; k++) { const int = bal * r; bal -= m - int; } bars.push(Math.max(0, bal)); }
    const step = Math.ceil(yrs / 15);
    $('#m-bars').innerHTML = bars.filter((_, i) => (i + 1) % step === 0 || i === 0).map((b, i, arr) => `<div title="Year ${i * step || 1}: ${usd(b)} left"><i style="height:${(b / loan) * 100}%"></i><span>${i === 0 ? 1 : i * step}</span></div>`).join('');
    const income = +$('#a-inc').value, debts = +$('#a-debt').value;
    const maxM = Math.max(0, income / 12 * 0.33 - debts), n = yrs * 12, maxLoan = r ? maxM * (1 - Math.pow(1 + r, -n)) / r : maxM * n;
    $('#a-out').textContent = usd(maxLoan / (1 - dep / 100));
    $('#a-sub').textContent = `with a ${dep}% deposit and a monthly payment up to ${usd(maxM)}`;
    $('#a-link').href = `listings.html?deal=buy&max=${Math.round(maxLoan / (1 - dep / 100))}`;
  };
  $$('#mort input').forEach((i) => i.addEventListener('input', calc)); calc();
}

/* ---------- contact ---------- */
if (page === 'contact') $('#contact-form').addEventListener('submit', (e) => { e.preventDefault(); sentOK(e.target, 'Thanks, we will reply within a few hours'); });

favCount();
reveal();
