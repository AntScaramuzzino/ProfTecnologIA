// Registro delle esplorazioni immersive: pagine a zoom progressivo (dal macro al micro, fino a 5-6 livelli) in public/embeds/esplorazioni/<slug>/
// - index.html: motore comune (uguale per tutte), dati.js: scene, testi e punti, img/: una immagine per scena
// - anteprima.webp: scena di partenza a 640×360, usata nella scheda della pagina Laboratori
// Per aggiungerne una: copiare la cartella, riscrivere dati.js, sostituire le immagini e aggiungere una riga qui.
// - slug è il nome della cartella e deve coincidere con il campo id di dati.js: i progressi si agganciano a quello
// - scene è il numero di scene (nodi) di dati.js: è il totale mostrato nei progressi
// La riga fa comparire l'esplorazione nella pagina Laboratori e in cima alla scheda OSSERVA della MC collegata.

export interface EsplorazioneImmersiva {
  slug: string;
  mcId: string;
  titolo: string;
  descrizione: string;
  classe: number;
  area: string;
  scene: number;
}

export const ESPLORAZIONI: EsplorazioneImmersiva[] = [
  {
    slug: "impianto-di-selezione",
    mcId: "MC-MAT-1-04",
    titolo: "L'impianto di selezione dei rifiuti",
    classe: 1,
    area: "MAT",
    scene: 12,
    descrizione:
      "Che cosa succede agli imballaggi dopo la raccolta differenziata: vaglio rotante, calamite, correnti parassite, telecamere a infrarossi e pressa.",
  },
  {
    slug: "casa-e-impianti",
    mcId: "MC-AMB-2-02",
    titolo: "La casa e i suoi impianti",
    classe: 2,
    area: "AMB",
    scene: 12,
    descrizione:
      "Corrente, acqua, gas e calore dentro le pareti di casa: contatori, quadro elettrico e salvavita, sifone, fornello, caldaia, termostato e pompa di calore.",
  },
  {
    slug: "acquedotto-e-depuratore",
    mcId: "MC-AMB-2-05",
    titolo: "Dalla sorgente al depuratore",
    classe: 2,
    area: "AMB",
    scene: 20,
    descrizione:
      "Il ciclo artificiale dell'acqua visto dai suoi impianti: opera di presa, filtri a sabbia, serbatoio, fognatura e vasche del depuratore. Si scende fino ai granelli di sabbia, ai batteri e al DNA.",
  },
  {
    slug: "bicicletta",
    mcId: "MC-ENE-3-01",
    titolo: "La bicicletta",
    classe: 3,
    area: "ENE",
    scene: 16,
    descrizione:
      "Le macchine semplici dentro una bicicletta: pedivella, catena e pignoni, leva del freno, ruota e viti. Si scende fino alle sfere dei cuscinetti e all'attrito visto al microscopio.",
  },
  {
    slug: "dove-vive-internet",
    mcId: "MC-COM-3-05",
    titolo: "Dove vive Internet",
    classe: 3,
    area: "COM",
    scene: 15,
    descrizione:
      "I luoghi fisici di Internet: cavo sottomarino, stazione di approdo, data center e antenna. Si scende fino alla luce dentro una fibra ottica e al processore di un server.",
  },
  {
    slug: "scheletro-edificio",
    mcId: "MC-AMB-2-01",
    titolo: "Lo scheletro dell'edificio",
    classe: 2,
    area: "AMB",
    scene: 15,
    descrizione:
      "Il percorso del peso dentro un edificio in costruzione: solaio, trave, pilastro, fondazioni e terreno. Si scende fino alla barra d'acciaio, ai cristalli del cemento e ai granelli del suolo.",
  },
  {
    slug: "acciaieria",
    mcId: "MC-MAT-1-05",
    titolo: "L'acciaieria",
    classe: 1,
    area: "MAT",
    scene: 15,
    descrizione:
      "Dal minerale di ferro alla bobina di lamiera: parco minerali, altoforno, convertitore, colata continua e laminatoio. Si scende fino ai grani e agli atomi dell'acciaio, e si torna indietro con il rottame e il forno elettrico.",
  },
  {
    slug: "frantoio",
    mcId: "MC-ALI-2-04",
    titolo: "Il frantoio",
    classe: 2,
    area: "ALI",
    scene: 15,
    descrizione:
      "Dall'oliveto alla tavola: raccolta, lavaggio, frangitura, gramolatura e decanter, fino alla bottiglia. Si scende dentro l'oliva, fino alle cellule della polpa e alle molecole dell'olio, e si scopre che cosa diventa la sansa.",
  },
  {
    slug: "stabilimento-del-latte",
    mcId: "MC-ALI-2-02",
    titolo: "Lo stabilimento del latte",
    classe: 2,
    area: "ALI",
    scene: 16,
    descrizione:
      "Dalla stalla al frigorifero di casa: ricevimento, pastorizzatore a piastre, omogeneizzatore, confezionamento e cella frigorifera. Si scende fino ai batteri e alle gocce di grasso del latte, e si segue la catena del freddo fino al supermercato.",
  },
  {
    slug: "motore",
    mcId: "MC-ENE-3-05",
    titolo: "Il motore a quattro tempi",
    classe: 3,
    area: "ENE",
    scene: 15,
    descrizione:
      "Sotto il cofano di un'auto a benzina: blocco, pistone e biella, albero motore, testata con valvole e candela, radiatore e scarico. Si scende fino alla scintilla tra gli elettrodi, alle molecole della benzina e al nido d'ape del catalizzatore.",
  },
  {
    slug: "centrale-termoelettrica",
    mcId: "MC-ENE-3-02",
    titolo: "La centrale termoelettrica",
    classe: 3,
    area: "ENE",
    scene: 12,
    descrizione:
      "Una centrale a gas a ciclo combinato: turbina a gas, caldaia a recupero, turbina a vapore, condensatore, torri di raffreddamento e stazione elettrica.",
  },
  {
    slug: "centrale-idroelettrica",
    mcId: "MC-ENE-3-03",
    titolo: "La centrale idroelettrica",
    classe: 3,
    area: "ENE",
    scene: 18,
    descrizione:
      "Dalla diga alla presa di casa: condotte forzate, turbina Pelton, alternatore, trasformatore e linee ad alta tensione. Si scende fino ai cristalli dell'acciaio e agli elettroni nel rame.",
  },
];

