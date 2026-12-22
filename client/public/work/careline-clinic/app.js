// CareLine Clinic: concept multi-page clinic website by DevHusTech. Shared header, footer and the booking wizard.
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const SERVICES = [
  { id: 'gp', ic: '🩺', name: 'General check-up', d: 'Full health review, blood pressure and lab referrals.', time: '30 min', price: '$60' },
  { id: 'dental', ic: '🦷', name: 'Dental care', d: 'Cleaning, fillings, whitening and same-week emergencies.', time: '45 min', price: '$80' },
  { id: 'skin', ic: '✨', name: 'Dermatology', d: 'Skin checks, acne care and mole screening.', time: '30 min', price: '$90' },
  { id: 'kids', ic: '🧸', name: 'Paediatrics', d: 'Gentle care for babies, children and teens.', time: '30 min', price: '$70' },
  { id: 'heart', ic: '❤️', name: 'Cardiology', d: 'ECG, heart health screening and follow-ups.', time: '45 min', price: '$120' },
  { id: 'physio', ic: '🦵', name: 'Physiotherapy', d: 'Recovery plans for back, joints and sports injuries.', time: '60 min', price: '$75' },
];
const DOCTORS = [
  { id: 'd1', name: 'Dr. Daniel Brooks', role: 'General Practitioner', svc: ['gp', 'heart'], img: '1612349317150-e413f6a5b16d', yrs: 14, langs: 'English, Spanish' },
  { id: 'd2', name: 'Dr. Amara Okafor', role: 'Dental Surgeon', svc: ['dental'], img: '1594824476967-48c8b964273f', yrs: 10, langs: 'English, French' },
  { id: 'd3', name: 'Dr. Ethan Cole', role: 'Paediatrician', svc: ['kids', 'gp'], img: '1622253692010-333f2da6031d', yrs: 9, langs: 'English' },
  { id: 'd4', name: 'Dr. Sofia Marin', role: 'Dermatologist', svc: ['skin'], img: '1770134223774-13b735e29201', yrs: 12, langs: 'English, Italian' },
  { id: 'd5', name: 'Dr. Lucas Hart', role: 'Cardiologist', svc: ['heart'], img: '1637059824899-a441006a6875', yrs: 18, langs: 'English, German' },
  { id: 'd6', name: 'Dr. Nadia Rahman', role: 'Physiotherapist', svc: ['physio'], img: '1659353888906-adb3e0041693', yrs: 8, langs: 'English, Arabic' },
];
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const page = document.body.dataset.page;

// shared chrome
document.body.insertAdjacentHTML('afterbegin', `<div class="ribbon">Concept project · Designed &amp; built by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a> · Demo clinic, bookings are not sent</div>
<header class="hdr"><div class="wrap"><a class="logo" href="index.html"><i>+</i>CareLine</a>
<nav class="nav" id="nav">${[['index.html', 'Home', 'home'], ['services.html', 'Services', 'services'], ['doctors.html', 'Doctors', 'doctors'], ['book.html', 'Book online', 'book']].map(([h, t, k]) => `<a href="${h}" class="${page === k ? 'on' : ''}">${t}</a>`).join('')}</nav>
<div class="hdr-r"><div class="phone">☎<div><small>24/7 line</small>+1 (555) 014 2200</div></div><a class="btn btn-t" href="book.html" style="height:44px">Book appointment</a><button class="burger" aria-label="Menu" onclick="document.getElementById('nav').classList.toggle('open')">☰</button></div></div></header>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap"><div class="fgrid"><div><a class="logo" href="index.html" style="color:#fff"><i>+</i>CareLine</a><p style="margin-top:14px;max-width:320px">Modern, friendly healthcare for the whole family. A concept clinic website designed and built by DevHusTech.</p></div>
<div><h4>Clinic</h4><ul><li><a href="services.html">Services</a></li><li><a href="doctors.html">Doctors</a></li><li><a href="book.html">Book online</a></li></ul></div>
<div><h4>Visit</h4><ul><li>220 Wellness Avenue</li><li>Mon–Sat · 8am–8pm</li><li>Sun · 10am–4pm</li></ul></div>
<div><h4>Contact</h4><ul><li>+1 (555) 014 2200</li><li>care@careline.demo</li></ul></div></div>
<div class="fbot"><span>© 2027 CareLine Clinic (concept brand). Photos: Unsplash.</span><span>Website by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a></span></div></div></footer>`);
addEventListener('scroll', () => $('.hdr').classList.toggle('s', scrollY > 8), { passive: true });

