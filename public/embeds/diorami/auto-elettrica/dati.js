/* Testi del diorama, nello stesso formato delle esplorazioni immersive (qui senza immagini). */
window.ESPLORAZIONE = {
 "id": "auto-elettrica",
 "lingua": "it",
 "radice": "auto",
 "catena": {
  "etichetta": "Percorso",
  "fasi": [
   "ricarica",
   "batteria",
   "inverter",
   "motore",
   "ruote"
  ]
 },
 "nodi": {
  "auto": {
   "titolo": "Dentro l'auto elettrica",
   "testo": "Qui la carrozzeria è trasparente e si vede che cosa c'è sotto. Al posto del serbatoio c'è una grande batteria nel pavimento; al posto del motore a scoppio un motore elettrico, piccolo e con pochissime parti in movimento. Mentre viaggia non emette gas di scarico; le emissioni dipendono da come si produce l'elettricità e da come è costruita la batteria.",
   "fasi": [
    0,
    1,
    2,
    3,
    4
   ],
   "punti": [
    {
     "etichetta": "La ricarica",
     "vai": "ricarica"
    },
    {
     "etichetta": "Il pacco batteria",
     "vai": "batteria"
    },
    {
     "etichetta": "Il gruppo motore",
     "vai": "motore"
    },
    {
     "etichetta": "Frenare e recuperare",
     "vai": "ruote"
    }
   ],
   "note": [
    {
     "etichetta": "Cavi arancioni",
     "testo": "L'arancione avverte che dentro passa alta tensione. Li tocca solo chi è addestrato e attrezzato."
    }
   ]
  },
  "ricarica": {
   "titolo": "La ricarica",
   "testo": "La colonnina collega l'auto alla rete elettrica. Con una presa di casa servono molte ore; con una colonnina rapida, qualche decina di minuti. Dalla presa di casa arriva corrente alternata, che l'auto trasforma da sola in continua; le colonnine rapide la danno già continua, e più potente.",
   "fasi": [
    0
   ],
   "punti": [
    {
     "etichetta": "Il connettore",
     "vai": "connettore"
    }
   ],
   "note": [
    {
     "etichetta": "Colonnina",
     "testo": "Controlla il collegamento prima di dare corrente e la interrompe se qualcosa non va."
    },
    {
     "etichetta": "Cavo",
     "testo": "Nelle colonnine più potenti dentro il cavo scorre anche un liquido che lo raffredda."
    }
   ]
  },
  "connettore": {
   "titolo": "Il connettore",
   "testo": "Non tutti i contatti servono a dare energia. Quelli grandi portano la corrente; quelli piccoli permettono all'auto e alla colonnina di parlarsi: è collegato bene? quanta corrente puoi ricevere? La corrente parte solo dopo la risposta giusta, quindi, quando il connettore è staccato, i suoi contatti non sono sotto tensione. Una presa di casa invece lo è sempre.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Contatti di potenza",
     "testo": "Spine grosse, perché devono lasciar passare molta corrente senza scaldarsi troppo."
    },
    {
     "etichetta": "Contatti di segnale",
     "testo": "Portano solo messaggi tra auto e colonnina, con pochissima corrente."
    }
   ]
  },
  "batteria": {
   "titolo": "Il pacco batteria",
   "testo": "È la parte più pesante dell'auto: alcune centinaia di chili. Sta nel pavimento, tra le ruote, così il peso resta in basso e l'auto è più stabile in curva. Dentro ci sono centinaia, a volte migliaia di celle, raccolte in moduli e chiuse in una scatola robusta.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "Tenere la temperatura giusta",
     "vai": "raffreddamento"
    },
    {
     "etichetta": "Il modulo",
     "vai": "modulo"
    }
   ],
   "note": [
    {
     "etichetta": "Centralina",
     "testo": "Un computer che controlla tensione e temperatura delle celle e le protegge."
    }
   ]
  },
  "raffreddamento": {
   "titolo": "Tenere la temperatura giusta",
   "testo": "Una batteria lavora bene a temperature simili a quelle che piacciono a noi. Quando si carica in fretta si scalda, d'inverno è troppo fredda. Una piastra con dei canali porta un liquido sotto le celle: può togliere calore oppure darlo.",
   "fasi": [
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Piastra",
     "testo": "È di alluminio, che lascia passare bene il calore."
    },
    {
     "etichetta": "Canale",
     "testo": "Quando deve raffreddare, il liquido entra freddo, passa sotto le celle ed esce più caldo."
    }
   ]
  },
  "modulo": {
   "titolo": "Il modulo",
   "testo": "Una cella da sola dà in media meno di quattro volt. Collegate in fila, le tensioni si sommano; affiancate, si somma la corrente che possono dare. Combinandole si arriva alle centinaia di volt che servono al motore.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "Una cella aperta",
     "vai": "cella"
    }
   ],
   "note": [
    {
     "etichetta": "Barre di collegamento",
     "testo": "Lamine di metallo che uniscono i poli delle celle."
    },
    {
     "etichetta": "Celle",
     "testo": "Qui sono cilindri poco più grandi di una pila stilo. In altre auto hanno la forma di scatole o di buste piatte."
    }
   ]
  },
  "cella": {
   "titolo": "Una cella aperta",
   "testo": "Dentro il cilindro c'è un lungo nastro arrotolato. È fatto di fogli sottilissimi: più sono sottili e lunghi, più superficie hanno, e più facilmente la cella si carica e si scarica. Il guscio di metallo tiene tutto chiuso, perché l'interno non deve toccare aria e umidità.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "I fogli del rotolo",
     "vai": "strati"
    }
   ],
   "note": [
    {
     "etichetta": "Rotolo",
     "testo": "Strati ripetuti tante volte: un polo, un separatore, l'altro polo, un separatore."
    },
    {
     "etichetta": "Coperchio",
     "testo": "Contiene il polo positivo e una valvola di sicurezza, che si apre se la pressione sale troppo."
    }
   ]
  },
  "strati": {
   "titolo": "I fogli del rotolo",
   "testo": "Srotolando il nastro si trovano sempre gli stessi strati. Un foglio di rame ricoperto di grafite è l'anodo; uno di alluminio ricoperto di un composto con il litio è il catodo. In mezzo una pellicola piena di pori li tiene separati: se si toccassero, ci sarebbe un cortocircuito.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "Gli ioni di litio in viaggio",
     "vai": "ioni"
    }
   ],
   "note": [
    {
     "etichetta": "Anodo",
     "testo": "Rame e grafite. Quando la batteria è carica, qui dentro sono raccolti gli ioni di litio."
    },
    {
     "etichetta": "Separatore",
     "testo": "Lascia passare gli ioni, ma non gli elettroni."
    },
    {
     "etichetta": "Catodo",
     "testo": "Alluminio e un composto con il litio. Quando la batteria si scarica, gli ioni arrivano qui."
    }
   ]
  },
  "ioni": {
   "titolo": "Gli ioni di litio in viaggio",
   "testo": "Questa è un'illustrazione di qualcosa troppo piccolo per essere visto. Mentre l'auto viaggia, gli ioni di litio passano dall'anodo al catodo attraverso il liquido. Gli elettroni non possono seguirli: fanno il giro da fuori, nel circuito, e sono loro la corrente che muove il motore. In ricarica tutto torna indietro.",
   "fasi": [
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Strati di grafite",
     "testo": "Fogli di atomi di carbonio, uno sopra l'altro. Gli ioni si infilano negli spazi."
    },
    {
     "etichetta": "Ione di litio",
     "testo": "Un atomo di litio che ha perso un elettrone. È piccolo e leggero: aiuta a conservare molta energia in poco peso."
    }
   ]
  },
  "motore": {
   "titolo": "Il gruppo motore",
   "testo": "In un solo blocco ci sono tre cose: l'inverter, il motore e il riduttore. Non servono frizione né cambio, perché il motore elettrico spinge forte già da fermo e può girare molto veloce. Trasforma in movimento circa nove decimi dell'energia che riceve.",
   "fasi": [
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "L'inverter",
     "vai": "inverter"
    },
    {
     "etichetta": "Statore e rotore",
     "vai": "rotore"
    },
    {
     "etichetta": "Il riduttore",
     "vai": "riduttore"
    }
   ],
   "note": [
    {
     "etichetta": "Semiassi",
     "testo": "Portano il movimento dal riduttore alle ruote."
    }
   ]
  },
  "inverter": {
   "titolo": "L'inverter",
   "testo": "La batteria dà corrente continua, il motore vuole corrente alternata. L'inverter fa la trasformazione con interruttori elettronici senza parti in movimento. Decide anche quanto spinge il motore: quando premi l'acceleratore, in realtà dai un ordine a lui.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Interruttori elettronici",
     "testo": "Si aprono e si chiudono migliaia di volte al secondo."
    },
    {
     "etichetta": "Tre cavi",
     "testo": "Al motore arrivano tre correnti alternate, una dopo l'altra: insieme creano un campo magnetico che gira."
    }
   ]
  },
  "rotore": {
   "titolo": "Statore e rotore",
   "testo": "Lo statore è fermo: ha bobine di rame in cui l'inverter fa correre la corrente. Il campo magnetico che nasce gira in tondo e trascina il rotore, che in questo motore porta dei magneti. Tra i due c'è solo un velo d'aria: non si toccano, quindi non si consumano.",
   "fasi": [
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Statore",
     "testo": "La parte ferma, con le bobine. Si accendono una dopo l'altra, come luci in fila."
    },
    {
     "etichetta": "Rotore",
     "testo": "La parte che gira. È l'unico pezzo in movimento del motore, con i suoi cuscinetti."
    }
   ]
  },
  "riduttore": {
   "titolo": "Il riduttore",
   "testo": "Il motore può superare i diecimila giri al minuto, troppi per le ruote. Alcune coppie di ingranaggi rallentano la rotazione di circa dieci volte e aumentano la forza quasi altrettanto. È il contrario del moltiplicatore di una pala eolica.",
   "fasi": [
    3,
    4
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Ingranaggio piccolo",
     "testo": "È collegato al motore e gira velocissimo."
    },
    {
     "etichetta": "Ingranaggio grande",
     "testo": "Ha più denti: gira più piano e spinge più forte."
    }
   ]
  },
  "ruote": {
   "titolo": "Frenare e recuperare",
   "testo": "Quando rallenti, le ruote fanno girare il motore, che si comporta da generatore: produce corrente e la rimanda alla batteria. Una parte dell'energia del movimento si recupera, invece di diventare tutta calore. I freni a disco ci sono lo stesso, per le frenate forti.",
   "fasi": [
    4,
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Disco del freno",
     "testo": "Le pastiglie lo stringono e l'attrito ferma la ruota. In un'auto elettrica di solito si usa meno."
    }
   ]
  }
 }
};
