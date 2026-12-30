/* Pezzi comuni ai diorami: materiali, terreno, blocco in sezione, nicchie, acqua, flussi, macchine. */
{
const T = THREE;
const lerp = (a, b, t) => a + (b - a) * t;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };
let seme = 7;
const caso = () => (seme = (seme * 16807) % 2147483647) / 2147483647;
const semina = n => { seme = n; };
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const rum = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = ss(0, 1, x - i), v = ss(0, 1, y - j);
  return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v) * 2 - 1;
};
const V = (x, y, z) => new T.Vector3(x, y, z);

/* Rumore in tre dimensioni: valore e pendenza in una sola lettura. È la base di roccia, erba, intonaco e acqua. */
const U = { uT: { value: 0 }, uDett: { value: 1 }, uVento: { value: 1 }, tRum: { value: null } };
{ const n = 48, v = new Float32Array(n ** 3), d = new Uint8Array(n ** 3 * 4), k = (x, y, z) => ((x + n) % n) + ((y + n) % n) * n + ((z + n) % n) * n * n; let q = 99;
  for (let i = 0; i < v.length; i++) { q = (q * 16807) % 2147483647; v[i] = q / 2147483647 * 2 - 1; }
  const b = v.slice(); for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) b[k(x, y, z)] = v[k(x, y, z)] * .52 + (v[k(x + 1, y, z)] + v[k(x - 1, y, z)] + v[k(x, y + 1, z)] + v[k(x, y - 1, z)] + v[k(x, y, z + 1)] + v[k(x, y, z - 1)]) * .16;
  const c = t => Math.max(0, Math.min(255, Math.round((t * .5 + .5) * 255)));
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = k(x, y, z) * 4; d[i] = c(b[i / 4]); d[i + 1] = c((b[k(x + 1, y, z)] - b[k(x - 1, y, z)]) / 2); d[i + 2] = c((b[k(x, y + 1, z)] - b[k(x, y - 1, z)]) / 2); d[i + 3] = c((b[k(x, y, z + 1)] - b[k(x, y, z - 1)]) / 2); }
  const t = new T.Data3DTexture(d, n, n, n); t.format = T.RGBAFormat; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.generateMipmaps = true; t.needsUpdate = true; U.tRum.value = t; }
const GLN = `precision highp sampler3D; uniform sampler3D tRum; uniform float uT, uDett;
vec4 rum(vec3 p){ vec4 t = texture(tRum, (p + .5) / 48.) * 2. - 1.; return t; }
vec4 fbm(vec3 p){ vec4 a = rum(p), b = rum(p * 2.13 + 7.), c = rum(p * 4.41 + 19.); return vec4(a.x + b.x * .5 + c.x * .25, a.yzw + b.yzw * 1.06 + c.yzw * 1.1); }
vec3 inclina(vec3 n, vec3 g, float k){ vec3 v = (viewMatrix * vec4(g, 0.)).xyz; return normalize(n - k * (v - dot(v, n) * n)); }`;
const RICETTE = {
  muro: { c: `vec4 q = fbm(vPw * 2.2), w = rum(vPw * 11.); diffuseColor.rgb *= 1. + uDett * (q.x * .16 + w.x * .1);`, n: `normal = inclina(normal, q.yzw * .5 + w.yzw * 1.3, .34 * uDett);`, r: `roughnessFactor = clamp(roughnessFactor + q.x * .12 * uDett, .05, 1.);` },
  metallo: { c: `vec4 q = fbm(vPo * 5.), w = rum(vPo * vec3(3., 60., 60.)); diffuseColor.rgb *= 1. + uDett * q.x * .1;`, n: `normal = inclina(normal, q.yzw, .05 * uDett);`, r: `roughnessFactor = clamp(roughnessFactor + (q.x * .16 + w.x * .1) * uDett, .06, 1.);` },
  terra: { c: `vec4 q = fbm(vPw * .8), w = fbm(vPw * 5.5), ww = rum(vPw * 21.); vec3 nW = normalize(vNw); float su = nW.y + q.x * .13 * uDett, roc = 1. - smoothstep(.70, .84, su);
    float strato = sin(vPw.y * 5. + q.x * 3.) * .5 + .5; vec3 rc = mix(uRocA, uRocB, clamp(strato * .55 + w.x * .5 + .25, 0., 1.));
    vec3 er = diffuseColor.rgb * (1. + uDett * (q.x * .42 + w.x * .34 + ww.x * .3)); er = mix(er, er * vec3(1.32, 1.14, .62), clamp(q.x * .9, 0., 1.) * uDett);
    diffuseColor.rgb = mix(er, rc * (1. + uDett * (w.x * .3 + ww.x * .2)), roc); float ne = smoothstep(uNeve - .6, uNeve + 1., vPw.y + q.x * 1.6) * smoothstep(.5, .68, nW.y + w.x * .1); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .96, 1.), ne);`,
    n: `normal = inclina(normal, mix(w.yzw * .9 + ww.yzw * 1.6, q.yzw * .8 + w.yzw * 1.7, roc) * (1. - ne * .8), .5 * uDett);`, r: `roughnessFactor = mix(.96, .8, roc) - ne * .35;` },
  roccia: { c: `vec4 q = fbm(vPw * vec3(.32, .7, .32)), w = fbm(vPw * vec3(1.6, 4.5, 1.6)), ww = rum(vPw * 15.); float y = vPw.y * .62 + q.x * .75 + 40., b = floor(y), f = fract(y);
    float a1 = fract(sin(b * 12.98) * 437.5), a2 = fract(sin((b + 1.) * 12.98) * 437.5), m = mix(a1, a2, smoothstep(.86, 1., f)); vec3 rc = mix(uRocA, uRocB, m); rc = mix(rc, uRocC, smoothstep(.8, .95, fract(m * 7.3)) * .8);
    float solco = smoothstep(.0, .07, f) * (1. - smoothstep(.93, 1., f)); rc *= mix(.5, 1., solco); rc *= 1. + uDett * (w.x * .34 + ww.x * .2); float quota = smoothstep(uFondoR, uFondoR + 7., vPw.y); diffuseColor.rgb = rc * mix(.62, 1., quota); float um = smoothstep(.35, .8, q.x + w.x * .3);`,
    n: `normal = inclina(normal, q.yzw * .7 + w.yzw * vec3(1.3, 2.2, 1.3) + ww.yzw * .9 + vec3(0., (1. - solco) * 1.5, 0.), .62 * uDett);`, r: `roughnessFactor = mix(.95, .42, um * uDett);` },
  tegole: { c: `vec3 tp = uAsse > .5 ? vPo.zyx : vPo; float riga = fract(tp.y2 * 4.6), col = 0.;`, n: ``, r: `` },
  foglia: { c: `vec4 q = rum(vPw * 6.), w = rum(vPw * 17.); diffuseColor.rgb *= 1. + uDett * (q.x * .4 + w.x * .35);`, n: `normal = inclina(normal, q.yzw * .8 + w.yzw * 1.8, .7 * uDett);`, r: `roughnessFactor = .78;` },
  scorre: { c: `vec2 fu = vec2(vUv2.x * 2.4, vUv2.y * 1.1 + uScorri); vec4 q = rum(vec3(fu * vec2(1.6, 1.), uT * .35) * 2.2), w = rum(vec3(fu * vec2(4., 1.5) * 2.4, uT * .6)); float bordo = smoothstep(.0, .16, vUv2.x) * smoothstep(1., .84, vUv2.x);
    float schiuma = smoothstep(uSch, uSch + .55, q.x * .7 + w.x * .5 + (1. - bordo) * .55); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .985, 1.), schiuma); diffuseColor.a = smoothstep(.0, .1, vUv2.x) * smoothstep(1., .9, vUv2.x);`,
    n: `normal = inclina(normal, vec3(q.y, 0., q.z) * 1.1 + vec3(w.y, 0., w.z) * .9, .42);`, r: `roughnessFactor = mix(.06, .65, schiuma);` }
};
RICETTE.tegole = { c: `vec3 tp = uAsse > .5 ? vec3(vPo.z, vPo.x, vPo.y) : vec3(vPo.x, vPo.z, vPo.y); float riga = tp.x * 5.2, fr = fract(riga), cl = tp.y * 6.4 + step(.5, fract(floor(riga) * .5)) * .5, fc = fract(cl); float idt = fract(sin(floor(riga) * 7.1 + floor(cl) * 13.7) * 43.7);
    vec4 w = rum(vPw * 14.); diffuseColor.rgb *= 1. + uDett * ((idt - .5) * .5 + w.x * .16); diffuseColor.rgb *= mix(1., mix(.45, 1., smoothstep(0., .16, fr) * (1. - .3 * smoothstep(.9, 1., fc))), uDett);`,
  n: `{ vec3 gc = uAsse > .5 ? vec3(1., 0., 0.) : vec3(0., 0., 1.); vec3 gv = (viewMatrix * vec4(mat3(uMondo) * gc, 0.)).xyz; normal = normalize(normal + gv * (fc - .5) * 1.1 * uDett); }`, r: `roughnessFactor = .72 + w.x * .15;` };
