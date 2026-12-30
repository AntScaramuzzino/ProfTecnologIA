/* Testi del diorama, nello stesso formato delle esplorazioni immersive (qui senza immagini). */
window.ESPLORAZIONE = {
 "id": "serra-idroponica",
 "lingua": "it",
 "radice": "serra",
 "catena": {
  "etichetta": "Percorso",
  "fasi": [
   "acqua",
   "radici",
   "foglie",
   "raccolto"
  ]
 },
 "nodi": {
  "serra": {
   "titolo": "La serra idroponica",
   "testo": "Qui l'insalata cresce senza terra. Le radici stanno in canali dove scorre acqua con i nutrienti sciolti dentro, e l'acqua che avanza torna alla vasca invece di perdersi nel suolo. Il vetro protegge le piante e permette di coltivare anche fuori stagione.",
   "fasi": [
    0,
    1,
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "La vasca e la pompa",
     "vai": "vasca"
    },
    {
     "etichetta": "I canali",
     "vai": "canali"
    },
    {
     "etichetta": "Le luci",
     "vai": "luci"
    },
    {
     "etichetta": "L'aria della serra",
     "vai": "clima"
    }
   ],
   "note": [
    {
     "etichetta": "Copertura di vetro",
     "testo": "Lascia entrare la luce e trattiene una parte del calore."
    }
   ]
  },
  "vasca": {
   "titolo": "La vasca e la pompa",
   "testo": "È il cuore dell'impianto. Nella vasca si prepara la soluzione nutritiva; la pompa la spinge fino all'inizio dei canali, poi l'acqua scende da sola per la pendenza e torna qui. È un circuito chiuso: si aggiungono soltanto l'acqua e i sali che le piante hanno consumato.",
   "fasi": [
    0
   ],
   "punti": [
    {
     "etichetta": "Che cosa c'è nell'acqua",
     "vai": "soluzione"
    },
    {
     "etichetta": "Le sonde",
     "vai": "sonde"
    }
   ],
   "note": [
    {
     "etichetta": "Pompa",
     "testo": "Se si ferma, le radici si asciugano in poche ore: di solito ce n'è una di riserva."
    },
    {
     "etichetta": "Tubo di ritorno",
     "testo": "Riporta alla vasca l'acqua che ha attraversato i canali."
    }
   ]
  },
  "soluzione": {
   "titolo": "Che cosa c'è nell'acqua",
   "testo": "Questa è un'illustrazione. Nell'acqua sono sciolti i sali minerali che di solito la pianta trova nel suolo. I tre più richiesti sono azoto per le foglie, fosforo per radici e fiori, potassio per i frutti. Sciolti in acqua si dividono in particelle cariche, gli ioni, così piccole che le radici possono assorbirle.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Molecola d'acqua",
     "testo": "Un atomo di ossigeno e due di idrogeno. Circonda gli ioni e li tiene sciolti."
    },
    {
     "etichetta": "Ioni nutritivi",
     "testo": "Qui sono le sfere colorate: ogni colore è un nutriente diverso."
    }
   ]
  },
  "sonde": {
   "titolo": "Le sonde",
   "testo": "Senza terra non c'è riserva: un errore nell'acqua arriva subito alle piante. Per questo due sonde controllano la vasca. Una misura se l'acqua è acida, cioè il pH; l'altra quanti sali contiene, facendo passare una piccola corrente. Se un valore esce dai limiti, un'altra pompa aggiunge quello che manca.",
   "fasi": [
    0
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Sonda del pH",
     "testo": "Se il pH è sbagliato, i nutrienti ci sono ma le radici non riescono a prenderli."
    },
    {
     "etichetta": "Sonda dei sali",
     "testo": "Più sali ci sono, più facilmente passa la corrente."
    }
   ]
  },
  "canali": {
   "titolo": "I canali",
   "testo": "Ogni pianta sta in un vasetto forato, infilato in un canale. Sul fondo scorre un velo d'acqua: bagna la punta delle radici, ma ne lascia una parte all'aria. I canali sono in pendenza, così l'acqua non si ferma mai. L'insalata si raccoglie dopo alcune settimane.",
   "fasi": [
    1,
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "Le radici nude",
     "vai": "radice"
    },
    {
     "etichetta": "Dentro una foglia",
     "vai": "foglia"
    }
   ],
   "note": [
    {
     "etichetta": "Piantine",
     "testo": "Le più piccole sono state messe da poco. In serra ci sono piante di età diverse, per raccogliere tutto l'anno."
    },
    {
     "etichetta": "Piante pronte",
     "testo": "Si prendono intere, con le radici: durano di più dopo il raccolto."
    }
   ]
  },
  "radice": {
   "titolo": "Le radici nude",
   "testo": "Senza terra le radici si vedono bene: bianche, sottili, ramificate. Devono bere, ma anche respirare: hanno bisogno di ossigeno. Se restano sempre sommerse in acqua ferma, marciscono. Il velo d'acqua corrente dà loro tutte e due le cose.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "I peli della radice",
     "vai": "pelo"
    }
   ],
   "note": [
    {
     "etichetta": "Vasetto forato",
     "testo": "Tiene in piedi la pianta e lascia uscire le radici."
    },
    {
     "etichetta": "Velo d'acqua",
     "testo": "È alto pochi millimetri e si muove sempre, così porta ossigeno e nutrienti nuovi."
    }
   ]
  },
  "pelo": {
   "titolo": "I peli della radice",
   "testo": "Vicino alla punta, molte cellule della radice si allungano in un pelo sottilissimo. Tanti peli insieme aumentano moltissimo la superficie che tocca l'acqua. L'acqua e i sali entrano da qui, attraversano le cellule e arrivano ai tubicini che li portano alle foglie.",
   "fasi": [
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Pelo radicale",
     "testo": "È una sola cellula, lunga e sottile."
    },
    {
     "etichetta": "Vasi",
     "testo": "Tubicini al centro della radice: portano acqua e sali verso l'alto."
    }
   ]
  },
  "foglia": {
   "titolo": "Dentro una foglia",
   "testo": "Una foglia tagliata è una piccola fabbrica a piani. Sopra c'è una pellicola trasparente che lascia passare la luce; subito sotto, cellule allungate e piene di verde catturano la luce; più in basso cellule sparse, con spazi per l'aria. Le nervature portano acqua e portano via zucchero.",
   "fasi": [
    2
   ],
   "punti": [
    {
     "etichetta": "Lo stoma",
     "vai": "stoma"
    },
    {
     "etichetta": "Il cloroplasto",
     "vai": "cloroplasto"
    }
   ],
   "note": [
    {
     "etichetta": "Cellule a palizzata",
     "testo": "Stanno in piedi una accanto all'altra. Qui si svolge gran parte della fotosintesi."
    },
    {
     "etichetta": "Nervatura",
     "testo": "Contiene i tubicini dell'acqua e quelli dello zucchero."
    }
   ]
  },
  "stoma": {
   "titolo": "Lo stoma",
   "testo": "Sulla foglia ci sono tantissime porte minuscole, gli stomi, soprattutto sul lato di sotto. Due cellule a forma di fagiolo si gonfiano e aprono il passaggio, oppure si sgonfiano e lo chiudono. Entra anidride carbonica, escono ossigeno e vapore d'acqua.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Cellule di guardia",
     "testo": "Se manca acqua si sgonfiano e chiudono la porta: la pianta si secca meno, ma cresce anche meno."
    },
    {
     "etichetta": "Apertura",
     "testo": "È larga pochi millesimi di millimetro."
    }
   ]
  },
  "cloroplasto": {
   "titolo": "Il cloroplasto",
   "testo": "Dentro le cellule verdi ci sono dei sacchetti, i cloroplasti. Contengono pile di dischetti ricchi di clorofilla, la sostanza che cattura la luce. La clorofilla usa soprattutto la luce rossa e quella blu; la verde la rimanda in buona parte indietro, e per questo le foglie ci appaiono verdi.",
   "fasi": [
    2
   ],
   "punti": [
    {
     "etichetta": "Dall'aria allo zucchero",
     "vai": "fotosintesi"
    }
   ],
   "note": [
    {
     "etichetta": "Pile di dischetti",
     "testo": "Offrono tanta superficie alla luce in pochissimo spazio."
    }
   ]
  },
  "fotosintesi": {
   "titolo": "Dall'aria allo zucchero",
   "testo": "Questa è un'illustrazione. Con l'energia della luce la pianta smonta acqua e anidride carbonica e con gli stessi atomi costruisce uno zucchero, il glucosio. Avanza ossigeno, che esce dalla foglia. Nessun atomo si crea o si perde: cambia solo il modo in cui sono legati.",
   "fasi": [
    2,
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Anidride carbonica",
     "testo": "Un atomo di carbonio e due di ossigeno. Da qui viene il carbonio della pianta."
    },
    {
     "etichetta": "Glucosio",
     "testo": "Sei atomi di carbonio, dodici di idrogeno e sei di ossigeno. È insieme cibo e materiale da costruzione."
    }
   ]
  },
  "luci": {
   "titolo": "Le luci",
   "testo": "D'inverno le giornate sono corte e la luce non basta. Le lampade LED allungano il giorno, spesso con una luce rosa: è rosso e blu insieme, i colori che la clorofilla usa di più. L'energia per accenderle è uno dei costi più alti delle fattorie dentro gli edifici, dove il sole non entra.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Lampada LED",
     "testo": "Scalda poco, quindi può stare vicina alle foglie."
    }
   ]
  },
  "clima": {
   "titolo": "L'aria della serra",
   "testo": "Il sole entra dal vetro e scalda le piante e il pavimento; l'aria calda resta chiusa dentro. Se fa troppo caldo si aprono le finestre in alto: l'aria calda sale ed esce, e dal basso entra quella fresca. I ventilatori muovono l'aria e tengono asciutte le foglie, così si ammalano meno.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Finestra di colmo",
     "testo": "Sta nel punto più alto, dove si raccoglie l'aria calda. La apre un motore."
    },
    {
     "etichetta": "Ventilatore",
     "testo": "Rimescola l'aria, che altrimenti sarebbe diversa da un angolo all'altro."
    }
   ]
  }
 }
};
