/* Testi del diorama, nello stesso formato delle esplorazioni immersive (qui senza immagini). */
window.ESPLORAZIONE = {
 "id": "fabbrica-automatica",
 "lingua": "it",
 "radice": "fabbrica",
 "catena": {
  "etichetta": "Automazione",
  "fasi": [
   "sensore",
   "controllo",
   "attuatore"
  ]
 },
 "nodi": {
  "fabbrica": {
   "titolo": "La fabbrica automatica",
   "testo": "In questo capannone si montano scatole con dei componenti dentro. I pezzi viaggiano su un nastro, i robot li prendono e li montano, le telecamere controllano. Tutto segue sempre lo stesso schema: i sensori misurano, un programma decide, gli attuatori agiscono.",
   "fasi": [
    0,
    1,
    2
   ],
   "punti": [
    {
     "etichetta": "Il braccio robot",
     "vai": "robot"
    },
    {
     "etichetta": "Il controllo con la telecamera",
     "vai": "visione"
    },
    {
     "etichetta": "Il robot che collabora",
     "vai": "cobot"
    },
    {
     "etichetta": "Il quadro di controllo",
     "vai": "quadro"
    },
    {
     "etichetta": "I carrelli senza guidatore",
     "vai": "carrelli"
    }
   ],
   "note": [
    {
     "etichetta": "Nastro",
     "testo": "Lo muove un motore elettrico: è un attuatore anche lui. Si ferma da solo se un sensore vede un problema."
    }
   ]
  },
  "robot": {
   "titolo": "Il braccio robot",
   "testo": "Un robot industriale ha di solito sei giunti: come spalla, gomito e polso, con qualche movimento in più. È forte, veloce e torna sempre nello stesso punto. Però non si accorge di chi ha intorno: per questo lavora dentro una gabbia. È automazione flessibile, perché cambiando programma cambia lavoro.",
   "fasi": [
    1,
    2
   ],
   "punti": [
    {
     "etichetta": "Dentro un giunto",
     "vai": "giunto"
    },
    {
     "etichetta": "La pinza",
     "vai": "pinza"
    }
   ],
   "note": [
    {
     "etichetta": "Gabbia",
     "testo": "Se qualcuno apre il cancello, un sensore ferma subito il robot."
    },
    {
     "etichetta": "Gomito",
     "testo": "Uno dei sei giunti. In ognuno ci sono un motore, un riduttore e un sensore di posizione."
    }
   ]
  },
  "giunto": {
   "titolo": "Dentro un giunto",
   "testo": "Tre pezzi in fila sullo stesso asse. Il motore gira veloce ma con poca forza, il riduttore lo rallenta e lo rende forte, l'encoder conta di quanto si è mosso. Il programma confronta la posizione voluta con quella misurata e corregge centinaia di volte al secondo.",
   "fasi": [
    0,
    2
   ],
   "punti": [
    {
     "etichetta": "Il riduttore",
     "vai": "riduttore"
    },
    {
     "etichetta": "L'encoder",
     "vai": "encoder"
    }
   ],
   "note": [
    {
     "etichetta": "Motore",
     "testo": "È l'attuatore: trasforma la corrente in rotazione."
    },
    {
     "etichetta": "Freno",
     "testo": "Si chiude da solo quando manca la corrente, così il braccio non cade."
    }
   ]
  },
  "riduttore": {
   "titolo": "Il riduttore",
   "testo": "Una ruota dentata piccola gira veloce al centro, tre satelliti le ruotano intorno e trascinano l'uscita, che gira molto più piano. Si perde velocità e si guadagna forza. I denti combaciano quasi senza gioco: se ci fosse spazio, la punta del braccio tremerebbe.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Ruota centrale",
     "testo": "È collegata al motore."
    },
    {
     "etichetta": "Satellite",
     "testo": "Rotola tra la ruota centrale e la corona esterna, che resta ferma."
    }
   ]
  },
  "encoder": {
   "titolo": "L'encoder",
   "testo": "È il sensore che dice al robot dove si trova. Un disco con tante fessure gira davanti a una luce; dall'altra parte un occhio elettronico vede chiaro, scuro, chiaro, scuro. Contando i passaggi si sa di quanto è girato il giunto. Più fessure ci sono, più la misura è fine.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Disco con le fessure",
     "testo": "È fissato all'asse e gira insieme a lui."
    },
    {
     "etichetta": "Occhio elettronico",
     "testo": "Trasforma la luce in un segnale: acceso o spento, uno o zero."
    }
   ]
  },
  "pinza": {
   "titolo": "La pinza",
   "testo": "È la mano del robot, e si cambia secondo il lavoro: dita, ventose, avvitatori. Questa ha due dita mosse dall'aria compressa. Un sensore di forza sente quanto stringe: abbastanza da non far cadere il pezzo, non tanto da romperlo.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Dita",
     "testo": "Hanno cuscinetti di gomma, che aumentano l'attrito."
    },
    {
     "etichetta": "Sensore di forza",
     "testo": "Si deforma pochissimo sotto lo sforzo, e la deformazione diventa un segnale elettrico."
    }
   ]
  },
  "visione": {
   "titolo": "Il controllo con la telecamera",
   "testo": "Ogni pezzo passa sotto una telecamera. Un programma confronta l'immagine con quella di un pezzo buono: manca una vite? c'è un graffio? In alcune fabbriche decide un'intelligenza artificiale, che ha imparato da moltissimi esempi. Il pezzo difettoso viene spinto via.",
   "fasi": [
    0,
    1
   ],
   "punti": [
    {
     "etichetta": "La fotocellula",
     "vai": "fotocellula"
    },
    {
     "etichetta": "Come vede una telecamera",
     "vai": "pixel"
    }
   ],
   "note": [
    {
     "etichetta": "Telecamera",
     "testo": "Scatta nel momento esatto in cui il pezzo è al centro."
    },
    {
     "etichetta": "Spintore",
     "testo": "Un piccolo cilindro ad aria manda i pezzi scartati in un'altra cassetta."
    }
   ]
  },
  "fotocellula": {
   "titolo": "La fotocellula",
   "testo": "È uno dei sensori più semplici. Da un lato parte un raggio di luce, dall'altro c'è chi lo riceve. Quando un pezzo interrompe il raggio, il segnale cambia: «pezzo presente». Lo stesso sensore sta nelle porte dell'ascensore e nei cancelli automatici.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Emettitore",
     "testo": "Di solito usa luce infrarossa, che i nostri occhi non vedono. Qui è colorata per mostrarla."
    },
    {
     "etichetta": "Ricevitore",
     "testo": "Finché vede la luce dà un segnale; quando la perde, ne dà un altro."
    }
   ]
  },
  "pixel": {
   "titolo": "Come vede una telecamera",
   "testo": "Il sensore d'immagine è una griglia di milioni di caselle sensibili alla luce, i pixel. Ognuna misura quanta luce riceve e la trasforma in un numero. Per il programma una foto è solo questo: una tabella di numeri da confrontare con un'altra.",
   "fasi": [
    0,
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Obiettivo",
     "testo": "La lente che raccoglie la luce e la concentra sul sensore."
    },
    {
     "etichetta": "Pixel",
     "testo": "Una casella sola non dice nulla: è l'insieme che forma l'immagine."
    }
   ]
  },
  "cobot": {
   "titolo": "Il robot che collabora",
   "testo": "Il cobot lavora accanto alle persone, senza gabbia. È più leggero e più lento, ha forme arrotondate e sensori che lo fermano appena tocca qualcosa. Lui mette forza e precisione, la persona giudizio e manualità: qui il robot regge il pezzo e l'operaia lo avvita.",
   "fasi": [
    0,
    1,
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Banco condiviso",
     "testo": "La persona e il robot usano lo stesso tavolo. Prima di metterli insieme si valutano i rischi."
    }
   ]
  },
  "quadro": {
   "titolo": "Il quadro di controllo",
   "testo": "Qui arrivano i cavi di tutti i sensori e da qui partono quelli verso motori e valvole. Dentro c'è un computer adatto alla fabbrica: resiste a polvere e vibrazioni e ripete lo stesso programma senza sosta. Il pulsante rosso a fungo ferma tutto e deve essere facile da raggiungere.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "Il controllore",
     "vai": "controllore"
    },
    {
     "etichetta": "Il cilindro ad aria",
     "vai": "cilindro"
    }
   ],
   "note": [
    {
     "etichetta": "Arresto di emergenza",
     "testo": "Una volta premuto resta bloccato, finché qualcuno non lo sblocca apposta."
    }
   ]
  },
  "controllore": {
   "titolo": "Il controllore",
   "testo": "Si chiama PLC, controllore logico programmabile. Ripete sempre lo stesso giro: legge gli ingressi, applica le regole, aggiorna le uscite. Le regole sono del tipo SE il pezzo è arrivato E la pinza è aperta, ALLORA scendi. Un giro dura pochi millesimi di secondo.",
   "fasi": [
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Ingressi",
     "testo": "Le spie verdi dicono quali sensori sono attivi."
    },
    {
     "etichetta": "Uscite",
     "testo": "Le spie arancioni dicono quali attuatori stanno ricevendo un ordine."
    }
   ]
  },
  "cilindro": {
   "titolo": "Il cilindro ad aria",
   "testo": "Molti movimenti semplici, avanti e indietro, si fanno con l'aria compressa. Una valvola elettrica manda l'aria da un lato o dall'altro di un pistone, e il pistone si muove. È economico, veloce e robusto; per posizioni precise si preferisce un motore.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Pistone",
     "testo": "L'aria lo spinge su tutta la superficie: più è largo, più forza ha."
    },
    {
     "etichetta": "Valvola",
     "testo": "È lei che riceve l'ordine del controllore."
    }
   ]
  },
  "carrelli": {
   "titolo": "I carrelli senza guidatore",
   "testo": "Portano i pezzi dal magazzino alla linea e i prodotti finiti alla spedizione. Alcuni seguono una striscia sul pavimento, altri misurano le distanze con un raggio laser e scelgono la strada. Se qualcuno attraversa, si fermano e aspettano.",
   "fasi": [
    0,
    1,
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Sensore laser",
     "testo": "Manda impulsi di luce e misura quanto ci mettono a tornare: così conosce la distanza degli ostacoli."
    }
   ]
  }
 }
};