function vivo(m, tipo, ex = {}) {
  const R = RICETTE[tipo], uni = Object.keys(ex).map(k => `uniform ${ex[k].value.isColor ? 'vec3' : ex[k].value.isMatrix4 ? 'mat4' : 'float'} ${k};`).join('');
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, ex);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vPw, vPo, vNw; varying vec2 vUv2; uniform float uT, uVento; ${tipo === 'scorre' ? 'attribute vec2 corr;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      ${tipo === 'foglia' ? `{ vec3 o = vec3(0.); #ifdef USE_INSTANCING
        o = instanceMatrix[3].xyz; #endif
        float al = max(0., position.y); float r = sin(uT * 1.5 + o.x * .35 + o.z * .2) * .6 + sin(uT * 3.7 + o.x * 1.3 + position.y * 2.) * .25; transformed.x += r * al * al * .035 * uVento; transformed.z += r * al * al * .018 * uVento; }`.replace(/#/g, '\n#').replace(/(USE_INSTANCING|#endif)/g, '$1\n') : ''}
      vec4 wq = vec4(transformed, 1.); vec3 nq = objectNormal;
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq; nq = mat3(instanceMatrix) * nq;
      #endif
      vPo = position; vPw = (modelMatrix * wq).xyz; vNw = mat3(modelMatrix) * nq; ${tipo === 'scorre' ? 'vUv2 = corr;' : 'vUv2 = vec2(0.);'}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${GLN}\nvarying vec3 vPw, vPo, vNw; varying vec2 vUv2; ${uni}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + R.c).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + R.n).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + R.r);
    if (tipo === 'foglia') s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      { float tr = pow(clamp(dot(normalize(vViewPosition), -directionalLights[0].direction), 0., 1.), 2.) * .55 + .12; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.1, .5) * directionalLights[0].color * tr * .16; }
      #endif`);
  };
  m.customProgramCacheKey = () => tipo + Object.keys(ex); return m;
}
const cassetto = new Map();
const mat = (c, o = {}) => {
  const k = c + JSON.stringify(o);
  if (!cassetto.has(k)) { const m = new T.MeshStandardMaterial({ color: c, roughness: .8, ...o }); if (!o.emissive && !o.nudo) vivo(m, o.metalness > .5 ? 'metallo' : 'muro'); cassetto.set(k, m); }
  return cassetto.get(k);
};
const acciaio = (c = '#c3ccd3', o = {}) => mat(c, { metalness: .92, roughness: .28, ...o });
const luce = (c, f = 1.6) => mat(c, { emissive: c, emissiveIntensity: f });
const tetti = new Map();
const tegole = (c, asse) => { let m0; const m = vivo(new T.MeshStandardMaterial({ color: c, roughness: .75 }), 'tegole', { uAsse: { value: asse }, uMondo: (m0 = { value: new T.Matrix4() }) }); m.mondo = m0; return m; };

