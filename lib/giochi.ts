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
