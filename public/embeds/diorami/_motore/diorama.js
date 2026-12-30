/* Motore dei diorami: scena, camera, etichette, scheda, lingue, voce, visita guidata, esperimento, taccuino.
   I contenuti stanno in dati.js e testi.js, il modello in scena.js. */
(async () => {
const D = window.DIORAMA, T = THREE, $ = i => document.getElementById(i), P = window.PEZZI;
const fermo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem = { get(k) { try { return localStorage.getItem('diorama:' + D.id + ':' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('diorama:' + D.id + ':' + k, v); } catch {} } };
const UI = {
  it: { esplora: 'Esplorazione con le foto', libro: 'Tutti i diorami', grafica: 'Luce e grafica', ora: 'Ora del giorno', tutte: 'Accendi tutte', nessuna: 'Spegni tutte', indice: 'Tutte le zone', voce: 'Voce e suoni', casa: "Vista d'insieme", pieno: 'Schermo intero', prima: 'Zona precedente', dopo: 'Zona successiva', visita: 'Visita guidata', ferma: 'Ferma la visita', chiudi: 'Chiudi', foto: 'Guarda la foto', esp: 'Esperimento', tacc: 'Taccuino', annota: "Annota l'indizio", annotato: 'Annotato nel taccuino', risolvi: 'La tua soluzione', mancano: n => `Per proporre una soluzione ti ${n === 1 ? 'manca 1 indizio' : 'mancano ' + n + ' indizi'}.`, vuoto: 'Il taccuino è vuoto. Visita le zone e annota gli indizi.', cenno: 'Trascina per girare. Tocca un punto per entrare.', attesa: 'Si monta il modello', lingua: 'Lingua', su: 'Torna a', no3d: 'Questo dispositivo non mostra il modello 3D. Puoi leggere tutte le zone dal menu.', ric: 'Ricomincia' },
  en: { esplora: 'Photo exploration', libro: 'All dioramas', grafica: 'Light and graphics', ora: 'Time of day', tutte: 'All on', nessuna: 'All off', indice: 'All zones', voce: 'Voice and sounds', casa: 'Overview', pieno: 'Full screen', prima: 'Previous zone', dopo: 'Next zone', visita: 'Guided tour', ferma: 'Stop the tour', chiudi: 'Close', foto: 'See the photo', esp: 'Experiment', tacc: 'Notebook', annota: 'Note the clue', annotato: 'Noted in the notebook', risolvi: 'Your solution', mancano: n => `You need ${n} more ${n === 1 ? 'clue' : 'clues'} before you can suggest a solution.`, vuoto: 'The notebook is empty. Visit the zones and note the clues.', cenno: 'Drag to turn. Tap a point to go in.', attesa: 'Building the model', lingua: 'Language', su: 'Back to', no3d: 'This device cannot show the 3D model. You can read every zone from the menu.', ric: 'Start again' },
  fr: { esplora: 'Exploration en photos', libro: 'Tous les dioramas', grafica: 'Lumière et graphismes', ora: 'Heure du jour', tutte: 'Tout activer', nessuna: 'Tout couper', indice: 'Toutes les zones', voce: 'Voix et sons', casa: "Vue d'ensemble", pieno: 'Plein écran', prima: 'Zone précédente', dopo: 'Zone suivante', visita: 'Visite guidée', ferma: 'Arrêter la visite', chiudi: 'Fermer', foto: 'Voir la photo', esp: 'Expérience', tacc: 'Carnet', annota: "Noter l'indice", annotato: 'Noté dans le carnet', risolvi: 'Ta solution', mancano: n => `Il te manque ${n} indice${n > 1 ? 's' : ''} pour proposer une solution.`, vuoto: 'Le carnet est vide. Visite les zones et note les indices.', cenno: 'Fais glisser pour tourner. Touche un point pour entrer.', attesa: 'On monte le modèle', lingua: 'Langue', su: 'Retour à', no3d: "Cet appareil n'affiche pas le modèle 3D. Tu peux lire toutes les zones depuis le menu.", ric: 'Recommencer' }
};
const I = { grafica: 'M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8M12 8.2a3.8 3.8 0 1 0 0 7.6a3.8 3.8 0 0 0 0-7.6', indice: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01', voce: 'M4 9.5v5h3.5L12 18V6L7.5 9.5zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11', casa: 'M4 11 12 4l8 7M6 10v9h12v-9', pieno: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', prima: 'M14.5 5.5 8 12l6.5 6.5', dopo: 'M9.5 5.5 16 12l-6.5 6.5', visita: 'M7 5l11 7-11 7z', ferma: 'M7 6h3v12H7zM14 6h3v12h-3z', chiudi: 'M6 6l12 12M18 6 6 18', esp: 'M5 7h14M5 12h14M5 17h14M9 5v4M15 10v4M8 15v4', tacc: 'M6 4h12v16H6zM9.5 8h5M9.5 12h5M9.5 16h3' };
const ico = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;

document.body.insertAdjacentHTML('afterbegin', `<main id="sala"><canvas id="scena" tabindex="0" role="application"></canvas><div id="segni"></div>
<header><h1></h1><p></p></header>
<div id="barra"><select id="lingua"><option value="it">IT</option><option value="en">EN</option><option value="fr">FR</option></select><button id="indice" aria-expanded="false">${ico('indice')}</button>${D.mistero ? `<button id="tacc" aria-expanded="false">${ico('tacc')}</button>` : ''}<button id="esp" aria-expanded="false">${ico('esp')}</button><button id="grafica" aria-expanded="false">${ico('grafica')}</button><button id="voce" aria-pressed="false">${ico('voce')}</button><button id="casa">${ico('casa')}</button><button id="pieno">${ico('pieno')}</button></div>
<section id="foglio" aria-live="polite" hidden><button id="su"></button><button id="chiudi">${ico('chiudi')}</button><h2></h2><button id="foto"><img alt=""><span></span></button><p id="testo"></p><div id="indizio"></div><div id="parti"></div><div id="catena"></div></section>
<section id="elenco" class="pannello" hidden><h2></h2><ol></ol></section><section id="effetti" class="pannello" hidden></section><section id="taccuino" class="pannello" hidden></section><section id="banco" class="pannello" hidden></section>
<div id="cenno"></div>
<nav id="passi"><button id="visita" class="lungo"></button><div id="filo"></div><button id="prima">${ico('prima')}</button><button id="dopo">${ico('dopo')}</button></nav>
<div id="lente" hidden><img alt=""><p></p><button></button></div>
<div id="attesa"><span></span><div><i></i></div></div></main>`);

/* ---------- stato e lingua ---------- */
let lang = mem.get('lingua') || 'it'; if (!UI[lang]) lang = 'it';
let zona = null, nota = -1, visita = 0, suono = false, giro = 0;
const visti = new Set((mem.get('visti') || '').split(',').filter(k => D.nodi[k]));
const presi = new Set((mem.get('indizi') || '').split(',').filter(k => D.nodi[k] && D.nodi[k].indizio));
const u = k => UI[lang][k];
const L = o => o == null ? '' : typeof o === 'object' && !Array.isArray(o) ? o[lang] ?? o.it : o;
const tx = k => { const a = D.nodi[k], b = lang !== 'it' && D.testi && D.testi[lang] && D.testi[lang].nodi[k] || {}; return { titolo: L(b.titolo || a.titolo), testo: L(b.testo || a.testo), alt: L(b.alt || a.alt), indizio: L(a.indizio), note: (a.note || []).map((n, i) => ({ etichetta: L(b.note && b.note[i] ? b.note[i].etichetta : n.etichetta), testo: L(b.note && b.note[i] ? b.note[i].testo : n.testo) })) }; };
const padre = {}; for (const k of D.ordine) if (D.nodi[k].in) padre[k] = D.nodi[k].in;
const stato = { v: {}, t: 0, zona: null, risolto: mem.get('risolto') === '1' };
for (const c of D.esperimento.comandi) stato.v[c.id] = c.val;

/* ---------- scena ---------- */
const tela = $('scena'); let R, cam, ctl, S, scena, resa, tre = true;
const passo = n => { $('attesa').querySelector('i').style.width = n + '%'; return new Promise(r => setTimeout(r, 16)); };
$('attesa').firstElementChild.textContent = u('attesa'); await passo(15);
const mobile = matchMedia('(pointer:coarse)').matches;
try {
  resa = window.RESA(tela, D, mobile); ({ R, scena, cam } = resa); Object.assign(resa, { mobile });
  ctl = new T.OrbitControls(cam, tela); Object.assign(ctl, { enableDamping: true, dampingFactor: .08, minDistance: 3, maxDistance: 120, maxPolarAngle: Math.PI * .53, minPolarAngle: .15, zoomSpeed: .8 });
  await passo(40); S = window.SCENA(scena, stato, P, resa); resa.mettiOra(D.ora, true); await passo(80);
} catch (e) { console.error(e); tre = false; $('cenno').textContent = u('no3d'); tela.hidden = true; }

/* ---------- camera ---------- */
let riposo = true, volo = null, sposta = { x: 0, y: 0 }, verso = { x: 0, y: 0 };
const larga = () => innerWidth > 760 && innerHeight > 520;
function inquadra(p, da, subito) {
  if (!tre) return;
  const as = innerWidth / innerHeight, k = as < 1 ? Math.min(2, 1 + (1 / as - .6) * (zona ? .42 : .75)) : 1, b = P.V(...p), a = b.clone().add(P.V(...da).multiplyScalar(k));
  const ap = !!zona; verso = larga() ? { x: ap ? -Math.min(210, innerWidth * .15) : 0, y: ap ? 0 : -8 } : { x: 0, y: ap ? innerHeight * .16 : 0 };
  if (subito || fermo) { cam.position.copy(a); ctl.target.copy(b); sposta = { ...verso }; volo = null; return; }
  const s0 = new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)), s1 = new T.Spherical().setFromVector3(a.clone().sub(b));
  let dth = s1.theta - s0.theta; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
  volo = { t: 0, d: 2, b0: ctl.target.clone(), b, s0, s1, dth, alto: Math.min(14, ctl.target.distanceTo(b) * .55), o0: { ...sposta } }; ctl.enabled = false;
}
function avanti(dt) {
  if (volo) {
    volo.t += dt / volo.d; const e = P.ss(0, 1, volo.t), { s0, s1 } = volo;
    ctl.target.lerpVectors(volo.b0, volo.b, e);
    const s = new T.Spherical(P.lerp(s0.radius, s1.radius, e) + Math.sin(e * Math.PI) * volo.alto, P.lerp(s0.phi, s1.phi, e), s0.theta + volo.dth * e);
    cam.position.setFromSpherical(s).add(ctl.target); cam.lookAt(ctl.target);
    sposta.x = P.lerp(volo.o0.x, verso.x, e); sposta.y = P.lerp(volo.o0.y, verso.y, e);
    if (volo.t >= 1) { volo = null; ctl.enabled = true; }
  } else { ctl.autoRotate = riposo && !zona && !fermo; ctl.autoRotateSpeed = .35; ctl.update(dt); }
}
const ferma = () => { riposo = false; if (volo) { volo = null; ctl.enabled = true; } if (visita) fineVisita(); $('cenno').hidden = true; };
tela.addEventListener('pointerdown', ferma); tela.addEventListener('wheel', ferma, { passive: true });

/* ---------- etichette ---------- */
const segni = {}; let segniNota = [];
for (const k of D.ordine) { const b = document.createElement('button'); b.className = 'eti'; b.innerHTML = '<i></i><span></span>'; b.onclick = () => { fineVisita(); vai(k); }; $('segni').append(b); segni[k] = b; }
const ray = tre && new T.Raycaster(); let occ = {}, tocc = 0;
function etichette(dt) {
  const W = innerWidth, H = innerHeight, v = P.V(), messi = []; tocc -= dt; const nuovo = tocc < 0; if (nuovo) tocc = .3;
  const metti = (b, p, k, forte) => {
    v.set(...p).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; let via = v.z > 1 || x < 8 || x > W - 8 || y < 60 || y > H - 66;
    if (nuovo && !via && S.solidi) { const q = P.V(...p), d = q.clone().sub(cam.position), l = d.length(); ray.set(cam.position, d.normalize()); ray.far = l - 1.2; occ[k] = ray.intersectObjects(S.solidi, true).length > 0; }
    via = via || occ[k]; b.classList.toggle('via', via); if (via) return;
    b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    if (forte === undefined) return; const w = b.larg || (b.larg = b.lastElementChild.offsetWidth || 90), r = [x - 14, y - 15, x + w + 26, y + 15];
    const urta = !forte || r[2] > W - 4 || messi.some(m => r[0] < m[2] && r[2] > m[0] && r[1] < m[3] && r[3] > m[1]); b.classList.toggle('solo', urta); messi.push(urta ? [x - 12, y - 12, x + 12, y + 12] : r);
  };
  const dist = cam.position.distanceTo(ctl.target);
  if (zona && !volo) S.zone[zona].note?.forEach((p, i) => segniNota[i] && metti(segniNota[i], p, 'n' + i, true)); else segniNota.forEach(b => b.classList.add('via'));
  for (const k of D.ordine) { if (k === zona || !S.zone[k].p) { segni[k].classList.add('via'); continue; } metti(segni[k], S.zone[k].p, k, (!D.nodi[k].minore && (W > 760 || !zona)) || dist < 26); }
}
if (tre) tela.addEventListener('dblclick', e => {
  ray.far = Infinity; ray.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); const h = ray.intersectObjects(scena.children, true).find(o => o.object.visible); if (!h) return;
  let m, d = 9; for (const k of D.ordine) if (S.zone[k].p) { const q = h.point.distanceTo(P.V(...S.zone[k].p)); if (q < d) { d = q; m = k; } } if (m) vai(m);
});

