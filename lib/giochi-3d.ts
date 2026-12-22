// Giochi 3D realizzati con Google AI Studio e ospitati lì: si aprono fuori da questo sito.
// Stanno in un elenco a parte perché non seguono la scheda «un gioco per micro-competenza» di GIOCHI.
// Lo stesso elenco è su www.proftecnologia.it (app/giochi/giochi-3d.ts del repo proftecnologia-site): se cambi una voce qui, aggiorna anche quella.

export type Gioco3D = {
  slug: string;
  titolo: string;
  url: string;
  copertina: string;
  /** A quale parte del programma si collega */
  ambito: string;
  /** Micro-competenza del Book, se c'è un legame diretto */
  mcId?: string;
  pitch: string;
  inClasse: string;
};

export const GIOCHI_3D: Gioco3D[] = [
  {
    slug: "la-storia-nelle-rocce",
    titolo: "La storia nelle rocce",
    url: "https://la-storia-nelle-rocce-scavo-3d.ai.studio",
    copertina: "la-storia-nelle-rocce.webp",
    ambito: "Scienze e Storia",
    pitch:
      "Uno scavo paleontologico in 3D, con tre scenari a difficoltà crescente: cerchi sei reperti con il georadar, li liberi dalla roccia con lo strumento giusto per ogni strato, poi li misuri e li cataloghi.",
    inClasse:
      "Prima di scavare chiedete quale strumento usare in ogni strato e perché. Lo scavo è immaginario, con fossili di luoghi diversi: scegliete un reperto e verificate età e dimensioni su una fonte.",
  },
  {
    slug: "industria-3d",
    titolo: "Industria 3D",
    url: "https://industria-3d.ai.studio",
    copertina: "industria-3d.webp",
    ambito: "Processi produttivi",
    mcId: "MC-SIS-3-01",
    pitch:
      "Costruisci una fabbrica automatica: estrai i minerali, li trasformi in componenti e prodotti finiti, colleghi le macchine con i nastri e fai quadrare energia, costi e contratti da consegnare.",
    inClasse:
      "Fermate il gioco e seguite un prodotto dalla materia prima alla vendita: a ogni passaggio quanto aumenta il suo valore, e quanto costa? Poi confrontate la fabbrica che inquina di più con quella che inquina di meno.",
  },
];
