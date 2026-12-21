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
    pdf: "rete-in-equilibrio-scheda.pdf",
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
  {
    slug: "bit-dopo-bit",
    titolo: "Bit dopo bit",
    mcId: "MC-INF-1-01",
    mcTitolo: "Il linguaggio binario: bit, byte e rappresentazione dei dati",
    classe: 1,
    area: "INF",
    meccanica: "Progressione a livelli",
    pitch:
      "Il computer conosce solo 0 e 1, eppure scrive numeri, lettere e foto. Nove tappe su tre livelli: accendi le carte dei bit, decifra un messaggio in ASCII, colora un'immagine a pixel e calcola quanto pesa l'archivio fotografico della scuola.",
    file: "bit-dopo-bit.html",
    pdf: "bit-dopo-bit-carte-e-regole.pdf",
    copertina: "bit-dopo-bit.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "30-40 minuti in più volte", descrizione: "Nove tappe da 3-5 minuti con stelle e sblocchi; gli errori tornano come ripasso alla volta successiva. I progressi restano sul dispositivo." },
      { nome: "In classe con le carte dei bit", chi: "tutta la classe", durata: "3 lezioni da 20 minuti", descrizione: "Cinque studenti in fila con le carte da 16 a 1 puntino; poi messaggi segreti a coppie e disegni a pixel dettati." },
    ],
    impari: [
      "contare in binario e passare da binario a decimale e ritorno",
      "spiegare perché ogni bit in più raddoppia i numeri che si possono scrivere",
      "usare una tabella di codifica (ASCII) per trasformare lettere in numeri e numeri in lettere",
      "rappresentare un'immagine come righe di bit e un colore come tre byte RGB",
      "calcolare il peso di un testo o di un'immagine in byte, KB e MB",
      "capire che cosa fa la compressione di un file",
    ],
    comeSiGioca: [
      "Parti dalla tappa 1.1: tocca le carte dei bit per accenderle finché la somma dei puntini fa il numero chiesto.",
      "Ogni tappa ha 3-5 prove. Controlla la risposta: la spiegazione arriva subito, giusta o sbagliata.",
      "Il pulsante Aiuto dà un suggerimento ma toglie la terza stella. Con almeno una stella si sblocca la tappa dopo.",
      "Livello 2: decifra e scrivi lettere in codici di 8 bit con la tabella ASCII. Livello 3: colora pixel, mescola colori RGB, calcola il peso delle foto.",
      "Le prove sbagliate tornano per prime la volta successiva: rigioca la tappa per prendere tutte le stelle.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: le carte dei bit stampate su cartoncino (dal PDF), la tabella ASCII e le griglie 8 × 8 da colorare.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Nessuna spiegazione: cinque volontari con le carte dei bit davanti alla classe. Il docente dice un numero, la classe decide quali carte girare." },
      { fase: "Durante", testo: "Un livello per lezione: numeri, poi testo con i messaggi segreti a coppie, poi immagini con i disegni dettati. Chi finisce fa da controllore per un'altra coppia." },
      { fase: "Dopo", testo: "Il calcolo dell'archivio fotografico della scuola: quante foto ci stanno in una chiavetta? Poi confrontate il peso vero di una foto JPG con quello calcolato e parlate di compressione." },
    ],
    osservare: [
      "Converte da decimale a binario partendo dal bit più grande, senza andare per tentativi.",
      "Usa la parola codifica in modo corretto: una regola condivisa tra chi scrive e chi legge.",
      "Imposta il calcolo del peso di un file (pixel × bit ÷ 8) prima di fare i conti.",
    ],
    consigli: [
      "Lasciate le carte dei bit appese in aula per tutto il percorso: tornano utili anche per gli indirizzi IP e i colori.",
      "Per i più veloci: con 8 carte si arriva a 255. Chiedete perché un byte non arriva a 256.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). I progressi si cancellano con «Ricomincia da zero» nella mappa dei livelli.",
  },
  {
    slug: "interroga-la-macchina",
    titolo: "Interroga la macchina",
    mcId: "MC-DIG-3-02",
    mcTitolo: "Intelligenza Artificiale: concetti, etica e applicazioni",
    classe: 3,
    area: "DIG",
    meccanica: "IA come master",
    pitch:
      "Tre macchine stanno per decidere a scuola: chi orientare all'ITI, a chi prestare un portatile, quali messaggi bloccare. Ognuna nasconde un bias. Con sei domande devi scoprirlo, provarlo con una coppia di domande che cambia una cosa sola e scrivere il rapporto.",
    file: "interroga-la-macchina.html",
    pdf: "interroga-la-macchina-copione-e-regole.pdf",
    copertina: "interroga-la-macchina.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "20-25 minuti", descrizione: "Tre casi: interroghi ogni macchina con 6 domande, poi consegni il rapporto con variabile, prova a coppie, causa e rimedio." },
      { nome: "In classe, il docente fa la macchina", chi: "squadre da 3-4", durata: "45-50 minuti", descrizione: "Il docente risponde dal copione stampato senza mai spiegare la regola; le domande delle squadre si scrivono alla lavagna e valgono per tutti." },
    ],
    impari: [
      "spiegare che una IA addestrata impara le regole dai dati del passato, compresi i loro squilibri",
      "riconoscere un bias: una differenza di trattamento per una ragione che non c'entra con la decisione",
      "distinguere una variabile pertinente da una ingiusta o da una variabile spia (proxy)",
      "usare la prova a coppie: cambiare una sola variabile per sapere che cosa cambia la risposta",
      "proporre un rimedio che corregge il sistema invece di scaricare il problema su chi lo subisce",
      "argomentare chi è responsabile delle decisioni di una macchina",
    ],
    comeSiGioca: [
      "Scegli un caso e leggi che cosa decide la macchina e con quali dati è stata addestrata.",
      "Prepara la domanda scegliendo un valore per ogni variabile e chiedi. Hai 6 domande per caso.",
      "Quando due domande cambiano una sola variabile, il gioco le mette a confronto: la risposta è cambiata?",
      "Scrivi il rapporto: la variabile ingiusta, la coppia di domande che lo prova, da dove viene il bias, che cosa dovrebbe fare la scuola.",
      "Punti: variabile 4, prova 3, causa 2, rimedio 1, più 1 se ti sono bastate 4 domande. Poi la macchina svela la sua regola.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: il copione delle tre macchine (solo per il docente) e una scheda del rapporto per squadra, stampati dal PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Chiedete: una macchina può essere ingiusta se nessuno le ha detto di esserlo? Raccogliete le risposte senza commentarle." },
      { fase: "Durante", testo: "Una macchina per volta. Le squadre dettano le domande, il docente risponde dal copione, la classe compila la tabella alla lavagna. Dieci minuti per il rapporto." },
      { fase: "Dopo", testo: "Il docente svela la regola. Poi il compito di realtà: tre app con IA che usate ogni giorno, che cosa imparano dai vostri dati e quali rischi vedete." },
    ],
    osservare: [
      "Cambia una variabile alla volta invece di fare domande a caso.",
      "Non accusa una variabile solo perché la risposta cambia: si chiede se è pertinente.",
      "Collega il bias ai dati di addestramento e non a un'intenzione della macchina.",
    ],
    consigli: [
      "Dite fin dall'inizio che le macchine sono simulate con risposte preparate: non c'è una vera IA. I bias però imitano casi reali di selezione del personale, credito e moderazione.",
      "Il caso PrestaPC è il più difficile: il quartiere sembra un dato innocuo. Lasciatelo per ultimo.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Il rapporto si può consegnare dopo almeno 2 domande.",
  },
  {
    slug: "la-nostra-citta",
    titolo: "La nostra città",
    mcId: "MC-AMB-2-03",
    mcTitolo: "Città, servizi urbani e pianificazione",
    classe: 2,
    area: "AMB",
    meccanica: "Campagna persistente",
    pitch:
      "Il consiglio comunale dei ragazzi governa Borgoverde per sei sedute. Ogni busta è un problema vero (acqua, energia, trasporti, rifiuti, verde, tecnologia) e ogni decisione resta sulla mappa: dove metti un parco o una fermata decide chi ce l'ha a dieci minuti a piedi.",
    file: "la-nostra-citta.html",
    pdf: "la-nostra-citta-mappa-e-buste.pdf",
    copertina: "la-nostra-citta.webp",
    modalita: [
      { nome: "Da soli o alla LIM", chi: "1 studente o tutta la classe", durata: "6 sedute da 10-15 minuti", descrizione: "Sei buste da aprire in qualsiasi ordine; la città resta salvata sul dispositivo, così si può fare una busta per lezione." },
      { nome: "In classe con la mappa grande", chi: "4 assessorati", durata: "6 sedute da 40-50 minuti", descrizione: "Mappa ingrandita appesa in aula, edifici da incollare, buste chiuse; ogni assessorato tiene un indicatore e un gruppo scrive il giornale." },
    ],
    impari: [
      "riconoscere le zone funzionali di una città: residenziale, centro, industriale, verde",
      "conoscere i principali servizi urbani: scuola, sanità, trasporti, rifiuti, acqua, verde",
      "misurare l'accessibilità di un servizio: quante case lo raggiungono a piedi",
      "valutare una scelta su più indicatori: servizi, traffico, ambiente, bilancio",
      "capire che una decisione può aiutare un quartiere e lasciarne indietro un altro",
      "collegare la città del gioco al quartiere vero della scuola",
    ],
    comeSiGioca: [
      "Guarda la mappa di Borgoverde e gli indicatori di partenza: servizi a portata di casa, traffico, ambiente, bilancio, qualità della vita.",
      "Apri una busta: leggi il problema e il dato, confronta le tre proposte con le loro frecce e il costo.",
      "Se la proposta va su un luogo, scegli il luogo sulla mappa: l'area colorata mostra le case a 3 caselle, circa 10 minuti a piedi.",
      "Guarda l'anteprima degli indicatori e firma la delibera. È definitiva: resta sulla mappa e sul giornale.",
      "Dopo sei sedute, il bilancio di fine mandato confronta la città di partenza con la tua e mostra chi è rimasto indietro.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: la mappa (A3 o ingrandita in A1), gli edifici da ritagliare, le sei buste e la tabella degli indicatori stampati dal PDF; colla o patafix.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Disegnate alla lavagna il percorso casa-scuola di qualche studente: quali servizi incontrano? Poi presentate Borgoverde e i quattro assessorati." },
      { fase: "Durante", testo: "Una busta per seduta: lettura, due minuti per assessorato, prova del righello delle 3 caselle, voto, incollaggio, articolo del giornale." },
      { fase: "Dopo", testo: "Bilancio di fine mandato, poi il compito di realtà: con una mappa online contate i servizi del quartiere della scuola e proponete un miglioramento motivato." },
    ],
    osservare: [
      "Sceglie il luogo di un servizio contando le case servite, non per estetica.",
      "Tiene conto di più indicatori insieme e del bilancio comune a tutte le sedute.",
      "Nota chi resta indietro (un quartiere senza servizi) e lo mette in discussione.",
    ],
    consigli: [
      "Non c'è una scelta giusta per ogni busta: le decisioni migliori dipendono da quelle già prese. È il senso della campagna persistente.",
      "Il bilancio non basta per fare tutto: lasciate che la classe se ne accorga da sola alla terza o quarta busta.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio, anche sui luoghi della mappa). «Nuova città da capo» cancella le decisioni salvate.",
  },
  {
    slug: "commercio-mondiale",
    titolo: "Commercio mondiale",
    mcId: "MC-SIS-3-02",
    mcTitolo: "Economia globale, lavoro e sostenibilità",
    classe: 3,
    area: "SIS",
    meccanica: "Mercato e negoziazione",
    pitch:
      "Valdoria non ha tutto quello che le serve. Per sei anni produci, scegli i salari e tratti con quattro paesi che non dicono mai quanto vale davvero una cosa, tra dazi, siccità e crisi dell'energia. Alla fine tre bilanci, economico, sociale e ambientale, e la mappa di chi dipende da chi.",
    file: "commercio-mondiale.html",
    pdf: "commercio-mondiale-schede-e-regole.pdf",
    copertina: "commercio-mondiale.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "20-25 minuti", descrizione: "Sei anni contro quattro paesi gestiti dal computer, ognuno con il suo carattere: accettano, rifiutano o fanno una controproposta." },
      { nome: "In classe, cinque paesi", chi: "4-6 squadre e il docente", durata: "75-90 minuti", descrizione: "Ogni squadra è un paese con la sua scheda e i gettoni; il docente fa il banco centrale, legge gli eventi e tiene i bilanci alla lavagna." },
    ],
    impari: [
      "spiegare perché i paesi commerciano: nessuno produce bene tutto",
      "capire che il prezzo nasce dalla trattativa e cambia con domanda, offerta ed eventi",
      "riconoscere gli effetti di dazi, crisi dei trasporti e shock dei prezzi",
      "leggere le proprie dipendenze: da chi arriva il cibo, l'energia, la tecnologia",
      "collegare salari, lavoro dignitoso e clausole sociali negli accordi commerciali",
      "valutare uno sviluppo su tre bilanci insieme: economico, sociale, ambientale",
    ],
    comeSiGioca: [
      "Ogni anno metti le tue 4 squadre di lavoro su agricoltura, rinnovabili, estrazione e fabbrica, e scegli salari dignitosi o bassi.",
      "Dal secondo anno arriva un evento: dazio, siccità, crisi dei trasporti, clausola sociale, crisi dell'energia.",
      "Al mercato scegli un paese, decidi che cosa dai e che cosa ricevi e proponi lo scambio. Il paese accetta, rifiuta o fa una controproposta. Tre proposte per paese all'anno.",
      "A fine anno la tua gente consuma cibo, energia e (dal terzo anno) tecnologia: ogni unità che manca abbassa il bilancio sociale.",
      "Dopo sei anni: tre bilanci, giudizio sul più basso dei tre, mappa delle dipendenze e prezzi di riferimento svelati.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: le cinque schede paese, le carte evento e i gettoni stampati dal PDF; un registro degli scambi per squadra.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Guardate le etichette di tre prodotti che avete in classe: da dove arrivano? Disegnate le frecce su un planisfero." },
      { fase: "Durante", testo: "Sei anni da 10-12 minuti: produzione, evento, mercato a voce tra le squadre, consumo. Ogni scambio si scrive sul registro e lo firmano due paesi." },
      { fase: "Dopo", testo: "Ogni paese mostra i tre bilanci e la mappa delle dipendenze. Poi il compito di realtà: il gruppo di acquisto solidale virtuale con cinque prodotti di uso comune." },
    ],
    osservare: [
      "Tratta con una strategia (chi vuole che cosa) invece di accettare il primo prezzo.",
      "Si accorge di una dipendenza prima che un evento la renda un problema.",
      "Argomenta la scelta dei salari pensando a chi la paga, non solo al bilancio economico.",
    ],
    consigli: [
      "Non svelate i prezzi di riferimento prima della fine: scoprire di aver pagato troppo è parte della lezione.",
      "Il giudizio finale guarda il bilancio più basso, non la media: è il modo più semplice per spiegare lo sviluppo sostenibile.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Le controproposte si accettano o si rifiutano con i pulsanti sotto la risposta del paese.",
  },
  {
    slug: "isola-senza-discarica",
    titolo: "L'isola senza discarica",
    mcId: "MC-MAT-1-04",
    mcTitolo: "Rifiuti, riciclaggio e smaltimento",
    classe: 1,
    area: "MAT",
    meccanica: "Mazzo di carte e risorse limitate",
    pitch:
      "Sull'isola di Scoglio Lungo la nave dei rifiuti passa solo la domenica. Da lunedì a sabato scegli come affrontare tre situazioni al giorno con le 5R: più il gradino è alto, meno rifiuti, ma più gettoni d'impegno. Il bidone non deve traboccare.",
    file: "isola-senza-discarica.html",
    pdf: "isola-senza-discarica-carte-e-regole.pdf",
    copertina: "isola-senza-discarica.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10-15 minuti", descrizione: "Una settimana sull'isola: 18 situazioni pescate da un mazzo di 28, eventi annunciati la sera prima, tre stelle a domenica." },
      { nome: "In classe con le carte", chi: "squadre da 3-4 e il docente", durata: "40 minuti + 10 di discussione", descrizione: "Tutte le squadre vivono la stessa settimana letta dal docente; ognuna paga i gettoni e sposta la pedina sulla plancia del bidone." },
    ],
    impari: [
      "mettere in ordine le 5R: Rifiuta, Riduci, Riusa, Ricicla, Recupera",
      "capire perché ridurre e riusare vengono prima del riciclo",
      "riconoscere i rifiuti pericolosi e i RAEE che vanno nei contenitori dedicati",
      "scegliere dove l'impegno toglie più rifiuti, con risorse limitate",
    ],
    comeSiGioca: [
      "Ogni giorno arrivano tre situazioni: la merenda, il pacco online, le pile scariche, la festa.",
      "Per ognuna scegli una risposta: ogni risposta sta su un gradino delle 5R, costa gettoni d'impegno e mette unità nel bidone.",
      "Ogni mattina 4 gettoni nuovi; se ne tengono da parte al massimo 3.",
      "La sera vedi l'evento di domani: festa, ospiti, mercatino del riuso, mareggiata, giornata ecologica.",
      "Domenica arriva la nave: una stella se il bidone non è traboccato, una per almeno 10 situazioni risolte prima di riciclare, una per il bidone a 18 o meno.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: carte situazione ed evento, scala delle 5R, plancia del bidone e gettoni stampati dal PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Ognuno elenca che cosa ha buttato ieri. Dove sarebbe finito, su un'isola senza discarica?" },
      { fase: "Durante", testo: "Sei giorni da 5-6 minuti: tre situazioni lette dal docente, un minuto per decidere, evento della sera." },
      { fase: "Dopo", testo: "Confronto dei bidoni tra squadre, poi il compito di realtà: osservare per un giorno la raccolta della scuola e proporre un'azione per ogni gradino delle 5R." },
    ],
    osservare: [
      "Sceglie il gradino alto dove toglie più rifiuti, non a caso.",
      "Tiene da parte gettoni quando la sera annuncia una festa o gli ospiti.",
      "Spiega perché riciclare tutto non basta.",
    ],
    consigli: [
      "Chi ricicla sempre arriva quasi sempre a domenica con una sola stella: è il momento giusto per discutere perché ridurre viene prima.",
      "Le regole della raccolta differenziata cambiano da comune a comune: confrontatele con quelle del vostro.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio).",
  },
  {
    slug: "router-umani",
    titolo: "Router umani",
    mcId: "MC-COM-3-01",
    mcTitolo: "Telecomunicazioni e reti",
    classe: 3,
    area: "COM",
    meccanica: "Programmazione simultanea",
    pitch:
      "I messaggi della valle viaggiano a pezzi: una parola per pacchetto, con indirizzo e numero. Scrivi prima la tabella di ogni router, poi tutti i pacchetti partono insieme. I cavi lenti fanno la coda, la frana annunciata ne taglia uno, e il destinatario rimette in fila quello che arriva.",
    file: "router-umani.html",
    pdf: "router-umani-mappa-tabelle-e-buste.pdf",
    copertina: "router-umani.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "5 reti crescenti: il primo messaggio, l'ingorgo, la frana, il file grande e tutta la valle, con tre invii per rete." },
      { nome: "In classe con i router umani", chi: "7 router più mittenti, destinatari e osservatori", durata: "45 minuti", descrizione: "Sette studenti fanno i router con la scheda-tabella, i fili di lana sono i cavi, le buste numerate sono i pacchetti; il docente scandisce i passi e taglia un filo." },
    ],
    impari: [
      "spiegare perché un messaggio viaggia diviso in pacchetti con indirizzo e numero d'ordine",
      "scrivere una tabella di instradamento: per ogni rete di destinazione, il vicino a cui passare il pacchetto",
      "riconoscere una congestione e dividere il traffico su strade diverse",
      "prevedere un percorso alternativo prima che un collegamento si guasti",
      "riassemblare un messaggio arrivato in disordine usando i numeri d'ordine",
    ],
    comeSiGioca: [
      "Leggi i messaggi: chi spedisce, a quale indirizzo, quanti pacchetti, e se c'è una frana annunciata.",
      "Tocca ogni router e scegli, per ogni rete di destinazione, il vicino a cui passare i pacchetti. Le frecce sulla mappa mostrano la strada.",
      "Dalla rete 3 aggiungi una seconda strada: se guasto, oppure a turno per far lavorare due cavi insieme.",
      "Invia: a ogni passo un cavo porta un pacchetto per verso (la fibra due), gli altri aspettano in coda.",
      "Se un pacchetto si perde o il messaggio arriva tardi, il resoconto spiega dove e perché: correggi le tabelle, hai tre invii.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, meglio con lo schermo largo.",
      "In classe: un gomitolo di lana, forbici, la mappa della valle, le schede-tabella dei router, le buste-pacchetto, il foglio del destinatario e le carte frana, tutto nel PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC, quando pacchetti, indirizzo IP e router sono stati nominati. Disponete i sette router come sulla mappa e tendete i fili." },
      { fase: "Durante", testo: "Dieci minuti per compilare le tabelle parlando solo con i vicini, poi le tabelle si girano. Il docente scandisce i passi, controlla una busta per filo e a un certo passo taglia il cavo della carta frana." },
      { fase: "Dopo", testo: "Alla lavagna: passo di arrivo di ogni frase, buste nel cestino, coda più lunga. Poi il collegamento con la rete vera: chi aggiorna le tabelle e che cosa fa TCP con i pacchetti persi." },
    ],
    osservare: [
      "Prima di inviare conta quanti pacchetti dovranno passare sullo stesso cavo.",
      "Mette la seconda strada nel router prima del cavo a rischio e controlla che anche i router di quella strada abbiano la riga.",
      "Usa le parole della MC (pacchetto, indirizzo, router, instradamento, congestione, ridondanza) per spiegare una correzione.",
    ],
    consigli: [
      "Non spiegate la coda prima della rete 2 dei «Da soli»: scoprirla guardando i pacchetti fermi è il cuore del gioco.",
      "In classe fate scandire i passi a un ritmo regolare e vietate di cambiare la tabella durante l'invio: la programmazione simultanea si capisce solo così.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Tocca un router sulla mappa o il suo nome per aprire la tabella; i menu scelgono vicino e seconda strada.",
  },
  {
    slug: "quadro-guasto",
    titolo: "Il quadro guasto",
    mcId: "MC-ENE-3-04",
    mcTitolo: "Elettricità e circuiti",
    classe: 3,
    area: "ENE",
    meccanica: "Cooperativo asimmetrico",
    pitch:
      "Da una parte lo schema elettrico, dall'altra il circuito vero sul banco: non si vedono mai insieme. Con poche misure del tester trovi la lampadina bruciata, il filo interrotto, il fusibile saltato o l'interruttore montato male, e spieghi perché.",
    file: "quadro-guasto.html",
    pdf: "quadro-guasto-carte-e-regole.pdf",
    copertina: "quadro-guasto.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10-15 minuti", descrizione: "Otto guasti in un laboratorio di riparazioni: passi dal banco allo schema, misuri con il tester (6 misure a caso) e dichiari il guasto." },
      { nome: "In classe con le carte", chi: "coppie o terne", durata: "10-12 minuti a caso", descrizione: "Carte ruolo Schema, Circuito e Tester che non si mostrano: ci si parla con le parole giuste, ogni misura costa un gettone." },
    ],
    impari: [
      "leggere uno schema elettrico con i simboli normalizzati",
      "prevedere tensioni e resistenze in serie e in parallelo",
      "usare la legge di Ohm (I = V / R) per spiegare che cosa si vede",
      "trovare un guasto per esclusione, con il minor numero di misure",
    ],
    comeSiGioca: [
      "Al banco guardi quali lampadine sono accese e apri e chiudi l'interruttore: è gratis.",
      "Con il tester misuri la tensione tra due morsetti (pila attaccata) o la resistenza (pila staccata). Ogni misura costa 1.",
      "Sullo schema leggi i simboli, escludi i sospetti e dichiari il guasto: quale componente e che cosa ha.",
      "Poi scegli perché il circuito si comportava così, tra una spiegazione giusta e due idee sbagliate.",
      "Tre stelle: guasti trovati e spiegati, diagnosi dimostrate dalle misure, poche misure oltre il minimo.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: per ogni caso le carte Schema, Circuito e Tester, la carta «Come si legge il tester» e 8 gettoni misura, stampati dal PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione su serie, parallelo e legge di Ohm. Ripassate i simboli e che cosa segna il tester ai capi di un filo, di una lampadina e di un punto aperto." },
      { fase: "Durante", testo: "Un minuto di lettura in silenzio, poi Circuito chiede le misure a Tester, Schema esclude i sospetti. Il gruppo dichiara il guasto al docente, con la misura che lo dimostra." },
      { fase: "Dopo", testo: "Si girano le carte e si confronta lo schema con il banco. Discussione: perché in una serie interrotta tutta la tensione si trova ai capi del punto aperto?" },
    ],
    osservare: [
      "Misura prima la pila, poi divide il circuito in tratti invece di provare un componente alla volta.",
      "Interpreta 4,5 V ai capi di un tratto come «il punto aperto è qui dentro».",
      "Dichiara solo quando le misure escludono gli altri guasti, e sa dire quale misura lo dimostra.",
    ],
    consigli: [
      "Chi misura ogni componente trova il guasto ma spreca il tester: chiedete quale misura avrebbe escluso metà dei sospetti in un colpo.",
      "Il circuito vero si prova solo con pile a bassa tensione, mai sull'impianto di casa: ricordatelo quando si parla di elettricisti.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). I morsetti e l'interruttore sul banco sono pulsanti: due morsetti mettono i puntali.",
  },
  {
    slug: "il-podere",
    titolo: "Il podere",
    mcId: "MC-ALI-2-01",
    mcTitolo: "Tecniche agronomiche e coltivazioni",
    classe: 2,
    area: "ALI",
    meccanica: "Sistema vivo",
    pitch:
      "Otto anni, quattro campi. Per ogni campo scegli coltura, concime, irrigazione e difesa. Il raccolto lo vedi subito, ma il suolo, l'acqua e i parassiti rispondono l'anno dopo: la monocoltura rende e poi crolla.",
    file: "il-podere.html",
    pdf: "il-podere-plance-e-regole.pdf",
    copertina: "il-podere.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: 8 anni nel podere, con il perché di ogni raccolto e di ogni crollo." },
      { nome: "In classe con le plance", chi: "squadre da 4", durata: "45 minuti", descrizione: "Ogni squadra è un'azienda agricola con la sua plancia; tutte vivono le stesse annate pescate dal docente. Si stampa dal PDF." },
    ],
    impari: [
      "spiegare perché la rotazione delle colture mantiene fertile il suolo e tiene bassi i parassiti",
      "riconoscere che le leguminose e il sovescio rimettono azoto, mentre cereali e ortaggi lo consumano",
      "confrontare concime organico e chimico, lotta integrata e chimica, effetti subito ed effetti dopo",
      "scegliere l'irrigazione a goccia dove serve e risparmiare acqua nelle annate di siccità",
    ],
    comeSiGioca: [
      "Ogni anno, prima di seminare, conosci la previsione: siccità, gelata, attacco di parassiti o annata normale.",
      "Per ognuno dei quattro campi scegli la coltura, il concime, l'irrigazione e la difesa. Sotto il campo vedi quanto renderà quest'anno e quanto spendi.",
      "Al raccolto ogni campo spiega che cosa ha tolto monete: nutrienti, sete, parassiti o gelo.",
      "Le scelte lasciano effetti per l'anno dopo: fertilità e parassiti dei campi, acqua nell'invaso, biodiversità del podere.",
      "Dopo 8 anni una stella per il raccolto, una per il suolo sano e una per l'acqua risparmiata.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra la plancia del podere, il registro delle annate e la carta delle scelte; per il docente le carte evento e la tabella di arbitraggio. Matite e gomme.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate una plancia, un registro e una carta delle scelte per squadra; la tabella di arbitraggio la tiene il docente o il contabile di ogni squadra." },
      { fase: "Durante", testo: "Ogni anno: previsione, semina scritta nel registro, raccolto calcolato con la tabella, effetti in ritardo segnati a matita sulla plancia, poi il docente pesca la carta dell'anno dopo. I ruoli (agronomo, tecnico dell'acqua, difesa, contabile) ruotano ogni anno." },
      { fase: "Dopo", testo: "Confrontate i registri: chi ha guadagnato di più nei primi due anni e chi alla fine? Collegate la discussione all'esperimento della MC: due piantine, con e senza concime, o un'aiuola a rotazione nell'orto della scuola." },
    ],
    osservare: [
      "Lo studente pianifica su più anni: mette una leguminosa o il sovescio prima di una coltura che consuma azoto.",
      "Spiega un crollo del raccolto con la sua causa ritardata (monocoltura, insetticida ripetuto, invaso vuoto) e non con la sfortuna.",
      "Nelle annate di siccità sceglie dove usare l'acqua invece di irrigare tutto.",
    ],
    consigli: [
      "Il primo anno lasciate provare la monocoltura di pomodori a chi la vuole: il crollo al terzo anno insegna più di una spiegazione.",
      "I numeri sono un modello a punteggio: chiedete sempre quale relazione vera c'è dietro (Rhizobium, humus, evaporazione, resistenza agli insetticidi).",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra i gruppi di scelte, frecce per cambiare opzione, Invio sui pulsanti). La partita si salva da sola e si riprende dalla schermata iniziale.",
  },
  {
    slug: "aula-in-scala",
    titolo: "L'aula in scala",
    mcId: "MC-DIS-1-02",
    mcTitolo: "Scale di rappresentazione e quotatura di base",
    classe: 1,
    area: "DIS",
    meccanica: "Sandbox di progetto",
    pitch:
      "Tre commesse: l'aula della 1ª B in scala 1:50, l'angolo lettura in 1:20, il laboratorio nella scala che scegli tu. Ritagli le sagome dei mobili in scala, rispetti passaggi e distanze del brief, scrivi le quote: il costruttore mette i mobili veri dove li hai disegnati.",
    file: "aula-in-scala.html",
    pdf: "aula-in-scala-piante-sagome-e-regole.pdf",
    copertina: "aula-in-scala.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15-20 minuti", descrizione: "Sul computer o sul tablet: tre piante da arredare, fino a tre collaudi ciascuna, con il perché di ogni errore." },
      { nome: "In classe, studi di progettazione", chi: "squadre da 3-4", durata: "60-120 minuti", descrizione: "Piante su carta quadrettata, sagome da ritagliare e catalogo stampati al 100 % dal PDF; le squadre si collaudano a vicenda con il righello e la tabella di arbitraggio." },
    ],
    impari: [
      "trasformare una misura vera in una misura sul disegno, e viceversa, in scala 1:20, 1:50, 1:100",
      "passare da una scala all'altra controllando il risultato intermedio (dal catalogo in 1:5 alla pianta in 1:20)",
      "scegliere la scala più adatta al foglio disponibile",
      "quotare un disegno: linee di riferimento, linea di quota, frecce e cifra con la misura vera",
    ],
    comeSiGioca: [
      "Leggi il brief: mobili, passaggi di almeno 80-120 cm dalla porta, distanze dalla lavagna o dalla finestra, quote da scrivere.",
      "Ritaglia le sagome: per ogni mobile scrivi in millimetri quanto diventa sul disegno in quella scala.",
      "Disponi i mobili sulla pianta quadrettata: le posizioni si leggono in millimetri, il brief è in centimetri. Il tratteggio è lo spazio d'uso (sedie, ante) da lasciare libero.",
      "Scrivi le cifre di quota in centimetri veri e chiedi il collaudo: punti per sagome, mobili, passaggi, distanze, quote, con la spiegazione di ogni errore.",
      "Prima di correggere scegli che cosa vuoi migliorare e perché; il collaudo dopo dice se l'ipotesi era giusta. Tre stelle alla fine delle tre commesse.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: per ogni squadra le schede delle commesse, le piante in scala, le sagome della 1ª B, il catalogo in 1:5, il riquadro del laboratorio e il foglio quadrettato, stampati al 100 %; righello, matita, forbici; tabella di arbitraggio e scheda revisione.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione sulle scale. Stampate il PDF al 100 % (senza adattare alla pagina) e controllate col righello una sagoma: il banco della 1ª B deve misurare 28 mm." },
      { fase: "Durante", testo: "Ogni squadra trasforma il brief in millimetri prima di disegnare, dispone le sagome e quota. Poi le squadre si scambiano le piante e si collaudano con la tabella di arbitraggio; prima di correggere scrivono che cosa cambiano e perché." },
      { fase: "Dopo", testo: "Confrontate le scale scelte per il laboratorio e gli errori più frequenti. Poi il compito di realtà: misurare un oggetto della scrivania e disegnarne la pianta quotata alla scala più adatta per un A4." },
    ],
    osservare: [
      "Converte con il passaggio da centimetri a millimetri esplicito, e sa dire in quale passaggio ha sbagliato.",
      "Trasforma i vincoli del brief in millimetri prima di disporre i mobili, invece di correggere a tentativi.",
      "Scrive sulla quota la misura vera, non quella del disegno, e motiva la scelta della scala con il foglio disponibile.",
    ],
    consigli: [
      "Passaggi e distanze sono richieste del brief del gioco, non le norme di sicurezza delle scuole: ditelo, e se volete leggete le norme a parte.",
      "Nella 1ª B le sagome di carta sono già pronte: fatele misurare prima di ritagliarle, è la lettura dal disegno al vero.",
    ],
    comandi: "Mouse, tocco o tastiera: Tab per scegliere un mobile, frecce per spostarlo di 1 mm (Maiuscole: 5 mm), R per ruotarlo, Canc per toglierlo. Dopo un collaudo non approvato il disegno si sblocca quando hai scelto che cosa migliorare e perché.",
  },
  {
    slug: "cifra-e-rompi",
    titolo: "Cifra e rompi",
    mcId: "MC-INF-2-02",
    mcTitolo: "Crittografia e sicurezza digitale: proteggere le informazioni",
    classe: 2,
    area: "INF",
    meccanica: "Attacco e difesa",
    pitch:
      "Prima rompi i messaggi cifrati delle Volpi contando le lettere invece di provare a caso. Poi proteggi i tuoi: la spia conosce il metodo, quindi il segreto deve stare nella chiave.",
    file: "cifra-e-rompi.html",
    pdf: "cifra-e-rompi-dischi-buste-e-regole.pdf",
    copertina: "cifra-e-rompi.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: tre messaggi da rompere, tre da proteggere e il problema del lucchetto." },
      { nome: "In classe con le buste", chi: "squadre da 3-4", durata: "50 minuti", descrizione: "Le squadre rompono le buste delle Volpi con il disco cifrante, poi cifrano un messaggio e lo scambiano con la squadra vicina. Tutto si stampa dal PDF." },
    ],
    impari: [
      "cifrare e decifrare con Cesare, sostituzione e Vigenère, distinguendo metodo e chiave",
      "usare le frequenze delle lettere italiane e le parole probabili per rompere un cifrario",
      "spiegare che cos'è lo spazio delle chiavi e perché una chiave lunga e non comune è più sicura",
      "capire con il lucchetto la differenza tra chiave pubblica e chiave privata",
    ],
    comeSiGioca: [
      "Hai 32 minuti per leggere tre messaggi cifrati: sai il metodo, ti manca la chiave.",
      "Ogni strumento costa minuti: provare una chiave 1, contare le lettere 2, cercare una parola probabile 2. Girare il disco e scrivere ipotesi è gratis.",
      "Poi scegli metodo e chiave per tre tuoi messaggi. Ogni lettera di chiave costa un punto fatica al compagno che deve decifrare: ne hai 15.",
      "Le Volpi attaccano con gli stessi strumenti e vedi passo per passo quanti minuti servono loro: il messaggio resiste se il loro tempo finisce prima.",
      "Alla fine il lucchetto: come ricevere un segreto senza esservi mai accordati su una chiave. Tre stelle per letto, letto in fretta e difeso.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: dischi cifranti da ritagliare (con un fermacampione), tabella delle frequenze, tre buste delle Volpi per squadra, scheda di difesa; soluzioni e tabella di arbitraggio per il docente.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate e ritagliate i dischi, preparate le tre buste per squadra; le soluzioni restano al docente." },
      { fase: "Durante", testo: "Venti minuti per rompere le buste con il cronometro, venti per cifrare un messaggio e scambiarlo con la squadra a destra: sulla busta si scrive il metodo, mai la chiave. Il docente arbitra con la tabella." },
      { fase: "Dopo", testo: "Confrontate le strategie: chi ha provato le chiavi una per una, chi ha contato le lettere? Poi il lucchetto: come manda un segreto chi non si è mai accordato su una chiave? Collegate al lucchetto di HTTPS nel browser." },
    ],
    osservare: [
      "Lo studente smette di provare le chiavi a caso e parte dalla lettera più frequente.",
      "Distingue metodo e chiave: accetta che il metodo sia noto e protegge la chiave.",
      "Sceglie la lunghezza della chiave in base a quanto tempo ha chi attacca, non sempre la massima.",
    ],
    consigli: [
      "Il Vigenère è il passo difficile: lasciate che la squadra arrivi da sola all'idea delle colonne, poi aiutatela con la lunghezza della chiave.",
      "Ricordate che i cifrari del gioco sono storici: un computer li rompe in un istante. Servono a capire le idee che stanno anche nei sistemi moderni.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Le ipotesi della sostituzione si scrivono nelle caselle; i pulsanti degli indizi girano il disco e le rotelle senza costare minuti.",
  },
  {
    slug: "campione-misterioso",
    titolo: "Il campione misterioso",
    mcId: "MC-MAT-1-01",
    mcTitolo: "Classificare i materiali per proprietà",
    classe: 1,
    area: "MAT",
    meccanica: "Cooperativo asimmetrico",
    pitch:
      "Nel laboratorio prove arrivano scatole chiuse: dentro c'è uno di 12 materiali. Con pochi test (densità, calamita, corrente, calore, graffio, piegatura, luce) la tabella si sfoltisce finché resta un solo materiale. Poi bisogna dire a che cosa serve, e perché.",
    file: "campione-misterioso.html",
    pdf: "campione-misterioso-carte-e-regole.pdf",
    copertina: "campione-misterioso.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10-15 minuti", descrizione: "5 campioni da riconoscere con 14 gettoni-prova, poi un uso adatto per ognuno motivato con una proprietà." },
      { nome: "In classe con le carte", chi: "squadre da 3-4 e il docente", durata: "40 minuti + 10 di discussione", descrizione: "Ogni ruolo ha i suoi strumenti e vede solo i suoi referti: li racconta a parole. Il docente pesca il campione e arbitra." },
    ],
    impari: [
      "riconoscere un materiale dalle sue proprietà fisiche e meccaniche",
      "sapere quali materiali conducono corrente e calore e quali sono attirati dalla calamita",
      "scegliere il test che separa meglio i materiali, ragionando per esclusione",
      "collegare una proprietà alla funzione dell'oggetto in cui il materiale è usato",
    ],
    comeSiGioca: [
      "Arriva un campione chiuso in una scatola: può essere uno di 12 materiali, dal sughero all'acciaio.",
      "Scegli un test: costa 1 gettone e ti dà un referto, per esempio «affonda, densità tra 2 e 3» o «la lampadina si accende».",
      "Nella tabella compare che cosa darebbe quel test con ogni materiale: escludi quelli che non tornano.",
      "Quando resta un materiale consegnalo, poi scegli tra tre usi quello adatto e la proprietà che lo spiega.",
      "Dopo 5 campioni: una stella per 4 campioni riconosciuti, una per non più di 11 test, una per 4 usi giusti e motivati.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: schede ruolo, carte risultato, plancia della squadra, carte impiego, carte campione e tabella di arbitraggio stampate dal PDF, gettoni.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Toccate il banco e la gamba di metallo della sedia: quale sembra più fredda, e perché? Ripassate le parole delle proprietà: conduttore, isolante, elastico, fragile, trasparente." },
      { fase: "Durante", testo: "Squadre da 4 ruoli. La squadra sceglie un test, il ruolo che ha lo strumento paga il gettone e riceve di nascosto il referto, poi lo racconta senza mostrarlo. Tre campioni, gli stessi per tutte le squadre." },
      { fase: "Dopo", testo: "Confronto: quale test avete fatto per primo e quanti ne sono serviti? Poi il compito di realtà: 5 oggetti di casa, per ognuno il materiale e la proprietà che lo rende adatto." },
    ],
    osservare: [
      "Sceglie il primo test pensando a quanti materiali separa, non a caso.",
      "Usa le parole giuste: conduttore, isolante, elastico, fragile, densità.",
      "Motiva l'uso con la proprietà che conta, non con una proprietà vera ma irrilevante.",
    ],
    consigli: [
      "Il primo test più utile è quasi sempre la densità: lasciate che le squadre lo scoprano e chiedete perché.",
      "Per classi esperte coprite le colonne della plancia con strisce di carta e scopritele solo dopo il test: così le proprietà si ricordano a memoria.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio).",
  },
  {
    slug: "torri-di-cubetti",
    titolo: "Torri di cubetti",
    mcId: "MC-DIS-2-02",
    mcTitolo: "Assonometria cavaliera e isometrica",
    classe: 2,
    area: "DIS",
    meccanica: "Progressione a livelli",
    pitch:
      "Dalla pianta quotata disegni torri di cubetti spigolo dopo spigolo, su una griglia isometrica e su una cavaliera; poi al contrario, dal disegno ricostruisci il solido. Quattro livelli, e salendo gli aiuti spariscono.",
    file: "torri-di-cubetti.html",
    pdf: "torri-di-cubetti-griglie-carte-e-regole.pdf",
    copertina: "torri-di-cubetti.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12-15 minuti", descrizione: "12 tappe in 4 livelli: dal cubo ai solidi con parti nascoste. Scegli la griglia giusta, disegni solo gli spigoli che si vedono, leggi i disegni." },
      { nome: "In classe con le griglie", chi: "terne", durata: "40-50 minuti", descrizione: "Costruttore, disegnatore e controllore si scambiano il ruolo a ogni carta-solido. Fogli con le griglie e carte si stampano dal PDF; i cubetti veri aiutano." },
    ],
    impari: [
      "disegnare un solido in assonometria isometrica: assi a 30°, tutte le misure in vera grandezza",
      "disegnare lo stesso solido in cavaliera: faccia davanti vera, profondità a 45° ridotta a metà",
      "distinguere gli spigoli che si vedono da quelli nascosti, e le linee tra cubetti dagli spigoli",
      "leggere un disegno assonometrico e ricostruire la pianta quotata, anche delle parti che non si vedono",
    ],
    comeSiGioca: [
      "A ogni tappa disegni o leggi un solido fatto di cubetti, in isometrica o in cavaliera.",
      "Per disegnare scegli prima la griglia giusta tra tre, poi tocchi due punti per tracciare uno spigolo lungo un asse.",
      "Per leggere tocchi i quadretti della pianta e scrivi quanti cubetti ha ogni colonna.",
      "Hai 3 controlli per tappa: il gioco segna in rosso gli spigoli nascosti o sbagliati e dice quanti ne mancano, asse per asse.",
      "Ogni livello toglie qualche aiuto: scatola fantasma, colori degli assi, contatore, anteprima. Alla fine 3 stelle con obiettivi chiari.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni studente un foglio con la griglia isometrica e uno con la cavaliera; per ogni terna le carte-solido e il promemoria degli assi; le soluzioni al docente. Tutto nel PDF. Se ci sono, 12-15 cubetti per terna.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo le proiezioni ortogonali (MC-DIS-2-01) e la scheda ESPLORA della MC. Stampate le griglie e le carte; le soluzioni restano al docente." },
      { fase: "Durante", testo: "Il costruttore legge la carta e monta il solido con i cubetti, il disegnatore disegna sulla griglia senza vedere la carta, il controllore verifica assi, misure e spigoli nascosti. Poi si chiama il docente." },
      { fase: "Dopo", testo: "Confrontate la scala in isometrica e in cavaliera alla lavagna. Chiedete quale metodo scegliere per un mobile da montare, e perché." },
    ],
    osservare: [
      "Lo studente dimezza la profondità in cavaliera senza che glielo si ricordi, e lascia l'isometrica in vera grandezza.",
      "Non disegna gli spigoli nascosti: si chiede da dove guarda il solido.",
      "Nella torre nascosta ricava i cubetti che non si vedono dal totale, e lo spiega.",
    ],
    consigli: [
      "Lasciate sbagliare la prima volta il «fil di ferro»: il controllo che segna in rosso gli spigoli nascosti insegna più di una regola detta prima.",
      "Se in classe ci sono cubetti veri, fateli girare: guardare il solido dall'angolo giusto chiarisce quali facce si vedono.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Sulla griglia le frecce spostano tra i punti, Invio traccia, Esc stacca la matita. Nella pianta frecce su e giù o le cifre da 0 a 3.",
  },
  {
    slug: "la-gru",
    titolo: "La gru",
    mcId: "MC-ENE-3-01",
    mcTitolo: "Macchine semplici e principi di meccanica",
    classe: 3,
    area: "ENE",
    meccanica: "Motore produttivo",
    pitch:
      "Un cantiere, una gru e una squadra che tira 500 N. Accetti commesse sempre più pesanti e combini leve, rampe, carrucole, paranchi e verricelli per sollevarle: il vantaggio meccanico riduce la forza, ma allunga la corda da tirare.",
    file: "la-gru.html",
    pdf: "la-gru-carte-plancia-e-regole.pdf",
    copertina: "la-gru.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12 minuti", descrizione: "Sul computer o sul tablet: 8 commesse, dalla malta alla statua di bronzo, con la tabella dei calcoli e il perché di ogni carico che non sale." },
      { nome: "In classe con le carte", chi: "squadre da 4", durata: "45 minuti", descrizione: "Ogni squadra è un'impresa di sollevamenti con plancia e tabella dei calcoli; il docente scopre le commesse e controlla con la tabella di arbitraggio. Si stampa dal PDF." },
    ],
    impari: [
      "calcolare il peso di un carico e la forza che serve con una macchina semplice: F = P : VM",
      "trovare il vantaggio meccanico di leva (bF : bR), piano inclinato (l : h), carrucole, paranco e verricello",
      "riconoscere i tre generi di leva e capire quando una leva aiuta in forza e quando in spostamento",
      "spiegare perché le macchine non fanno risparmiare lavoro: la forza diminuisce, la strada aumenta",
    ],
    comeSiGioca: [
      "A ogni turno la bacheca offre due commesse: massa, altezza, tempo massimo e paga. Ne scegli una, e va fatta.",
      "Calcoli il vantaggio meccanico che serve: peso del carico diviso la forza della squadra (250 N per operaio).",
      "In cantiere monti la macchina: leva, rampa o gru con carrucole e paranchi, a mano o con il verricello. Se manca, la compri.",
      "La tabella dei calcoli mostra forza, strada e tempo. Se la forza non basta il carico non sale; se il VM è troppo alto arrivi in ritardo e prendi metà paga.",
      "Dopo 8 commesse una stella per tutti i carichi su, una per la puntualità e una per la cassa.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra la plancia del cantiere e una serie di carte macchina; per il docente le carte commessa divise per livello e la tabella di arbitraggio. Una calcolatrice per squadra.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC sulle sei macchine semplici. Stampate una plancia per squadra e le carte macchina del negozio; la tabella di arbitraggio resta al docente." },
      { fase: "Durante", testo: "Il docente scopre due commesse a turno. Ogni impresa sceglie, compra, compila la riga della tabella dei calcoli e consegna; il docente controlla forza e tempo. I ruoli (capocantiere, ingegnere, magazziniere, verificatore) ruotano a ogni commessa." },
      { fase: "Dopo", testo: "Confrontate le plance: chi ha usato il VM più alto e perché è arrivato in ritardo? Poi la prova dal vero con dinamometro e carrucola da laboratorio: la forza misurata è un po' più alta del calcolo, ed è l'attrito." },
    ],
    osservare: [
      "Prima di accettare una commessa lo studente calcola il VM che serve e lo confronta con le macchine che ha.",
      "Sceglie il vantaggio meccanico sufficiente, non il più grande, e sa dire che cosa paga in cambio (corda, giri, tempo).",
      "Riconosce il genere di una leva dalla posizione di fulcro, forza e resistenza, e sa perché il 3° genere ha VM minore di 1.",
    ],
    consigli: [
      "Il primo turno lasciate sbagliare chi monta la sola carrucola fissa sui sacchi di cemento: la spiegazione del carico che non sale vale più di una regola.",
      "Fate notare la riga del lavoro nella tabella: F × s è sempre uguale a P × h. È il principio di conservazione dell'energia della MC.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra le scelte, frecce per cambiare opzione nei gruppi, Invio sui pulsanti). La partita si salva da sola e si riprende dalla schermata iniziale.",
  },
  {
    slug: "il-bacino",
    titolo: "Il bacino",
    mcId: "MC-AMB-2-05",
    mcTitolo: "Il ciclo artificiale dell'acqua: acquedotto, depurazione e risorsa idrica",
    classe: 2,
    area: "AMB",
    meccanica: "Sistema vivo",
    pitch:
      "Dodici settimane di siccità: sei il tecnico dell'acquedotto di un paese. L'invaso cala, i tubi perdono il 42% dell'acqua, il depuratore non regge i temporali. Riparare, potenziare e riusare funziona, ma solo dopo qualche settimana.",
    file: "il-bacino.html",
    pdf: "il-bacino-plance-e-carte.pdf",
    copertina: "il-bacino.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: 12 settimane d'estate, con il giro dell'acqua passaggio per passaggio e il perché di ogni giorno senza acqua." },
      { nome: "In classe con le plance", chi: "squadre da 4", durata: "45 minuti", descrizione: "Ogni squadra gestisce l'acquedotto del suo paese con plancia, registro e carte azione; tutte vivono le stesse settimane pescate dal docente. Si stampa dal PDF." },
    ],
    impari: [
      "mettere in ordine le fasi del ciclo artificiale dell'acqua, dalla captazione alla restituzione al fiume",
      "spiegare perché le perdite di rete sprecano acqua già captata, potabilizzata e pompata",
      "riconoscere che una fognatura mista manda in crisi il depuratore quando piove",
      "valutare riuso, risparmio e razionamento in una siccità, con effetti subito ed effetti dopo",
    ],
    comeSiGioca: [
      "Ogni settimana conosci il tempo di questa e delle tre dopo: settimane secche, ondate di calore, temporali, turisti.",
      "Con i fondi scegli le azioni: riparare un tratto di rete, campagna di risparmio, turnazione, impianto di riuso, depuratore più grande, autobotte.",
      "Prima di decidere vedi lo schema del ciclo con i numeri di ogni passaggio e per quante settimane basta l'invaso.",
      "Dopo la settimana ogni passaggio spiega che cosa è successo: acqua persa nei tubi, giorni senza acqua, fogna non depurata, salute del fiume.",
      "Dopo 12 settimane una stella per l'acqua sempre nelle case, una per il fiume sano e una per le perdite ridotte.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra la plancia del paese, il registro delle settimane e le carte azione; per il docente le carte evento e la tabella di arbitraggio. Matite e gomme.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC sulle sei tappe dell'acqua. Stampate una plancia, un registro e le carte azione per squadra; la tabella di arbitraggio va al docente e al tecnico della rete." },
      { fase: "Durante", testo: "Ogni settimana: il docente legge l'evento e la previsione, la squadra sceglie e paga le azioni, poi segue la plancia dal passaggio 1 all'8 con la tabella. I ruoli (invaso, rete, depuratore e fiume, sindaco) ruotano ogni due settimane." },
      { fase: "Dopo", testo: "Confrontate i registri: chi ha riparato la rete per primo? Chi ha avuto il fiume sporco col temporale? Collegate al compito di realtà della MC: il dossier sull'acqua della scuola e i dati sulle perdite del vostro gestore." },
    ],
    osservare: [
      "Lo studente investe presto su opere che rendono dopo (rete, riuso, depuratore) invece di aspettare l'emergenza.",
      "Spiega un giorno senza acqua con la sua causa nel ciclo (invaso vuoto, perdite, potabilizzatore al limite) e non con la sfortuna.",
      "Usa le previsioni: potenzia il depuratore prima del temporale e spegne il riuso con l'ondata di calore.",
    ],
    consigli: [
      "Lasciate giocare la prima partita senza suggerimenti: chi ripara la rete solo quando manca l'acqua scopre da solo che il cantiere arriva troppo tardi.",
      "I numeri sono un modello a punteggio, tranne il 42% di perdite che è il dato medio italiano della MC: chiedete di cercare quello del vostro Comune.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra le azioni, Spazio per sceglierle, Invio sui pulsanti); i tratti di rete si scelgono anche toccando la mappa. La partita si salva da sola e si riprende dalla schermata iniziale.",
  },
  {
    slug: "motore-che-mente",
    titolo: "Il motore che mente",
    mcId: "MC-DIG-1-02",
    mcTitolo: "Ricerca e valutazione delle fonti online",
    classe: 1,
    area: "DIG",
    meccanica: "Attacco e difesa",
    pitch:
      "Tre ricerche per la prof e un motore che in cima mette chi paga. Scegli le parole giuste, verifica le pagine con strumenti che costano minuti e non farti ingannare dalle pagine false, sempre più credibili.",
    file: "motore-che-mente.html",
    pdf: "motore-che-mente-buste-indizi-e-regole.pdf",
    copertina: "motore-che-mente.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: tre ricerche (il polpo, Pompei, il Sole), tre informazioni vere da trovare per ognuna." },
      { nome: "In classe con le buste", chi: "squadre da 3-4", durata: "50 minuti", descrizione: "Le squadre aprono le buste con le pagine stampate e comprano gli indizi dal docente con i gettoni minuto. Alla fine ogni squadra inventa una pagina trappola per la squadra vicina." },
    ],
    impari: [
      "scegliere parole chiave precise e usare gli operatori di ricerca semplici (il meno e le virgolette)",
      "valutare una fonte con criteri verificabili: indirizzo, chi siamo, autore e data, fonti citate",
      "usare la lettura laterale e la ricerca dell'immagine quando gli indizi veloci non bastano",
      "distinguere una fonte citabile da una vera ma non citabile, e citare correttamente una fonte digitale",
    ],
    comeSiGioca: [
      "La prof chiede tre informazioni su un argomento. Scegli fino a 4 parole e operatori da aggiungere alla ricerca: cercare costa 1 minuto.",
      "Tra i risultati ci sono pagine sponsorizzate, enciclopedie, musei, blog, pagine acchiappaclic e pagine false. Leggere una pagina costa 1 minuto.",
      "Ogni strumento di verifica costa minuti: indirizzo 1, chi siamo 2, autore e data 1, fonti 1, lettura laterale 2, immagine 2.",
      "Metti 3 informazioni nel quaderno e consegna: la prof corregge, toglie punti per le false e mostra gli indizi che c'erano.",
      "A ogni ricerca le pagine false diventano più credibili. Tre stelle: nessuna bufala, fonti citabili, tempo avanzato.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: tre buste per squadra (pagina dei risultati e carte pagina), carte strumento, gettoni minuto, quaderno di squadra, scheda «pagina trappola»; scheda degli indizi e soluzioni per il docente.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate e ritagliate le carte pagina di ogni busta e i gettoni; la scheda degli indizi e le soluzioni restano al docente." },
      { fase: "Durante", testo: "Cinque minuti per scegliere le parole, poi otto minuti per busta: le squadre consegnano carta strumento e gettoni, il docente legge l'indizio. Alla fine ogni squadra scrive una pagina trappola e la scambia con la squadra a destra." },
      { fase: "Dopo", testo: "Confrontate le strategie: chi ha controllato tutto e ha finito il tempo, chi si è fidato dell'aspetto? Che cosa ha tradito la finta enciclopedia della terza busta? Scrivete insieme la citazione di una fonte usata." },
    ],
    osservare: [
      "Lo studente legge l'etichetta «Sponsorizzato» e l'indirizzo prima di aprire una pagina.",
      "Usa la lettura laterale quando autore e fonti sembrano a posto ma qualcosa non torna.",
      "Distingue un'informazione vera presa da un blog da una presa da una fonte citabile.",
    ],
    consigli: [
      "La terza busta è il passo difficile: se nessuno scopre la finta enciclopedia, chiedete di confrontare il suo indirizzo con quello della prima busta.",
      "Ricordate che i minuti sono un modello a punteggio e che siti ed enti sono inventati: il metodo vale per i motori di ricerca veri.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Le parole della ricerca si accendono e si spengono con un clic; gli strumenti di verifica sono pulsanti con il loro costo in minuti.",
  },
  {
    slug: "sistema-operativo-a-squadre",
    titolo: "Il sistema operativo a squadre",
    mcId: "MC-INF-2-01",
    mcTitolo: "Il sistema operativo: chi gestisce le risorse del computer",
    classe: 2,
    area: "INF",
    meccanica: "Cooperativo asimmetrico",
    pitch:
      "Il kernel sei tu: arrivano le richieste dei programmi e decidi, un tempo alla volta, chi usa la CPU, chi entra in memoria, che cosa fa il disco e chi stampa. Il programma in primo piano non deve mai bloccarsi.",
    file: "sistema-operativo-a-squadre.html",
    pdf: "sistema-operativo-a-squadre-carte-e-regole.pdf",
    copertina: "sistema-operativo-a-squadre.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10-15 minuti", descrizione: "Una giornata in tre sessioni (compiti, gioco, videochiamata): passi tra le viste CPU, Memoria, Disco e Periferiche e servi tutte le richieste in tempo." },
      { nome: "In classe con le carte", chi: "squadre di 4 più il docente", durata: "12-15 minuti a sessione", descrizione: "Ruoli CPU, Memoria, Disco e Periferiche: ognuno vede solo le sue carte richiesta e la sua plancia, e ci si coordina a voce. Il docente fa l'Utente." },
    ],
    impari: [
      "le quattro funzioni del sistema operativo: processi, memoria, file system, periferiche",
      "perché il multitasking divide il tempo della CPU a turni brevi",
      "che cosa succede quando la RAM è piena e a che cosa serve la memoria virtuale",
      "perché le periferiche hanno una coda e un driver",
    ],
    comeSiGioca: [
      "Arriva una richiesta: in Memoria le dai i suoi blocchi di RAM, poi il Disco carica il programma.",
      "In CPU scegli chi lavora nel prossimo tempo: uno solo alla volta, a turni.",
      "Il programma in primo piano deve avere spesso il suo turno: se resta fermo 2 tempi si blocca.",
      "Quando un programma ha finito, liberi la sua memoria; i documenti vanno in coda di stampa, uno alla volta.",
      "Tre stelle: nessuna richiesta in ritardo, al massimo 2 scatti, al massimo 3 errori di gestione.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: per ogni squadra le quattro plance di ruolo e le carte richiesta della sessione; per il docente la tabella dell'Utente, stampate dal PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione sulle funzioni del sistema operativo. Ripassate che cosa fanno CPU, RAM e disco, e che cos'è un processo." },
      { fase: "Durante", testo: "Il docente annuncia le richieste tempo per tempo; ogni ruolo agisce sulla sua plancia e chiama gli altri con le parole giuste: «pronto», «chiuso», «libera», «in coda»." },
      { fase: "Dopo", testo: "Si confrontano le strisce della CPU delle squadre. Discussione: perché un computer «lento» ha spesso la memoria piena? A che cosa serve un driver?" },
    ],
    osservare: [
      "Alterna la CPU tra il primo piano e gli altri programmi invece di finirne uno alla volta.",
      "Libera la memoria appena un programma è chiuso e sposta sul disco un programma fermo quando la RAM serve.",
      "Guarda le scadenze e dà precedenza a chi ha meno tempo, anche nella coda del disco.",
    ],
    consigli: [
      "Chi dà la CPU sempre al programma in primo piano lo tiene reattivo ma fa ritardare tutti gli altri: chiedete che cosa fa quel programma mentre aspetta l'utente.",
      "Collegate il gioco al telefono degli studenti: app in background, memoria piena, aggiornamenti che partono durante una videochiamata.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Le quattro viste sono pulsanti in alto; «Avanti di un tempo» fa passare il tempo.",
  },
  {
    slug: "troll-in-redazione",
    titolo: "Il troll in redazione",
    mcId: "MC-COM-3-06",
    mcTitolo: "Media digitali, pubblicità e pensiero critico",
    classe: 3,
    area: "COM",
    meccanica: "Attacco e difesa",
    pitch:
      "Sei il caporedattore del giornale online della scuola e i minuti per i controlli non bastano mai. Un redattore è un troll che infila falsi acchiappaclic e pubblicità nascosta: scegli la domanda giusta, pubblica il vero e smascheralo con le prove.",
    file: "troll-in-redazione.html",
    pdf: "troll-in-redazione-carte-ruoli-e-regole.pdf",
    copertina: "troll-in-redazione.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: cinque edizioni da quattro contenuti, i controlli che costano minuti e la riunione finale per accusare il troll." },
      { nome: "In classe con il ruolo segreto", chi: "gruppi da 4-6", durata: "50 minuti", descrizione: "Ogni studente pesca una busta con il ruolo e le carte contenuto: in ogni gruppo c'è un troll. Il docente risponde ai controlli con la tabella di arbitraggio. Tutto si stampa dal PDF." },
    ],
    impari: [
      "scegliere la domanda di fact-checking giusta (chi lo dice, da dove viene, chi ci guadagna) a partire dai segnali di un contenuto",
      "riconoscere titoli acchiappaclic, foto fuori contesto, dati senza base, citazioni inventate e account falsi",
      "distinguere pubblicità dichiarata, pubblicità nascosta e pubblicità profilata, e sapere che cosa dicono GDPR e Digital Services Act",
      "distinguere misinformazione, disinformazione e malinformazione, e capire perché i falsi fanno più clic",
    ],
    comeSiGioca: [
      "Ogni giorno arrivano quattro contenuti dai redattori: notizie, foto, dati, post e offerte di pubblicità.",
      "Hai 6 minuti di controlli per edizione: Chi lo dice?, Leggi tutto e Chi ci guadagna? costano 1 minuto; Da dove viene? e Controlla il dato 2.",
      "Per ogni contenuto scegli: pubblica, correggi e pubblica, scarta. Un falso porta lettori subito e poi fa crollare la fiducia.",
      "Il troll guarda i tuoi controlli e attacca dove controlli meno; la sera ti dice dove punterà.",
      "Sabato accusi il troll con almeno due prove di trucchi fatti apposta. Tre stelle per giornale pulito, notizie vere salvate e troll smascherato.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni gruppo carte ruolo, 42 carte contenuto con codice, carte prova, plancia della prima pagina, striscia della fiducia e gettoni tempo; per il docente la tabella di arbitraggio.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate un set di carte per gruppo e preparate cinque buste: una con la carta Troll e tre carte trucco, una con una o due carte sbagliate in buona fede, le altre con carte vere." },
      { fase: "Durante", testo: "Quattro giri da 8 minuti: ognuno propone una carta, il gruppo spende i gettoni tempo chiedendo i controlli al docente, che legge la risposta dalla tabella e consegna le carte prova. Alla sera il docente dice solo quanti falsi sono usciti." },
      { fase: "Dopo", testo: "Riunione finale e voto sul troll, poi la discussione: chi è stato accusato ingiustamente e perché? Che differenza c'è tra chi sbaglia e chi inganna? Perché i trucchi avevano il coinvolgimento più alto?" },
    ],
    osservare: [
      "Lo studente sceglie il controllo in base al segnale (numero senza base, link per comprare, account nuovo) invece di usare sempre lo stesso.",
      "Non scarta le notizie vere solo perché hanno un titolo emozionante o sono pubblicità dichiarata.",
      "Nell'accusa separa gli errori in buona fede dai trucchi fatti apposta e porta prove, non impressioni.",
    ],
    consigli: [
      "Il momento più ricco è l'accusa sbagliata al redattore frettoloso: fermatevi lì per distinguere misinformazione e disinformazione.",
      "Collegate il grafico finale all'economia dell'attenzione: chi pubblica tutto fa più lettori e perde la fiducia. Persone, account e marchi del gioco sono inventati.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). I controlli sono pulsanti sotto il contenuto; nella riunione si scelgono il sospetto e le prove con caselle selezionabili.",
  },

  {
    slug: "settimana-di-energia",
    titolo: "Una settimana di energia",
    mcId: "MC-ALI-2-03",
    mcTitolo: "Educazione alimentare e stili di vita",
    classe: 2,
    area: "ALI",
    meccanica: "Sistema vivo",
    pitch:
      "Sette giorni di Nico, con una verifica, una gita e una gara. Componi i cinque pasti dai gruppi della piramide, scegli acqua, movimento e ora di dormire: l'energia sale e scende fascia per fascia, e il sonno pesa sul giorno dopo. Niente calorie, niente peso.",
    file: "settimana-di-energia.html",
    pdf: "settimana-di-energia-diario-carte-e-regole.pdf",
    copertina: "settimana-di-energia.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: una settimana di Nico, con il perché di ogni calo di energia." },
      { nome: "In classe con il diario", chi: "squadre da 4", durata: "50 minuti", descrizione: "Ogni squadra prepara la settimana di Nico con le carte cibo e il diario; tutte vivono le stesse giornate lette dal docente. Si stampa dal PDF." },
    ],
    impari: [
      "distinguere l'energia lenta di cereali e legumi da quella rapida di dolci e bibite",
      "comporre pasti vari usando la piramide come frequenza, non come elenco di divieti",
      "spiegare perché colazione, acqua e sonno contano nei giorni di verifica e di sport",
      "pianificare una settimana: 5 porzioni di frutta e verdura, legumi e pesce più volte",
    ],
    comeSiGioca: [
      "All'inizio vedi tutta la settimana: i giorni con la stella sono la verifica, la gita e la gara.",
      "Ogni giorno componi colazione, spuntino, pranzo, merenda e cena: al massimo tre gruppi di cibo per pasto.",
      "Scegli quanta acqua beve Nico, come si muove nel pomeriggio e a che ora va a letto.",
      "Il grafico mostra l'energia di ogni fascia; la sera ogni fascia spiega i suoi più e i suoi meno, e il sonno decide l'energia di domani.",
      "Dopo sette giorni una stella per l'energia stabile, una per il piatto vario, una per sonno e movimento.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra il diario della settimana, tre copie delle carte cibo e la carta delle regole del corpo; per il docente le carte giornata e la tabella di arbitraggio. Forbici, matite e gomme.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC (nutrienti e piramide). Stampate un diario e tre copie delle carte cibo per squadra; carte giornata e tabella di arbitraggio al docente." },
      { fase: "Durante", testo: "Ogni giornata: il docente legge la carta, la squadra mette al massimo tre carte cibo per pasto e sceglie acqua, movimento e ora di dormire, il contabile calcola le cinque fasce e il sonno arretrato. I ruoli ruotano ogni giorno." },
      { fase: "Dopo", testo: "Confrontate i diari: chi ha avuto cali nei giorni speciali e perché? Collegate al compito di realtà della MC: il diario alimentare di tre giorni, parlando delle scelte e mai del corpo." },
    ],
    osservare: [
      "Lo studente prepara i giorni speciali la sera prima: va a letto presto e sceglie una colazione con energia lenta.",
      "Spiega un calo con la sua causa (zuccheri senza cereali, pasto saltato, sonno arretrato, poca acqua) e non con il caso.",
      "Usa la piramide come frequenza: varia legumi, pesce, frutta e verdura senza vietarsi i cibi della cima.",
    ],
    consigli: [
      "Lasciate provare una colazione solo dolce il primo giorno: il calo delle 11 spiegato fascia per fascia vale più di una regola.",
      "Tenete la discussione su Nico, un personaggio inventato: niente commenti sul corpo o sul peso di nessuno, e i numeri sono un modello a punteggio, non calorie.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra i cibi e le scelte, Spazio per mettere o togliere un cibo dal piatto, frecce per acqua, movimento e ora di dormire, Invio sui pulsanti). La partita si salva da sola e si riprende dalla schermata iniziale.",
  },
  {
    slug: "cantiere-antisismico",
    titolo: "Cantiere antisismico",
    mcId: "MC-AMB-2-01",
    mcTitolo: "Strutture edilizie e tecniche costruttive",
    classe: 2,
    area: "AMB",
    meccanica: "Sandbox di progetto",
    pitch:
      "Una scuola, una palazzina con il forno, il centro della Protezione civile. Scegli materiale, fondazione, controventi, setti e isolatori con un budget, poi metti l'edificio sulla tavola vibrante: scosse sempre più forti, e vedi dove si rompe e perché.",
    file: "cantiere-antisismico.html",
    pdf: "cantiere-antisismico-schede-carte-e-regole.pdf",
    copertina: "cantiere-antisismico.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10-15 minuti", descrizione: "Sul computer o sul tablet: tre edifici da progettare, fino a tre collaudi ciascuno sulla tavola vibrante, con il perché di ogni rottura." },
      { nome: "In classe, studi di ingegneria", chi: "squadre da 3-4", durata: "100-120 minuti", descrizione: "Le squadre progettano sulla plancia con le carte e il budget, costruiscono il modello in cartoncino o spaghetti e marshmallow e lo collaudano su una tavola vibrante fatta a mano." },
    ],
    impari: [
      "riconoscere fondazioni, pilastri, travi, setti e controventi e dire che cosa fa ciascuno",
      "confrontare cemento armato, acciaio, legno lamellare e muratura per peso, rigidezza e duttilità",
      "spiegare perché più massa vuol dire più forza sismica e perché il piano terra lavora di più",
      "riconoscere un edificio irregolare (piano soffice, rinforzi da una parte sola, pesi in alto) e scegliere la fondazione adatta al terreno",
    ],
    comeSiGioca: [
      "Leggi il cantiere: piani, terreno, scossa da superare, budget, campate che il committente vuole aperte, masse pesanti.",
      "Scegli il materiale di pilastri e travi e la fondazione; se il budget lo permette, gli isolatori alla base.",
      "Tocca le campate per metterci un controvento a croce o un setto, e decidi a che piano vanno le masse pesanti. Guarda masse e rigidezze piano per piano.",
      "Collaudo: l'edificio oscilla sulla tavola vibrante, scossa dopo scossa. Vedi dove si rompe, a quale scossa e perché.",
      "Prima di correggere scrivi dove intervieni, per quale causa e che cosa cambi: il collaudo dopo dice se l'ipotesi era giusta. Tre stelle alla fine dei tre cantieri.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: per ogni squadra scheda cantiere, plancia di progetto, carte degli elementi e scheda revisione stampate dal PDF; cartoncino o spaghetti e marshmallow, cannucce, nastro di carta, plastilina per le masse; una tavola vibrante (vassoio su palline da tennis) e la tabella di arbitraggio per il docente.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione su compressione, trazione e sistemi strutturali. Preparate la tavola vibrante e provate le cinque scosse della tabella di arbitraggio, contando ad alta voce." },
      { fase: "Durante", testo: "Ogni squadra progetta sulla plancia rispettando il budget, controlla da sola la regolarità e costruisce il modello. Al collaudo ci si ferma alla prima rottura; prima di modificare la squadra scrive dove interviene e perché." },
      { fase: "Dopo", testo: "Confrontate dove si sono rotti i modelli: quasi sempre al piano terra o sopra le vetrine. Poi il compito di realtà: cercare la zona sismica del proprio Comune e un edificio del quartiere con piano soffice." },
    ],
    osservare: [
      "Rinforza il piano terra più dei piani alti, e sa dire che regge la spinta di tutto quello che ha sopra.",
      "Mette le masse pesanti in basso e sceglie la fondazione guardando il terreno, non solo il prezzo.",
      "Nella revisione indica il punto debole e una causa coerente con quello che ha visto, invece di aggiungere muri a caso.",
    ],
    consigli: [
      "Dite subito che è un modello a punteggio: masse, rigidezze e costi sono numeri relativi per confrontare le scelte, non un calcolo da ingegnere.",
      "Se uno studente riempie tutto di setti, lasciatelo fare: il collaudo gli mostra il peso in più e il piano soffice sopra le vetrine.",
    ],
    comandi: "Mouse, tocco o tastiera: tocca una campata (oppure Tab e Invio) per passare da aperta a controvento a setto; scegli materiale, fondazione, isolatori e piano delle masse nella scheda di progetto. Dopo un collaudo non approvato il progetto si sblocca quando hai scelto dove intervieni, la causa e scritto che cosa cambi.",
  },
  {
    slug: "fabbrica-se-allora",
    titolo: "La fabbrica SE-ALLORA",
    mcId: "MC-COM-3-04",
    mcTitolo: "Automazione, domotica e Industria 4.0",
    classe: 3,
    area: "COM",
    meccanica: "Programmazione simultanea",
    pitch:
      "Scrivi prima le regole: SE un sensore legge un valore ALLORA un attuatore riceve un comando, con la priorità tra le righe. Poi le carte evento vengono pescate e il controllore le esegue tutte. Un nastro che smista scatole, il termostato e il corridoio della nonna, la cella del robot con l'arresto d'emergenza.",
    file: "fabbrica-se-allora.html",
    pdf: "fabbrica-se-allora-carte-e-plancia.pdf",
    copertina: "fabbrica-se-allora.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "5 impianti tra fabbrica e casa domotica, tre collaudi per impianto; a ogni collaudo il mazzo eventi si rimescola." },
      { nome: "In classe con la plancia", chi: "gruppi da 4 o 5", durata: "45 minuti", descrizione: "Il gruppo scrive le regole sulla plancia, poi esegue il mazzo eventi come una macchina: sensori, controllore, attuatori e collaudatore." },
    ],
    impari: [
      "distinguere sensore, logica di controllo e attuatore in un sistema automatico",
      "scrivere regole SE-ALLORA che coprono tutti i casi, sapendo che un attuatore senza comando resta com'era",
      "decidere la priorità tra regole in conflitto e mettere la sicurezza in cima",
      "spiegare l'anello chiuso (feedback) e riconoscere un ciclo che si ripete quando un'uscita disturba il proprio sensore",
    ],
    comeSiGioca: [
      "Leggi l'impianto: che cosa deve fare, quali sensori e attuatori ci sono, quali carte stanno nel mazzo degli eventi.",
      "Sulla plancia scrivi le regole: SE un sensore legge un valore ALLORA un attuatore riceve un comando. Le righe sono poche.",
      "Ordina le righe: se due regole scattate comandano lo stesso attuatore, vince quella più in alto.",
      "Collauda: le carte escono tutte, in un ordine a caso, e il controllore applica le regole a ogni carta.",
      "Se qualcosa va storto il resoconto dice perché (caso non previsto, conflitto, ciclo, sicurezza troppo in basso): correggi, hai tre collaudi.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: dal PDF le carte impianto, le carte sensore e attuatore, i cinque mazzi eventi, la plancia delle regole e il foglio del collaudo; segnalini per gli attuatori.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC, quando sensori, attuatori e feedback sono stati nominati. Stampate una plancia e un foglio del collaudo per gruppo e ritagliate i mazzi eventi." },
      { fase: "Durante", testo: "Dieci minuti per scrivere la plancia, poi si gira il foglio. Il docente mescola il mazzo e mette le carte in fila; il gruppo esegue carta per carta senza ragionare, come una macchina, e il collaudatore segna gli errori." },
      { fase: "Dopo", testo: "Alla lavagna: quale errore è capitato più spesso e perché. Poi il collegamento con la realtà: il termostato di casa, la fotocellula del cancello, il PLC in fabbrica, la casa per un anziano che vive solo." },
    ],
    osservare: [
      "Prima di collaudare passa in rassegna tutte le carte del mazzo e controlla che ognuna faccia scattare una regola.",
      "Mette le regole di sicurezza in cima senza aspettare l'incidente.",
      "Usa le parole della MC (sensore, attuatore, logica di controllo, feedback, anello chiuso) per spiegare una correzione.",
    ],
    consigli: [
      "Non svelate il trucco del sensore di luce nel corridoio: scoprire il ciclo guardando la lampada che lampeggia è il momento più utile.",
      "In classe vietate di cambiare la plancia durante il collaudo e chiedete un secondo collaudo con il mazzo rimescolato: si capisce che un collaudo riuscito non basta.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). I menu di ogni riga scelgono sensore, valore, attuatore e comando; le frecce cambiano la priorità, la croce cancella la riga.",
  },
  {
    slug: "caccia-al-greenwashing",
    titolo: "Caccia al greenwashing",
    mcId: "MC-MAT-1-06",
    mcTitolo: "Fibre, plastiche e compositi",
    classe: 1,
    area: "MAT",
    meccanica: "Attacco e difesa",
    pitch:
      "Sei un ispettore dell'Ufficio Etichette Oneste: sei prodotti promettono «eco», «100% riciclabile», «naturale». Con pochi crediti di analisi scopri che cosa c'è davvero dietro l'etichetta, mentre le aziende nascondono i trucchi dove guardi meno. Alla fine scrivi tu un'etichetta onesta.",
    file: "caccia-al-greenwashing.html",
    pdf: "caccia-al-greenwashing-carte-e-regole.pdf",
    copertina: "caccia-al-greenwashing.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12-15 minuti", descrizione: "Sul computer o sul tablet: sei prodotti da ispezionare con 3 crediti di analisi ciascuno, la sentenza che spiega ogni frase e la difesa finale con l'etichetta onesta." },
      { nome: "In classe: aziende contro ispettori", chi: "gruppi da 4-6 in due squadre", durata: "50 minuti", descrizione: "L'azienda sceglie tre frasi per l'etichetta di un prodotto, gli ispettori comprano carte analisi con i gettoni e scrivono il verbale; poi i ruoli si scambiano. Tutto si stampa dal PDF." },
    ],
    impari: [
      "leggere un'etichetta di composizione e distinguere fibre naturali (vegetali e animali) e sintetiche, anche con la prova della bruciatura",
      "riconoscere le plastiche dai codici da 1 a 7 e dal galleggiamento, e sapere che il triangolo non promette il riciclo",
      "capire perché un composito o un materiale incollato è difficile da riciclare, e che «bio» non vuol dire compostabile in natura",
      "distinguere una dichiarazione vera, vaga, fuorviante o falsa e scrivere un'etichetta onesta",
    ],
    comeSiGioca: [
      "Ogni prodotto ha tre frasi «verdi» sull'etichetta: maglietta, zaino, borraccia, scarpe, giocattolo e scatola di biscotti.",
      "Hai 3 crediti per prodotto: etichetta di composizione, codice di riciclo e registro dei bollini costano 1; prova in laboratorio e smontaggio 2.",
      "Giudica ogni frase: vera, vaga, fuorviante o falsa. Per fermare una frase fuorviante o falsa serve l'analisi che lo prova; accusare una frase vera è un'ingiustizia.",
      "Le aziende guardano le tue abitudini e nascondono il trucco dove analizzi meno: la sentenza ti dice dove.",
      "Alla fine cambi ruolo: scegli tre frasi vere e convincenti per l'etichetta di un prodotto. Tre stelle per scaffali puliti, verdetti giusti ed etichetta onesta.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni gruppo 6 carte prodotto, 30 carte analisi, 48 carte dichiarazione, verbali, gettoni e la chiave della prova; per il docente la tabella di arbitraggio.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate un set di carte per gruppo e dividete ogni gruppo in due squadre: azienda e ispettori. Se volete mostrare la prova della bruciatura, la fa solo il docente in laboratorio; il PVC non si brucia." },
      { fase: "Durante", testo: "Quattro giri da 9 minuti: l'azienda sceglie tre frasi con tanto richiamo, gli ispettori spendono 3 gettoni in carte analisi e compilano il verbale, il docente arbitra con la tabella. Poi i ruoli si scambiano." },
      { fase: "Dopo", testo: "Ogni squadra scrive l'etichetta onesta di un prodotto, poi la discussione: quale frase vi ha ingannato e perché? Che differenza c'è tra un bollino inventato e un bollino vero usato male? «Bio» parla dell'origine o della fine vita?" },
    ],
    osservare: [
      "Lo studente sceglie l'analisi in base alla frase (codice per «riciclabile», smontaggio per «100% riciclabile», registro per un bollino) invece di usare sempre la stessa.",
      "Riconosce le frasi vaghe leggendo, senza spendere crediti, e non accusa le frasi precise solo perché suonano pubblicitarie.",
      "Spiega la differenza tra fuorviante e falso con un esempio: un bollino vero che copre solo il 60% del prodotto non è uguale a un bollino inventato.",
    ],
    consigli: [
      "Il momento più ricco è la sentenza della borraccia in PLA: fermatevi lì per separare «da dove viene» (bio, mais) e «dove finisce» (compostabile solo in impianto industriale).",
      "Chiudete portando in classe etichette vere di felpe, borracce e confezioni: le stesse domande del gioco funzionano sugli oggetti di casa. Prodotti, aziende e bollini del gioco sono inventati.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab, frecce e Invio). Le analisi sono pulsanti sotto il prodotto; i verdetti si scelgono con pulsanti di opzione per ogni frase; nella difesa le frasi si scelgono con caselle selezionabili.",
  },
  {
    slug: "comunita-energetica",
    titolo: "Comunità energetica",
    mcId: "MC-ENE-3-03",
    mcTitolo: "Fonti rinnovabili e transizione energetica",
    classe: 3,
    area: "ENE",
    meccanica: "Motore produttivo",
    pitch:
      "Dieci anni per cambiare l'energia di un paese. Pannelli sui tetti, una pala sul crinale, una turbina sul torrente, biomasse, pompe di calore e batterie: ogni fonte produce in stagioni e ore diverse, l'energia usata in paese vale più di quella venduta e i guadagni si reinvestono.",
    file: "comunita-energetica.html",
    pdf: "comunita-energetica-plancia-carte-e-regole.pdf",
    copertina: "comunita-energetica.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12 minuti", descrizione: "Sul computer o sul tablet: dieci anni, tredici posti sulla mappa, un imprevisto all'anno e una previsione per stagione che spiega dove manca la corrente e dove avanza." },
      { nome: "In classe con la plancia", chi: "squadre da 4", durata: "45 minuti", descrizione: "Ogni squadra è il consiglio di una comunità energetica con plancia, carte impianto e scheda dei conti; il docente scopre gli eventi e controlla con la tabella di arbitraggio. Si stampa dal PDF." },
    ],
    impari: [
      "riconoscere come funzionano fotovoltaico, solare termico, eolico, idroelettrico, biomasse e pompe di calore geotermiche",
      "distinguere fonti intermittenti e programmabili e capire a che cosa serve l'accumulo, e che cosa non può fare",
      "scegliere il posto giusto per un impianto: orientamento del tetto, velocità del vento, acqua del torrente",
      "progettare un mix energetico valutando quota rinnovabile, energia condivisa e anni per ripagare l'investimento",
    ],
    comeSiGioca: [
      "A inizio anno si legge l'imprevisto annunciato: vento che manca, estate secca, proteste, bollette care.",
      "Si sceglie un posto sulla mappa e si costruiscono fino a due impianti adatti a quel posto, pagandoli dalla cassa.",
      "La previsione mostra per ogni stagione, di giorno e di sera, la corrente prodotta contro quella consumata, e il calore contro il gas.",
      "Si avvia l'anno: la corrente usata in paese vale 300 €/MWh, quella venduta 80; il guadagno torna in cassa e si reinveste.",
      "Dopo dieci anni una stella per la quota rinnovabile, una per l'energia condivisa e una per il bilancio economico.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra la plancia del paese, una serie di carte impianto e la scheda dei conti; per il docente il mazzo degli eventi e la tabella di arbitraggio. Una calcolatrice per squadra.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC su sole, vento, acqua, calore della Terra e biomasse. Stampate una plancia e una serie di carte impianto per squadra; eventi e tabella di arbitraggio restano al docente." },
      { fase: "Durante", testo: "Sei anni da 6-7 minuti: il docente legge l'evento, ogni consiglio costruisce e compila la riga della scheda dei conti stagione per stagione. Presidente, tesoriere, tecnico della corrente e tecnico del calore ruotano ogni anno." },
      { fase: "Dopo", testo: "Confrontate le plance: chi ha più pannelli ha anche più energia rinnovabile? Poi il caso di Samsø della MC e il compito di realtà: il piano energetico della nostra scuola." },
    ],
    osservare: [
      "Prima di costruire lo studente guarda in quale stagione e fascia manca energia e sceglie la fonte che produce proprio lì.",
      "Si accorge che pannelli e pale fanno corrente ma non scaldano, e cerca una fonte di calore per l'inverno.",
      "Sa spiegare perché una batteria sposta la corrente dal giorno alla sera ma non dall'estate all'inverno.",
    ],
    consigli: [
      "Il primo anno lasciate costruire due impianti fotovoltaici e fate guardare le colonne della sera: restano a righe grigie, ed è lì che nasce la domanda sul vento e sull'accumulo.",
      "Dite chiaro che è un modello: paese e prezzi sono inventati, gli ordini di grandezza no. Chiedete a casa una bolletta per confrontare i kWh di una famiglia con i MWh del paese.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra i posti e i pulsanti, Invio per scegliere e costruire). Ogni cantiere si può annullare finché l'anno non parte. La partita si salva da sola e si riprende dalla schermata iniziale.",
  },
  {
    slug: "pitch-investitore",
    titolo: "Pitch all’investitore",
    mcId: "MC-SIS-3-03",
    mcTitolo: "Imprenditorialità e innovazione tecnologica",
    classe: 3,
    area: "SIS",
    meccanica: "IA come master",
    pitch:
      "La tua squadra lancia una startup scolastica e la descrive con il canvas. Alla Fiera delle Idee tre investitori decidono ognuno con un criterio segreto: con sette domande scopri che cosa guardano, ritocchi il progetto e scegli a chi presentarlo.",
    file: "pitch-investitore.html",
    pdf: "pitch-investitore-copioni-carte-e-regole.pdf",
    copertina: "pitch-investitore.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12-15 minuti", descrizione: "Sul computer o sul tablet: sei caselle del canvas, una notizia che cambia i conti, sette domande a tre investitori simulati, un ritocco e fino a due pitch." },
      { nome: "In classe, il docente fa l’investitore", chi: "squadre da 3-4", durata: "50 minuti", descrizione: "Il docente pesca tre copioni segreti su quattro e risponde alle carte domanda sempre con le stesse parole; giudica i pitch con la tabella di arbitraggio. Tutto si stampa dal PDF." },
    ],
    impari: [
      "descrivere un’impresa con un canvas semplificato: clienti precisi, proposta di valore come vantaggio, prodotto minimo, ricavi, prova sul campo, squadra",
      "applicare il metodo Lean Startup: partire in piccolo, provare con i clienti veri e cambiare direzione (pivot) dopo le prove",
      "controllare che un progetto non si contraddica: la prova si fa con i propri clienti e i ricavi del mese coprono le spese",
      "capire che cosa cerca chi finanzia e adattare il pitch, facendo domande sui fatti invece che domande dirette",
    ],
    comeSiGioca: [
      "Scegli un’idea: scambio di libri usati, orto idroponico in classe o ciclofficina del cortile.",
      "Compila sei caselle del canvas scegliendo tra tre opzioni; una è una trappola che suona ambiziosa. Il mentore commenta ogni scelta.",
      "La sera prima della fiera arriva una notizia: rincari, un concorrente, meno tempo per i pitch.",
      "Hai sette domande per scoprire che cosa guarda ciascuno dei tre investitori: impatto sociale, numeri, prova sul campo o squadra.",
      "Cambi una casella, poi presenti il progetto parlando di tre caselle. Tre stelle per soldi raccolti, criteri scoperti con poche domande e progetto coerente.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra la plancia del canvas, le carte opzione della sua idea e 7 gettoni domanda; per il docente i quattro copioni segreti, le carte domanda e notizia e la tabella di arbitraggio.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA sul Business Model Canvas e sul metodo Lean Startup. Stampate un set di carte per squadra; il docente pesca in segreto tre copioni su quattro e li assegna ad Ada, Bruno e Carla." },
      { fase: "Durante", testo: "Quindici minuti di canvas con il docente che fa il mentore, la notizia, poi i turni di domande: ogni squadra paga un gettone e il docente legge la risposta dal copione per tutti. Infine ritocco e pitch di un minuto, giudicati con la tabella." },
      { fase: "Dopo", testo: "Gli investitori svelano i criteri. Discussione: quale domanda ha detto di più e perché quella diretta non funzionava? Perché il prodotto minimo più piccolo è il più facile da finanziare? Quale idea potreste provare davvero a scuola?" },
    ],
    osservare: [
      "Lo studente sceglie clienti precisi e un prodotto minimo invece di «tutti» e del prodotto completo, e sa dire perché.",
      "Incrocia le due storie di un investitore e usa l’esclusione invece di fare domande dirette o di verificare i criteri a caso.",
      "Nel pitch parla delle caselle che contano per chi ascolta e controlla che i conti e la prova sul campo reggano.",
    ],
    consigli: [
      "Il momento più ricco è il pitch respinto: fate leggere a voce i commenti dell’investitore casella per casella e chiedete che cosa avrebbero dovuto dire.",
      "Euro e punti sono un modello semplificato. Investitori, scuole e progetti sono inventati; gli investitori sono simulati con frasi preparate, senza intelligenza artificiale.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Le opzioni del canvas, gli investitori, le domande e le ipotesi del taccuino sono pulsanti; nel pitch si selezionano tre caselle.",
  },
  {
    slug: "casa-in-panne",
    titolo: "Casa in panne",
    mcId: "MC-AMB-2-02",
    mcTitolo: "Impianti domestici e risparmio energetico",
    classe: 2,
    area: "AMB",
    meccanica: "Cooperativo asimmetrico",
    pitch:
      "Elettricista, idraulico e termotecnico vedono ognuno solo il suo impianto sulla planimetria. Salta la corrente, manca l'acqua calda, la bolletta esplode: con pochi sopralluoghi trovate la causa e consigliate l'intervento che risolve e fa risparmiare.",
    file: "casa-in-panne.html",
    pdf: "casa-in-panne-plance-carte-e-regole.pdf",
    copertina: "casa-in-panne.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "10-15 minuti", descrizione: "Otto chiamate della stessa famiglia: passi dalla pianta elettrica a quella idrica e a quella termica, fai al massimo 4 sopralluoghi, dichiari la causa e scegli l'intervento." },
      { nome: "In classe con le carte", chi: "terne (o coppie)", durata: "6-8 minuti a chiamata", descrizione: "Ognuno ha la plancia del suo impianto e una striscia di sopralluoghi che non si mostra: si discute che cosa guardare, ogni sopralluogo costa un gettone." },
    ],
    impari: [
      "riconoscere i componenti degli impianti elettrico, idrico e termico di una casa",
      "distinguere salvavita e magnetotermico e le regole di sicurezza di base",
      "calcolare i consumi con energia = potenza × tempo (kWh)",
      "scegliere gli interventi che fanno risparmiare: LED, valvole termostatiche, riduttori di flusso, isolamento",
    ],
    comeSiGioca: [
      "Leggi che cosa racconta il cliente e scegli quale impianto guardare: elettrico, idrico o termico e gas.",
      "Tocca un punto della casa e fai il sopralluogo: costa 1, ne hai 4 per chiamata.",
      "Quando resta una sola spiegazione dichiari la causa: quale punto e che cosa ha.",
      "Poi scegli l'intervento da consigliare: risolve, è sicuro, fa risparmiare?",
      "Tre stelle: chiamate sistemate, cause dimostrate dai sopralluoghi, sopralluoghi mirati.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser.",
      "In classe: le tre plance, per ogni chiamata la carta Cliente e le tre strisce dei sopralluoghi, le carte Interventi e 4 gettoni sopralluogo, stampati dal PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lezione sugli impianti di casa. Ripassate salvavita e magnetotermico, contatori, termostato e valvole termostatiche, e il conto E = P × t." },
      { fase: "Durante", testo: "Si legge la carta Cliente, si decide insieme che cosa guardare e chi ha quel punto legge solo la sua riga. Il gruppo dichiara la causa al docente, poi sceglie l'intervento e lo motiva." },
      { fase: "Dopo", testo: "Si girano le strisce e si confronta. Compito con un adulto: trovare a casa quadro elettrico, valvola generale dell'acqua e rubinetto del gas." },
    ],
    osservare: [
      "Comincia dal punto che separa le cause (il quadro, il manometro della caldaia, la valvola generale) invece di guardare tutto.",
      "Collega un sintomo a un impianto diverso da quello che sembra: la presa bagnata da un tubo, la stufetta accesa per un termosifone chiuso.",
      "Scarta gli interventi pericolosi o che spostano lo spreco, e giustifica il risparmio con un numero.",
    ],
    consigli: [
      "Fermatevi su ogni intervento «pericoloso» scelto (escludere il salvavita, un magnetotermico più grande, tappare le prese d'aria): è il momento giusto per la sicurezza.",
      "I consumi degli apparecchi sono stime di un modello: chiedete di rifare il conto con i watt veri degli apparecchi di casa.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). I punti numerati sulla pianta e nella lista sotto sono pulsanti; le schede in alto cambiano impianto.",
  },
  {
    slug: "mercato-dei-dati",
    titolo: "Il mercato dei dati",
    mcId: "MC-DIG-2-02",
    mcTitolo: "Dati, privacy e identità digitale",
    classe: 2,
    area: "DIG",
    meccanica: "Mercato e negoziazione",
    pitch:
      "Sei Nico, 13 anni, e in sei giorni installi sei app gratis che vogliono in cambio posizione, contatti, foto e microfono. Tratta permesso per permesso, leggi l’informativa quando conviene e usa i tuoi diritti prima che arrivino la violazione di dati e l’asta della pubblicità.",
    file: "mercato-dei-dati.html",
    pdf: "mercato-dei-dati-carte-informative-e-regole.pdf",
    copertina: "mercato-dei-dati.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12-15 minuti", descrizione: "Sul computer o sul tablet: sei app con quattro permessi ciascuna, 15 minuti per la privacy da spendere tra informative e diritti, un evento annunciato ogni sera." },
      { nome: "In classe, utenti contro aziende", chi: "tavoli da 4-5 (2 aziende, 2-3 utenti)", durata: "50 minuti", descrizione: "Le Aziende presentano le carte app e custodiscono le informative segrete; gli Utenti trattano con le carte permesso e i minuti. Il docente legge gli eventi e arbitra con la tabella. Tutto si stampa dal PDF." },
    ],
    impari: [
      "riconoscere i dati personali e i dati sensibili che un’app chiede: posizione, contatti, foto, microfono, cronologia, salute e volto",
      "dare solo i permessi che servono alla funzione che vuoi (minimizzazione) e riconoscere motivi vaghi e regali come prezzo del dato",
      "usare i diritti del GDPR: accesso, opposizione alla pubblicità e cancellazione, e sapere che un dato rubato o venduto non torna indietro",
      "capire che dati innocui messi insieme costruiscono un profilo, e perché sotto i 14 anni serve anche il consenso dei genitori",
    ],
    comeSiGioca: [
      "Ogni giorno arriva un’app inventata: gioco, chat, mappe, quiz, fotoritocco o contapassi. È gratis e chiede quattro permessi, ognuno con il suo motivo.",
      "Per ogni permesso scegli Concedi o Rifiuta. Senza un permesso indispensabile l’app non funziona; un dato che non serve finisce nel tuo profilo in vendita.",
      "Leggere l’informativa costa 2 dei 15 minuti per la privacy: dice a che cosa servono davvero i dati e svela le raccolte nascoste. Puoi anche scegliere un’alternativa con meno funzioni.",
      "La sera usi accesso, opposizione e cancellazione e scopri che cosa succede domani: violazione di dati, asta della pubblicità, nuove condizioni, la regola dei 14 anni.",
      "Sabato tre stelle: almeno 25 punti servizio, al massimo 2 dati non necessari persi, almeno 2 diritti a segno senza mentire sull’età.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per le Aziende 6 carte app, 6 alternative, 6 informative segrete e un dado; per gli Utenti 24 carte permesso, la plancia con i minuti e 3 carte diritto; per il docente le carte evento e la tabella di arbitraggio.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC su dati personali, cookie e diritti GDPR. Stampate un set per tavolo; le Aziende lanciano il dado per decidere, in segreto, quali richieste dubbie sono pretesti e quali app hanno raccolte nascoste." },
      { fase: "Durante", testo: "Sei giri da 5-6 minuti: le Aziende leggono l’offerta, gli Utenti trattano, pagano minuti per l’informativa e mettono le carte permesso. La sera il docente annuncia l’evento e gli Utenti possono usare i diritti." },
      { fase: "Dopo", testo: "Si confrontano stelle degli Utenti e punti delle Aziende. Discussione: quale motivo vi ha convinto a dare un dato inutile? Quando conveniva leggere l’informativa? Che cosa cambia se i dati sono rubati prima della cancellazione?" },
    ],
    osservare: [
      "Lo studente concede un permesso chiedendosi se serve alla funzione che vuole, non perché il motivo suona gentile o c’è un regalo.",
      "Spende i minuti dove l’incertezza è alta (richieste dubbie, dati sensibili) invece di leggere tutto o niente.",
      "Usa i diritti in modo mirato e in tempo: oppone la vendita dei dati necessari, cancella prima della violazione annunciata, dice la verità sull’età.",
    ],
    consigli: [
      "Il momento più ricco è l’asta della pubblicità: leggete ad alta voce l’annuncio inquietante e chiedete quali due dati, messi insieme, l’hanno reso possibile.",
      "Punti servizio e minuti sono un modello a punteggio. App, aziende e inserzionisti sono inventati; i diritti seguono il GDPR come lo spiega la scheda della MC, in forma semplificata.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Ogni permesso ha due pulsanti, Concedi e Rifiuta; informativa, alternativa e diritti della sera sono pulsanti.",
  },
  {
    slug: "riga-e-compasso",
    titolo: "Solo riga e compasso",
    mcId: "MC-DIS-1-01",
    mcTitolo: "Basi del disegno e costruzioni geometriche",
    classe: 1,
    area: "DIS",
    meccanica: "Progressione a livelli",
    pitch:
      "Un foglio, una riga senza tacche e un compasso: costruisci tu asse, perpendicolare, bisettrice, parallela e poligoni, usando solo gli incroci. Il maestro ci arriva con il minimo delle mosse: riesci a eguagliarlo?",
    file: "riga-e-compasso.html",
    pdf: "riga-e-compasso-schede-sfida-e-regole.pdf",
    copertina: "riga-e-compasso.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12-15 minuti", descrizione: "9 costruzioni in 3 gruppi, dal triangolo equilatero al pentagono. Ogni livello ha le mosse del maestro; salendo spariscono bersaglio e suggerimenti." },
      { nome: "In classe: la gara delle mosse", chi: "squadre di 3-4", durata: "45-50 minuti", descrizione: "Le squadre risolvono le schede-sfida su carta con riga e compasso veri: lo stratega scrive il piano, il disegnatore costruisce, il controllore verifica e conta le mosse." },
    ],
    impari: [
      "usare riga e compasso senza misurare: solo punti dati e incroci",
      "costruire asse e punto medio, perpendicolare, bisettrice e parallela",
      "inscrivere esagono, quadrato e pentagono in una circonferenza e dividere un segmento in parti uguali",
      "pianificare una costruzione passo per passo e spiegare perché funziona",
    ],
    comeSiGioca: [
      "Scegli il compasso (tocchi il centro, poi un punto per cui passa la circonferenza) o la riga (tocchi due punti).",
      "Dove due linee si incrociano nasce un punto nuovo: sono gli unici punti che puoi usare.",
      "Ogni retta o circonferenza è una mossa: 3 stelle con le mosse del maestro, 2 entro due in più, 1 se finisci.",
      "Se una retta è sbagliata il gioco ne misura l'angolo; a costruzione finita spiega perché funziona.",
      "Tre gruppi di livelli: bersaglio tratteggiato e suggerimenti spariscono salendo. Alla fine 3 stelle con obiettivi chiari.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra le schede-sfida stampate al 100 % (figure in scala 1:1), un compasso, una riga e matite; per il docente la tabella di arbitraggio, il foglio dei punti e le soluzioni. Tutto nel PDF.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC e la prova del triangolo equilatero. Stampate le schede senza adattare la pagina e controllate che AB della scheda 1 misuri 4 cm." },
      { fase: "Durante", testo: "Una scheda ogni 5 minuti. Lo stratega scrive le mosse prima di disegnare, il disegnatore esegue, il controllore verifica con righello o squadra solo alla fine e conta le mosse; i ruoli girano." },
      { fase: "Dopo", testo: "Confrontate alla lavagna due soluzioni della stessa scheda con mosse diverse. Chiedete perché bastano A e B per la perpendicolare, e che cosa hanno in comune bisettrice e parallela (il rombo)." },
    ],
    osservare: [
      "Lo studente scrive il piano prima di disegnare, invece di provare a caso.",
      "Non apre il compasso «a occhio» e non traccia rette verso punti stimati: usa solo incroci.",
      "Sa dire perché funziona: «il punto dista lo stesso da A e da B», «è un rombo», «il lato è uguale al raggio».",
    ],
    consigli: [
      "Non mostrate le tavole animate prima della gara: lasciate che le squadre cerchino, e usatele dopo per confrontare.",
      "Il record della scheda 8 (6 mosse invece di 7) è una sfida per chi finisce presto: non svelatelo.",
    ],
    comandi: "Mouse, tocco o tastiera. Tab passa da un punto all'altro e Invio lo sceglie; C compasso, R riga, Z annulla, Esc lascia il punto scelto.",
  },
  {
    slug: "inganna-il-classificatore",
    titolo: "Inganna il classificatore",
    mcId: "MC-INF-3-02",
    mcTitolo: "Machine learning e intelligenza artificiale: come imparano le macchine",
    classe: 3,
    area: "INF",
    meccanica: "IA come avversario",
    pitch:
      "Alleni una vera piccola macchina che riconosce due animali della serra scegliendo pochi esempi, e vedi il confine che impara. L'Ombra cerca gli animali che la ingannano; poi tocca a te ingannare due macchine allenate male e scoprire il bias.",
    file: "inganna-il-classificatore.html",
    pdf: "inganna-il-classificatore-carte-plancia-e-regole.pdf",
    copertina: "inganna-il-classificatore.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: allena la macchina con 6 esempi, difendila dall'Ombra, poi inganna due macchine allenate male." },
      { nome: "In classe con la plancia", chi: "squadre da 3-4, a coppie", durata: "50 minuti", descrizione: "Una squadra allena la macchina a mano con medie e righello, l'altra sceglie le carte sfida per ingannarla; poi si scambiano i ruoli. Tutto si stampa dal PDF." },
    ],
    impari: [
      "distinguere dati di addestramento, dati di test ed etichette, e calcolare l'accuratezza",
      "scegliere esempi bilanciati e vicini al confine, e riconoscere l'effetto di un'etichetta sbagliata o di un caso raro (overfitting)",
      "trovare gli esempi che ingannano un classificatore e usarli per migliorarlo",
      "riconoscere il bias: dati non rappresentativi e coincidenze nei dati che la macchina prende per regole",
    ],
    comeSiGioca: [
      "Dal quaderno della biologa scegli 6 animali e dai l'etichetta: chi visita i fiori è un Ronzo, chi rosicchia le foglie è un Rosicchio.",
      "La macchina calcola il Ronzo medio e il Rosicchio medio e dà a ogni animale l'etichetta della media più vicina: sul piano vedi il confine.",
      "La biologa la prova con 12 animali mai visti; poi l'Ombra presenta i 4 animali più difficili. Aggiungi 2 esempi e l'Ombra riattacca.",
      "Ruoli invertiti: con i cursori costruisci animali per ingannare due macchine dell'Ombra (5 prove ciascuna) e scegli perché sbagliano.",
      "Tre stelle: almeno 11 su 12 nella prova, al massimo 1 inganno al secondo attacco, tutte e due le macchine dell'Ombra smascherate.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: carte del quaderno, plancia del piano, scheda della squadra, carte sfida e dati delle macchine dell'Ombra; tabella di arbitraggio per il docente. Un righello per squadra.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC. Stampate una serie di carte e una plancia per squadra; la tabella di arbitraggio resta al docente." },
      { fase: "Durante", testo: "Gli Allenatori scelgono 6 carte, calcolano le due medie, tracciano l'asse del segmento e scrivono la loro regola. L'Ombra sceglie 4 carte sfida; il docente arbitra con la tabella. Riparazione con 2 esempi, nuovo attacco, poi cambio di ruoli." },
      { fase: "Dopo", testo: "Le squadre provano a ingannare Vaglio-S e Vaglio-L e scrivono la causa. Discussione: dove abbiamo visto nella vita reale dati sbilanciati o coincidenze diventate regole? Chi ne paga le conseguenze?" },
    ],
    osservare: [
      "Lo studente sceglie esempi di tutti e due i tipi e vicini al confine, non solo gli animali più tipici.",
      "Dopo un attacco insegna proprio gli esempi che hanno ingannato la macchina.",
      "Davanti a una macchina che sbaglia guarda i dati di addestramento prima di dare la colpa alle etichette.",
    ],
    consigli: [
      "Lasciate che qualcuno insegni il Ronzo gigante o un animale sul sasso: l'errore che ne segue è il modo migliore per parlare di overfitting ed etichette.",
      "Ricordate che il mondo della serra è inventato e la macchina è semplificata: serve a capire le idee che valgono anche per i sistemi veri, che usano molte più caratteristiche ed esempi.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab e Invio). Le carte si scelgono con un clic o con Invio; i cursori di taglia, colore e luce si muovono con le frecce.",
  },
  {
    slug: "la-fonderia",
    titolo: "La fonderia",
    mcId: "MC-MAT-1-05",
    mcTitolo: "I metalli: proprietà, lavorazione e riciclo",
    classe: 1,
    area: "MAT",
    meccanica: "Motore produttivo",
    pitch:
      "Una piccola fonderia e otto clienti che chiedono proprietà, non metalli: leggero, forte, conduce, non arrugginisce. Scegli tra ghisa, acciaio, alluminio e rame, dai la forma giusta e fai crescere la fabbrica, dal minerale o dal rottame, che costa molta meno energia.",
    file: "la-fonderia.html",
    pdf: "la-fonderia-carte-plancia-e-regole.pdf",
    copertina: "la-fonderia.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "12 minuti", descrizione: "Sul computer o sul tablet: 8 mesi di ordini, dai tombini ai cavi dell'alta tensione, con la scheda tecnica di ogni metallo e il perché di ogni merce rifiutata." },
      { nome: "In classe con le carte", chi: "squadre da 4", durata: "45 minuti", descrizione: "Ogni squadra guida una fonderia con plancia e schede dei metalli; il docente scopre gli ordini, annuncia gli imprevisti e controlla con la tabella di arbitraggio. Si stampa dal PDF." },
    ],
    impari: [
      "scegliere il metallo adatto a un uso confrontando densità, resistenza, conducibilità, ruggine e magnetismo",
      "riconoscere le lavorazioni dei metalli: fusione e colata, laminazione, trafilatura, stampaggio, forgiatura",
      "descrivere il percorso di un metallo dal minerale (ematite, bauxite, calcopirite) all'oggetto",
      "spiegare perché riciclare i metalli fa risparmiare energia, soprattutto l'alluminio, e a che cosa serve la calamita nella raccolta",
    ],
    comeSiGioca: [
      "Ogni mese due clienti offrono un ordine: scrivono le proprietà che servono e la forma, non il metallo. Ne scegli uno, e va evaso.",
      "In officina scegli il metallo guardando la sua scheda tecnica, e la lavorazione che dà quella forma.",
      "Decidi quanto metallo viene dal minerale e quanto dal rottame: i conti dell'energia si rifanno a ogni scelta.",
      "Con i guadagni compri impianti e reparti, potenzi le linee, raccogli e separi i rottami con la calamita. Gli imprevisti si annunciano un mese prima.",
      "Dopo 8 mesi una stella per gli ordini accettati, una per l'energia risparmiata col riciclo e una per la cassa.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: per ogni squadra la plancia della fonderia e le quattro schede dei metalli; sulla cattedra le carte impianto e lavorazione; per il docente le carte ordine divise per livello, le carte imprevisto e la tabella di arbitraggio. Facoltativi una calamita e qualche campione di metallo.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la lettura della scheda ESPLORA della MC su ferro, acciaio, alluminio e rame. Stampate una plancia e una serie di schede dei metalli per squadra; la tabella di arbitraggio resta al docente." },
      { fase: "Durante", testo: "Il docente scopre due ordini al mese. Ogni squadra sceglie, scrive il metallo con il dato che lo giustifica, compra ciò che manca e calcola l'energia; il docente controlla. I ruoli (metallurgista, capo reparto, responsabile energia, contabile) ruotano ogni mese." },
      { fase: "Dopo", testo: "Confrontate le plance: chi ha riciclato di più e quanto ha risparmiato? Poi la prova con la calamita su lattina, barattolo, chiodo e filo di rame: è il lavoro del separatore magnetico." },
    ],
    osservare: [
      "Lo studente motiva la scelta del metallo con un dato della scheda (densità, conducibilità, ruggine, calamita), non con l'abitudine.",
      "Collega la forma del prodotto alla lavorazione: fili con la trafilatura, lamiere e travi con la laminazione, getti con la colata.",
      "Usa i rottami quando può e sa dire perché l'alluminio rifuso conviene così tanto rispetto a quello dalla bauxite.",
    ],
    consigli: [
      "Lasciate sbagliare chi fa i cavi dell'alta tensione in rame: la spiegazione (troppo pesante per i tralicci) resta più di una regola.",
      "Fate notare che la ghisa va benissimo per un tombino ma non per una trave: dura non vuol dire resistente, la ghisa si spezza di colpo.",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra le scelte, frecce per cambiare opzione nei gruppi, Invio sui pulsanti). La partita si salva da sola e si riprende dalla schermata iniziale.",
  },
  {
    slug: "ora-di-punta",
    titolo: "Ora di punta",
    mcId: "MC-COM-3-03",
    mcTitolo: "Sistemi di trasporto e mobilità sostenibile",
    classe: 3,
    area: "COM",
    meccanica: "Sistema vivo",
    pitch:
      "Dieci mattine per sciogliere il traffico di una città inventata. Corsie per i bus, piste ciclabili, tram, ZTL, scuolabus o strade nuove: le persone scelgono il mezzo per tempo e costo, le abitudini cambiano piano e una strada in più, dopo qualche settimana, si riempie di nuovo.",
    file: "ora-di-punta.html",
    pdf: "ora-di-punta-plancia-e-carte.pdf",
    copertina: "ora-di-punta.webp",
    modalita: [
      { nome: "Da soli", chi: "1 studente", durata: "15 minuti", descrizione: "Sul computer o sul tablet: dieci mattine da assessore alla mobilità, con il perché di ogni coda e di ogni cambio di mezzo." },
      { nome: "In classe come consiglio comunale", chi: "4 squadre, una per quartiere", durata: "2 ore", descrizione: "Il docente proietta il gioco e fa il sindaco; ogni squadra difende il suo quartiere, propone carte intervento e vota. Si stampa dal PDF." },
    ],
    impari: [
      "confrontare auto, bus, tram, bici e piedi per tempo, costo ed emissioni di CO2 per persona",
      "spiegare perché una strada più larga dopo poco torna in coda (traffico indotto)",
      "riconoscere che corsie preferenziali, frequenza e piste ciclabili cambiano le scelte delle persone, ma con ritardo",
      "progettare un piano di mobilità con un budget, bilanciando comodità, costo, tempo e impatto",
    ],
    comeSiGioca: [
      "Ogni mattina 4.900 persone vanno a scuola, in centro e in fabbrica: la mappa mostra le strade scorrevoli, in coda o bloccate.",
      "Con i fondi del Comune scegli gli interventi per un quartiere o per tutta la città. Ogni intervento ha bisogno di settimane di lavori.",
      "Le persone scelgono il mezzo che costa meno in tempo, soldi e disagio; ogni settimana solo metà cambia abitudine.",
      "Dopo ogni mattina il resoconto spiega perché: lavori, pioggia, sciopero, cambi di mezzo, traffico indotto.",
      "Dopo la decima mattina la città va avanti da sola per tre mattine: stelle per CO2, tempo medio e quota di mobilità sostenibile.",
    ],
    materiali: [
      "Da soli: un dispositivo con il browser, anche senza account.",
      "In classe: il gioco proiettato, la plancia della città, le quattro schede dei quartieri, le carte intervento ed evento, il registro delle mattine e la tabella degli effetti per il docente.",
    ],
    inClasse: [
      { fase: "Prima", testo: "Dopo la scheda ESPLORA della MC (emissioni per passeggero e per km). Dividete la classe in quattro quartieri e consegnate a ogni squadra la sua scheda e le sue carte intervento." },
      { fase: "Durante", testo: "Ogni mattina: il sindaco legge gli eventi, le squadre propongono una carta, si vota entro i fondi, il gioco simula e si legge il riquadro «Perché è andata così». Il segretario aggiorna il registro." },
      { fase: "Dopo", testo: "Confrontate il registro con le stelle e le due scelte decisive. Collegate al compito di realtà della MC: un sondaggio su come la classe viene a scuola e tre azioni per ridurre le emissioni." },
    ],
    osservare: [
      "Lo studente sceglie l'intervento in base alla distanza e al quartiere (bici per i viaggi brevi, bus veloce per chi abita lontano) invece di fare tutto ovunque.",
      "Spiega con il traffico indotto perché la strada nuova si è riempita di nuovo, e non con la sfortuna.",
      "Decide presto le opere che hanno bisogno di settimane di lavori e accetta un costo subito (cantiere, proteste per la ZTL) per un risultato dopo.",
    ],
    consigli: [
      "Lasciate costruire la strada nuova a chi la vuole: vedere la coda tornare dopo tre settimane convince più di una spiegazione.",
      "I numeri sono un modello semplificato: chiedete sempre quale relazione vera c'è dietro (attesa alla fermata, capacità della strada, bus pieno o vuoto).",
    ],
    comandi: "Mouse, tocco o tastiera (Tab tra quartieri sulla mappa e interventi, Spazio per scegliere un intervento, Invio sui pulsanti). La partita si salva da sola e si riprende dalla schermata iniziale.",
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
