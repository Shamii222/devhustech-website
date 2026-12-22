// Atlas Logistics: concept website revamp by DevHusTech (multi-page). Shared header, footer and page features.
const page = document.body.dataset.page;
const LOGO = '<svg viewBox="0 0 34 34" fill="none"><rect width="34" height="34" rx="9" fill="#ff6a1a"/><path d="M9 24 17 9l8 15M12.5 18.5h9" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NAV = [['index.html', 'Home', 'home'], ['services.html', 'Services', 'services'], ['track.html', 'Tracking', 'track'], ['quote.html', 'Get a quote', 'quote'], ['contact.html', 'Contact', 'contact']];
document.body.insertAdjacentHTML('afterbegin', `<div class="ribbon">Revamp concept · Designed &amp; built by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a> · <a href="old.html">See the old site</a></div>
<nav class="nav" id="nav"><div class="wrap">
  <a class="logo" href="index.html">${LOGO}Atlas</a>
  <div class="links" id="links">${NAV.map(([h, t, k]) => `<a href="${h}" class="${page === k ? 'on' : ''}">${t}</a>`).join('')}</div>
  <div class="nav-r"><a class="btn btn-g" href="track.html">Track</a><a class="btn btn-a" href="quote.html">Instant quote</a><button class="burger" aria-label="Menu" onclick="document.getElementById('links').classList.toggle('open')">☰</button></div>
</div></nav>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap">
  <div class="fg">
    <div><a class="logo" href="index.html">${LOGO}Atlas</a><p style="margin-top:14px;max-width:320px">A concept website revamp for a freight and logistics company, designed and built by DevHusTech.</p></div>
    <div><h4>Services</h4><ul><li><a href="services.html#sea">Sea freight</a></li><li><a href="services.html#air">Air freight</a></li><li><a href="services.html#road">Road transport</a></li><li><a href="services.html#warehousing">Warehousing</a></li></ul></div>
    <div><h4>Tools</h4><ul><li><a href="track.html">Track shipment</a></li><li><a href="quote.html">Instant quote</a></li><li><a href="old.html">Old website</a></li></ul></div>
    <div><h4>Company</h4><ul><li><a href="contact.html">Contact &amp; offices</a></li><li><a href="contact.html#faq">FAQ</a></li></ul></div>
  </div>
  <div class="fb"><span>© 2027 Atlas Logistics (concept brand). Photos: Unsplash.</span><span>Revamp by <a href="https://devhustech.vercel.app" target="_blank" rel="noopener">DevHusTech</a></span></div>
</div></footer>
<div class="toast" id="toast"></div>`);