/* ---------- voce e suoni ---------- */
const lettore = new Audio(), pacchi = {}; let au = null, turno = 0, sbloccato = false, fineVoce = null, ac, rumore, ronzio;
const sblocca = () => { if (sbloccato) return; sbloccato = true; lettore.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; lettore.play().catch(() => {}); };
/* Nella versione online le voci di una lingua stanno in un solo file: VOCI dice dove comincia ognuna */
async function sorgente(file) { if (!window.VOCI) return file; const [, l, n] = file.match(/audio\/(\w+)\/(.+)\.mp3/), q = VOCI[l][n]; pacchi[l] ||= fetch(`audio/${l}.mp3`).then(x => { if (!x.ok) throw 0; return x.blob(); }); return URL.createObjectURL((await pacchi[l]).slice(q[0], q[0] + q[1], 'audio/mpeg')); }
const taci = () => { turno++; if (au) { au.onended = au.onerror = null; au.pause(); au = null; } try { speechSynthesis.cancel(); } catch {} fineVoce && fineVoce(); fineVoce = null; };
function parla(file, testo) {
  taci(); if (!suono) return Promise.resolve();
  return new Promise(ok => {
    let fatto = false; const fine = () => { if (!fatto) { fatto = true; fineVoce = null; ok(); } }; fineVoce = fine;
    const riserva = () => { try { const s = new SpeechSynthesisUtterance(testo); s.lang = { it: 'it-IT', en: 'en-GB', fr: 'fr-FR' }[lang]; s.onend = s.onerror = fine; speechSynthesis.speak(s); setTimeout(fine, 4000 + testo.length * 90); } catch { fine(); } };
    const g = turno; sorgente(file).then(x => { if (g !== turno) return; au = lettore; au.src = x; au.onended = fine; au.onerror = riserva; au.play().catch(e => e.name !== 'AbortError' && g === turno && riserva()); }).catch(() => g === turno && riserva());
  });
}
function sottofondo() {
  if (!suono) { ac && ac.suspend(); return; }
  if (!ac) {
    ac = new (window.AudioContext || webkitAudioContext)(); const n = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = n.getChannelData(0); let q = 0; for (let i = 0; i < d.length; i++) { q = q * .96 + (Math.random() * 2 - 1) * .04; d[i] = q * 6; }
    const s = ac.createBufferSource(); s.buffer = n; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; rumore = ac.createGain(); rumore.gain.value = 0; s.connect(f).connect(rumore).connect(ac.destination); s.start();
    ronzio = ac.createGain(); ronzio.gain.value = 0; ronzio.connect(ac.destination); ronzio.osc = [1, 2, 3].map(k => { const o = ac.createOscillator(), g = ac.createGain(); g.gain.value = 1 / k; o.connect(g).connect(ronzio); o.start(); o.k = k; return o; });
  }
  ac.resume(); const z = zona && D.nodi[zona].suono, t = ac.currentTime; rumore.gain.setTargetAtTime(z === 'acqua' ? .11 : .02, t, .6); ronzio.gain.setTargetAtTime(z === 'ronzio' ? .035 : 0, t, .4);
  ronzio.osc.forEach(o => o.frequency.setTargetAtTime((D.ronzio ? D.ronzio(stato) : 100) * o.k, t, .15));
}