// reusable renderers
const svcCard = (s, i) => `<div class="card rv" style="transition-delay:${(i % 3) * 80}ms"><span class="price">from ${s.price}</span><div class="ic">${s.ic}</div><h3>${s.name}</h3><p>${s.d}</p><a class="more" href="book.html?service=${s.id}">Book · ${s.time} →</a></div>`;
const docCard = (d, i) => `<div class="doc rv" data-svc="${d.svc.join(' ')}" style="transition-delay:${(i % 4) * 70}ms"><div class="ph"><img src="${U(d.img, 600)}" alt="${d.name}" loading="lazy"></div><div class="b"><h3>${d.name}</h3><p>${d.role} · ${d.yrs} yrs</p><p style="margin-top:2px">${d.langs}</p><div class="row"><span class="avail">Available this week</span><a class="btn btn-t" href="book.html?doctor=${d.id}">Book</a></div></div></div>`;
$$('[data-svc-list]').forEach((el) => { const n = +el.dataset.svcList || SERVICES.length; el.innerHTML = SERVICES.slice(0, n).map(svcCard).join(''); });
$$('[data-doc-list]').forEach((el) => { const n = +el.dataset.docList || DOCTORS.length; el.innerHTML = DOCTORS.slice(0, n).map(docCard).join(''); });
// doctor filter
$$('.filter button').forEach((b) => b.onclick = () => { $$('.filter button').forEach((x) => x.classList.toggle('on', x === b)); const f = b.dataset.f; $$('.doc').forEach((d) => { d.style.display = !f || d.dataset.svc.includes(f) ? '' : 'none'; }); });
// faq
$$('.fq button').forEach((b) => b.onclick = () => { const q = b.parentElement, d = $('div', q); const o = q.classList.toggle('open'); d.style.maxHeight = o ? d.scrollHeight + 'px' : 0; });
// reveal + counters
const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add('in'); $$('[data-to]', e.target).forEach(count); io.unobserve(e.target); }), { threshold: .15 });
$$('.rv').forEach((el) => io.observe(el));
function count(el) { const to = +el.dataset.to, suf = el.dataset.suf || ''; const st = performance.now(); const f = (t) => { const k = Math.min(1, (t - st) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US') + suf; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }

// booking wizard
if (page === 'book') {
  const q = new URLSearchParams(location.search);
  const B = { svc: q.get('service') || '', doc: q.get('doctor') || '', date: '', time: '' };
  if (B.doc && !B.svc) B.svc = DOCTORS.find((d) => d.id === B.doc)?.svc[0] || '';
  let step = B.svc ? (B.doc ? 3 : 2) : 1;
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; });
  const fmtD = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  function drawSvc() { $('#p1 .opts').innerHTML = SERVICES.map((s) => `<button class="opt ${B.svc === s.id ? 'sel' : ''}" data-s="${s.id}"><span class="ic">${s.ic}</span><span><b>${s.name}</b><small>${s.time} · from ${s.price}</small></span></button>`).join(''); }
  function drawDoc() { const list = DOCTORS.filter((d) => !B.svc || d.svc.includes(B.svc)); $('#p2 .opts').innerHTML = [`<button class="opt ${B.doc === 'any' ? 'sel' : ''}" data-d="any"><span class="ic">⚡</span><span><b>First available</b><small>Fastest appointment</small></span></button>`, ...list.map((d) => `<button class="opt ${B.doc === d.id ? 'sel' : ''}" data-d="${d.id}"><img src="${U(d.img, 160)}" alt=""><span><b>${d.name}</b><small>${d.role}</small></span></button>`)].join(''); }
  function drawCal() {
    $('#cal').innerHTML = days.map((d, i) => `<button data-i="${i}" class="${B.date === d.toDateString() ? 'sel' : ''}" ${d.getDay() === 0 ? 'disabled' : ''}><small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small>${d.getDate()}<small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small></button>`).join('');
    const seed = B.date ? new Date(B.date).getDate() : 1;
    $('#times').innerHTML = ['09:00', '09:30', '10:30', '11:00', '12:30', '14:00', '15:30', '16:00', '17:30', '18:00', '18:30', '19:30'].map((t, i) => `<button data-t="${t}" class="${B.time === t ? 'sel' : ''} ${B.date && (seed + i) % 5 === 0 ? 'booked' : ''}" ${!B.date || (seed + i) % 5 === 0 ? 'disabled' : ''} ${B.date && (seed + i) % 5 === 0 ? 'title="Booked"' : ''}>${t}</button>`).join('');
  }
  function sum() {
    const s = SERVICES.find((x) => x.id === B.svc), d = DOCTORS.find((x) => x.id === B.doc);
    $('#sum').innerHTML = `<div><span>Service</span><b>${s ? s.name : '—'}</b></div><div><span>Doctor</span><b>${B.doc === 'any' ? 'First available' : d ? d.name : '—'}</b></div><div><span>When</span><b>${B.date ? fmtD(new Date(B.date)) + (B.time ? ' · ' + B.time : '') : '—'}</b></div><div><span>Fee</span><b>${s ? s.price : '—'}</b></div>`;
  }
  function go(n) {
    step = n; $$('.pane').forEach((p, i) => p.classList.toggle('on', i + 1 === n));
    $$('.step').forEach((s, i) => { s.classList.toggle('on', i + 1 === n); s.classList.toggle('done', i + 1 < n); $('i', s).textContent = i + 1 < n ? '✓' : i + 1; });
    if (n === 1) drawSvc(); if (n === 2) drawDoc(); if (n === 3) drawCal(); sum(); $('.err').textContent = '';
    $('#back').style.visibility = n > 1 && n < 5 ? 'visible' : 'hidden'; $('#next').style.display = n < 5 ? '' : 'none'; $('#next').textContent = n === 4 ? 'Confirm booking ✓' : 'Continue →';
    if (innerWidth < 1000) $('.panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('.panel').addEventListener('click', (e) => {
    const s = e.target.closest('[data-s]'); if (s) { B.svc = s.dataset.s; if (B.doc && B.doc !== 'any' && !DOCTORS.find((d) => d.id === B.doc).svc.includes(B.svc)) B.doc = ''; drawSvc(); sum(); setTimeout(() => go(2), 250); }
    const d = e.target.closest('[data-d]'); if (d) { B.doc = d.dataset.d; drawDoc(); sum(); setTimeout(() => go(3), 250); }
    const c = e.target.closest('[data-i]'); if (c) { B.date = days[+c.dataset.i].toDateString(); B.time = ''; drawCal(); sum(); }
    const t = e.target.closest('[data-t]'); if (t && !t.disabled) { B.time = t.dataset.t; drawCal(); sum(); }
  });
  $('#back').onclick = () => go(Math.max(1, step - 1));
  $('#next').onclick = () => {
    const err = $('.err');
    if (step === 1 && !B.svc) return err.textContent = 'Please choose a service.';
    if (step === 2 && !B.doc) return err.textContent = 'Please choose a doctor or "First available".';
    if (step === 3 && (!B.date || !B.time)) return err.textContent = 'Please pick a day and a time.';
    if (step === 4) {
      const f = $('#pform'); if (!f.reportValidity()) return;
      const s = SERVICES.find((x) => x.id === B.svc), dd = DOCTORS.find((x) => x.id === B.doc) || DOCTORS.find((x) => x.svc.includes(B.svc));
      $('#p5').innerHTML = `<div class="success"><div class="ok">✓</div><h2>You're booked in!</h2><p class="sub">Reference <b>CL-${Math.random().toString(36).slice(2, 7).toUpperCase()}</b>. A confirmation would be sent to ${$('#pe').value}.</p><div class="ticket"><div><span>Service</span><b>${s.name}</b></div><div><span>Doctor</span><b>${dd.name}</b></div><div><span>Date</span><b>${fmtD(new Date(B.date))}</b></div><div><span>Time</span><b>${B.time}</b></div><div><span>Where</span><b>220 Wellness Avenue</b></div></div><p style="font-size:13px;color:var(--mute)">This is a demo built by DevHusTech. No booking was made.</p><a class="btn btn-w" href="index.html" style="margin-top:18px">Back to home</a></div>`;
      return go(5);
    }
    go(step + 1);
  };
  go(step);
}
