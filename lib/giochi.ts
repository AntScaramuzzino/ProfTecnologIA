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
  {
    slug: "squadra-rossa-squadra-blu",
    titolo: "Squadra rossa, squadra blu",
    mcId: "MC-DIG-2-04",
    mcTitolo: "Sicurezza digitale pratica e identità online",
    classe: 2,
    area: "DIG",
    meccanica: "Attacco e difesa",
    pitch:
      "La squadra rossa prepara un attacco e tu non sai quale. Con pochi gettoni scegli prima le difese, poi arriva il messaggio truffa: l'hai fermato? E qual era il segnale d'allarme?",
    file: "squadra-rossa-squadra-blu.html",
    pdf: "squadra-rossa-squadra-blu-carte-e-regole.pdf",
    copertina: "squadra-rossa-squadra-blu.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "8 attacchi su tre livelli, sempre più credibili, contro le difese che hai comprato." },
      { nome: "In classe con le carte", chi: "due squadre da 3-5", durata: "45-60 minuti", descrizione: "Una squadra attacca con le carte, l'altra difende; dopo 3 round i ruoli si invertono. Il docente fa da arbitro." },
    ],
    impari: [
      "riconoscere gli attacchi più comuni: phishing, smishing, password rubate, app false, ransomware, Wi-Fi falsi, ingegneria sociale",
      "sapere che cosa fa ogni difesa: verifica in due passaggi, gestore di password, aggiornamenti, backup, controllo di mittente e link",
      "capire che nessuna difesa ferma tutto e che alcune riducono soltanto il danno",
      "trovare il segnale d'allarme in un messaggio: mittente, link, fretta, richiesta di codici o dati",
      "capire perché la verifica in due passaggi non basta se il codice si dà a qualcun altro",
    ],
    comeSiGioca: [
      "A ogni round leggi un indizio sull'attacco in arrivo. Puoi fare domande di indagine con risposta sì o no: costano 1 gettone ciascuna.",
      "Compra le difese con i gettoni: restano attive fino alla fine. Parti con 4 gettoni e ne ricevi 1 a ogni round, quindi non bastano per tutte.",
      "Arriva l'attacco, mostrato come un'email, un SMS, una chat o una telefonata. Bloccato vale 3 punti, danno ridotto 1; un attacco riuscito costa un cuore.",
      "Scegli il segnale d'allarme dell'attacco tra tre risposte: 1 punto in più. Una riga spiega perché la difesa funziona o no.",
      "Dopo 8 round vedi il punteggio, la tabella «chi ferma cosa» e un piano di tre azioni per i tuoi account veri.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni coppia di squadre le 12 carte attacco, le 9 carte difesa e i gettoni stampati dal PDF; la tabella «chi ferma cosa» per il docente.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC. Stampate un set di carte per ogni coppia di squadre. Ricordate la regola: gli attacchi si leggono dalle carte, nessuno scrive o manda messaggi truffa veri." },
      { fase: "Durante", testo: "La rossa sceglie in segreto un attacco e legge l'indizio; la blu fa al massimo 2 domande e compra le difese; poi la rossa legge lo scenario e il docente controlla la tabella. La blu ha 30 secondi per dire il segnale d'allarme. Dopo 3 round si invertono i ruoli." },
      { fase: "Dopo", testo: "Discutete quale difesa ha fermato più attacchi e perché la verifica in due passaggi non basta contro «Il codice dell'amico». Poi il compito di realtà: ognuno controlla i propri account e scrive un piano in tre azioni." },
    ],
    osservare: [
      "Sceglie le difese ragionando sull'indizio e sulle risposte, non a caso.",
      "Indica il segnale d'allarme concreto (dominio del mittente, link accorciato, richiesta del codice) e non dettagli irrilevanti.",
      "Spiega la differenza tra una difesa che blocca e una che riduce il danno, per esempio il backup contro il ransomware.",
    ],
    consigli: [
      "Le carte difesa non dicono che cosa fermano: lo si scopre giocando e lo si verifica sulla tabella alla fine.",
      "Da soli, due partite di fila: gli attacchi cambiano ogni volta e la seconda partita mostra se la strategia è migliorata.",
    ],
  },
  {
    slug: "fabbrica-che-cresce",
    titolo: "La fabbrica che cresce",
    mcId: "MC-SIS-3-01",
    mcTitolo: "Sistemi economici e processi produttivi",
    classe: 3,
    area: "SIS",
    meccanica: "Motore produttivo",
    pitch:
      "Dirigi una fabbrica di biciclette con quattro stazioni in linea. Assumi, automatizza, controlla la qualità: ma la produzione la decide sempre la stazione più lenta. Hai dieci turni e tre bilanci da tenere in ordine.",
    file: "fabbrica-che-cresce.html",
    pdf: "fabbrica-che-cresce-plancia-e-regole.pdf",
    copertina: "fabbrica-che-cresce.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15-20 minuti", descrizione: "10 turni su tre livelli, dalla bottega che cresce all'industria con imprevisti e regole sulle emissioni." },
      { nome: "In classe con la plancia", chi: "squadre da 3-4", durata: "60-90 minuti", descrizione: "Ogni squadra dirige la sua fabbrica sulla plancia stampata; il docente fa da banca e legge gli imprevisti." },
    ],
    impari: [
      "descrivere un processo produttivo come una sequenza di fasi e capire che cos'è la divisione del lavoro",
      "riconoscere il collo di bottiglia: la fase più lenta decide quanto produce tutta la linea",
      "distinguere costi fissi (stipendi) e variabili (materiali) e capire quando un investimento si ripaga",
      "confrontare lavoro umano e automazione su produzione, costi ed energia",
      "valutare un'impresa su più bilanci: produzione, conti, impatto ambientale",
    ],
    comeSiGioca: [
      "La linea ha quattro stazioni: telaio, verniciatura, montaggio, imballaggio. Ogni stazione lavora al massimo le bici della sua capacità; i pezzi in più restano in coda.",
      "A ogni turno fai fino a 2 investimenti: un operaio in più, una stazione automatizzata, il controllo qualità, la formazione, i pannelli solari, il contratto di manutenzione.",
      "Avvia la produzione: vendi fino alla domanda del turno, che cresce. Senza controllo qualità le bici difettose tornano indietro e la reputazione scende.",
      "Dopo il secondo turno la caporeparto ti chiede quale stazione decide quante bici escono; da lì la linea segnala il collo di bottiglia.",
      "Dopo 10 turni prendi una stella per ogni bilancio raggiunto: bici vendute, utile, impatto (CO₂ e bici sprecate).",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: una plancia e un foglio dei conti per squadra stampati dal PDF, segnalini per operai e macchine (tappi o cubetti), le carte investimento alla lavagna e le carte imprevisto per il docente.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione su artigianato, industria e catena del valore. Chiedete: «Che differenza c'è tra una bottega dove una persona fa tutta la bici e una linea dove ognuno fa una fase?». Assegnate i ruoli: direttore di produzione, contabile, responsabile qualità e ambiente." },
      { fase: "Durante", testo: "Ogni turno: 2 minuti per gli investimenti, poi le squadre calcolano la capacità di ogni stazione e la produzione (la stazione più lenta), il docente annuncia domanda e imprevisto, il contabile chiude i conti. La squadra ultima nelle vendite può fare un investimento in più." },
      { fase: "Dopo", testo: "Confrontate le tabelle: quale stazione è stata il collo di bottiglia e quando si è spostata? Chi ha automatizzato ha guadagnato di più o inquinato di più? Chiudete con la catena del valore: dove si crea valore in una bici?" },
    ],
    osservare: [
      "Prima di investire individua il collo di bottiglia, invece di potenziare la stazione che produce già di più.",
      "Valuta un investimento confrontando quanto costa con quante bici in più fa vendere.",
      "Spiega con le parole della MC (fase, capacità, costi fissi e variabili, automazione) perché la sua fabbrica è cresciuta o si è fermata.",
    ],
    consigli: [
      "Non dite in anticipo che cos'è il collo di bottiglia: la domanda della caporeparto dopo il secondo turno serve a farlo scoprire.",
      "Il livello 1 non ha imprevisti: è il punto di partenza per tutti. Il livello 3 è difficile anche per chi ha già capito la linea.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Gli investimenti scelti si annullano con la ✕ prima di avviare il turno.",
  },
  {
    slug: "rover-su-marte",
    titolo: "Rover su Marte",
    mcId: "MC-DIG-3-01",
    mcTitolo: "Robotica educativa e pensiero computazionale avanzato",
    classe: 3,
    area: "DIG",
    meccanica: "Programmazione simultanea",
    pitch:
      "I comandi arrivano su Marte in ritardo: scrivi tutto il programma del rover con le carte, poi guardi. Sulla stessa pianura c'è il rover arancione con il suo programma, e i due eseguono nello stesso momento. Il bug, spesso, è l'incontro.",
    file: "rover-su-marte.html",
    pdf: "rover-su-marte-carte-e-regole.pdf",
    copertina: "rover-su-marte.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "20 minuti", descrizione: "6 missioni su tre livelli: sequenze, cicli, sensori e funzioni, contro il rover arancione già programmato." },
      { nome: "In classe sulla griglia", chi: "due squadre da 3-5", durata: "45 minuti", descrizione: "Griglia 7 × 7 a pavimento o tabellone stampato: uno studente per squadra fa il robot ed esegue alla lettera, il docente scandisce i passi." },
    ],
    impari: [
      "scrivere un algoritmo come sequenza di istruzioni precise, prima di eseguirlo",
      "usare un ciclo per ripetere un'istruzione e risparmiare memoria",
      "usare una condizione con un sensore: SE c'è un ostacolo ALLORA gira ALTRIMENTI avanti",
      "scrivere una funzione una volta e richiamarla",
      "fare debug: leggere che cosa è successo passo per passo e cambiare una sola istruzione",
      "capire che due programmi corretti possono bloccarsi a vicenda quando girano insieme",
    ],
    comeSiGioca: [
      "Leggi la missione: quanti campioni servono, quando arriva la tempesta, quante istruzioni tiene la memoria del rover.",
      "Leggi il programma del rover arancione: lo vedi ma non lo cambi. Al livello 1 vedi anche la sua scia.",
      "Scrivi il tuo programma toccando le carte: avanti, gira, preleva, aspetta; poi ripeti, sensore e funzione F.",
      "Invia: i due rover eseguono un passo alla volta, insieme. Se vogliono la stessa casella si bloccano tutti e due; contro una roccia il rover si ferma.",
      "Se fallisci fai il debug cambiando una sola istruzione: 3 punti al primo invio, 2 al secondo, 1 al terzo, più 1 se il programma è compatto.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, meglio con lo schermo largo.",
      "In classe: nastro adesivo per una griglia 7 × 7 (o il tabellone in A3), un mazzo di carte istruzione e un foglio programma per squadra, le schede missione e i segnalini roccia e campione, tutto nel PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC, quando sequenza, ciclo e condizione sono già stati visti. Preparate la griglia e assegnate i ruoli: programmatori, robot, controllore." },
      { fase: "Durante", testo: "Tre minuti di programmazione segreta, poi il docente scandisce «passo 1, passo 2…» e i due robot eseguono insieme. Chi fallisce torna al via e cambia una sola carta, dicendo ad alta voce quale e perché." },
      { fase: "Dopo", testo: "Riprendete un blocco tra robot: chi poteva prevederlo, leggendo quale carta? Poi il compito di realtà: progettare un robot che risolve un problema, con lo stesso ciclo programma, prova, debug." },
    ],
    osservare: [
      "Prevede il percorso dell'altro rover leggendo il suo programma prima di scrivere il proprio.",
      "Nel debug indica il passo in cui il comportamento si è separato da quello atteso, prima di cambiare la carta.",
      "Usa le parole della MC (ciclo, condizione, funzione, bug, debug) per spiegare la correzione.",
    ],
    consigli: [
      "Non spiegate la regola del blocco prima della missione 2: farla scoprire è il cuore del gioco.",
      "In classe scandite i passi con un ritmo regolare, anche con un metronomo: la simultaneità si capisce col corpo.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Tocca una carta del programma per spostarla, toglierla o cambiare le ripetizioni.",
  },
  {
    slug: "casa-passiva",
    titolo: "Casa passiva",
    mcId: "MC-AMB-2-04",
    mcTitolo: "Architettura bioclimatica ed efficienza energetica degli edifici",
    classe: 2,
    area: "AMB",
    meccanica: "Sandbox di progetto",
    pitch:
      "Un committente a Torino, una a Palermo, un asilo a Roma. Orienti la casa, scegli finestre, isolante, schermature, tetto e pareti; il collaudo simula i dodici mesi. Prima di ogni modifica dici che cosa vuoi migliorare e perché.",
    file: "casa-passiva.html",
    pdf: "casa-passiva-schede-e-regole.pdf",
    copertina: "casa-passiva.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "25 minuti", descrizione: "Tre committenti in tre climi, tre collaudi ciascuno; il miglior punteggio resta salvato sul dispositivo." },
      { nome: "In classe, collaudo alla LIM", chi: "squadre da 3-4", durata: "60-90 minuti", descrizione: "Ogni squadra progetta sulla scheda con il listino dei costi; il docente inserisce i progetti nella modalità libera e il collaudo si guarda tutti insieme." },
    ],
    impari: [
      "orientare un edificio sul percorso del sole: basso a sud d'inverno, alto d'estate",
      "capire che cosa fanno isolamento, vetrocamera, schermature, tetto verde e massa termica",
      "riconoscere le dispersioni di calore e gli apporti del sole, d'inverno e d'estate",
      "leggere una classe energetica e un grafico delle temperature mese per mese",
      "bilanciare più criteri (comfort, luce naturale, costo) con un budget",
      "formulare un'ipotesi prima di modificare un progetto e verificarla con il collaudo",
    ],
    comeSiGioca: [
      "Scegli il committente e leggi il brief: città, clima, budget e peso di ogni criterio.",
      "Progetta: orientamento del lato lungo, finestre per ogni lato, isolante, vetri, schermature, tetto e pareti. Ogni scelta ha un costo; fuori budget il progetto vale zero.",
      "Collaudo: punti su 100 per inverno, estate, luce naturale e costo, classe energetica, grafico delle temperature e le osservazioni del collaudatore.",
      "Prima di modificare scegli il criterio da migliorare e la causa che pensi lo stia abbassando: il collaudo dopo dice se l'ipotesi era giusta.",
      "Dopo tre collaudi: miglior punteggio, più 5 punti per ogni miglioramento e 3 per ogni ipotesi confermata.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: per ogni squadra la scheda del committente, il listino dei componenti, la scheda progetto e la scheda revisione stampati dal PDF; il gioco aperto alla LIM in modalità libera.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione sullo scambio termico e sull'orientamento solare. Leggete insieme il brief: quale criterio pesa di più per questo committente?" },
      { fase: "Durante", testo: "Dieci minuti di progetto sulla scheda, poi collaudo pubblico alla LIM per ogni squadra. Prima di modificare ogni squadra scrive che cosa migliora e perché. Tre collaudi in tutto." },
      { fase: "Dopo", testo: "Confrontate i progetti migliori per Torino e per Palermo: che cosa cambia e perché? Poi il compito di realtà: l'analisi bioclimatica della vostra scuola, con tre interventi motivati." },
    ],
    osservare: [
      "Motiva la scelta dell'orientamento con il percorso del sole, non a intuito.",
      "Distingue il problema invernale (dispersioni, sole utilizzabile) da quello estivo (sole che entra, tetto, ventilazione, massa).",
      "Formula un'ipotesi coerente con le osservazioni del collaudo e la verifica nel collaudo successivo.",
    ],
    consigli: [
      "Dite chiaramente che il collaudo è un modello a punteggio e che la scala delle classi è semplificata: che cosa lascia fuori è un buon tema di discussione.",
      "Partite da Torino: lì le scelte bioclimatiche classiche funzionano. Palermo è più difficile e fa capire che lo stesso progetto non va bene ovunque.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Dopo ogni collaudo il progetto si sblocca quando hai scelto che cosa migliorare e perché.",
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