/* ---------- navigazione ---------- */
function mostraNota(i, leggi = true) {
  nota = nota === i && leggi ? -1 : i; const t = tx(zona), n = t.note[nota]; $('testo').textContent = n ? n.testo : t.testo; $('foglio').querySelector('h2').textContent = n ? n.etichetta : t.titolo;
  [...$('parti').children].forEach((b, j) => b.setAttribute('aria-pressed', j === nota)); segniNota.forEach((b, j) => b.setAttribute('aria-pressed', j === nota));
  $('su').hidden = !n && !padre[zona]; $('su').textContent = '‹ ' + (n ? t.titolo : padre[zona] ? tx(padre[zona]).titolo : ''); $('foglio').scrollTop = 0;
  if (n) return parla(`${D.base || ''}audio/${lang}/${zona}.${nota}.mp3`, n.etichetta + '. ' + n.testo); taci();
}
function scheda() {
  const k = zona, t = tx(k), a = D.nodi[k], f = $('foglio'); f.hidden = false; nota = -1;
  $('foto').hidden = !a.img; if (a.img) { const im = $('foto').firstElementChild; im.src = (D.base || '') + a.img; im.alt = t.alt; $('foto').lastElementChild.textContent = u('foto'); }
  $('parti').replaceChildren(...t.note.map((n, i) => { const b = document.createElement('button'); b.textContent = n.etichetta; b.onclick = () => { fineVisita(); mostraNota(i); }; return b; })); $('parti').hidden = !t.note.length;
  segniNota.forEach(b => b.remove()); segniNota = t.note.map((n, i) => { const b = document.createElement('button'); b.className = 'eti nota via'; b.innerHTML = '<i></i><span></span>'; b.lastElementChild.textContent = n.etichetta; b.onclick = () => { fineVisita(); mostraNota(i); }; $('segni').append(b); return b; });
  $('indizio').hidden = !t.indizio; if (t.indizio) { const p = presi.has(k); $('indizio').replaceChildren(); if (p) { const b = document.createElement('b'), q = document.createElement('p'); b.textContent = u('annotato'); q.textContent = t.indizio; $('indizio').append(b, q); } else { const b = document.createElement('button'); b.className = 'pieno'; b.textContent = u('annota'); b.onclick = () => { presi.add(k); mem.set('indizi', [...presi]); scheda(); taccuino(); }; $('indizio').append(b); } }
  const c = D.catena, fasi = c && L(c.fasi); $('catena').hidden = !c; if (c) $('catena').replaceChildren(...fasi.map((x, i) => { const s = document.createElement('span'); s.textContent = x; s.className = (a.fasi || []).includes(i) ? 'on' : ''; return s; }));
  mostraNota(-1, false);
}
function segna() { D.ordine.forEach((k, i) => { const v = visti.has(k), c = k === zona; segni[k].classList.toggle('visto', v); for (const b of [$('filo').children[i], $('elenco').querySelector('ol').children[i].firstElementChild]) { b.classList.toggle('visto', v); c ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); } }); }
function vai(k, subito) {
  if (!D.nodi[k]) k = null; zona = stato.zona = k; $('cenno').hidden = true; taci();
  if (!larga()) apri(null);
  if (k) { visti.add(k); mem.set('visti', [...visti]); scheda(); } else { $('foglio').hidden = true; segniNota.forEach(b => b.remove()); segniNota = []; }
  if (tre) { const z = k ? S.zone[k] : S.insieme; inquadra(z.guarda || z.p, z.da, subito); } segna(); sottofondo();
  try { history.replaceState(null, '', k ? '#' + k : '#'); } catch {}
  return k ? parla(`${D.base || ''}audio/${lang}/${k}.mp3`, tx(k).titolo + '. ' + tx(k).testo) : Promise.resolve();
}
const salta = d => { fineVisita(); const n = D.ordine.length, i = D.ordine.indexOf(zona); vai(D.ordine[zona ? (i + d + n) % n : d > 0 ? 0 : n - 1]); };
$('prima').onclick = () => salta(-1); $('dopo').onclick = () => salta(1); $('casa').onclick = $('chiudi').onclick = () => { fineVisita(); vai(null); };
$('su').onclick = () => { fineVisita(); nota >= 0 ? mostraNota(-1, false) : vai(padre[zona]); };
$('voce').onclick = () => { sblocca(); suono = !suono; $('voce').setAttribute('aria-pressed', suono); sottofondo(); if (!suono) { taci(); } else if (zona) parla(`${D.base || ''}audio/${lang}/${zona}.mp3`, tx(zona).titolo + '. ' + tx(zona).testo); };
$('pieno').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : $('sala').requestFullscreen(); } catch {} }; if (!document.fullscreenEnabled) $('pieno').hidden = true;
$('foto').onclick = () => { const t = tx(zona), l = $('lente'); l.hidden = false; l.children[0].src = (D.base || '') + D.nodi[zona].img; l.children[0].alt = ''; l.children[1].textContent = t.alt; l.children[2].textContent = u('chiudi'); l.children[2].onclick = () => { l.hidden = true; $('foto').focus(); }; l.children[2].focus(); };