const U=(id,w=900)=>`https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const EMBED=new URLSearchParams(location.search).has('embed');
if(EMBED){document.body.classList.add('embed');$('#ba')?.remove()}
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>10),{passive:true});
$$('.acc-h').forEach(h=>h.onclick=()=>{const b=h.parentElement,c=h.nextElementSibling,o=b.classList.toggle('open');c.style.maxHeight=o?c.scrollHeight+'px':0});
if($('#contact-form'))$('#contact-form').onsubmit=e=>{e.preventDefault();e.target.innerHTML='<div class="okbox"><b>✓ Message received</b><span>Our team replies within an hour. (Demo form: nothing was sent.)</span></div>'};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2600)}

// strip
const lanes=['Shanghai → Rotterdam','Dubai → Hamburg','Singapore → Los Angeles','Karachi → Jebel Ali','Busan → Vancouver','Mumbai → Felixstowe','Santos → Valencia','Shenzhen → New York'];
if($('#strip'))$('#strip').innerHTML=[...lanes,...lanes].map(l=>`<span>${l}</span>`).join('');

// services
const SV=[['Sea freight','FCL and LCL to 300+ ports, with weekly sailings on every major lane.','1678182451047-196f22a4143e'],['Air freight','Next-flight-out for urgent cargo, charters for the big stuff.','1601311852860-1d8f42381551'],['Road transport','Full and part loads across borders, GPS on every truck.','1759310347467-578dfd846229'],['Warehousing','62 bonded sites with real-time stock and pick-and-pack.','1586528116311-ad8dd3c8310d'],['Customs','Licensed brokers file everything before your cargo lands.','1634638022845-1ab614a94128'],['Last mile','Final delivery with photo proof and live ETA for receivers.','1553413077-190dd305871c']];
if($('#svcs'))$('#svcs').innerHTML=SV.map((s,i)=>`<a class="sv rv" href="#quote" style="transition-delay:${(i%3)*90}ms"><img src="${U(s[2])}" alt="${s[0]}" loading="lazy"><span class="ar">→</span><div class="c"><span class="n">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div></a>`).join('');

// live counter
let lv=1284;if($('#lv1'))setInterval(()=>{lv+=Math.round(Math.random()*6-2);$('#lv1').textContent=lv.toLocaleString('en-US')},2200);

// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-to]').forEach(cnt);io.unobserve(e.target)}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
function cnt(el){const to=+el.dataset.to,d=+(el.dataset.dec||0),suf=el.dataset.suf||'',st=performance.now();const f=t=>{const k=Math.min(1,(t-st)/1600),v=to*(1-Math.pow(1-k,3));el.textContent=v.toFixed(d)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

// before / after
const ba=$('#ba')||document.createElement('div');let drag=false;
if(!EMBED)new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();ba.querySelectorAll('iframe[data-src]').forEach(f=>f.src=f.dataset.src)},{rootMargin:'600px'}).observe(ba);
function setX(cx){const r=ba.getBoundingClientRect();const p=Math.max(2,Math.min(98,(cx-r.left)/r.width*100));ba.style.setProperty('--x',p+'%')}
ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);setX(e.clientX)});
ba.addEventListener('pointermove',e=>{if(drag)setX(e.clientX)});
ba.addEventListener('pointerup',()=>drag=false);
function fitBA(){if(!ba.isConnected)return;const r=ba.getBoundingClientRect(),vw=r.width<700?420:1440,k=r.width/vw;ba.querySelectorAll('iframe').forEach(f=>{f.style.width=vw+'px';f.style.height=(r.height/k)+'px';f.style.transform=`scale(${k})`})}
fitBA();addEventListener('resize',fitBA);
// gentle intro sweep
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();let t0=performance.now();const sw=t=>{if(drag)return;const k=Math.min(1,(t-t0)/2200);ba.style.setProperty('--x',(50+Math.sin(k*Math.PI*2)*22)+'%');if(k<1)requestAnimationFrame(sw)};requestAnimationFrame(sw)},{threshold:.5}).observe(ba);

// tracking
const PORTS={SHA:['Shanghai',650,175],RTM:['Rotterdam',395,110],DXB:['Dubai',520,185],HAM:['Hamburg',410,100],SIN:['Singapore',610,245],LAX:['Los Angeles',120,165],KHI:['Karachi',548,180],NYC:['New York',225,140]};
const SHIP={
 'ATL-48213-KX':{mode:'Sea freight · 40ft container',from:'SHA',to:'RTM',via:[[600,215],[560,235],[505,215],[470,185],[430,160],[400,130]],dist:'19,550 km',stage:3,eta:4,steps:[['Booked & documents verified','Shanghai · 9 days ago'],['Loaded on vessel MSC Aurora','Shanghai port · 8 days ago'],['Transited Suez Canal','Egypt · yesterday'],['In transit, Mediterranean Sea','Live position · now'],['Arrival & customs','Rotterdam · ETA'],['Delivered to receiver','Netherlands']]},
 'ATL-77102-AIR':{mode:'Air freight · 3 pallets',from:'DXB',to:'NYC',via:[[470,140],[380,115],[300,118]],dist:'11,020 km',stage:4,eta:0,steps:[['Booked & screened','Dubai · 2 days ago'],['Departed DXB on EK-201','Dubai · yesterday'],['Arrived JFK','New York · 6 hours ago'],['Customs cleared','New York · 2 hours ago'],['Out for delivery','Brooklyn · now'],['Delivered','Signature required']]}
};
const svg=$('#mapsvg')||document.createElementNS('http://www.w3.org/2000/svg','svg');
function grid(){let g='';for(let x=-800;x<=1600;x+=40)g+=`<line x1="${x}" y1="-800" x2="${x}" y2="1260" stroke="rgba(255,255,255,.035)"/>`;for(let y=-800;y<=1260;y+=40)g+=`<line x1="-800" y1="${y}" x2="1600" y2="${y}" stroke="rgba(255,255,255,.035)"/>`;
 // abstract continents (dot clusters)
 const blobs=[[180,140,110,70],[250,300,60,80],[420,120,70,45],[440,260,70,90],[600,150,140,70],[680,320,60,40]];let d='';
 blobs.forEach(([cx,cy,rx,ry],bi)=>{for(let i=0;i<120;i++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random());const x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="rgba(141,154,179,.22)"/>`}});
 return g+d}