/* Unisce i pezzi fermi di un gruppo, un oggetto per materiale: meno ordini alla scheda grafica */
function compatta(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), per = new Map(), via = [];
  g.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && !o.userData.solo) { let q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const a of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a); q.applyMatrix4(inv.clone().multiply(o.matrixWorld)); per.has(o.material) || per.set(o.material, [[], o.castShadow]); per.get(o.material)[0].push(q); via.push(o); } });
  via.forEach(o => o.removeFromParent()); for (const [m, [l, cs]] of per) { const o = new T.Mesh(T.mergeGeometries(l), m); o.castShadow = cs; o.receiveShadow = true; g.add(o); } return g;
}

const posa = (g, m, x = 0, y = 0, z = 0, dove) => {
  const o = new T.Mesh(g, typeof m === 'string' ? mat(m) : m);
  o.position.set(x, y, z); o.castShadow = o.receiveShadow = true;
  if (dove) dove.add(o);
  return o;
};
const box = (w, h, d, m, x, y, z, dove) => posa(new T.BoxGeometry(w, h, d), m, x, y, z, dove);
const cil = (a, b, h, m, x, y, z, dove, seg = 24, asse) => {
  const g = new T.CylinderGeometry(a, b, h, seg);
  if (asse === 'x') g.rotateZ(Math.PI / 2);
  if (asse === 'z') g.rotateX(Math.PI / 2);
  return posa(g, m, x, y, z, dove);
};
const sfera = (r, m, x, y, z, dove, seg = 16) => posa(new T.SphereGeometry(r, seg, seg * .75 | 0), m, x, y, z, dove);
const tubo = (punti, r, m, dove, seg = 40, lati = 12) => {
  const c = punti.getPoint ? punti : new T.CatmullRomCurve3(punti);
  const o = posa(new T.TubeGeometry(c, seg, r, lati), m, 0, 0, 0, dove);
  o.curva = c; return o;
};
const asta = (a, b, r, m, dove) => {
  const o = cil(r, r, a.distanceTo(b), m, 0, 0, 0, dove, 6);
  o.position.copy(a).lerp(b, .5);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return o;
};
const gruppo = (dove, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); dove && dove.add(g); return g; };

/* Terreno: quota h(x,z), colore di base col(x,y,z,pendenza); roccia, erba e neve le decide lo shader */
function terreno(h, L, P, nx, nz, col, { a = '#6e665b', b = '#a89c89', neve = 99 } = {}) {
  const g = new T.PlaneGeometry(L, P, nx, nz); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, h(p.getX(i), p.getZ(i))); g.computeVertexNormals();
  const n = g.attributes.normal, c = new Float32Array(p.count * 3), k = new T.Color(); for (let i = 0; i < p.count; i++) k.set(col(p.getX(i), p.getY(i), p.getZ(i), n.getY(i))).toArray(c, i * 3);
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  return posa(g, vivo(new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 }), 'terra', { uRocA: { value: new T.Color(a) }, uRocB: { value: new T.Color(b) }, uNeve: { value: neve } }));
}
/* Sagoma semplice per sapere che cosa copre un'etichetta: non si vede */
const sagoma = (h, L, P) => { const g = new T.PlaneGeometry(L, P, 44, 28); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, h(p.getX(i), p.getZ(i)) - .2); return new T.Mesh(g, new T.MeshBasicMaterial()); };
const strati = (a, b, c, fondo) => vivo(new T.MeshStandardMaterial({ roughness: .9, side: T.DoubleSide }), 'roccia', { uRocA: { value: new T.Color(a) }, uRocB: { value: new T.Color(b) }, uRocC: { value: new T.Color(c) }, uFondoR: { value: fondo } });

/* Blocco di terra tagliato: fronte con nicchie scavate, fianchi e retro */
function blocco(h, L, P, fondo, nicchie, roccia, interno, N = 90, NZ = 60) {
  const g = new T.Group(), prof = 3.4, sh = new T.Shape();
  sh.moveTo(-L / 2, fondo); sh.lineTo(L / 2, fondo);
  for (let i = 0; i <= N; i++) { const x = L / 2 - L * i / N; sh.lineTo(x, h(x, P / 2)); }
  for (const n of nicchie) {
    const w = n.w / 2, k = n.h / 2, r = .35, f = new T.Path();
    f.moveTo(n.x - w + r, n.y - k); f.lineTo(n.x + w - r, n.y - k); f.quadraticCurveTo(n.x + w, n.y - k, n.x + w, n.y - k + r);
    f.lineTo(n.x + w, n.y + k - r); f.quadraticCurveTo(n.x + w, n.y + k, n.x + w - r, n.y + k);
    f.lineTo(n.x - w + r, n.y + k); f.quadraticCurveTo(n.x - w, n.y + k, n.x - w, n.y + k - r);
    f.lineTo(n.x - w, n.y - k + r); f.quadraticCurveTo(n.x - w, n.y - k, n.x - w + r, n.y - k); sh.holes.push(f);
    const fd = posa(new T.PlaneGeometry(n.w + .2, n.h + .2), mat(n.colore || interno, { roughness: 1 }), n.x, n.y, P / 2 - prof + .02, g); fd.castShadow = false;
  }
  posa(new T.ExtrudeGeometry(sh, { depth: prof, bevelEnabled: false, curveSegments: 5 }), [roccia, mat(interno, { roughness: 1 })], 0, 0, P / 2 - prof, g);
  const lato = (a, b, quota) => {
    const pos = [], uv = [], id = [], n = Math.abs(a.x - b.x) > 1 ? N : NZ, d = a.distanceTo(b);
    for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); pos.push(p.x, fondo, p.z, p.x, quota(p.x, p.z), p.z); uv.push(i / n * d, fondo, i / n * d, quota(p.x, p.z)); if (i < n) { const k = i * 2; id.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
    const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); q.setIndex(id); q.computeVertexNormals();
    posa(q, roccia, 0, 0, 0, g);
  };
  lato(V(L / 2, 0, P / 2), V(L / 2, 0, -P / 2), h); lato(V(L / 2, 0, -P / 2), V(-L / 2, 0, -P / 2), h); lato(V(-L / 2, 0, -P / 2), V(-L / 2, 0, P / 2), h);
  return g;
}