/* ---------- visita guidata ---------- */
const aspetta = ms => new Promise(r => setTimeout(r, ms));
function fineVisita() { if (!visita) return; visita = 0; giro++; taci(); pulsanteVisita(); }
function pulsanteVisita() { $('visita').innerHTML = ico(visita ? 'ferma' : 'visita') + '<span></span>'; $('visita').lastElementChild.textContent = u(visita ? 'ferma' : 'visita'); $('visita').setAttribute('aria-label', u(visita ? 'ferma' : 'visita')); }
$('visita').onclick = async () => {
  sblocca(); if (visita) return fineVisita(); visita = 1; const g = ++giro; suono = true; $('voce').setAttribute('aria-pressed', true); pulsanteVisita(); let i = Math.max(0, D.ordine.indexOf(zona));
  for (; i < D.ordine.length && g === giro; i++) { const k = D.ordine[i]; await Promise.all([vai(k), aspetta(3500)]); for (let n = 0; n < tx(k).note.length && g === giro; n++) await Promise.all([mostraNota(n, true), aspetta(2500)]); if (g === giro) await aspetta(600); }
  if (g === giro) { fineVisita(); vai(null); }
};

/* ---------- pannelli ---------- */
const pann = { grafica: 'effetti', indice: 'elenco', tacc: 'taccuino', esp: 'banco' };
function apri(b) { for (const k in pann) if ($(k)) { const s = k === b && $(pann[k]).hidden; $(pann[k]).hidden = !s; $(k).setAttribute('aria-expanded', s); $(k).setAttribute('aria-pressed', s); if (s && k !== 'indice' && k !== 'grafica') { if (!larga()) $('foglio').hidden = true; if (k === 'esp') { fineVisita(); const z = D.esperimento.zona; if (z && zona !== z && larga()) vai(z); else if (z && tre) { const q = S.zone[z]; inquadra(q.guarda || q.p, q.da); } } } } if (!b && zona) $('foglio').hidden = false; }
for (const k in pann) if ($(k)) $(k).onclick = () => { const era = !$(pann[k]).hidden; apri(k); if (era && zona) $('foglio').hidden = false; };
function banco() {
  const E = D.esperimento, b = $('banco'); b.replaceChildren(); const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; b.append(e); return e; };
  el('h2', L(E.titolo)); el('p', L(E.intro)); const usc = document.createElement('div'); usc.className = 'uscite'; usc.setAttribute('aria-live', 'polite'); const no = document.createElement('p');
  const calc = () => { const r = E.calcola(stato.v, lang); usc.replaceChildren(...r.uscite.map(([n, v]) => { const d = document.createElement('div'), q = document.createElement('b'), s = document.createElement('span'); q.textContent = v; s.textContent = n; d.append(q, s); return d; })); no.textContent = r.nota; sottofondo(); };
  for (const c of E.comandi) { const l = el('label', null, 'cmd'), d = document.createElement('div'), n = document.createElement('span'), o = document.createElement('output'), i = document.createElement('input'); n.textContent = L(c.nome); Object.assign(i, { type: 'range', min: c.min, max: c.max, step: c.passo, value: stato.v[c.id], id: 'c-' + c.id }); const w = () => { o.textContent = stato.v[c.id].toLocaleString(lang) + ' ' + L(c.unita); }; i.oninput = () => { stato.v[c.id] = +i.value; stato.tocco = 1; w(); calc(); }; d.append(n, o); l.append(d, i); w(); }
  b.append(usc, no); calc();
}
function taccuino() {
  const M = D.mistero, b = $('taccuino'); if (!M) return; b.replaceChildren(); const el = (t, x, c, dove = b) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; dove.append(e); return e; };
  el('h2', L(M.titolo)); el('p', L(M.intro)); const o = D.ordine.filter(k => presi.has(k)); if (!o.length) el('p', u('vuoto')); else { const l = el('ol', null, 'tacc'); for (const k of o) el('li', tx(k).indizio, '', l); }
  const m = Math.max(0, M.soglia - presi.size); el('h3', u('risolvi')); if (m && !stato.risolto) { el('p', u('mancano')(m)); return; }
  el('p', L(M.domanda)); const es = document.createElement('p'); es.setAttribute('aria-live', 'polite');
  M.opzioni.forEach(q => { const s = el('button', L(q.t), 'sc' + (stato.risolto && q.ok ? ' si' : '')); s.onclick = () => { s.classList.add(q.ok ? 'si' : 'no'); es.textContent = L(q.r); if (q.ok) { stato.risolto = true; mem.set('risolto', '1'); vaiEsp.hidden = false; } }; });
  b.append(es); if (stato.risolto) es.textContent = L(M.opzioni.find(q => q.ok).r); const vaiEsp = el('button', L(M.poi), 'pieno'); vaiEsp.hidden = !stato.risolto; vaiEsp.onclick = () => apri('esp');
}