const BG=grid();
function track(id){
 id=(id||'').trim().toUpperCase();if(!id){toast('Enter a tracking number');return}
 let s=SHIP[id];
 if(!s){const keys=Object.keys(SHIP);s=JSON.parse(JSON.stringify(SHIP[keys[id.length%2]]));toast('Demo: showing a sample shipment for '+id)}
 $('#tid').value=id;
 const A=PORTS[s.from],B=PORTS[s.to];
 $('#shMode').textContent=s.mode;$('#shRoute').textContent=A[0]+' → '+B[0];
 const delivered=s.stage>=s.steps.length-1;
 $('#shPill').textContent=s.eta===0?'Out for delivery':'In transit';$('#shPill').className='pill'+(s.eta===0?' w':'');
 const pct=Math.round(s.stage/(s.steps.length-1)*100);$('#prog').style.width='0';requestAnimationFrame(()=>requestAnimationFrame(()=>$('#prog').style.width=pct+'%'));
 $('#tl').innerHTML=s.steps.map((st,i)=>`<li class="${i<s.stage?'done':i===s.stage?'now':''}"><span class="ic">${i<s.stage?'✓':''}</span><b>${st[0]}</b><span>${st[1]}</span></li>`).join('');
 $$('#tl li').forEach((li,i)=>setTimeout(()=>li.classList.add('in'),120*i));
 const d=new Date();d.setDate(d.getDate()+s.eta);$('#eta').textContent=s.eta===0?'Today':d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 $('#cFrom').textContent=A[0];$('#cTo').textContent=B[0];$('#cDist').textContent=s.dist;
 const pts=[[A[1],A[2]],...s.via,[B[1],B[2]]];
 const path='M'+pts.map(p=>p.join(',')).join(' L');
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;const vw=Math.max(Math.max(...xs)-Math.min(...xs)+200,(Math.max(...ys)-Math.min(...ys)+160)*1.2,380),vh=vw/1.2;svg.setAttribute('viewBox',`${cx-vw/2} ${cy-vh/2} ${vw} ${vh}`);const fs=(vw/420*11).toFixed(1);
 svg.innerHTML=BG+`<defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#ff6a1a"/><stop offset="1" stop-color="#ffb020"/></linearGradient><filter id="gl"><feGaussianBlur stdDeviation="4"/></filter></defs>
 <path d="${path}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2" stroke-dasharray="4 6" stroke-linejoin="round"/>
 <path id="rt" d="${path}" fill="none" stroke="url(#lg)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
 ${[[A[1],A[2],A[0]],[B[1],B[2],B[0]]].map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="12" fill="rgba(255,106,26,.15)"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/><text x="${x}" y="${y-18}" fill="#e8edf6" font-size="${fs}" font-family="Space Grotesk" text-anchor="middle">${n}</text>`).join('')}
 <g id="ship"><circle r="16" fill="#ff6a1a" opacity=".3" filter="url(#gl)"/><circle r="8" fill="#ff6a1a" stroke="#fff" stroke-width="2.5"/></g>`;
 const rt=$('#rt'),L=rt.getTotalLength(),target=L*Math.min(.96,pct/100+.08);
 rt.style.strokeDasharray=L;rt.style.strokeDashoffset=L;
 const ship=$('#ship');const t0=performance.now();
 const an=t=>{const k=Math.min(1,(t-t0)/1800),e=1-Math.pow(1-k,3),len=target*e;rt.style.strokeDashoffset=L-len;const p=rt.getPointAtLength(len);ship.setAttribute('transform',`translate(${p.x},${p.y})`);if(k<1)requestAnimationFrame(an)};
 requestAnimationFrame(an);
}
if($('#mainTrack'))$('#mainTrack').onsubmit=e=>{e.preventDefault();const v=$('#tid').value;history.replaceState(null,'','track.html?id='+encodeURIComponent(v.trim().toUpperCase()));track(v)};
if($('#heroTrack'))$('#heroTrack').onsubmit=e=>{e.preventDefault();const v=$('#tid0').value||'ATL-48213-KX';location.href='track.html?id='+encodeURIComponent(v.trim().toUpperCase())};
$$('[data-try]').forEach(b=>b.onclick=()=>{$('#tid0').value=b.dataset.try;$('#heroTrack').requestSubmit()});
if($('#map')){const q0=new URLSearchParams(location.search).get('id');if(q0)$('#tid').value=q0;track($('#tid').value||'ATL-48213-KX')}

// quote
const CITY={'Shanghai':[31.2,121.5],'Rotterdam':[51.9,4.5],'Dubai':[25.2,55.3],'Hamburg':[53.5,10],'Singapore':[1.3,103.8],'Los Angeles':[33.7,-118.3],'Karachi':[24.8,67],'New York':[40.7,-74],'Mumbai':[19,72.8],'Santos':[-23.9,-46.3]};
let mode='sea',shown=0;const QUOTE=!!$('#qFrom');const cs=Object.keys(CITY);if(QUOTE){$('#qFrom').innerHTML=cs.map(c=>`<option>${c}</option>`).join('');$('#qTo').innerHTML=cs.map(c=>`<option>${c}</option>`).join('');
$('#qFrom').value='Shanghai';$('#qTo').value='Rotterdam';const qm=new URLSearchParams(location.search).get('mode');if(qm==='air'||qm==='road'){mode=qm;}}

function km(a,b){const R=6371,r=x=>x*Math.PI/180,[la1,lo1]=CITY[a],[la2,lo2]=CITY[b];const dl=r(la2-la1),dn=r(lo2-lo1);const h=Math.sin(dl/2)**2+Math.cos(r(la1))*Math.cos(r(la2))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function quote(){
 const f=$('#qFrom').value,t=$('#qTo').value,w=+$('#qW').value,v=+$('#qV').value;
 $('#qWo').textContent=w.toLocaleString('en-US')+' kg';$('#qVo').textContent=v+' m³';
 if(f===t){$('#qNote').textContent='Pick two different cities';return anim(0)}
 let d=km(f,t);const road=d<5200;
 $('#modes [data-m=road]').disabled=!road;$('#modes [data-m=road]').style.opacity=road?1:.35;
 if(mode==='road'&&!road){mode='sea';$$('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m==='sea'))}
 const fac={sea:{f:1.35,div:1000,spd:650,co:.012},air:{f:1.05,div:167,spd:9000,co:.6},road:{f:1.25,div:333,spd:900,co:.1}}[mode];
 d*=fac.f;
 const cw=Math.max(w,v*fac.div);
 let price=mode==='sea'?600+cw/1000*d/1000*18:mode==='air'?260+cw*(1.2+d/1000*.35):300+cw/1000*d/1000*90;
 price=price*(+$('#qT').value)+(+$('#qX').value);
 if(mode==='sea')price=Math.max(price,780);
 const days=Math.max(1,Math.round(d/fac.spd))+(mode==='air'?1:2);
 $('#qNote').textContent='All-in estimate, USD';
 $('#qTime').textContent=mode==='air'?`${days}–${days+1} days`:`${days}–${days+4} days`;
 $('#qDist').textContent=Math.round(d).toLocaleString('en-US')+' km';
 $('#qCw').textContent=Math.round(cw).toLocaleString('en-US')+' kg';
 $('#qCo').textContent=(cw/1000*d*fac.co/1000).toFixed(1)+' t';
 anim(Math.round(price/10)*10);
}
function anim(to){const from=shown,st=performance.now();shown=to;const f=t=>{const k=Math.min(1,(t-st)/600),v=from+(to-from)*(1-Math.pow(1-k,3));$('#qP').textContent='$'+Math.round(v).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
if(QUOTE){['#qFrom','#qTo','#qW','#qV','#qT','#qX'].forEach(s=>$(s).addEventListener('input',quote));
$$('#modes button').forEach(b=>b.onclick=()=>{if(b.disabled)return;mode=b.dataset.m;$$('#modes button').forEach(x=>x.classList.toggle('on',x===b));quote()});
$('#qBook').onclick=()=>toast('Demo only: in the real site this opens booking with your quote ✓');
$$('#modes button').forEach(x=>x.classList.toggle('on',x.dataset.m===mode));quote();}