function cartella(slug: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}/embeds/esplorazioni/${slug}`;
}

export function esplorazioneSrc(slug: string): string {
  return `${cartella(slug)}/index.html`;
}

export function esplorazioneAnteprima(slug: string): string {
  return `${cartella(slug)}/anteprima.webp`;
}

/**
 * Diorami 3D (public/embeds/diorami/<slug>/): lo stesso percorso dell'esplorazione, dentro un modello da girare.
 * Testi, foto e voci restano nella cartella dell'esplorazione; il diorama aggiunge scena.js e anteprima.webp.
 * Il motore è comune, in public/embeds/diorami/_motore/. Per aggiungerne uno: cartella con scena.js e index.html,
 * poi il nome qui sotto.
 */
const CON_DIORAMA = new Set([
  "impianto-di-selezione", "casa-e-impianti", "acquedotto-e-depuratore", "bicicletta", "dove-vive-internet", "scheletro-edificio",
  "acciaieria", "frantoio", "stabilimento-del-latte", "motore", "centrale-termoelettrica", "centrale-idroelettrica",
]);

export function haDiorama(slug: string): boolean {
  return CON_DIORAMA.has(slug);
}

/**
 * Diorami senza esplorazione: testi e voci stanno nella cartella del diorama (dati.js, testi.js, audio/), nello stesso
 * formato delle esplorazioni. Non hanno immagini e non registrano progressi. Se un giorno nasce l'esplorazione,
 * i file si spostano in embeds/esplorazioni/<slug>/ e la riga passa in ESPLORAZIONI e in CON_DIORAMA.
 */
const SOLO_DIORAMA: EsplorazioneImmersiva[] = [
  {
    slug: "vento-e-sole",
    mcId: "MC-ENE-3-03",
    titolo: "Il parco del vento e del sole",
    classe: 3,
    area: "ENE",
    scene: 13,
    descrizione:
      "Pale eoliche e pannelli fotovoltaici sulla stessa collina: navicella, moltiplicatore, generatore, cella e inverter. Si scende fino agli elettroni liberati dalla luce nel silicio.",
  },
  {
    slug: "auto-elettrica",
    mcId: "MC-COM-3-03",
    titolo: "Dentro l'auto elettrica",
    classe: 3,
    area: "COM",
    scene: 14,
    descrizione:
      "Un'auto trasparente da aprire: ricarica, pacco batteria, inverter, motore e riduttore. Si scende dentro una cella, fino agli ioni di litio in viaggio tra i due poli.",
  },
  {
    slug: "bottiglia-e-tessuto",
    mcId: "MC-MAT-1-06",
    titolo: "Dalla bottiglia al tessuto",
    classe: 1,
    area: "MAT",
    scene: 14,
    descrizione:
      "Come una bottiglia usata diventa una maglietta: triturazione, lavaggio, estrusore, filiera e maglia. Si scende fino alle catene del PET e ai frammenti che si staccano nel lavaggio.",
  },
  {
    slug: "serra-idroponica",
    mcId: "MC-ALI-2-01",
    titolo: "La serra idroponica",
    classe: 2,
    area: "ALI",
    scene: 13,
    descrizione:
      "Insalata senza terra: vasca, pompa, sonde, canali, luci e aria della serra. Si scende dentro la radice e la foglia, fino allo stoma, al cloroplasto e alla fotosintesi.",
  },
  {
    slug: "fabbrica-automatica",
    mcId: "MC-COM-3-04",
    titolo: "La fabbrica automatica",
    classe: 3,
    area: "COM",
    scene: 14,
    descrizione:
      "Sensori, controllo e attuatori in una linea di montaggio: robot, cobot, telecamera, quadro e carrelli. Si scende dentro un giunto, fino all'encoder che dice al robot dove si trova.",
  },
  {
    slug: "casa-e-sole",
    mcId: "MC-AMB-2-04",
    titolo: "La casa che usa il sole",
    classe: 2,
    area: "AMB",
    scene: 14,
    descrizione:
      "Una casa bioclimatica in sezione: vetrata a sud, cappotto, massa termica, tetto verde e ventilazione naturale. Si scende fino agli atomi che si passano il calore.",
  },
];

export const DIORAMI: EsplorazioneImmersiva[] = [...ESPLORAZIONI.filter((e) => haDiorama(e.slug)), ...SOLO_DIORAMA];

/** Diorami di una MC che non hanno un'esplorazione accanto: nella scheda OSSERVA compaiono con un riquadro proprio */
export function getDioramiSoli(mcId: string): EsplorazioneImmersiva[] {
  return SOLO_DIORAMA.filter((e) => e.mcId === mcId);
}

export function dioramaSrc(slug: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/embeds/diorami/${slug}/index.html`;
}

export function dioramaAnteprima(slug: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/embeds/diorami/${slug}/anteprima.webp`;
}

/** Indirizzo per l'inserimento in una pagina del libro: rotella e scorrimento verticale restano alla pagina */
export function esplorazioneEmbedSrc(slug: string): string {
  return `${cartella(slug)}/index.html?incorporata=1`;
}

/** Esplorazioni collegate a una MC (di norma una sola) */
export function getEsplorazioni(mcId: string): EsplorazioneImmersiva[] {
  return ESPLORAZIONI.filter((e) => e.mcId === mcId);
}