const TEC = [['ao', 'ambient occlusion', { it: 'occlusione ambientale', en: 'soft contact shade', fr: 'occlusion ambiante' }], ['dof', 'depth of field', { it: 'profondità di campo', en: 'miniature blur', fr: 'profondeur de champ' }], ['bloom', 'bloom', { it: 'alone delle luci', en: 'glow around lights', fr: 'halo des lumières' }], ['riflesso', 'planar reflection', { it: 'riflesso planare', en: 'mirror on water and floor', fr: 'reflet plan' }], ['dettaglio', 'procedural noise', { it: 'rilievo di roccia, erba, muri', en: 'relief on rock, grass, walls', fr: 'relief des roches et des murs' }], ['vento', 'procedural wind', { it: 'vento procedurale', en: 'moving trees', fr: 'vent procédural' }], ['nebbia', 'particles', { it: 'nebbia, vapore e fumo', en: 'mist, spray and smoke', fr: 'brume, vapeur et fumée' }], ['fasci', 'volumetric light', { it: "luce nell'aria", en: 'light in the air', fr: "lumière dans l'air" }], ['colore', 'color grade', { it: 'ritocco del colore', en: 'colour finish', fr: 'étalonnage' }], ['vignetta', 'vignette', { it: 'bordi più scuri', en: 'darker edges', fr: 'bords assombris' }]];
function pannGrafica() {
  const b = $('effetti'); if (!tre) return; b.replaceChildren(); const el = (t, x, c, d = b) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; d.append(e); return e; }; el('h2', u('grafica'));
  const l = el('label', null, 'cmd'), d = el('div', null, '', l), o = (el('span', u('ora'), '', d), el('output', '', '', d)), i = el('input', null, '', l), w = () => { const m = Math.round(resa.ora * 60); o.textContent = `${m / 60 | 0}:${String(m % 60).padStart(2, '0')}`; }; Object.assign(i, { type: 'range', min: 0, max: 23.75, step: .25, value: resa.ora, id: 'c-ora' }); i.oninput = () => { resa.mettiOra(+i.value); w(); }; w();
  const due = el('div', null, 'due'); for (const [k, v] of [['tutte', true], ['nessuna', false]]) { el('button', u(k), 'sc', due).onclick = () => { for (const q in resa.fx) resa.fx[q] = v; pannGrafica(); }; }
  for (const [k, n, t] of TEC) { const q = el('button', null, 'leva'); q.setAttribute('role', 'switch'); q.setAttribute('aria-checked', resa.fx[k]); el('i', null, '', q); const s = el('span', null, '', q); el('b', n, '', s); el('small', L(t), '', s); q.onclick = () => { resa.fx[k] = !resa.fx[k]; q.setAttribute('aria-checked', resa.fx[k]); }; }
}

