import { useEffect, useRef } from 'react';
import { ASSET } from '../lib/env.js';

/*
  The DA mark as an extruded 3D object with a running gradient, moved by scroll (home page only).

  Layout rule: the logo never covers text. Each home section that shows the logo has an empty
  "slot" element (#slot-hero, #slot-statement) reserved in the layout. The logo is fitted into those slots:
   - tablet/desktop: the slots sit in the right-hand column, so the logo glides between them while the text
     stays in the left-hand column (Velorn-style choreography, nothing underneath it).
   - phones: the slots sit in the single column; the logo rides with its slot, and hands over to the next
     slot by shrinking to nothing and growing back, so it never slides across text.
*/

const FRAMES = [
  { slot: 'slot-hero', rx: 0.22, ry: -0.45, rz: 0.08, glass: 0 },
  { slot: 'slot-statement', rx: -0.22, ry: 0.95, rz: -0.45, glass: 0.85 },
  { exit: true, rx: 1.45, ry: 0.2, rz: 1.1, glass: 0.35 },
];
const LOGO_W = 574 * 0.0076; // world units at scale 1
const LOGO_H = 297 * 0.0076;
const CAM_Z = 9;
const FOV = 30;
const HALF_H = Math.tan(((FOV / 2) * Math.PI) / 180) * CAM_Z; // visible half-height at z=0

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

