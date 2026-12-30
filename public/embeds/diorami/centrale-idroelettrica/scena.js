/* ---- Diorama: impaginazione, luci, esperimento. Testi, foto e voci stanno nella cartella dell'esplorazione. ---- */
{
  const E = window.ESPLORAZIONE, n = E.nodi;
  const dentro = { presa: "diga", sfioratore: "diga", turbina: "sala", alternatore: "sala", getto: "turbina", pala: "getto", acciaio: "pala", avvolgimento: "alternatore", rame: "avvolgimento", elettroni: "rame", trasformatore: "stazione", linee: "stazione" };
  for (const k in dentro) { n[k].in = dentro[k]; }
  for (const k of ["presa", "sfioratore", "turbina", "alternatore", "trasformatore"]) n[k].minore = true;
  for (const k of ["diga", "presa", "sfioratore", "condotte", "getto", "pala", "scarico"]) n[k].suono = "acqua";
  for (const k of ["sala", "alternatore", "stazione", "trasformatore", "linee"]) n[k].suono = "ronzio";
  window.DIORAMA = { base: "../../esplorazioni/centrale-idroelettrica/",
    id: "centrale-idroelettrica", nodi: n, testi: window.ESPLORAZIONE_TESTI,
    titolo: { it: "La centrale idroelettrica", en: "The hydroelectric power station", fr: "La centrale hydroélectrique" },
    sotto: { it: "Dal lago in quota agli elettroni nel rame", en: "From the mountain lake to the electrons in the copper", fr: "Du lac de montagne aux électrons dans le cuivre" },
    ordine: ["centrale", "diga", "presa", "sfioratore", "condotte", "sala", "turbina", "getto", "pala", "acciaio", "alternatore", "avvolgimento", "rame", "elettroni", "stazione", "trasformatore", "linee", "scarico"],
    catena: { fasi: { it: E.catena.fasi, en: window.ESPLORAZIONE_TESTI.en.catena.fasi, fr: window.ESPLORAZIONE_TESTI.fr.catena.fasi } },
    ora: 16.9, lampada: 5, grade: { luci: [1.06, 1, .92], ombre: [.86, .98, 1.14] },
    esperimento: {
      zona: "sala",
      titolo: { it: "Quanta elettricità produce?", en: "How much electricity does it make?", fr: "Combien d'électricité produit-elle ?" },
      intro: { it: "Apri la paratoia e cambia il salto, cioè il dislivello tra lago e turbina. Il modello risponde.", en: "Open the gate and change the head, the height between the lake and the turbine. The model responds.", fr: "Ouvre la vanne et change la chute, la hauteur entre le lac et la turbine. Le modèle réagit." },
      comandi: [
        { id: "Q", nome: { it: "Portata d'acqua", en: "Water flow", fr: "Débit d'eau" }, min: 0, max: 6, passo: .5, val: 3, unita: "m³/s" },
        { id: "H", nome: { it: "Salto", en: "Head", fr: "Hauteur de chute" }, min: 200, max: 800, passo: 50, val: 500, unita: "m" }
      ],
      calcola({ Q, H }, l) {
        const f = (x, d = 1) => x.toLocaleString(l, { maximumFractionDigits: d }), P = 9.81 * Q * H * .85 / 1000, v = Q ? Math.sqrt(2 * 9.81 * H) * .97 : 0;
        const t = { it: ["Potenza elettrica", "Velocità del getto", "Asciugacapelli da 2 kW accesi insieme", "Giri dell'alternatore"], en: ["Electrical power", "Jet speed", "2 kW hairdryers running at once", "Alternator speed"], fr: ["Puissance électrique", "Vitesse du jet", "Sèche-cheveux de 2 kW allumés ensemble", "Vitesse de l'alternateur"] }[l];
        const no = Q ? { it: "Il doppio dell'acqua dà il doppio della potenza, e lo stesso vale per il salto. I giri invece restano fissi: la rete lavora a 50 Hz e l'alternatore deve seguirla. Calcolo: P = 9,81 × portata × salto × rendimento (0,85). Il risultato è in kW: dividi per 1000 per avere i MW.", en: "Twice the water gives twice the power, and the same goes for the head. The speed stays fixed: the grid runs at 50 Hz and the alternator must keep pace. Calculation: P = 9.81 × flow × head × efficiency (0.85). The result is in kW: divide by 1,000 to get MW.", fr: "Deux fois plus d'eau donne deux fois plus de puissance, et c'est pareil pour la chute. La vitesse, elle, reste fixe : le réseau fonctionne à 50 Hz et l'alternateur doit le suivre. Calcul : P = 9,81 × débit × chute × rendement (0,85). Le résultat est en kW : divise par 1 000 pour avoir des MW." }
          : { it: "Paratoia chiusa: niente acqua, niente movimento, niente corrente. L'energia resta nel lago, come energia potenziale.", en: "Gate closed: no water, no movement, no current. The energy stays in the lake as potential energy.", fr: "Vanne fermée : pas d'eau, pas de mouvement, pas de courant. L'énergie reste dans le lac, sous forme d'énergie potentielle." };
        return { uscite: [[t[0], f(P) + " MW"], [t[1], f(v, 0) + " m/s"], [t[2], f(Math.round(P * 500 / 10) * 10, 0)], [t[3], (Q ? "500" : "0") + (l === "en" ? " rpm" : l === "fr" ? " tr/min" : " giri/min")]], nota: no[l] };
      }
    }
  };
}
/* Modello della centrale: montagna in sezione, sala macchine aperta, sei nicchie con gli ingrandimenti. */
window.SCENA = (scena, stato, P, resa) => {
  const { T, V, lerp, lim, ss, caso, semina, rum, mat, acciaio, luce, posa, box, cil, sfera, tubo, asta, gruppo, nastro, flusso, prov, specchio, nebbia, fascio, tegole } = P; const { luci, mobile } = resa;
  semina(11);
  const LL = 46, PP = 28, FONDO = -13.5, AC = 10.2;
  const fiume = new T.CatmullRomCurve3([V(-7.4, 0, -2), V(-3, 0, -2.4), V(3, 0, -2.6), V(9, 0, -2.2), V(13.5, 0, 1.6), V(16.5, 0, 6), V(23, 0, 8.4)]);
  const pf = fiume.getSpacedPoints(80);
  const dFiume = (x, z) => { let d = 99; for (const p of pf) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); return d; };
  const piazzole = [[5.6, 5.2, 5.8, 4, .3], [17, -7.2, 4.6, 3.2, .7]]; // x, z, mezza larghezza, mezza profondità, quota
  const h = (x, z) => {
    const dz = z + 2, monte = 6.4 + (dz < 0 ? ss(3.6, 9, -dz) * 9 : ss(4.4, 7.4, dz) * 4.7) + (dz < 0 ? ss(4, 11, -dz) * ((1 - Math.abs(rum(x * .24, z * .24))) * 4.6 - 2.4 + (1 - Math.abs(rum(x * .6 + 4, z * .6))) * 1.5) : 0);
    const fianco = ss(7, -9, x), valle = fianco * fianco * 3.6 + (dz < 0 ? ss(2.2, 10, -dz) * (3 + fianco * 11) : ss(2, 7.5, dz) * fianco * 7.4) + ss(8, 20, x) * ss(9, 13, -z) * 2.4;
    let y = lerp(valle, monte, ss(-7.4, -9.4, x)) + rum(x * .55, z * .55) * .45 + rum(x * 1.3, z * 1.3) * .18;
    if (x > -8) y -= .8 * (1 - ss(.7, 2, dFiume(x, z)));
    for (const [a, b, l, p, q] of piazzole) y = lerp(q, y, ss(0, 1.8, Math.max(Math.abs(x - a) - l, Math.abs(z - b) - p)));
    return y;
  };
  const solidi = [];
  const NX = mobile ? 150 : 250, NZ = mobile ? 90 : 155, terra = P.terreno(h, LL, PP, NX, NZ, (x, y, z, n) => x > -8 && dFiume(x, z) < 1.5 ? '#8d836f' : y > 12.4 ? '#7d7a5c' : x < -9 && y < AC + .35 ? '#8f8064' : '#587a34', { a: '#5f574d', b: '#a3957f', neve: 13.6 });
  scena.add(terra); solidi.push(P.sagoma(h, LL, PP));

  /* nicchie: due scale che scendono dalla sala macchine */
  const N = { getto: [.4, -3.7], pala: [-6.4, -6.4], acciaio: [-13.2, -9.6], avvolgimento: [7.8, -3.7], rame: [14.2, -6.4], elettroni: [19.3, -9.9] };
  const mis = { elettroni: [6, 5] };
  const nic = Object.entries(N).map(([k, [x, y]]) => ({ x, y, w: (mis[k] || [5.8, 5])[0], h: (mis[k] || [5.8, 4.8])[1], colore: k === 'elettroni' ? '#0a2f5c' : '#5f7690' }));
  const roccia = P.strati('#75614d', '#b5a083', '#ddcdb0', FONDO);
  const bl = P.blocco(h, LL, PP, FONDO, nic, roccia, '#6f8499', NX, NZ); scena.add(bl); solidi.push(bl);
  /* linee di proiezione disegnate sul taglio */
  const F = PP / 2 + .06, filo = luce('#ffc02e', 3.2), giu = (a, b) => { const o = tubo(new T.CatmullRomCurve3([V(...a, F), V(...b, F)]), .055, filo, scena, 2, 6); o.castShadow = false; };
  for (const [a, b] of [['getto', 'pala'], ['pala', 'acciaio'], ['avvolgimento', 'rame'], ['rame', 'elettroni']]) { const s = Math.sign(N[b][0] - N[a][0]), A = N[a], B = N[b], w = (mis[b] || [5.8])[0]; giu([A[0] + s * 2.9, A[1] - .6], [B[0] - s * w / 2, B[1] + 1.9]); }
  giu([2.6, .1], [1.2, -1.3]); giu([7.2, .1], [7.4, -1.3]);
  /* cornici */
  for (const n of nic) { const s = [[n.w + .24, .12, 0, n.h / 2 + .06], [n.w + .24, .12, 0, -n.h / 2 - .06], [.12, n.h, n.w / 2 + .06, 0], [.12, n.h, -n.w / 2 - .06, 0]]; for (const [w, k, x, y] of s) box(w, k, .16, acciaio('#c9d3da', { roughness: .35 }), n.x + x, n.y + y, PP / 2 + .03, scena); box(n.w - .8, .06, .12, luce('#fff2da', 4), n.x, n.y + n.h / 2 - .1, PP / 2 - .5, scena).castShadow = false; if (!mobile) { const l = new T.PointLight('#fff0dc', 5, 7, 1.7); l.position.set(n.x - .6, n.y + 1.6, PP / 2 + .5); scena.add(l); } }

  /* basamento scuro su un pavimento lucido con la griglia del disegno tecnico */
  box(LL + 1.4, .7, PP + 1.4, mat('#0d1420', { roughness: .35, metalness: .4 }), 0, FONDO - .35, 0, scena); box(LL + 1.5, .06, PP + 1.5, luce('#4aa8ff', 3), 0, FONDO - .5, 0, scena).castShadow = false; specchio(new T.CircleGeometry(95, 64), scena, { y: FONDO - .7, fondo: '#0a1626', onda: 0, griglia: .5, raggio: 95, forza: 1.5 });

  /* lago */
  const acqua = new T.MeshStandardMaterial({ color: '#0f5a70', roughness: .12, metalness: .15, transparent: true, opacity: .93 });
  const lago = posa(new T.BoxGeometry(14.2, 3.85, 13.4), acqua, -15.86, AC - 1.98, -3, scena); lago.castShadow = false; const pelo = specchio(new T.PlaneGeometry(14.2, 13.4), scena, { y: AC, fondo: '#0a4a5c', onda: .012 }); pelo.position.x = -15.86; pelo.position.z = -3;

  /* diga ad arco */
  const beton = mat('#d3d0c6', { roughness: .9 }), beton2 = mat('#b9b5a9', { roughness: .9 }), diga = gruppo(scena), R0 = 11, cx = -19.2, cz = -2.2;
  const arco = (r1, r2, y0, y1, a, m) => { const s = new T.Shape(); s.absarc(0, 0, r2, -a, a, false); s.absarc(0, 0, r1, a, -a, true); const g = new T.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 30 }); g.rotateX(-Math.PI / 2); return posa(g, m, cx, y0, cz, diga); };
  for (let i = 0; i < 6; i++) arco(R0 - .35, R0 + 1.5 - i * .24, 2 + i * 1.45, 2 + (i + 1) * 1.45, .56 + i * .024, i % 2 ? beton : beton2);
  arco(R0 - .5, R0 + .55, 10.7, 10.9, .72, beton); arco(R0 - .5, R0 - .42, 10.9, 11.35, .72, beton2); arco(R0 + .47, R0 + .55, 10.9, 11.35, .72, beton2);
  /* scarico di superficie: tre luci e scivolo */
  const sf = [-6.9, -5.2]; for (let i = 0; i < 4; i++) box(1.3, 1.6, .16, beton, -8.35, 10.7, -6.2 + i * .75, scena);
  const cad = new T.CatmullRomCurve3([V(-8.9, 10.35, -5.1), V(-7.6, 10.1, -5), V(-6.8, 8, -4.7), V(-6.1, 5, -4), V(-5.2, 3.4, -3.1)]), cascata = nastro(cad, t => 2 - t * .5, null, scena, '#4a98ac', -.42); const spr = flusso(cad, 90, .07, mat('#ffffff', { roughness: .5 }), scena, u => .5 + u * 1.3);
  /* opera di presa */
  const pr = gruppo(scena, -10.2, 0, 2.5); box(1.9, 7, 1.8, beton, 0, 8.6, 0, pr); box(2.3, .25, 2.2, beton2, 0, 12.2, 0, pr); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(.14, 1.7, .14, acciaio('#7a868e'), a * .8, 13.1, b * .7, pr); box(2, .18, 1.8, '#c4502e', 0, 14, 0, pr);
  const parat = box(.16, 1.7, 1.3, mat('#c4502e', { metalness: .4, roughness: .5 }), -1.06, 11.3, 0, pr); for (const s of [-.4, .4]) box(.07, 2.4, .07, acciaio(), -1.05, 13, s, pr);
  for (let i = 0; i < 8; i++) cil(.045, .045, 3, acciaio('#5d6a72'), -1.2, 9.4, -.7 + i * .2, pr, 6); for (let i = 0; i < 4; i++) { const l = cil(.09, .12, 1.8, '#6e4f33', -1.75 - i * .22, 10.25, -.5 + i * .3, pr, 7, 'z'); l.rotation.y = i * .7; }
  box(2.2, .14, .8, beton2, -9.1, 11, 2.3, scena);

  /* condotte: tre tubi, il primo trasparente */
  const con = [], xs = [-9, -7.6, -5.6, -3.6, -1.6, .2, 1.4]; const mAc = mat('#e4e9ec', { metalness: .35, roughness: .4 });
  for (let i = 0; i < 3; i++) { const z = 3 + i * .95, pt = xs.map((x, k) => V(x, k === 0 ? 8 : Math.max(k > 5 ? .95 : 1, h(x, z) + .62), z + (k > 4 ? .15 * i : 0))); con.push(new T.CatmullRomCurve3(pt)); if (i < 2) tubo(con[i], .34, mAc, scena, 60, 14); }
  const vetro = new T.MeshPhysicalMaterial({ color: '#bfe6f5', transparent: true, opacity: .42, roughness: .05, depthWrite: false }); const tv = tubo(con[2], .36, vetro, scena, 60, 16); tv.castShadow = false;
  const corr = flusso(con[2], 150, .1, mat('#2ea6d9', { roughness: .2, emissive: '#1288c4', emissiveIntensity: 1.2 }), scena, .3);
  for (const u of [.12, .28, .44, .6, .76]) { const p = con[1].getPointAt(u), an = con[1].getTangentAt(u), y = h(p.x, p.z); const b = box(.75, 1.1 + p.y - y, 3.1, beton, p.x, y - .4 + (p.y - y) / 2, p.z, scena); b.rotation.z = Math.atan2(an.y, Math.abs(an.x)) * .5; }

  /* sala macchine aperta sul davanti */
  const sa = gruppo(scena, 5.6, .3, 5.2), muro = mat('#dccfb4'), W = 9.6, D = 6; box(W + 1, .3, D + 1, beton2, 0, .05, 0, sa); box(W, .06, D, mat('#c9d2d6', { roughness: .35 }), 0, .23, 0, sa);
  box(W, 3.3, .25, muro, 0, 1.8, -D / 2, sa); box(.25, 3.3, D, muro, W / 2, 1.8, 0, sa); box(.25, 1.9, D, muro, -W / 2, 2.5, 0, sa); box(.25, .7, 1.4, muro, -W / 2, .55, 2.3, sa);
  for (let i = 0; i < 5; i++) { box(1, 1.5, .1, mat('#9fd0e6', { roughness: .1, metalness: .3 }), -3.7 + i * 1.85, 2.2, -D / 2 + .14, sa); box(.12, 3.3, .2, '#d6cbb2', -4.6 + i * 1.85, 1.8, -D / 2 + .2, sa); }
  const tetto = gruppo(sa, 0, 3.5, 0); for (const s of [-1, 1]) { const f = box(W + .7, .16, 3.55, tegole('#a3492b', 1), 0, .62, s * 1.6, tetto); f.rotation.x = s * .38; f.material.mondo.value = f.matrixWorld; } const tim = new T.Shape(); tim.moveTo(-3, 0); tim.lineTo(3, 0); tim.lineTo(0, 1.2); for (const s of [-1, 1]) { const g = new T.ExtrudeGeometry(tim, { depth: .2, bevelEnabled: false }); g.rotateY(Math.PI / 2); posa(g, muro, s * W / 2 - .1, 0, 0, tetto); }
  box(.3, .3, D - .4, mat('#ffd23f'), 1.6, 3.25, 0, sa); box(.7, .4, .7, mat('#ffd23f'), 1.6, 3, -.8, sa); cil(.02, .02, .9, acciaio(), 1.6, 2.5, -.8, sa, 6);
  const ruote = [], rotori = []; for (const [z, s] of [[1.15, 1], [-1.6, .72]]) {
    const u = gruppo(sa, 0, .3, z); u.scale.setScalar(s); cil(.12, .12, 6.4, acciaio('#dfe6ea'), .2, 1.45, 0, u, 16, 'x');
    const w = P.pelton(1.1, 18, u); w.rotation.y = Math.PI / 2; const giro = gruppo(u, -2.4, 1.45, 0); giro.add(w); ruote.push(giro);
    const ca = new T.CylinderGeometry(1.42, 1.42, 1.1, 40, 1, true, Math.PI * .82, Math.PI * .98); ca.rotateZ(Math.PI / 2); posa(ca, new T.MeshStandardMaterial({ color: '#3f8f6a', roughness: .5, metalness: .2, side: T.DoubleSide }), -2.4, 1.45, 0, u);
    box(1.3, .5, 2.8, '#7b8790', -2.4, .2, 0, u); const ug = posa(new T.CylinderGeometry(.09, .3, 1.2, 20), acciaio('#aab6be'), -2.4, .42, 1.5, u); ug.rotation.x = -Math.PI / 2; const al = P.alternatore(1.35, 1.9, u, 1.5, 1.45, 0); rotori.push(al.rotore); box(2.4, .5, 2.2, '#7b8790', 1.5, .1, 0, u); for (const x of [-1, 3.1]) box(.4, 1.5, .7, '#5e6b74', x, .7, 0, u);
  }
  tubo([V(.9, .95, 5.1), V(1.8, .9, 5.9), V(2.6, .8, 8), V(3.2, .75, 8.2), V(3.2, .75, 7.9)], .24, mAc, scena, 30, 12);
  box(1.5, 1.5, .5, '#46708d', 3.8, 1, -2.5, sa); for (let i = 0; i < 3; i++) cil(.13, .13, .06, '#ffffff', 3.4 + i * .4, 1.4, -2.22, sa, 16, 'z');

  /* scarico e fiume */
  for (let i = 0; i < 3; i++) { box(.5, 1.2, .3, beton, 10.75, .1, 2.8 + i * 1.3 - .65, scena); box(.5, .3, 1.3, beton, 10.75, .7, 2.8 + i * 1.3, scena); box(.1, .9, 1, '#173142', 10.6, .1, 2.8 + i * 1.3, scena); } box(.5, 1.2, .3, beton, 10.75, .1, 6.05, scena);
  const can = new T.CatmullRomCurve3([V(10.7, .06, 4.1), V(12.4, .02, 4.2), V(14.2, -.1, 4.6), V(16.2, -.2, 5.7)]), scar = nastro(can, t => 3.4 - t * 1.6, null, scena, '#1f7488', .12);
  const riv = nastro(fiume, t => t < .62 ? 1.1 : 2.3, (x, z) => h(x, z) + .42, scena, '#1f6f80', .16);

  /* stazione elettrica */
  box(9, .12, 6.2, '#cfcabd', 17, .76, -7.2, scena); const tr = [P.trasformatore(scena, 14.6, .8, -6.4, 1), P.trasformatore(scena, 14.6, .8, -9.2, .8)];
  const tra = [P.traliccio(scena, 19.2, .7, -7.6, 6.4, .35), P.traliccio(scena, 10.5, h(10.5, -11.4), -11.4, 6, .2), P.traliccio(scena, 1.5, h(1.5, -12.3), -12.3, 5.4, .1)];
  for (let k = 0; k < 3; k++) P.cavo(tr[0].cime[k], tra[0].attacchi[k], scena, .3); const linee = []; for (let k = 0; k < 4; k++) { linee.push(P.cavo(tra[0].attacchi[k], tra[1].attacchi[k], scena, .9).curva); linee.push(P.cavo(tra[1].attacchi[k], tra[2].attacchi[k], scena, .8).curva); }
  const card = linee.map(c => flusso(c, 10, .06, luce('#ffd45a', 7), scena)); const rete = acciaio('#8d9aa3'); for (let i = 0; i <= 18; i++) { cil(.03, .03, .8, rete, 12.6 + i * .49, 1.2, -4.2, scena, 5); } box(8.9, .03, .03, rete, 17, 1.55, -4.2, scena); box(8.9, .03, .03, rete, 17, 1.2, -4.2, scena);
  const sali = P.cavo(V(10.2, 3.2, 3), V(14, 3.3, -6.1), scena, .5).curva;

  const finestra = new T.MeshStandardMaterial({ color: '#4a3a26', emissive: '#ffae52', roughness: .2 }); luci.push(l => { finestra.emissiveIntensity = .12 + l * 3.4; });
  /* boschi */
  const al = []; for (let i = 0; i < 9000 && al.length < (mobile ? 380 : 820); i++) { const x = (caso() - .5) * (LL - 1.6), z = (caso() - .5) * (PP - 1.4), y = h(x, z); if (y > 13.6 || dFiume(x, z) < 1.9 && x > -8 || (x < -8 && y < AC + .7) || (x > -10 && x < 1.5 && z > 1.4 && z < 6.8) || (x > -9 && x < -4.5 && z > -7 && z < 2) || piazzole.some(([a, b, l, p]) => Math.abs(x - a) < l + 1 && Math.abs(z - b) < p + 1) || (x > 10 && z > 2 && z < 6.6 && x < 15) || Math.hypot(x + 10.2, z - 2.5) < 4.4 || (x > 9 && x < 19 && z > 5.5 && z < 12) || (x > -10 && x < 2 && z > 6 && z < 9.5) || (z > 8.4 && x > -4 && x < 12) || (x < -9 && z > 4.2 && caso() > .3)) continue; if (rum(x * .22 + 9, z * .22) < -.25) continue; al.push({ x, y: y - .1, z, s: .5 + caso() * .55 }); } P.bosco(al, scena);
  for (const [x, z, g] of [[13, 10.6, .3], [15.8, 11.4, -.2], [18.4, 11, .5]]) P.casa(scena, x, h(x, z), z, 1.9, 1.4, 1.6, { giro: g, col: 2, muro: '#e9d3ad', fin: finestra });
  if (!mobile) { const er = []; for (let i = 0; i < 26000 && er.length < 11000; i++) { const x = (caso() - .5) * (LL - .4), z = (caso() - .5) * (PP - .3), y = h(x, z); if (y > 12.5 || dFiume(x, z) < 1.3 && x > -8 || (x < -8 && y < AC + .4) || Math.abs(h(x + .3, z) - y) + Math.abs(h(x, z + .3) - y) > .32 || piazzole.some(([a, b, l, p]) => Math.abs(x - a) < l && Math.abs(z - b) < p)) continue; er.push([x, y, z]); } P.prato(er, scena, ['#6f8f3a', '#5c7d33', '#8a9a48', '#4f7230']); }
  /* aria: vapore della cascata, foschia nella gola e sul lago, nuvole attorno alla cima */
  nebbia([...Array(26)].map(() => [-5.4 + caso() * 1.6, 2.6 + caso() * 1.4, -3.6 + caso() * 1.4, .9 + caso() * 1.3]), scena, { opac: .34, colore: '#eaf6ff', deriva: .1, sale: 2.4, vita: .28 });
  nebbia([...Array(20)].map(() => { const u = caso(), p = fiume.getPointAt(u); return [p.x, h(p.x, p.z) + 1 + caso() * .8, p.z + (caso() - .5) * 2, 3 + caso() * 3]; }), scena, { opac: .13, deriva: .9 }); nebbia([...Array(14)].map(() => [-22 + caso() * 12, AC + .5 + caso() * .5, -9 + caso() * 11, 3 + caso() * 3.4]), scena, { opac: .15, deriva: 1.2 });
  nebbia([...Array(26)].map(() => [-23 + caso() * 20, 13.5 + caso() * 3.4, -14 + caso() * 5, 4 + caso() * 5]), scena, { opac: .2, deriva: 1.8 }); nebbia([...Array(26)].map((_, i) => { const a = i / 26 * 6.28; return [Math.cos(a) * 30, FONDO + .7, Math.sin(a) * 21, 9 + caso() * 7]; }), scena, { opac: .1, deriva: 2.5 });
  /* luce nella sala macchine, lampioni */
  for (let i = 0; i < 4; i++) fascio(V(2.3 + i * 1.85, 3.1, 2.4), V(3.3 + i * 1.85, .4, 6), .3, .75, '#ffd9a0', scena, .22); const ls = new T.PointLight('#ffd9a6', 20, 13, 1.6); ls.position.set(6, 3.2, 7); scena.add(ls); luci.push(l => { ls.intensity = 10 + l * 34; });
  const bulbo = new T.MeshStandardMaterial({ color: '#fff', emissive: '#ffc06a' }); luci.push(l => { bulbo.emissiveIntensity = .1 + l * 9; }); for (const [x, z] of [[11.2, 7.6], [14.6, 9.6], [20, 9.8], [12.8, -4.4], [21, -4.4], [-.4, 8.6]]) { const y = h(x, z); cil(.03, .05, 1.5, '#2d3a40', x, y + .75, z, scena, 8); sfera(.1, bulbo, x, y + 1.55, z, scena, 10).castShadow = false; const f = fascio(V(x, y + 1.5, z), V(x, y, z), .06, .85, '#ffbe6e', scena, .3); luci.push(l => { f.material.uniforms.uF.value = .5 * l; }); }
  /* stormo sul lago */
  const ali = new T.BufferGeometry(); ali.setAttribute('position', new T.Float32BufferAttribute([0, 0, .12, 0, 0, -.12, -.5, .14, -.05, 0, 0, -.12, 0, 0, .12, .5, .14, -.05], 3)); ali.computeVertexNormals(); const stormo = new T.InstancedMesh(ali, new T.MeshStandardMaterial({ color: '#f4f4f0', side: T.DoubleSide }), 14); stormo.frustumCulled = false; scena.add(stormo); const vola = t => { for (let i = 0; i < 14; i++) { const a = t * .22 + i * .21 + Math.sin(i * 7) * .2, r = 6 + (i % 4) * .8; prov.position.set(-14 + Math.cos(a) * r, 15.4 + Math.sin(t * .5 + i) * .5 + (i % 3) * .4, -2 + Math.sin(a) * r * .8); prov.rotation.set(0, -a, 0); prov.scale.set(.75, .4 + Math.sin(t * 7 + i * 2) * 1.1, .75); prov.updateMatrix(); stormo.setMatrixAt(i, prov.matrix); } prov.rotation.set(0, 0, 0); prov.scale.setScalar(1); stormo.instanceMatrix.needsUpdate = true; };

  /* --- ingrandimenti --- */
  const Z = PP / 2 - 1.5;
  /* getto e pale */
  const g1 = gruppo(scena, N.getto[0] + .75, N.getto[1] + .35, Z - .2), rg = gruppo(g1); P.pelton(1.75, 20, rg); const uz = posa(new T.CylinderGeometry(.13, .42, 1.3, 24), acciaio('#aeb9c0'), -2.75, -1.5, 0, g1); uz.rotation.z = -Math.PI / 2; cil(.42, .42, .6, acciaio('#8b979f'), -3.4, -1.5, 0, g1, 24, 'x');
  const cg = new T.CatmullRomCurve3([V(-2.1, -1.5, 0), V(-1, -1.5, 0), V(.05, -1.5, 0)]), getto = flusso(cg, 130, .075, mat('#37b1e2', { roughness: .15, emissive: '#1580ab', emissiveIntensity: .5 }), g1, .13), sp = [-1, 1].map(s => flusso(new T.CatmullRomCurve3([V(0, -1.5, s * .1), V(.25, -1.6, s * .5), V(-.2, -1.8, s * .85), V(-.9, -2.2, s * 1)]), 60, .05, mat('#7fd3f0', { roughness: .15 }), g1, u => .1 + u * .5));
  /* pala singola */
  const g2 = gruppo(scena, N.pala[0] + .5, N.pala[1], Z - .1); g2.rotation.y = .95; const mp = new T.MeshStandardMaterial({ color: '#dfe7ec', metalness: .85, roughness: .22, side: T.DoubleSide });
  for (const s of [-1, 1]) { const g = new T.SphereGeometry(.98, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2); g.rotateZ(-Math.PI / 2); g.scale(.85, 1.35, .82); posa(g, mp, 0, 0, s * .79, g2); const o = new T.TorusGeometry(.98, .05, 8, 40); o.rotateY(Math.PI / 2); o.scale(1, 1.35, .82); posa(o, mp, 0, 0, s * .79, g2); } box(.12, 2.1, .06, acciaio('#ffffff'), -.05, 0, 0, g2); box(.5, .8, .9, acciaio('#9aa6ae'), .7, -1.6, 0, g2);
  const mg = mat('#37b1e2', { roughness: .15, emissive: '#1580ab', emissiveIntensity: .5 }), pg = flusso(new T.CatmullRomCurve3([V(-3.2, 0, 0), V(-1.6, 0, 0), V(-.15, 0, 0)]), 110, .09, mg, g2, .22), pv = [-1, 1].map(s => flusso(new T.CatmullRomCurve3([V(-.1, 0, s * .1), V(.55, 0, s * .4), V(.72, 0, s * .85), V(.4, 0, s * 1.3), V(-.3, 0, s * 1.52), V(-1.4, -.2, s * 1.75)]), 90, .065, mat('#7fd3f0', { roughness: .15 }), g2, u => .16 + u * .35));
  /* grani dell'acciaio: mosaico di celle */
  { const c = document.createElement('canvas'); c.width = c.height = 420; const x = c.getContext('2d'), im = x.createImageData(420, 420), S = [...Array(95)].map(() => [caso() * 420, caso() * 420, caso()]), tin = [[176, 192, 206], [140, 162, 184], [205, 214, 220], [112, 138, 166], [160, 170, 178], [90, 122, 158]];
    for (let j = 0; j < 420; j++) for (let i = 0; i < 420; i++) { let a = 1e9, b = 1e9, q; for (const s of S) { const d = (s[0] - i) ** 2 + (s[1] - j) ** 2; if (d < a) { b = a; a = d; q = s; } else if (d < b) b = d; } const e = Math.sqrt(b) - Math.sqrt(a) < 2.6, t = tin[q[2] * 6 | 0], w = 1 + Math.sin((i * Math.cos(q[2] * 9) + j * Math.sin(q[2] * 9)) * .55) * .035, k = (j * 420 + i) * 4; for (let n = 0; n < 3; n++) im.data[k + n] = e ? 38 + n * 7 : t[n] * w; im.data[k + 3] = 255; }
    x.putImageData(im, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const d = new T.CylinderGeometry(2.05, 2.05, .3, 64); d.rotateX(Math.PI / 2); d.rotateZ(Math.PI / 2); const o = posa(d, [acciaio('#8c99a3'), new T.MeshStandardMaterial({ map: t, roughness: .38, metalness: .35 }), acciaio()], N.acciaio[0], N.acciaio[1], Z - .3, scena); const an = new T.TorusGeometry(2.12, .13, 12, 64); posa(an, '#0d3c78', N.acciaio[0], N.acciaio[1], Z - .1, scena); }
  /* avvolgimenti */
  const g4 = gruppo(scena, N.avvolgimento[0], N.avvolgimento[1] - 3.15, Z - 1); { const s = new T.Shape(), r1 = 3, r2 = 4.9, a0 = .95, a1 = Math.PI - .95, n = 7, da = (a1 - a0) / n; s.absarc(0, 0, r2, a1, a0, true); for (let i = 0; i < n; i++) { const a = a0 + i * da, p = (r, q) => s.lineTo(Math.cos(q) * r, Math.sin(q) * r); p(r1, a); p(r1, a + da * .28); p(r1 + 1.15, a + da * .28); p(r1 + 1.15, a + da * .72); p(r1, a + da * .72); p(r1, a + da); }
    for (let k = 0; k < 9; k++) posa(new T.ExtrudeGeometry(s, { depth: .11, bevelEnabled: false, curveSegments: 24 }), acciaio(k % 2 ? '#8d99a2' : '#a5b0b8'), 0, 0, k * .135, g4);
    for (let i = 0; i < n; i++) { const a = a0 + (i + .5) * da; for (const [r, m] of [[3.33, '#5b3a2c'], [3.85, '#5b3a2c']]) { const b = gruppo(g4, Math.cos(a) * r, Math.sin(a) * r, .85); b.rotation.z = a - Math.PI / 2; box(.27, .44, 1.75, m, 0, 0, 0, b); box(.19, .34, .35, mat('#e08a4a', { metalness: .75, roughness: .25 }), 0, 0, 1, b); } } }
  /* conduttore tagliato */
  const g5 = gruppo(scena, N.rame[0], N.rame[1], Z - .5); g5.rotation.y = -.25; { const s = new T.Shape(); s.absarc(0, 0, 2.05, 0, Math.PI * 2); const f = new T.Path(); f.absarc(0, 0, 1.68, 0, Math.PI * 2, true); s.holes.push(f); posa(new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 48 }), mat('#22282d', { roughness: .6 }), 0, 0, -.6, g5); const r = .235, L = []; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = (i + (j & 1) / 2) * r * 2, y = j * r * 1.735; if (Math.hypot(x, y) < 1.46) L.push([x, y]); } const c = new T.CylinderGeometry(r * .97, r * .97, 1.6, 20); c.rotateX(Math.PI / 2); const m = new T.InstancedMesh(c, mat('#e08a4a', { metalness: .8, roughness: .28 }), L.length); L.forEach(([x, y], i) => { prov.position.set(x, y, .05 + caso() * .3); prov.scale.setScalar(1); prov.rotation.set(0, 0, 0); prov.updateMatrix(); m.setMatrixAt(i, prov.matrix); }); m.castShadow = m.receiveShadow = true; g5.add(m); }
  /* atomi ed elettroni */
  const g6 = gruppo(scena, N.elettroni[0], N.elettroni[1], Z - .6), at = [], el = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) { const x = -2.1 + i * 1.05, y = -1.6 + j * 1.05, z = -.5 + k * 1.05; at.push([x, y, z]); el.push([x + .52 + caso() * .1, y + .4 + caso() * .25, z + .45, caso() * 6]); }
  const mA = new T.InstancedMesh(new T.SphereGeometry(.36, 24, 16), mat('#e08a4a', { metalness: .35, roughness: .35 }), at.length), mE = new T.InstancedMesh(new T.SphereGeometry(.095, 12, 8), luce('#4fd4ff', 6), el.length); g6.add(mA, mE); mE.frustumCulled = false;

  const n3 = (k, x, y, z = .5) => [N[k][0] + x, N[k][1] + y, Z + z];
  const nz = (k, da = [-1.5, .8, 11], g = [0, 0, 0]) => ({ p: [N[k][0], N[k][1] + 1.7, PP / 2 + .2], guarda: [N[k][0] + g[0], N[k][1] + g[1], Z], da, lampada: 5, forza: 2 });
  P.compattaScena(scena, [...ruote, ...rotori, rg, parat, tetto]);
  let vel = 1, vf = 1;
  return {
    solidi, insieme: { p: [.5, 0, 0], da: [17, 30, 76] },
    zone: {
      centrale: { guarda: [0, 3.5, 0], da: [11, 25, 50], lampada: 12, forza: 0 },
      diga: { p: [-8.3, 12, -2], guarda: [-9.4, 8.4, -1.6], da: [17, 9.5, 14], note: [[-14, AC + .2, -3], [-8, 11.5, -.6]] },
      presa: { p: [-10.2, 14.6, 2.5], guarda: [-10.6, 10.7, 2.5], da: [-10.5, 5, 7.5], note: [[-11.4, 11.9, 2.9], [-11.5, 10.5, 3.2]] },
      sfioratore: { p: [-7, 10.4, -5.4], guarda: [-7, 7.6, -4.4], da: [12, 5.6, 7] },
      condotte: { p: [-3.4, 6.6, 4], guarda: [-3, 4.6, 3.6], da: [8, 13, 11.5], note: [[3.2, 5.6, 5], con[1].getPointAt(.44).add(V(0, .3, 1.7)).toArray()] },
      sala: { p: [5.6, 5.6, 5], guarda: [5.5, 1.7, 5.4], da: [-2.5, 6, 15], note: [[3.2, .9, 7.9], [5.4, 1.9, 6.6]] },
      turbina: { p: [3.2, 3.6, 6.5], guarda: [3.3, 1.6, 6.3], da: [-2.8, 4, 8], note: [[3.2, .8, 8], [4.8, 1.9, 6.4]] },
      alternatore: { p: [7.1, 3.6, 6.5], guarda: [7, 1.9, 6.4], da: [2, 4.2, 9], note: [[7.1, 2.3, 7.2], [5.4, 1.9, 6.5]] },
      getto: { ...nz('getto', [-3, 1, 11]), note: [n3('getto', -2, -1.1)] },
      pala: { ...nz('pala', [-3, 2, 10.5]), note: [n3('pala', .1, 1, .7), n3('pala', 1.3, .2, .8)] },
      acciaio: { ...nz('acciaio', [1.5, .6, 10.5]), note: [n3('acciaio', .1, .3, .2), n3('acciaio', 1.2, 1, .2)] },
      avvolgimento: { ...nz('avvolgimento', [-3, -.5, 11]), note: [n3('avvolgimento', 0, 1.45, .4), n3('avvolgimento', -1.05, .2, 1)] },
      rame: { ...nz('rame', [2.5, 1.2, 10.5]), note: [n3('rame', -1.8, .4, .5), n3('rame', .4, -.5, .7)] },
      elettroni: { ...nz('elettroni', [-2.5, 1.4, 11]), note: [n3('elettroni', -1, .5, .9), n3('elettroni', .6, -.3, 1)] },
      stazione: { p: [17, 4.2, -5.6], guarda: [16.4, 3, -7.2], da: [4, 7, 16] },
      trasformatore: { p: [14.6, 4, -6.2], guarda: [14.6, 2.2, -6.4], da: [2.4, 2.4, 8], note: [[14.2, 3.4, -6.7], [14.9, 3.3, -6], [14.8, 1.9, -5.4]] },
      linee: { p: [10.5, h(10.5, -11.4) + 6.4, -11.4], guarda: [12.4, h(10.5, -11.4) + 3.4, -10.6], da: [7, 3.5, 17], note: [tra[1].attacchi[1].toArray(), [10.5, h(10.5, -11.4) + 3, -11.3]] },
      scarico: { p: [12, 1.1, 4.2], guarda: [12.6, .3, 4.3], da: [7, 5, 9], note: [[10.9, .6, 4.1], [16.4, .3, 6]] }
    },
    passo(dt, s) {
      const q = s.v.Q / 3, pot = q * s.v.H / 500, on = s.v.Q > 0 ? 1 : 0; vel += (on - vel) * Math.min(1, dt * .8); vf += (q - vf) * Math.min(1, dt * 2);
      const a = vel * dt * 2.6; ruote.forEach(r => r.rotation.x -= a); rotori.forEach(r => r.rotation.x -= a); rg.rotation.z += a * .9;
      corr.passo(dt * .11 * Math.sqrt(s.v.H / 500), Math.min(1, vf * .7)); const j = Math.sqrt(s.v.H / 500) * dt; getto.passo(j * 1.1, Math.min(1, vf * .8)); sp.forEach(x => x.passo(j * .7, Math.min(1, vf * .8))); pg.passo(j * .75, Math.min(1, vf * .8)); pv.forEach(x => x.passo(j * .55, Math.min(1, vf * .8)));
      parat.position.y += ((s.v.Q / 6 * 1.7 + 10.2) - parat.position.y) * Math.min(1, dt * 2); vola(s.t); cascata.scorri(dt * 4); spr.passo(dt * .4); scar.scorri(dt * 1.1 * vf); riv.scorri(dt * (.7 + .5 * vf)); card.forEach(x => x.passo(dt * .16, Math.min(1, pot * .6)));
      const su = ['sala', 'turbina', 'alternatore'].includes(s.zona) ? 4.2 : 0; tetto.position.y += (3.5 + su - tetto.position.y) * Math.min(1, dt * 2.4); tetto.visible = tetto.position.y < 7.4;
      if (s.zona === 'elettroni' || !s.pronto) { s.pronto = 1; prov.rotation.set(0, 0, 0); prov.scale.setScalar(1); at.forEach(([x, y, z], i) => { prov.position.set(x + Math.sin(s.t * 9 + i * 2) * .02, y + Math.cos(s.t * 8 + i) * .02, z); prov.updateMatrix(); mA.setMatrixAt(i, prov.matrix); }); el.forEach(([x, y, z, f], i) => { prov.position.set(x + Math.sin(s.t * 3) * .3 * vel, y + Math.sin(s.t * 2 + f) * .06, z + Math.cos(s.t * 1.7 + f) * .06); prov.updateMatrix(); mE.setMatrixAt(i, prov.matrix); }); mA.instanceMatrix.needsUpdate = mE.instanceMatrix.needsUpdate = true; }
    }
  };
};