/* ---------- lingua ---------- */
function traduci() {
  document.documentElement.lang = lang; document.title = L(D.titolo); $('sala').querySelector('h1').textContent = L(D.titolo); $('sala').querySelector('header p').textContent = L(D.sotto); $('sala').querySelector('header p').hidden = !D.sotto;
  tela.setAttribute('aria-label', L(D.titolo) + '. ' + u('cenno')); $('lingua').value = lang; $('lingua').setAttribute('aria-label', u('lingua')); if (tre) $('cenno').textContent = u('cenno');
  for (const k of ['indice', 'voce', 'casa', 'pieno', 'prima', 'dopo', 'chiudi', 'esp', 'tacc', 'grafica']) if ($(k)) { $(k).title = u(k); $(k).setAttribute('aria-label', u(k)); }
  $('elenco').firstElementChild.textContent = u('indice'); if (D.base || D.libro) { let l = $('elenco').querySelector('.rimandi'); if (!l) { l = document.createElement('p'); l.className = 'rimandi'; $('elenco').append(l); } l.replaceChildren(...[...(D.base ? [[u('esplora'), D.base + 'index.html']] : []), [u('libro'), '../../../laboratori/#diorami']].map(([t, h]) => { const a = document.createElement('a'); a.textContent = t; a.href = h; a.target = '_top'; return a; })); } const ol = $('elenco').querySelector('ol'); ol.replaceChildren(); $('filo').replaceChildren();
  D.ordine.forEach(k => { const t = tx(k).titolo, li = document.createElement('li'), b = document.createElement('button'); let liv = 0, q = k; while (padre[q]) { q = padre[q]; liv++; } b.innerHTML = '<i></i>'; b.append(t); b.style.paddingLeft = 8 + liv * 15 + 'px'; b.onclick = () => { fineVisita(); apri(null); vai(k); }; li.append(b); ol.append(li); const f = document.createElement('button'); f.title = t; f.setAttribute('aria-label', t); f.onclick = () => { fineVisita(); vai(k); }; $('filo').append(f); segni[k].lastElementChild.textContent = t; segni[k].larg = 0; segni[k].setAttribute('aria-label', t); });
  pulsanteVisita(); pannGrafica(); banco(); taccuino(); segna(); if (zona) { const nn = nota; scheda(); if (nn >= 0) mostraNota(nn); }
}
$('lingua').onchange = e => { fineVisita(); taci(); lang = e.target.value; mem.set('lingua', lang); traduci(); };

