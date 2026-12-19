// Giochi didattici legati alle micro-competenze.
// Ogni gioco è un file HTML autonomo in public/embeds/giochi/ (sorgenti: repo proftecnologia-giochi);
// la copertina è in public/assets/giochi/. Lo stesso elenco è pubblicato anche su www.proftecnologia.it/giochi:
// se cambi una scheda qui, aggiorna anche app/giochi/data.ts di quel sito.

export type ModalitaGioco = {
  nome: string;
  chi: string;
  durata: string;
  descrizione: string;
};

export type FaseClasse = {
  fase: "Prima" | "Durante" | "Dopo";
  testo: string;
};

export type Gioco = {
  slug: string;
  titolo: string;
  mcId: string;
  mcTitolo: string;
  classe: 1 | 2 | 3;
  area: string;
  meccanica: string;
  pitch: string;
  /** File HTML del gioco in public/embeds/giochi/ */
  file: string;
  /** PDF con carte e regole da stampare, se c'è */
  pdf?: string;
  copertina: string;
  modalita: ModalitaGioco[];
  impari: string[];
  comeSiGioca: string[];
  materiali: string[];
  inClasse: FaseClasse[];
  osservare: string[];
  consigli: string[];
  comandi?: string;
};

export const GIOCHI: Gioco[] = [
  {
    slug: "nemico-invisibile",
    titolo: "Il nemico invisibile",
    mcId: "MC-ALI-2-02",
    mcTitolo: "Industria alimentare e tecniche di conservazione",
    classe: 2,
    area: "ALI",
    meccanica: "Mazzo di carte",
    pitch:
      "Batteri, muffe, enzimi e ossigeno attaccano gli alimenti. Per ogni alimento giochi la tecnica di conservazione che ferma il nemico e dici su quale principio si basa.",
    file: "nemico-invisibile.html",
    pdf: "nemico-invisibile-carte-e-regole.pdf",
    copertina: "nemico-invisibile.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10 minuti", descrizione: "Sul computer o sul tablet: 10 alimenti da difendere con le carte che hai in mano." },
      { nome: "In classe con le carte", chi: "gruppi da 4", durata: "30 minuti", descrizione: "Tre giocatori e un arbitro che tiene la tabella. Le carte si stampano dal PDF." },
    ],
    impari: [
      "riconoscere che cosa guasta un alimento: batteri, muffe, enzimi, ossigeno",
      "collegare ogni tecnica al suo principio: freddo, calore, togliere l'acqua, togliere l'ossigeno, acidità, fumo",
      "distinguere una tecnica che ferma il nemico da una che lo rallenta soltanto",
      "riconoscere la tecnica usata davvero per i prodotti che si trovano al supermercato",
    ],
    comeSiGioca: [
      "A ogni round compare un alimento e il nemico che lo attacca.",
      "Scegli una delle cinque carte tecnica che hai in mano. Se nessuna va bene, puoi cambiarne una pagando 1 punto.",
      "Scegli il principio su cui si basa la tecnica che hai giocato.",
      "Prendi fino a 4 punti: 2 se la tecnica ferma il nemico (1 se lo rallenta), 1 per il principio giusto, 1 se è la tecnica usata davvero per quell'alimento. Una riga spiega perché.",
      "Hai tre cuori: se giochi una tecnica che non serve contro quel nemico, l'alimento si guasta e ne perdi uno. Dopo 10 round vedi il punteggio.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: un mazzo per gruppo stampato dal PDF (carte alimento, carte nemico, 2 copie di ogni carta tecnica) e la tabella dell'arbitro.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate e ritagliate un mazzo per gruppo; la tabella dell'arbitro va solo all'arbitro." },
      { fase: "Durante", testo: "L'arbitro gira un alimento, ognuno gioca una tecnica coperta o passa, poi tutti scoprono e dicono ad alta voce il principio. L'arbitro dà i punti con la tabella. L'arbitro cambia a ogni partita." },
      { fase: "Dopo", testo: "Chiedete a ogni gruppo l'abbinamento più discusso e leggetelo insieme sulla tabella. Poi un'uscita al supermercato, anche solo con le foto delle etichette: quale tecnica, contro quale nemico?" },
    ],
    osservare: [
      "Lo studente dice il principio con parole sue, non solo il nome della tecnica.",
      "Distingue «ferma» da «rallenta»: il frigo non sterilizza, il sottovuoto va tenuto in frigo.",
      "Nei disaccordi porta una ragione e accetta la verifica sulla tabella.",
    ],
    consigli: [
      "Le carte tecnica non dicono che cosa fermano: è voluto. Lasciate che il gruppo lo scopra.",
      "Da soli, chi rigioca trova alimenti in ordine diverso: due partite di fila consolidano più di una.",
    ],
  },
  {
    slug: "pezzo-misterioso",
    titolo: "Il pezzo misterioso",
    mcId: "MC-DIS-2-01",
    mcTitolo: "Proiezioni ortogonali e sezioni",
    classe: 2,
    area: "DIS",
    meccanica: "Cooperativo asimmetrico",
    pitch:
      "Ognuno vede una sola vista del pezzo, il costruttore non ne vede nessuna. Solo mettendo insieme prospetto, pianta e fianco, con le parole del disegno tecnico, la squadra lo ricostruisce.",
    file: "pezzo-misterioso.html",
    pdf: "pezzo-misterioso-carte-e-regole.pdf",
    copertina: "pezzo-misterioso.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "8 round su tre livelli: riconosci il pezzo tra sei candidati o costruiscilo dalle viste." },
      { nome: "Squadra su un dispositivo", chi: "3 o 4 studenti", durata: "10-15 minuti a pezzo", descrizione: "Attorno a un tablet o alla LIM: ognuno guarda di nascosto la sua vista, il costruttore monta il pezzo." },
      { nome: "In classe con le carte", chi: "gruppi da 4", durata: "10-15 minuti a pezzo", descrizione: "Carte vista stampate, cubetti a incastro sul banco e collaudo del docente." },
    ],
    impari: [
      "leggere prospetto, pianta e fianco secondo il metodo europeo",
      "capire che cosa mostra ogni vista: larghezza, altezza, profondità",
      "riconoscere gli spigoli nascosti dalle linee tratteggiate",
      "mettere in corrispondenza le tre viste per ricostruire un solido",
      "descrivere un disegno con il lessico tecnico, senza indicare",
    ],
    comeSiGioca: [
      "Nei round «riconosci» vedi una sola vista e sei pezzi candidati. Puoi escludere gratis quelli che non tornano.",
      "Se ti serve, scopri la seconda o la terza vista: ogni vista in più costa 1 punto. Indovinare con una sola vista vale 3 punti.",
      "Nei round «costruisci» hai tutte e tre le viste e la base del pezzo vista dall'alto: tocca una casella per alzare la colonna di cubetti.",
      "Chiedi il collaudo: il gioco dice solo quali viste tornano e quali no. Hai tre collaudi (3, 2 o 1 punto).",
      "Hai tre cuori. Dopo 8 round, dal livello 1 al livello 3, vedi il punteggio.",
    ],
    materiali: [
      "Da soli o in squadra: un dispositivo con il browser, meglio un tablet o la LIM per la squadra.",
      "In classe con le carte: le carte di un pezzo stampate dal PDF e 10-16 cubetti a incastro per gruppo. Senza cubetti si usa il foglio dei sei candidati.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione sulle tre viste. Ripassate in due minuti dove stanno prospetto, pianta e fianco nel metodo europeo. Formate gruppi da 4: prospetto, pianta, fianco e costruttore (con 3 giocatori costruisce chi ha la pianta)." },
      { fase: "Durante", testo: "Un minuto di studio in silenzio, poi a turno ognuno descrive la sua vista con le parole della carta glossario: niente mani, niente carte mostrate. Il costruttore fa domande e monta il pezzo con il fronte verso il prospetto. Il docente fa da collaudatore e dice solo quali viste tornano." },
      { fase: "Dopo", testo: "A collaudo superato tutti girano le carte e cercano insieme le corrispondenze. Se dopo tre collaudi il pezzo non torna, cercate l'errore insieme: è la parte più utile del gioco." },
    ],
    osservare: [
      "Usa i nomi giusti delle viste e delle dimensioni (larghezza, altezza, profondità).",
      "Interpreta la linea tratteggiata come spigolo nascosto.",
      "Controlla la coerenza tra due viste prima di chiedere il collaudo.",
    ],
    consigli: [
      "Si parte dal livello 1 anche con le classi più sicure: il livello 3 (base 4×3) arriva presto.",
      "Il punteggio premia il primo collaudo: spingete i gruppi a verificare prima di chiamare il docente.",
    ],
  },
  {
    slug: "rete-in-equilibrio",
    titolo: "Rete in equilibrio",
    mcId: "MC-ENE-3-06",
    mcTitolo: "Accumulo energetico e smart grid",
    classe: 3,
    area: "ENE",
    meccanica: "Sistema vivo",
    pitch:
      "Guidi per una giornata la rete elettrica di una piccola città piena di pannelli e pale eoliche. Tieni in pari energia prodotta e consumata fino all'alba: se la frequenza esce troppo da 50 Hz, è blackout.",
    file: "rete-in-equilibrio.html",
    copertina: "rete-in-equilibrio.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15-20 minuti", descrizione: "Una giornata di 24 ore in 12 turni da 2 ore, con una guida che accompagna il primo minuto." },
      { nome: "Alla LIM con la classe", chi: "tutta la classe", durata: "20-30 minuti", descrizione: "Il docente gioca e la classe decide a ogni turno quali azioni fare, motivandole." },
    ],
    impari: [
      "capire perché le rinnovabili sono intermittenti: il sole cala la sera, il vento cambia",
      "vedere a che cosa serve un accumulo: caricare quando avanza energia, scaricare nel picco serale",
      "capire che una centrale programmabile va accesa prima del bisogno",
      "riconoscere che cosa fa una smart grid: spostare i consumi (demand response) e tagliare le rinnovabili in eccesso",
      "leggere la frequenza di rete come segnale di equilibrio tra produzione e domanda",
    ],
    comeSiGioca: [
      "Leggi le previsioni del prossimo turno (domanda, sole, vento, evento in arrivo) e il bilancio previsto.",
      "Fai fino a 2 azioni: accendi o spegni una centrale, metti la batteria in carica o in scarica, sposta i consumi, taglia le rinnovabili. Passando sopra un'azione vedi il suo effetto.",
      "Avanza di 2 ore: produzione e consumi si aggiornano e una riga spiega che cosa è successo. Attenzione: la centrale accesa parte solo al turno dopo, i consumi spostati tornano due turni dopo.",
      "Se la frequenza esce di più di 0,5 Hz da 50 Hz è blackout e la giornata ricomincia.",
      "Arrivi alle 06:00 del giorno dopo e prendi fino a 3 stelle: niente blackout, poca CO₂, poca energia pulita sprecata.",
    ],
    materiali: [
      "Un dispositivo con il browser; per la classe, la LIM.",
      "Facoltativo: il glossario del gioco (tasto G) proiettato durante la discussione.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC, oppure come aggancio per aprirla. Chiedete: «Che cosa succede alla rete quando tutti accendono la luce al tramonto?»." },
      { fase: "Durante", testo: "Alla LIM, a ogni turno due studenti propongono le azioni e le motivano con le previsioni; la classe vota. Fermatevi sul turno del picco serale (18:00-22:00): che cosa andava fatto due ore prima?" },
      { fase: "Dopo", testo: "Il riepilogo finale mostra il grafico della giornata e il turno più critico con la scelta che lo ha causato. Ogni studente scrive in tre righe perché la batteria e la smart grid servono in una rete con molte rinnovabili." },
    ],
    osservare: [
      "Anticipa il picco serale accendendo la centrale o caricando la batteria in tempo.",
      "Usa il surplus del giorno per caricare l'accumulo invece di sprecarlo.",
      "Spiega il blackout con il rapporto tra produzione e domanda, non con la sfortuna.",
    ],
    consigli: [
      "Lasciate la guida attiva alla prima partita; dalla seconda si può spegnere.",
      "Un blackout non è un fallimento: la giornata ricomincia e il riepilogo dice dove è nato il problema.",
    ],
    comandi: "Mouse o tocco. Da tastiera: 1-7 azioni, Invio avanza, Backspace annulla, G glossario, H guida, M audio.",
  },
];

export function getGioco(slug: string): Gioco | undefined {
  return GIOCHI.find((g) => g.slug === slug);
}

export function getGiochiPerMC(mcId: string): Gioco[] {
  return GIOCHI.filter((g) => g.mcId === mcId);
}

export const giocoSrc = (g: Gioco) => `/embeds/giochi/${g.file}`;
export const giocoPdf = (g: Gioco) => (g.pdf ? `/embeds/giochi/${g.pdf}` : undefined);
export const giocoCopertina = (g: Gioco) => `/assets/giochi/${g.copertina}`;
