/* Testi del diorama, nello stesso formato delle esplorazioni immersive (qui senza immagini). */
window.ESPLORAZIONE = {
 "id": "casa-e-sole",
 "lingua": "it",
 "radice": "casa",
 "catena": {
  "etichetta": "Calore per",
  "fasi": [
   "conduzione",
   "convezione",
   "irraggiamento"
  ]
 },
 "nodi": {
  "casa": {
   "titolo": "La casa che usa il sole",
   "testo": "Questa casa si scalda e si rinfresca quasi da sola, perché è stata progettata guardando il sole, il vento e il terreno. Il calore si muove in tre modi: attraverso i materiali, con l'aria che si sposta, con i raggi. Qui ogni parte della casa ne aiuta uno o ne frena un altro.",
   "fasi": [
    0,
    1,
    2
   ],
   "punti": [
    {
     "etichetta": "La vetrata a sud",
     "vai": "sud"
    },
    {
     "etichetta": "Il muro",
     "vai": "muro"
    },
    {
     "etichetta": "Il tetto verde",
     "vai": "tetto"
    },
    {
     "etichetta": "L'aria che si muove da sola",
     "vai": "aria"
    }
   ],
   "note": [
    {
     "etichetta": "Il sole a mezzogiorno",
     "testo": "Nell'esperimento puoi cambiare mese e vedere quanto è alto."
    },
    {
     "etichetta": "Albero a foglie caduche",
     "testo": "D'estate fa ombra, d'inverno perde le foglie e lascia passare il sole."
    }
   ]
  },
  "sud": {
   "titolo": "La vetrata a sud",
   "testo": "In Italia il sole di mezzogiorno sta sempre a sud: basso d'inverno, alto d'estate. Una vetrata grande a sud raccoglie il sole invernale, che entra fino in fondo alla stanza. A nord le finestre sono piccole, perché da lì il calore esce e il sole quasi non entra.",
   "fasi": [
    2
   ],
   "punti": [
    {
     "etichetta": "Il vetro doppio",
     "vai": "vetro"
    }
   ],
   "note": [
    {
     "etichetta": "Sporgenza",
     "testo": "Il bordo del tetto ferma il sole alto dell'estate e lascia passare quello basso dell'inverno. Non consuma nulla e non si rompe."
    },
    {
     "etichetta": "Pavimento scuro",
     "testo": "Assorbe i raggi del sole, si scalda piano e restituisce calore la sera."
    }
   ]
  },
  "vetro": {
   "titolo": "Il vetro doppio",
   "testo": "Un vetro solo lascia scappare molto calore. Due vetri con uno spazio chiuso in mezzo ne lasciano passare molto meno, perché il gas fermo conduce male il calore. Lo spazio è stretto apposta: se fosse largo, il gas comincerebbe a girare e porterebbe il calore da un vetro all'altro.",
   "fasi": [
    0,
    1,
    2
   ],
   "punti": [
    {
     "etichetta": "Il velo che respinge il calore",
     "vai": "velo"
    }
   ],
   "note": [
    {
     "etichetta": "Vetri",
     "testo": "Lasciano entrare la maggior parte della luce del sole."
    },
    {
     "etichetta": "Distanziatore",
     "testo": "Tiene separati i vetri e chiude il gas. Se lascia entrare umidità, i vetri si appannano nello spazio in mezzo."
    }
   ]
  },
  "velo": {
   "titolo": "Il velo che respinge il calore",
   "testo": "Su un vetro c'è uno strato di metallo così sottile che è trasparente. La luce del sole lo attraversa; il calore che la stanza irraggia, cioè l'infrarosso, viene in gran parte rimandato dentro. È lo stesso principio della coperta lucida dei soccorritori. Il disegno è ingrandito moltissimo.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Luce del sole",
     "testo": "Attraversa vetro e velo ed entra."
    },
    {
     "etichetta": "Infrarosso della stanza",
     "testo": "È calore che cerca di uscire: il velo ne trattiene gran parte. I nostri occhi non lo vedono, la pelle lo sente come calore."
    }
   ]
  },
  "muro": {
   "titolo": "Il muro",
   "testo": "Un buon muro ha due compiti diversi. L'isolante all'esterno frena il calore; i mattoni all'interno lo accumulano. L'ordine conta: con l'isolante fuori, i mattoni restano dalla parte calda e tengono stabile la temperatura delle stanze.",
   "fasi": [
    0
   ],
   "punti": [
    {
     "etichetta": "Gli strati del cappotto",
     "vai": "cappotto"
    },
    {
     "etichetta": "Il ponte termico",
     "vai": "ponte"
    },
    {
     "etichetta": "Il muro che ricorda il sole",
     "vai": "massa"
    }
   ],
   "note": [
    {
     "etichetta": "Isolante esterno",
     "testo": "Avvolge la casa senza interruzioni: per questo si chiama cappotto."
    }
   ]
  },
  "cappotto": {
   "titolo": "Gli strati del cappotto",
   "testo": "Dall'interno verso l'esterno: intonaco, mattoni, colla, pannello isolante, rete, intonaco di finitura. Ogni strato ha un compito. L'isolante lavora sul calore, la rete evita le crepe, l'intonaco esterno protegge dalla pioggia.",
   "fasi": [
    0
   ],
   "punti": [
    {
     "etichetta": "Perché l'isolante isola",
     "vai": "isolante"
    }
   ],
   "note": [
    {
     "etichetta": "Mattoni",
     "testo": "Reggono la casa e accumulano calore."
    },
    {
     "etichetta": "Pannello isolante",
     "testo": "Può essere di fibra di legno, sughero, lana minerale o plastica espansa."
    },
    {
     "etichetta": "Rete",
     "testo": "Una rete di fibra di vetro immersa nello strato sottile di malta che copre i pannelli."
    }
   ]
  },
  "isolante": {
   "titolo": "Perché l'isolante isola",
   "testo": "Al microscopio l'isolante è quasi tutto aria, chiusa in piccolissimi spazi tra le fibre o in tante bolle. L'aria conduce male il calore, ma solo se sta ferma. Il materiale serve soprattutto a questo: tenere ferma l'aria. Fanno lo stesso le piume e i maglioni di lana.",
   "fasi": [
    0,
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Fibre",
     "testo": "Si toccano in pochi punti: il calore trova poche strade."
    },
    {
     "etichetta": "Aria ferma",
     "testo": "È il vero isolante. Se il pannello si bagna, l'acqua prende il suo posto e l'isolamento peggiora."
    }
   ]
  },
  "ponte": {
   "titolo": "Il ponte termico",
   "testo": "Dove l'isolante si interrompe, il calore trova una scorciatoia: succede nei balconi, nei davanzali, negli angoli. Qui la soletta del balcone attraversa il muro e porta fuori il calore. La superficie interna diventa fredda, il vapore si condensa in goccioline e può nascere la muffa.",
   "fasi": [
    0
   ],
   "punti": [
    {
     "etichetta": "Il calore passa di mano in mano",
     "vai": "atomi"
    }
   ],
   "note": [
    {
     "etichetta": "Soletta del balcone",
     "testo": "È di calcestruzzo armato: conduce il calore molto più dell'isolante."
    },
    {
     "etichetta": "Angolo freddo",
     "testo": "È il primo posto in cui guardare se in casa compare la muffa."
    }
   ]
  },
  "atomi": {
   "titolo": "Il calore passa di mano in mano",
   "testo": "Questa è un'illustrazione. In un materiale caldo gli atomi vibrano di più. Ognuno urta i vicini e trasmette il movimento, senza spostarsi dal suo posto: è la conduzione. In un solido compatto gli atomi sono vicini e il passaggio è facile; in un gas sono lontani, e il calore va piano.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Lato caldo",
     "testo": "Gli atomi vibrano molto."
    },
    {
     "etichetta": "Lato freddo",
     "testo": "Vibrano meno, finché il movimento non arriva anche qui."
    }
   ]
  },
  "massa": {
   "titolo": "Il muro che ricorda il sole",
   "testo": "Pietra, mattoni e calcestruzzo hanno molta massa termica: si scaldano piano e si raffreddano piano. Di giorno assorbono il sole che entra, di notte restituiscono il calore. D'estate, se di notte si fa entrare aria fresca, il giorno dopo il muro è ancora fresco.",
   "fasi": [
    0,
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Fronte caldo",
     "testo": "Il calore avanza nel muro lentamente: per attraversarlo può impiegare molte ore."
    }
   ]
  },
  "tetto": {
   "titolo": "Il tetto verde",
   "testo": "Sopra la casa c'è un prato. D'estate le piante fanno ombra e fanno evaporare acqua, che porta via calore: il tetto resta molto più fresco di uno scuro. Trattiene anche una parte della pioggia dei temporali e ospita insetti e uccelli.",
   "fasi": [
    0,
    1
   ],
   "punti": [
    {
     "etichetta": "Sotto il prato",
     "vai": "strati"
    }
   ],
   "note": [
    {
     "etichetta": "Pannelli",
     "testo": "I pannelli solari producono elettricità. Con sotto il verde, l'aria è più fresca e lavorano un po' meglio."
    }
   ]
  },
  "strati": {
   "titolo": "Sotto il prato",
   "testo": "Il prato non poggia direttamente sul tetto. Sotto la terra leggera c'è uno strato che fa scorrere via l'acqua in più, poi una guaina che non lascia passare acqua né radici, poi l'isolante e la struttura. Il peso della terra bagnata va calcolato prima di costruire.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Terra leggera",
     "testo": "Mescolata con pietre piene d'aria, come la pomice, per pesare meno."
    },
    {
     "etichetta": "Guaina",
     "testo": "È lo strato più delicato: se si buca, l'acqua entra in casa."
    }
   ]
  },
  "aria": {
   "titolo": "L'aria che si muove da sola",
   "testo": "L'aria calda è più leggera e sale. Aprendo una finestra in basso e una in alto, quella calda esce da sopra e richiama aria fresca da sotto: è la ventilazione naturale, e non consuma niente. Funziona bene quando fuori fa più fresco che dentro, per esempio di notte.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "Cambiare aria senza perdere calore",
     "vai": "scambiatore"
    }
   ],
   "note": [
    {
     "etichetta": "Apertura in alto",
     "testo": "Più è alta rispetto a quella in basso, più forte è il tiraggio."
    }
   ]
  },
  "scambiatore": {
   "titolo": "Cambiare aria senza perdere calore",
   "testo": "D'inverno aprire le finestre butta via calore. Questo apparecchio fa incrociare l'aria viziata che esce e quella fresca che entra: scorrono in canali vicini, separati da lamine sottili, e non si mescolano. Il calore passa attraverso le lamine e in gran parte resta in casa.",
   "fasi": [
    0,
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Aria che esce",
     "testo": "Entra calda nell'apparecchio e ne esce fredda."
    },
    {
     "etichetta": "Aria che entra",
     "testo": "Fa il percorso opposto e arriva nelle stanze già tiepida."
    }
   ]
  }
 }
};