/* ---------- tastiera, dimensioni, ciclo ---------- */
addEventListener('keydown', e => {
  if (/INPUT|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return; const k = e.key.toLowerCase();
  if (k === 'n') salta(1); else if (k === 'p') salta(-1);
  else if (k === 'escape') { fineVisita(); if (!$('lente').hidden) $('lente').hidden = true; else if (Object.values(pann).some(p => $(p) && !$(p).hidden)) apri(null); else if (nota >= 0) mostraNota(-1, false); else vai(zona && padre[zona] || null); }
  else if (tre && e.target === tela && /^arrow|^[+-]$/.test(k)) { e.preventDefault(); ferma(); const s = new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)); if (k === 'arrowleft') s.theta -= .12; if (k === 'arrowright') s.theta += .12; if (k === 'arrowup') s.phi = Math.max(.15, s.phi - .08); if (k === 'arrowdown') s.phi = Math.min(1.75, s.phi + .08); if (k === '+') s.radius *= .88; if (k === '-') s.radius *= 1.13; cam.position.setFromSpherical(s).add(ctl.target); }
});
addEventListener('hashchange', () => { const k = location.hash.slice(1); if (k !== (zona || '')) vai(D.nodi[k] ? k : null); });
function misura() { if (!tre) return; resa.misura(); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); const z = zona ? S.zone[zona] : S.insieme; inquadra(z.guarda || z.p, z.da, true); }
addEventListener('resize', misura); traduci(); misura(); const h0 = location.hash.slice(1); vai(D.nodi[h0] ? h0 : null, true); if (!zona) { $('cenno').hidden = false; if (tre && !fermo) { const q = S.insieme; cam.position.set(...q.p).add(P.V(q.da[0] * -.9, q.da[1] * .25, q.da[2] * .62)); inquadra(q.p, q.da); volo.d = 5; volo.alto = 0; } }
if (tre) {
  let prima = performance.now(), lento = 0, fatti = 0; const lampada = new T.PointLight('#fff0dc', 0, 22, 1.6); scena.add(lampada);
  const ciclo = ora => {
    requestAnimationFrame(ciclo); if (document.hidden) { prima = ora; return; } const dt = Math.min(.05, (ora - prima) / 1000), vero = ora - prima; prima = ora; stato.t += dt; avanti(dt);
    cam.setViewOffset(innerWidth, innerHeight, sposta.x, sposta.y, innerWidth, innerHeight); S.passo(dt, stato);
    if (zona) { const z = S.zone[zona]; lampada.position.lerp(P.V(...(z.guarda || z.p)).add(P.V(...z.da).normalize().multiplyScalar(z.lampada || 6)), .1); lampada.intensity += ((z.forza ?? D.lampada) - lampada.intensity) * .06; } else lampada.intensity *= .92;
    resa.disegna(dt, cam.position.distanceTo(ctl.target)); etichette(dt);
    fatti++; if (fatti > 8 && !window.__fissa) { lento = vero > 34 ? lento + Math.min(vero, 400) / 1000 : Math.max(0, lento - vero / 1000); if (lento > 1.5) { lento = 0; fatti = 0; resa.alleggerisci(); pannGrafica(); } }
  };
  requestAnimationFrame(ciclo); window.__d = { vai, stato, cam, ctl, S, R, resa };
}
await passo(100); $('attesa').style.opacity = 0; setTimeout(() => $('attesa').remove(), 700);
})();