/* Acqua che scorre lungo una curva: la vena e la schiuma vengono dal rumore */
function nastro(curva, larg, quota, dove, colore = '#1f6f86', schiuma = .1) {
  const n = 110, m = 6, pos = [], uv = [], id = [], tot = curva.getLength();
  for (let i = 0; i <= n; i++) {
    const p = curva.getPointAt(i / n), d = curva.getTangentAt(i / n), w = typeof larg === 'function' ? larg(i / n) : larg, s = V(-d.z, 0, d.x).normalize(), y = quota ? quota(p.x, p.z) : p.y;
    for (let j = 0; j <= m; j++) { const k = (j / m - .5) * w; pos.push(p.x + s.x * k, y, p.z + s.z * k); uv.push(j / m, -i / n * tot); if (i < n && j < m) { const a = i * (m + 1) + j, b = a + m + 1; id.push(a, a + 1, b, a + 1, b + 1, b); } }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('corr', new T.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals();
  const sc = { value: 0 }, o = posa(g, vivo(new T.MeshStandardMaterial({ color: colore, roughness: .1, transparent: true, side: T.DoubleSide }), 'scorre', { uScorri: sc, uSch: { value: schiuma } }), 0, 0, 0, dove); o.castShadow = false;
  o.scorri = dt => { sc.value += dt; }; return o;
}

/* Lago o pavimento lucido: riflesso planare increspato. Se il riflesso è spento usa solo il colore del cielo. */
const riflessi = []; let dentro = false;
function specchio(g, dove, { y = 0, fondo = '#0b3a4c', onda = .02, griglia = 0, raggio = 0, forza = 1, ris = 1024 } = {}) {
  const sh = { name: 'Specchio', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uFondo: { value: new T.Color(fondo) }, uCielo: U.uCielo, uSoleD: U.uSoleD, uSoleC: U.uSoleC, uOnda: { value: onda }, uGrig: { value: griglia }, uRag: { value: raggio }, uRif: { value: 1 }, uForza: { value: forza }, uT: U.uT, tRum: U.tRum, uDett: U.uDett },
    vertexShader: `uniform mat4 textureMatrix; varying vec4 vR; varying vec3 vW; void main(){ vR = textureMatrix * vec4(position, 1.); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${GLN} uniform sampler2D tDiffuse; uniform vec3 uFondo, uCielo, uSoleD, uSoleC; uniform float uOnda, uGrig, uRag, uRif, uForza; varying vec4 vR; varying vec3 vW;
      void main(){ vec4 a = rum(vec3(vW.xz * 1.3 + uT * .16, uT * .25)), b = rum(vec3(vW.zx * 4.1 - uT * .22, uT * .4)); vec2 g = a.yz + b.yz * .8; vec3 n = normalize(vec3(-g.x * uOnda * 9., 1., -g.y * uOnda * 9.)), v = normalize(cameraPosition - vW);
        float fr = .03 + .97 * pow(1. - clamp(dot(n, v), 0., 1.), 4.); vec3 r = mix(uCielo, texture2D(tDiffuse, vR.xy / vR.w + g * uOnda).rgb, uRif); vec3 c = mix(uFondo * (.35 + uCielo * .9), r, clamp(fr * 1.25 + uForza * .22, 0., 1.) );
        c += uSoleC * pow(max(0., dot(reflect(-v, n), uSoleD)), 420.) * 5. * step(.001, uOnda); float al = 1.;
        if (uGrig > 0.) { vec2 q = abs(fract(vW.xz / 4. - .5) - .5) / fwidth(vW.xz / 4.), q2 = abs(fract(vW.xz / 20. - .5) - .5) / fwidth(vW.xz / 20.); float l = (1. - min(min(q.x, q.y), 1.)) * .35 + (1. - min(min(q2.x, q2.y), 1.)) * .8; c += l * uGrig * vec3(.3, .62, 1.) * exp(-length(vW.xz) * .035); al = 1. - smoothstep(uRag * .45, uRag, length(vW.xz)); }
        gl_FragColor = vec4(c, al); }` };
  const o = new T.Reflector(g, { textureWidth: ris, textureHeight: ris, shader: sh, multisample: 4 }); o.material.transparent = !!raggio; o.rotation.x = -Math.PI / 2; o.position.y = y; const prima = o.onBeforeRender;
  o.onBeforeRender = (...a) => { o.material.uniforms.uRif.value = o.vivo && !dentro ? 1 : 0; if (dentro || !o.vivo) return; dentro = true; prima.apply(o, a); dentro = false; o.material.uniforms.uRif.value = 1; };
  o.vivo = true; riflessi.push(o); dove.add(o); return o;
}
U.uCielo = { value: new T.Color('#88aacc') }; U.uSoleD = { value: V(0, 1, 0) }; U.uSoleC = { value: new T.Color('#fff') };

/* Nebbia, vapore e pulviscolo: sbuffi morbidi che derivano lentamente */
let sbuffo; const nebbie = [];
function nebbia(punti, dove, { opac = .2, colore = null, deriva = .4, sale = 0, vita = 0 } = {}) {
  if (!sbuffo) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), im = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const a = (i - 64) / 64, b = (j - 64) / 64, r = Math.hypot(a, b), f = (rum(i * .05, j * .05) + rum(i * .11 + 9, j * .11) * .5) * .5 + .5, k = (j * 128 + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * ss(1, .1, r + (f - .5) * .5) * (.45 + f * .55); } x.putImageData(im, 0, 0); sbuffo = new T.CanvasTexture(c); }
  const g = new T.BufferGeometry(), n = punti.length; g.setAttribute('position', new T.Float32BufferAttribute(punti.flatMap(p => [p[0], p[1], p[2]]), 3)); g.setAttribute('dim', new T.Float32BufferAttribute(punti.map(p => p[3]), 1)); g.setAttribute('fase', new T.Float32BufferAttribute(punti.map(() => caso()), 1));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.uT, uMap: { value: sbuffo }, uOp: { value: opac }, uCol: colore ? { value: new T.Color(colore) } : U.uNebbia, uAlt: U.uAlt, uDer: { value: deriva }, uSale: { value: sale }, uVita: { value: vita } },
    vertexShader: `attribute float dim, fase; uniform float uT, uAlt, uDer, uSale, uVita; varying float vA, vG; void main(){ vec3 p = position; float t = uVita > 0. ? fract(uT * uVita + fase) : 0.; p.x += sin(uT * .13 + fase * 40.) * uDer; p.z += cos(uT * .1 + fase * 60.) * uDer * .6; p.y += t * uSale + sin(uT * .2 + fase * 20.) * .12; vA = uVita > 0. ? sin(t * 3.1416) : .65 + .35 * sin(uT * .3 + fase * 30.); vG = fase * 6.28; vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(dim * (1. + t * 1.2) * projectionMatrix[1][1] * uAlt * .5 / -v.z, 900.); vA *= smoothstep(1.5, 5., -v.z); }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uOp; uniform vec3 uCol; varying float vA, vG; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vG), -sin(vG), sin(vG), cos(vG)) * p + .5; float a = texture2D(uMap, p).a * uOp * vA; if (a < .004) discard; gl_FragColor = vec4(uCol, a); }` });
  const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; dove.add(o); nebbie.push(o); return o;
}
U.uNebbia = { value: new T.Color('#dfe9f5') }; U.uAlt = { value: 800 };

