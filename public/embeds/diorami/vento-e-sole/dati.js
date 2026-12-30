/* Testi del diorama, nello stesso formato delle esplorazioni immersive (qui senza immagini). */
window.ESPLORAZIONE = {
 "id": "vento-e-sole",
 "lingua": "it",
 "radice": "parco",
 "catena": {
  "etichetta": "Energia",
  "fasi": [
   "vento",
   "luce",
   "meccanica",
   "elettrica"
  ]
 },
 "nodi": {
  "parco": {
   "titolo": "Il parco del vento e del sole",
   "testo": "Su questa collina lavorano insieme due fonti rinnovabili. Le pale eoliche prendono energia dal vento, i pannelli fotovoltaici dalla luce. Vento e sole non arrivano sempre quando servono, ma spesso si danno il cambio: averli entrambi rende la produzione più regolare.",
   "fasi": [
    0,
    1,
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "L'aerogeneratore",
     "vai": "aerogeneratore"
    },
    {
     "etichetta": "Il campo fotovoltaico",
     "vai": "pannelli"
    },
    {
     "etichetta": "La cabina elettrica",
     "vai": "cabina"
    }
   ],
   "note": [
    {
     "etichetta": "Linea elettrica",
     "testo": "Porta l'energia del parco alla rete, che la distribuisce a case, scuole e fabbriche."
    }
   ]
  },
  "aerogeneratore": {
   "titolo": "L'aerogeneratore",
   "testo": "È la macchina che trasforma il movimento dell'aria in elettricità. Il vento spinge le pale, le pale fanno girare un albero e l'albero muove un generatore. In alto il vento è più forte e più regolare: per questo la torre è così alta.",
   "fasi": [
    0,
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "Dentro una pala",
     "vai": "pala"
    },
    {
     "etichetta": "La navicella",
     "vai": "navicella"
    },
    {
     "etichetta": "Le fondazioni",
     "vai": "fondazione"
    }
   ],
   "note": [
    {
     "etichetta": "Rotore",
     "testo": "L'insieme delle tre pale e del mozzo che le tiene unite. È la parte che raccoglie l'energia del vento."
    },
    {
     "etichetta": "Torre",
     "testo": "Un tubo d'acciaio che si stringe verso l'alto. Dentro passano i cavi e c'è la scala per i tecnici."
    }
   ]
  },
  "pala": {
   "titolo": "Dentro una pala",
   "testo": "Tagliata di traverso, una pala somiglia all'ala di un aereo: bombata da un lato, più piatta dall'altro. L'aria che le scorre intorno crea una spinta di lato, la portanza, che la fa girare. Dentro è quasi vuota, perché deve essere lunga, resistente e leggera.",
   "fasi": [
    0,
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Guscio",
     "testo": "È un materiale composito: fibre di vetro tenute insieme da una resina. Pesa poco e resiste bene."
    },
    {
     "etichetta": "Trave interna",
     "testo": "Corre lungo la pala e la irrigidisce, come una spina dorsale."
    }
   ]
  },
  "navicella": {
   "titolo": "La navicella",
   "testo": "È la cabina in cima alla torre, grande quanto un autobus. Dentro, l'albero che arriva dal rotore gira piano; il moltiplicatore di giri lo rende molto più veloce e il generatore produce la corrente. Un motore ruota tutta la navicella per tenere le pale di fronte al vento.",
   "fasi": [
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "Il moltiplicatore di giri",
     "vai": "moltiplicatore"
    },
    {
     "etichetta": "Il generatore",
     "vai": "generatore"
    }
   ],
   "note": [
    {
     "etichetta": "Albero lento",
     "testo": "Gira insieme alle pale: pochi giri al minuto, ma con una forza enorme."
    },
    {
     "etichetta": "Anemometro",
     "testo": "Misura la velocità del vento. Se il vento è troppo forte, il computer mette le pale di taglio e ferma la macchina."
    }
   ]
  },
  "moltiplicatore": {
   "titolo": "Il moltiplicatore di giri",
   "testo": "Le pale girano piano, molti generatori lavorano meglio veloci. Gli ingranaggi risolvono il problema: una ruota grande ne muove una piccola, che fa più giri. Si guadagna velocità e si perde forza, come con i rapporti della bicicletta. Alcune turbine ne fanno a meno e usano un generatore più grande.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Ruote satelliti",
     "testo": "Tre ruote girano attorno a quella centrale e si dividono lo sforzo."
    },
    {
     "etichetta": "Ruota centrale",
     "testo": "È la più piccola e la più veloce. È collegata al generatore."
    }
   ]
  },
  "generatore": {
   "titolo": "Il generatore",
   "testo": "Dei magneti girano vicino ad avvolgimenti di filo di rame. Il campo magnetico che cambia mette in movimento gli elettroni nel rame: nasce la corrente. È lo stesso principio della centrale idroelettrica e della dinamo di una bici; cambia solo chi fa girare l'albero.",
   "fasi": [
    2,
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Rotore con i magneti",
     "testo": "La parte che gira. I poli nord e sud si alternano tutto intorno."
    },
    {
     "etichetta": "Avvolgimenti",
     "testo": "Bobine di filo di rame ferme attorno al rotore. Qui nasce la corrente."
    }
   ]
  },
  "fondazione": {
   "titolo": "Le fondazioni",
   "testo": "Il vento spinge di lato una torre altissima e cerca di rovesciarla. La tiene ferma un grande blocco di calcestruzzo armato, largo e nascosto sotto terra. Il suo peso fa da zavorra, le barre d'acciaio all'interno resistono dove il calcestruzzo verrebbe tirato.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Armatura",
     "testo": "Una gabbia di barre d'acciaio. Il calcestruzzo resiste bene se è schiacciato, l'acciaio anche se è tirato."
    }
   ]
  },
  "pannelli": {
   "titolo": "Il campo fotovoltaico",
   "testo": "File di pannelli trasformano la luce direttamente in corrente, senza parti che girano. Guardano verso sud e sono inclinati, per ricevere più luce possibile. Funzionano anche con le nuvole, ma producono meno; di notte non producono nulla.",
   "fasi": [
    1,
    3
   ],
   "punti": [
    {
     "etichetta": "Il pannello a strati",
     "vai": "modulo"
    }
   ],
   "note": [
    {
     "etichetta": "Spazio tra le file",
     "testo": "Serve perché una fila non faccia ombra all'altra: anche un'ombra piccola riduce molto la produzione."
    },
    {
     "etichetta": "Prato",
     "testo": "Sotto e tra i pannelli il terreno resta libero. In alcuni impianti ci pascolano le pecore."
    }
   ]
  },
  "modulo": {
   "titolo": "Il pannello a strati",
   "testo": "Un pannello è un sandwich. Davanti c'è un vetro robusto che lascia passare la luce, in mezzo le celle chiuse tra due pellicole trasparenti, dietro un foglio che protegge dall'umidità. Le celle sono collegate in fila: ognuna dà una tensione molto piccola, ma insieme si sommano.",
   "fasi": [
    1,
    3
   ],
   "punti": [
    {
     "etichetta": "La cella fotovoltaica",
     "vai": "cella"
    }
   ],
   "note": [
    {
     "etichetta": "Vetro",
     "testo": "Protegge le celle da pioggia e grandine e lascia passare quasi tutta la luce."
    },
    {
     "etichetta": "Celle",
     "testo": "Quadrati sottilissimi di silicio, blu scuro o neri. Sono la parte che produce la corrente."
    }
   ]
  },
  "cella": {
   "titolo": "La cella fotovoltaica",
   "testo": "È una fetta di silicio più sottile di un foglio di cartoncino. Ha due strati trattati in modo diverso: uno ha elettroni in più, l'altro posti vuoti. Dove si toccano nasce una specie di scivolo elettrico, che spinge gli elettroni sempre dalla stessa parte.",
   "fasi": [
    1,
    3
   ],
   "punti": [
    {
     "etichetta": "Luce, atomi, elettroni",
     "vai": "silicio"
    }
   ],
   "note": [
    {
     "etichetta": "Contatti d'argento",
     "testo": "Linee sottili che raccolgono gli elettroni sul davanti. Sono strette per non fare ombra."
    },
    {
     "etichetta": "Strato superiore",
     "testo": "Al silicio è stato aggiunto un po' di fosforo: ci sono elettroni in più."
    },
    {
     "etichetta": "Strato inferiore",
     "testo": "Qui è stato aggiunto un altro elemento, per esempio il boro: mancano degli elettroni e restano posti vuoti."
    }
   ]
  },
  "silicio": {
   "titolo": "Luce, atomi, elettroni",
   "testo": "Questa è un'illustrazione: gli atomi non si vedono a occhio nudo. Nel cristallo di silicio ogni atomo è legato ad altri quattro. Quando un granello di luce, il fotone, colpisce il cristallo, può liberare un elettrone. Tanti elettroni che si muovono insieme sono una corrente elettrica.",
   "fasi": [
    1,
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Fotone",
     "testo": "Un pacchetto di energia luminosa. Se ha abbastanza energia, libera un elettrone."
    },
    {
     "etichetta": "Elettrone libero",
     "testo": "Una volta staccato dal suo posto si muove nel cristallo, fino ai contatti di metallo."
    }
   ]
  },
  "cabina": {
   "titolo": "La cabina elettrica",
   "testo": "Qui arrivano i cavi dei pannelli e delle pale. L'inverter rende la corrente dei pannelli adatta alla rete, poi il trasformatore alza la tensione. Con una tensione più alta serve meno corrente per portare la stessa energia, e i cavi si scaldano meno.",
   "fasi": [
    3
   ],
   "punti": [
    {
     "etichetta": "L'inverter",
     "vai": "inverter"
    }
   ],
   "note": [
    {
     "etichetta": "Trasformatore",
     "testo": "Cambia la tensione della corrente alternata. Funziona con due avvolgimenti attorno a un nucleo di ferro."
    }
   ]
  },
  "inverter": {
   "titolo": "L'inverter",
   "testo": "I pannelli danno corrente continua: gli elettroni vanno sempre nello stesso verso. La rete usa corrente alternata, che cambia verso cento volte al secondo. L'inverter apre e chiude interruttori elettronici migliaia di volte al secondo e trasforma la prima nella seconda.",
   "fasi": [
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Corrente continua",
     "testo": "La linea diritta: il valore non cambia nel tempo."
    },
    {
     "etichetta": "Corrente alternata",
     "testo": "L'onda: la corrente sale, scende e si inverte, e fa cinquanta onde complete in un secondo."
    }
   ]
  }
 }
};