export default function Logo3D({ active }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const canvas = canvasRef.current;

    (async () => {
      const THREE = await import('three');
      const shape = await fetch(ASSET('logo-shape.json')).then((r) => r.json());
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        canvas.style.display = 'none'; // no WebGL: the page still works, just without the 3D mark
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
      camera.position.set(0, 0, CAM_Z);

      // studio environments: dark room with silver softboxes + indigo/blue panels, and a light version
      const makeEnv = (light) => {
        const e = new THREE.Scene();
        if (light) e.background = new THREE.Color(0xdfe3ee);
        const panel = (w, h, c, k, p) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
          m.position.set(...p); m.lookAt(0, 0, 0); e.add(m);
        };
        if (light) {
          panel(8, 2, 0xffffff, 2.6, [-3, 5, 4]); panel(24, 12, 0xffffff, 1.2, [0, 0, 10]); panel(8, 8, 0x6d5cff, 1.6, [6, -3, 2]); panel(6, 6, 0x3b82f6, 1.2, [-2, 3, -6]);
        } else {
          panel(7, 1.4, 0xffffff, 2.4, [-3, 5, 4]); panel(2, 6, 0xffffff, 0.8, [-6, 0, 1]); panel(24, 12, 0xffffff, 0.7, [0, 0, 10]);
          panel(8, 8, 0x6d5cff, 2.6, [6, -3, 2]); panel(6, 6, 0x3b82f6, 2, [-2, 3, -6]); panel(4, 4, 0x6d5cff, 1.4, [0, -6, 0]);
        }
        return new THREE.PMREMGenerator(renderer).fromScene(e, 0.02).texture;
      };
      const envDark = makeEnv(false);
      const envLight = makeEnv(true);

      // exact logo: extrude the traced silhouette, put the original artwork on the front face
      const LW = shape.w, LH = shape.h;
      const P = ([x, y]) => new THREE.Vector2(x - LW / 2, -(y - LH / 2));
      const shapes = shape.shapes.map((o) => { const sh = new THREE.Shape(o.o.map(P)); o.h.forEach((h) => sh.holes.push(new THREE.Path(h.map(P)))); return sh; });
      const geo = new THREE.ExtrudeGeometry(shapes, { depth: 26, bevelEnabled: true, bevelThickness: 4, bevelSize: 1.6, bevelSegments: 5, curveSegments: 4 });
      geo.translate(0, 0, -13);

      // Crisp front-face artwork: draw the logo 3x larger with high-quality smoothing, keep only solid pixels,
      // and bleed the edge colours outward so the extruded edge never samples the transparent background
      // (that background mixing is what made the edges look soft and uneven).
      const TEX = 3;
      const texCanvas = document.createElement('canvas');
      texCanvas.width = LW * TEX; texCanvas.height = LH * TEX;
      const art = new THREE.CanvasTexture(texCanvas);
      const img = new Image();
      img.onload = () => {
        const core = document.createElement('canvas');
        core.width = img.naturalWidth; core.height = img.naturalHeight;
        const cg = core.getContext('2d');
        cg.drawImage(img, 0, 0);
        const px = cg.getImageData(0, 0, core.width, core.height);
        for (let i = 3; i < px.data.length; i += 4) px.data[i] = px.data[i] > 110 ? 255 : 0;
        cg.putImageData(px, 0, 0);
        const g = texCanvas.getContext('2d');
        g.imageSmoothingEnabled = true;
        g.imageSmoothingQuality = 'high';
        g.drawImage(core, 0, 0, texCanvas.width, texCanvas.height);
        g.globalCompositeOperation = 'destination-over';
        for (let r = 1; r <= 10; r++) {
          for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            g.drawImage(core, Math.cos(a) * r * TEX, Math.sin(a) * r * TEX, texCanvas.width, texCanvas.height);
          }
        }
        g.globalCompositeOperation = 'source-over';
        art.needsUpdate = true;
      };
      img.src = ASSET('logo-mark.png');
      art.colorSpace = THREE.NoColorSpace;
      art.anisotropy = 8;

      const front = new THREE.ShaderMaterial({
        uniforms: { art: { value: art }, t: { value: 0 }, glass: { value: 0 }, size: { value: new THREE.Vector2(LW, LH) } },
        vertexShader: `uniform vec2 size; varying vec2 vUv; varying vec3 vN;
          void main(){ vUv = vec2(position.x / size.x + .5, position.y / size.y + .5); vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `uniform sampler2D art; uniform float t, glass; varying vec2 vUv; varying vec3 vN;
          void main(){
            vec4 c = texture2D(art, vUv);
            vec3 col = c.rgb;
            float x = vUv.x + vUv.y * .45 - mod(t * .22, 2.2) + .6;
            float band = smoothstep(.16, 0., abs(x));
            vec3 grad = mix(vec3(.48,.42,1.), vec3(1.), smoothstep(.0, .1, -abs(x) + .1));
            col += grad * band * .55;
            col *= .9 + .2 * max(dot(vN, normalize(vec3(-.3,.5,1.))), 0.);
            col = mix(col, col * vec3(.62,.58,1.25) + vec3(.05,.04,.16), glass);
            gl_FragColor = vec4(col, 1.);
          }`,
      });
      const side = new THREE.MeshPhysicalMaterial({ color: 0xb9bec8, metalness: 0.9, roughness: 0.22, clearcoat: 1, envMapIntensity: 1.1, ior: 1.45, thickness: 1.2, transmission: 0, attenuationColor: new THREE.Color(0x6d5cff), attenuationDistance: 1 });
      const group = new THREE.Group();
      const logo = new THREE.Mesh(geo, [front, side]);
      logo.scale.setScalar(0.0076);
      group.add(logo);
      scene.add(group);

      scene.add(new THREE.AmbientLight(0xffffff, 0.2));
      const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-2, 3, 6); scene.add(key);
      const p1 = new THREE.PointLight(0x6d5cff, 90, 40, 1.4); p1.position.set(2.8, -1.8, 2.2); scene.add(p1);
      const p2 = new THREE.PointLight(0x3b82f6, 70, 40, 1.4); p2.position.set(-2.6, 1.6, -1.5); scene.add(p2);

      const isLight = () => document.documentElement.classList.contains('light');
      const applyTheme = () => { scene.environment = isLight() ? envLight : envDark; };
      applyTheme();
      window.addEventListener('dht-theme', applyTheme);

      const resize = () => { renderer.setSize(window.innerWidth, window.innerHeight, false); camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); };
      window.addEventListener('resize', resize);
      resize();

      const mouse = new THREE.Vector2(), mSm = new THREE.Vector2();
      const onMove = (e) => { if (e.pointerType === 'mouse') mouse.set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5); };
      window.addEventListener('pointermove', onMove);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const indigo = new THREE.Color(0x8b7dff);
      const cur = { x: 0, y: 0, s: 0, rx: 0, ry: 0, rz: 0, glass: 0 };
      let first = true;
      const clock = new THREE.Clock();

      // Where each slot is, as screen position + size, and the scroll position at which it is "on stage".
      const measure = () => {
        const H = window.innerHeight;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - H);
        const out = [];
        for (const f of FRAMES) {
          if (f.exit) {
            const prev = out[out.length - 1];
            out.push({ ...f, key: prev.key + H * 0.95, cx: prev.cx, cy: -H * 0.45, live: null, w: prev.w, h: prev.h });
            continue;
          }
          const el = document.getElementById(f.slot);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const docCenter = r.top + window.scrollY + r.height / 2;
          const k = Math.min(maxScroll, Math.max(0, docCenter - H / 2));
          out.push({ ...f, key: k, cx: r.left + r.width / 2, cy: docCenter - k, live: { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }, w: r.width, h: r.height });
        }
        return out;
      };

      renderer.setAnimationLoop(() => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const time = clock.elapsedTime;
        if (!activeRef.current) { canvas.style.visibility = 'hidden'; first = true; return; }
        const fr = measure();
        if (!fr) { canvas.style.visibility = 'hidden'; return; }

        const W = window.innerWidth, H = window.innerHeight;
        const unit = H / (2 * HALF_H); // px per world unit
        const glide = W >= 768; // side-by-side layout
        const y = window.scrollY;

        // which segment are we in?
        let i = 0;
        while (i < fr.length - 2 && y > fr[i + 1].key) i++;
        const a = fr[i], b = fr[i + 1];
        const raw = b.key === a.key ? 1 : Math.min(1, Math.max(0, (y - a.key) / (b.key - a.key)));
        const t = ease(raw);

        const fit = (f) => Math.min((f.w * 0.92) / (LOGO_W * unit), (f.h * 0.92) / (LOGO_H * unit));
        const tg = { rx: lerp(a.rx, b.rx, t), ry: lerp(a.ry, b.ry, t), rz: lerp(a.rz, b.rz, t), glass: lerp(a.glass, b.glass, t) };
        let sx, sy, s;
        if (glide) {
          sx = lerp(a.cx, b.cx, t); sy = lerp(a.cy, b.cy, t); s = lerp(fit(a), fit(b), t);
          if (b.exit && raw >= 1) { canvas.style.visibility = 'hidden'; return; }
        } else {
          // phones: ride with the slot, hand over at the midpoint while scaled down to nothing
          const last = fr[fr.length - 2];
          const f = b.exit ? last : raw < 0.5 ? a : b;
          sx = f.live.cx; sy = f.live.cy;
          s = fit(f) * (b.exit ? 1 : smooth(0, 0.32, Math.abs(raw - 0.5)));
          if (sy < -H * 0.5 || sy > H * 1.5) { canvas.style.visibility = 'hidden'; return; }
        }
        canvas.style.visibility = 'visible';

        const k = first ? 1 : Math.min(1, dt * (glide ? 7 : 9));
        cur.rx += (tg.rx - cur.rx) * k; cur.ry += (tg.ry - cur.ry) * k; cur.rz += (tg.rz - cur.rz) * k; cur.glass += (tg.glass - cur.glass) * k;
        if (glide) { cur.x += (sx - cur.x) * k; cur.y += (sy - cur.y) * k; cur.s += (s - cur.s) * k; }
        else { cur.x = sx; cur.y = sy; cur.s = s; } // exact on phones so it stays inside its slot
        first = false;

        mSm.lerp(mouse, 0.06);
        const idle = reduce ? 0 : Math.sin(time * 0.6) * 0.05;
        group.position.set((cur.x - W / 2) / unit, -(cur.y - H / 2) / unit + idle * 0.5, 0);
        group.rotation.set(cur.rx + mSm.y * 0.3, cur.ry + mSm.x * 0.5 + idle, cur.rz);
        group.scale.setScalar(Math.max(0.0001, cur.s));
        front.uniforms.t.value = reduce ? 0 : time;
        front.uniforms.glass.value = cur.glass;
        side.transmission = cur.glass * 0.9;
        side.color.set(isLight() ? 0x9aa1ae : 0xb9bec8).lerp(indigo, cur.glass * 0.8);
        renderer.render(scene, camera);
      });

      cleanup = () => {
        renderer.setAnimationLoop(null);
        window.removeEventListener('dht-theme', applyTheme);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        geo.dispose(); front.dispose(); side.dispose(); art.dispose(); renderer.dispose();
      };
    })().catch(() => { if (canvas) canvas.style.display = 'none'; });

    return () => { disposed = true; cleanup(); };
  }, []);

  return <canvas id="gl" ref={canvasRef} aria-hidden="true" />;
}