/* Fascio di luce nell'aria, da a verso b */
const fasci = [];
function fascio(a, b, r1, r2, colore, dove, forza = .3) {
  const g = new T.CylinderGeometry(r1, r2, a.distanceTo(b), 28, 1, true), m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uC: { value: new T.Color(colore) }, uF: { value: forza }, uT: U.uT, tRum: U.tRum, uDett: U.uDett },
    vertexShader: `varying vec2 vU; varying vec3 vN, vV, vW; void main(){ vU = uv; vN = normalMatrix * normal; vec4 v = modelViewMatrix * vec4(position, 1.); vV = -v.xyz; vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `${GLN} uniform vec3 uC; uniform float uF; varying vec2 vU; varying vec3 vN, vV, vW; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 1.8), q = .75 + .5 * rum(vW * 1.4 + vec3(uT * .2, -uT * .1, 0.)).x; gl_FragColor = vec4(uC * uF * e * q * pow(vU.y, 1.4), 1.); }` });
  const o = new T.Mesh(g, m); o.position.copy(a).lerp(b, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().sub(b).normalize()); o.renderOrder = 6; o.forza = forza; dove.add(o); fasci.push(o); return o;
}

/* Gocce, cariche, elettroni: n palline lungo una curva */
const prov = new T.Object3D();
function flusso(curva, n, r, m, dove, sparso = 0) {
  const o = new T.InstancedMesh(new T.IcosahedronGeometry(r, 1), typeof m === 'string' ? mat(m, { roughness: .2 }) : m, n), d = [...Array(n)].map(() => [caso() - .5, caso() - .5, caso() - .5, .7 + caso() * .6]);
  o.frustumCulled = false; dove && dove.add(o); let f = 0; const p = V();
  o.passo = (v, quanti = 1) => {
    f = (f + v) % 1; if (f < 0) f++;
    for (let i = 0; i < n; i++) {
      const u = (i / n + f) % 1; curva.getPoint(u, p); const a = typeof sparso === 'function' ? sparso(u) : sparso;
      prov.position.set(p.x + d[i][0] * a, p.y + d[i][1] * a, p.z + d[i][2] * a); prov.scale.setScalar(i / n < quanti ? d[i][3] : 0); prov.updateMatrix(); o.setMatrixAt(i, prov.matrix);
    }
    o.instanceMatrix.needsUpdate = true;
  };
  o.passo(0); return o;
}

/* Alberi a palchi frastagliati e latifoglie a ciuffi, in istanze, mossi dal vento */
function abete() {
  const pos = [], col = [], id = [], P = 6, S = 18; for (let t = 0; t < P; t++) { const y0 = .42 + t * .3, r = .7 * (1 - t / P) ** .85 + .07, hh = .56 - t * .02, c = pos.length / 3; pos.push(0, y0 + hh, 0); col.push(.95, 1, .9); for (let i = 0; i < S; i++) { const a = i / S * 6.2832 + t * .7, k = i % 2 ? .62 : 1, rr = r * k * (.9 + h2(i, t) * .2); pos.push(Math.cos(a) * rr, y0 - (i % 2 ? -.05 : .1) + h2(t, i) * .05, Math.sin(a) * rr); const l = i % 2 ? .5 : 1.12; col.push(l, l * 1.03, l * .9); id.push(c, c + 1 + (i + 1) % S, c + 1 + i); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}
function chioma() {
  const l = []; for (const [x, y, z, r] of [[0, 1.15, 0, .5], [.34, 1, .1, .36], [-.32, 1.02, .16, .37], [.05, .98, -.36, .36], [-.05, 1.5, .03, .36], [.2, 1.36, .28, .3], [-.24, 1.38, -.18, .3]]) { const g = new T.IcosahedronGeometry(r, 2), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const q = V(p.getX(i), p.getY(i), p.getZ(i)), d = 1 + rum(q.x * 7 + x * 20, q.y * 7 + q.z * 5) * .24; q.multiplyScalar(d); p.setXYZ(i, q.x + x, q.y + y, q.z + z); const s = .55 + ss(-.5, .8, q.y / r) * .6; c.push(s, s, s * .95); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const q = V(p.getX(i) - x, p.getY(i) - y, p.getZ(i) - z).normalize().lerp(V(n.getX(i), n.getY(i), n.getZ(i)), .35).normalize(); n.setXYZ(i, q.x, q.y, q.z); } l.push(g); } return T.mergeGeometries(l);
}
function bosco(lista, dove, verdi = ['#4d8a56', '#63994f', '#3f7a58', '#7aa04c'], foglie = ['#7f9a34', '#d18a28', '#b9552a', '#e0a63a']) {
  const N = lista.length, tr = new T.InstancedMesh(new T.CylinderGeometry(.05, .11, .8, 7), mat('#4d3829'), N), m = vivo(new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: T.DoubleSide }), 'foglia');
  const ab = lista.filter(a => a.t !== 'l'), la = lista.filter(a => a.t === 'l'), c = new T.Color(), o = prov; const A = new T.InstancedMesh(abete(), m, ab.length || 1), C = new T.InstancedMesh(chioma(), m, la.length || 1);
  const metti = (q, i, a, l) => { o.position.set(a.x, a.y + (l ? .3 * a.s : 0), a.z); o.rotation.set((h2(a.x, a.z) - .5) * .1, a.x * 9, (h2(a.z, a.x) - .5) * .1); o.scale.set(a.s, a.s * (.9 + h2(a.x * 3, a.z) * .4), a.s); o.updateMatrix(); q.setMatrixAt(i, o.matrix); };
  lista.forEach((a, i) => metti(tr, i, a, 1)); ab.forEach((a, i) => { metti(A, i, a); A.setColorAt(i, c.set(verdi[i % verdi.length]).offsetHSL((caso() - .5) * .03, 0, (caso() - .5) * .07)); }); la.forEach((a, i) => { metti(C, i, a); C.setColorAt(i, c.set(foglie[i * 7 % foglie.length]).offsetHSL((caso() - .5) * .03, 0, (caso() - .5) * .08)); });
  if (!la.length) C.count = 0; if (!ab.length) A.count = 0; o.rotation.set(0, 0, 0); o.scale.setScalar(1); for (const q of [tr, A, C]) { q.castShadow = q.receiveShadow = true; q.frustumCulled = false; dove.add(q); }
}
/* Prato: ciuffi d'erba in istanze */
function prato(punti, dove, colori) {
  const p = [], c = [], n = []; for (let i = 0; i < 4; i++) { const a = i * 1.6, x = Math.cos(a) * .05, z = Math.sin(a) * .05, w = .022; p.push(x - w, 0, z, x + w, 0, z + w, x * 2.6, .2 + i * .025, z * 2.6); c.push(.55, .55, .5, .55, .55, .5, 1.25, 1.25, 1); n.push(0, 1, 0, 0, 1, 0, 0, 1, 0); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); const o = new T.InstancedMesh(g, vivo(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .9 }), 'foglia'), punti.length), k = new T.Color();
  punti.forEach(([x, y, z], i) => { prov.position.set(x, y - .02, z); prov.rotation.set(0, i, 0); prov.scale.setScalar(.7 + caso() * .9); prov.updateMatrix(); o.setMatrixAt(i, prov.matrix); o.setColorAt(i, k.set(colori[i % colori.length]).offsetHSL(0, 0, (caso() - .5) * .1)); }); prov.rotation.set(0, 0, 0); prov.scale.setScalar(1); o.receiveShadow = true; o.frustumCulled = false; dove.add(o); return o;
}

/* Ruota Pelton, asse z */
function pelton(R, n, dove) {
  const g = gruppo(dove), ac = acciaio('#cfd8de'), sc = acciaio('#8d9aa5');
  cil(R * .74, R * .74, R * .16, sc, 0, 0, 0, g, 40, 'z'); cil(R * .3, R * .3, R * .34, ac, 0, 0, 0, g, 24, 'z');
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; cil(R * .05, R * .05, R * .22, sc, Math.cos(a) * R * .52, Math.sin(a) * R * .52, 0, g, 8, 'z'); }
  const sg = new T.SphereGeometry(R * .17, 12, 8, 0, Math.PI); sg.scale(.75, 1, .8);
  const m2 = new T.MeshStandardMaterial({ color: '#dbe4ea', metalness: .8, roughness: .28, side: T.DoubleSide });
  const cop = new T.InstancedMesh(sg, m2, n * 2); cop.castShadow = true;
  for (let i = 0; i < n * 2; i++) {
    const a = (i >> 1) / n * Math.PI * 2; prov.position.set(Math.cos(a) * R * .86, Math.sin(a) * R * .86, (i & 1 ? 1 : -1) * R * .125);
    prov.rotation.set(-Math.PI / 2, 0, 0); prov.rotation.order = 'ZXY'; prov.rotation.set(Math.PI / 2, 0, a); prov.scale.setScalar(1); prov.updateMatrix(); cop.setMatrixAt(i, prov.matrix);
  }
  prov.rotation.set(0, 0, 0); prov.rotation.order = 'XYZ'; g.add(cop); return g;
}

/* Alternatore in spaccato, asse x. Restituisce il rotore da far girare */
function alternatore(R, L, dove, x, y, z) {
  const g = gruppo(dove, x, y, z), an = (r1, r2, l, m, a0, da) => {
    const s = new T.Shape(); s.absarc(0, 0, r2, a0, a0 + da, false); s.absarc(0, 0, r1, a0 + da, a0, true);
    const q = new T.ExtrudeGeometry(s, { depth: l, bevelEnabled: false, curveSegments: 40 }); q.translate(0, 0, -l / 2); q.rotateY(Math.PI / 2); return posa(q, m, 0, 0, 0, g);
  };
  const a0 = Math.PI * 1.04, da = Math.PI * 1.42; // aperto verso l'alto e verso chi guarda
  an(R * .8, R, L, mat('#4d7f9b', { metalness: .3, roughness: .5 }), a0, da); an(R * .7, R * .8, L * .86, acciaio('#7b868f'), a0, da);
  for (let i = 0; i < 26; i++) { const a = a0 + da * (i + .5) / 26; cil(R * .035, R * .035, L * 1.08, mat('#c9743a', { metalness: .7, roughness: .35 }), 0, Math.sin(a) * R * .72, -Math.cos(a) * R * .72, g, 6, 'x'); }
  const ro = gruppo(g); cil(R * .34, R * .34, L * .8, acciaio('#6b7680'), 0, 0, 0, ro, 24, 'x');
  for (let i = 0; i < 8; i++) { const p = gruppo(ro); p.rotation.x = i / 8 * Math.PI * 2; box(L * .7, R * .26, R * .17, acciaio('#5a656e'), 0, R * .48, 0, p); box(L * .74, R * .16, R * .24, mat(i % 2 ? '#d5823f' : '#b9602c', { metalness: .6, roughness: .4 }), 0, R * .45, 0, p); }
  return Object.assign(g, { rotore: ro });
}

/* Traliccio con mensole; restituisce i punti d'attacco dei cavi */
function traliccio(dove, x, y, z, H = 6, giro = 0) {
  const g = gruppo(dove, x, y, z), m = acciaio('#9aa6ae', { roughness: .5 }), r = .045; g.rotation.y = giro;
  const q = [[1, 1], [1, -1], [-1, -1], [-1, 1]], liv = [[0, .75], [H * .3, .5], [H * .58, .3], [H * .82, .2], [H, .06]];
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) {
    const [a, b] = q[k], [c, d] = q[(k + 1) % 4], [y0, s0] = liv[i], [y1, s1] = liv[i + 1];
    asta(V(a * s0, y0, b * s0), V(a * s1, y1, b * s1), r, m, g); asta(V(a * s0, y0, b * s0), V(c * s1, y1, d * s1), r * .7, m, g);
  }
  const att = [];
  for (const [yy, w] of [[H * .62, 1.5], [H * .82, 1.1]]) for (const s of [-1, 1]) {
    asta(V(0, yy + .28, 0), V(s * w, yy, 0), r, m, g); asta(V(0, yy, 0), V(s * w, yy, 0), r, m, g);
    for (let k = 0; k < 4; k++) cil(.1, .1, .05, mat('#7fc3d1', { roughness: .2 }), s * w, yy - .1 - k * .1, 0, g, 8);
    att.push(V(s * w, yy - .5, 0));
  }
  g.updateMatrixWorld(true); g.attacchi = att.map(a => a.applyMatrix4(g.matrixWorld)); compatta(g); return g;
}
const cavo = (a, b, dove, freccia = .7, m = mat('#2b333a')) => tubo([a, a.clone().lerp(b, .5).add(V(0, -freccia, 0)), b], .025, m, dove, 20, 4);

/* Trasformatore */
function trasformatore(dove, x, y, z, s = 1) {
  const g = gruppo(dove, x, y, z), c = mat('#8fa0aa', { metalness: .3, roughness: .5 }), d = mat('#768790', { metalness: .3, roughness: .5 }); g.scale.setScalar(s);
  box(2.6, .2, 2, '#b9b6ad', 0, .1, 0, g); box(1.9, 1.5, 1.1, c, 0, 1, 0, g);
  for (let i = 0; i < 7; i++) { box(.1, 1.15, .35, d, -.75 + i * .25, .95, .75, g); box(.1, 1.15, .35, d, -.75 + i * .25, .95, -.75, g); }
  cil(.22, .22, 1.3, c, -.2, 2.35, -.35, g, 16, 'x'); cil(.05, .05, .5, d, -.2, 2, -.35, g, 8);
  const cime = [];
  for (let i = 0; i < 3; i++) { const px = -.55 + i * .55; for (let k = 0; k < 6; k++) cil(k % 2 ? .08 : .14, k % 2 ? .08 : .14, .12, mat('#8a4b2d', { roughness: .35 }), px, 1.82 + k * .12, .25, g, 12); cime.push(V(px, 2.55, .25)); }
  g.updateMatrixWorld(true); g.cime = cime.map(p => p.applyMatrix4(g.matrixWorld)); compatta(g); return g;
}

/* Orologio con lancette comandate in minuti */
function orologio(r, dove, x, y, z, { fondo = '#f4efe0', cassa = '#4b4138', acceso = 0 } = {}) {
  const g = gruppo(dove, x, y, z), nero = mat('#1d1a18');
  cil(r * 1.12, r * 1.12, r * .2, cassa, 0, 0, 0, g, 40, 'z'); const q = cil(r, r, r * .06, mat(fondo, acceso ? { emissive: fondo, emissiveIntensity: acceso } : {}), 0, 0, r * .1, g, 40, 'z'); q.castShadow = false;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, t = box(r * (i % 3 ? .035 : .07), r * .16, r * .03, nero, Math.sin(a) * r * .84, Math.cos(a) * r * .84, r * .14, g); t.rotation.z = -a; }
  const o = gruppo(g, 0, 0, r * .17), m = gruppo(g, 0, 0, r * .21);
  box(r * .1, r * .55, r * .03, nero, 0, r * .22, 0, o); box(r * .06, r * .8, r * .03, nero, 0, r * .33, 0, m); cil(r * .07, r * .07, r * .06, mat('#b5452f'), 0, 0, 0, m, 12, 'z');
  g.vivi = [o, m]; g.ora = min => { m.rotation.z = -min / 60 * Math.PI * 2; o.rotation.z = -min / 720 * Math.PI * 2; }; return g;
}

/* Casa: zoccolo, cornici, persiane, davanzali, grondaie, comignolo */
function casa(dove, x, y, z, w, h, d, { muro = '#d8c3a5', tetto = '#8c4f3a', giro = 0, fin = null, col = 3, persiane = ['#3f6b5c', '#55708a', '#7a4a35'][Math.abs(x * 7 + z * 3 | 0) % 3] } = {}) {
  const g = gruppo(dove, x, y, z); g.rotation.y = giro; const vetro = mat('#1d2b36', { roughness: .08, metalness: .4 }), pietra = '#b7ab98'; box(w, h + 1.4, d, muro, 0, h / 2 - .7, 0, g); box(w + .08, .9, d + .08, '#8f8475', 0, -.2, 0, g); box(w + .1, .1, d + .1, pietra, 0, h - .04, 0, g);
  const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, w * .34); const q = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); q.translate(0, 0, -d / 2); posa(q, muro, 0, h, 0, g);
  const an = Math.atan2(w * .34, w / 2), lf = Math.hypot(w / 2, w * .34) + .26; for (const l of [-1, 1]) { const f = box(lf, .09, d + .42, tegole(tetto, 0), l * (w / 4 + .06), h + w * .17 + .02, 0, g); f.rotation.z = -l * an; f.userData.solo = 1; f.material.mondo.value = f.matrixWorld; const gr = cil(.035, .035, d + .42, '#6b5a4c', l * (w / 2 + .2), h - .08, 0, g, 8, 'z'); }
  for (let k = 0; k < Math.round((d + .4) / .2); k++) { const c = cil(.07, .07, .19, mat(tetto), 0, h + w * .34 + .06, -d / 2 - .1 + k * .2, g, 8, 'z'); }
  const piani = Math.max(1, Math.round(h / 1.25)), wf = w / col * .4; for (let p = 0; p < piani; p++) for (let i = 0; i < col; i++) for (const l of [1, -1]) {
    const acc = fin && h2(x * 7 + i + p * 3, z * 5 + l) > .42, fx = -w / 2 + w / col * (i + .5), fy = .62 + p * 1.2, fz = l * (d / 2); box(wf + .1, .62, .05, pietra, fx, fy, fz, g); box(wf, .52, .06, acc ? fin : vetro, fx, fy, fz + l * .01, g).castShadow = false; box(.025, .52, .07, pietra, fx, fy, fz + l * .015, g); box(wf, .025, .07, pietra, fx, fy + .06, fz + l * .015, g); box(wf + .18, .05, .13, pietra, fx, fy - .32, fz + l * .04, g);
    for (const k of [-1, 1]) { const pe = box(wf * .5, .56, .03, persiane, fx + k * (wf * .78), fy, fz + l * .035, g); pe.rotation.y = -k * l * .16; }
  }
  box(.26, .8, .26, '#8a5544', w * .22, h + w * .28, d * .2, g); box(.36, .07, .36, pietra, w * .22, h + w * .28 + .42, d * .2, g); return compatta(g);
}
/* Persona stilizzata: ogni figura ha abito, capo e attrezzo propri */
function persona(dove, x, y, z, { abito = '#456', gonna = 0, pelle = '#d9a27c', capelli = '#4a3528', giro = 0, s = 1, capo = '', barba = 0, grembiule = 0 } = {}) {
  const g = gruppo(dove, x, y, z); g.rotation.y = giro; g.scale.setScalar(s); const scuro = mat('#2c2f33');
  if (gonna) cil(.13, .25, .5, abito, 0, .3, 0, g, 14); else for (const k of [-.08, .08]) cil(.065, .06, .5, scuro, k, .27, 0, g, 8);
  for (const k of [-.08, .08]) box(.1, .07, .19, '#3b2a20', k, .035, .03, g);
  cil(.14, .19, .5, abito, 0, .72, 0, g, 14); cil(.05, .05, .1, pelle, 0, 1, 0, g, 8); sfera(.15, pelle, 0, 1.15, 0, g); sfera(.022, scuro, -.055, 1.17, .138, g, 6); sfera(.022, scuro, .055, 1.17, .138, g, 6); sfera(.026, pelle, 0, 1.13, .155, g, 6);
  if (capo === 'fazzoletto') { const f = sfera(.172, '#f3ead6', 0, 1.18, -.03, g); f.scale.set(1, .95, .92); } else { const c = sfera(.168, capelli, 0, 1.19, -.035, g); c.scale.set(1, .92, .92); }
  if (capo === 'crocchia') sfera(.085, capelli, 0, 1.33, -.09, g); if (capo === 'cappello') { cil(.27, .27, .025, '#7a5a34', 0, 1.25, 0, g, 24); cil(.14, .16, .13, '#7a5a34', 0, 1.32, 0, g, 18); }
  if (capo === 'cuffie') { const t = new T.TorusGeometry(.18, .022, 8, 24, Math.PI); posa(t, scuro, 0, 1.17, 0, g); for (const k of [-.17, .17]) cil(.06, .06, .05, '#c65b32', k, 1.15, 0, g, 14, 'x'); }
  if (capo === 'cappuccio') { const c = sfera(.19, abito, 0, 1.19, -.05, g); c.scale.set(1, 1.05, .9); }
  if (barba) { const b = sfera(.11, '#c9c6bf', 0, 1.07, .07, g); b.scale.set(1, 1, .7); } if (grembiule) box(.24, .62, .03, '#f6f0e2', 0, .58, .19, g);
  g.braccio = (k, a, b = .15) => { const h = gruppo(g, k * .16, .92, 0); h.rotation.set(-a, 0, k * b); cil(.05, .045, .42, abito, 0, -.2, 0, h, 8); sfera(.055, pelle, 0, -.44, 0, h, 8); return h; };
  return g;
}
/* Tutto ciò che non si muove diventa un oggetto per materiale; i gruppi in «vivi» restano a parte */
function compattaScena(radice, vivi) {
  radice.updateMatrixWorld(true); const no = new Set(vivi), per = new Map(), via = [];
  const giro = o => { if (no.has(o) || !o.visible) return; const m = o.material; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(m) && m.isMeshStandardMaterial && !m.transparent && !m.vertexColors && !o.userData.solo && o.visible) { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const a of Object.keys(q.attributes)) if (!['position', 'normal'].includes(a)) q.deleteAttribute(a); if (m.map) return; q.applyMatrix4(o.matrixWorld); const k = m.uuid + o.castShadow; per.has(k) || per.set(k, [m, o.castShadow, []]); per.get(k)[2].push(q); via.push(o); } o.children.forEach(giro); };
  radice.children.forEach(giro); via.forEach(o => { [...o.children].forEach(c => { radice.attach(c); }); o.removeFromParent(); }); for (const [m, cs, l] of per.values()) { const o = new T.Mesh(T.mergeGeometries(l), m); o.castShadow = cs; o.receiveShadow = true; radice.add(o); }
}
window.PEZZI = { compattaScena, persona, U, GLN, vivo, tegole, compatta, sagoma, specchio, riflessi, nebbia, nebbie, fascio, fasci, prato, T, V, lerp, lim, ss, caso, semina, rum, h2, mat, acciaio, luce, posa, box, cil, sfera, tubo, asta, gruppo, terreno, strati, blocco, nastro, flusso, bosco, pelton, alternatore, traliccio, cavo, trasformatore, orologio, casa, prov };
}
