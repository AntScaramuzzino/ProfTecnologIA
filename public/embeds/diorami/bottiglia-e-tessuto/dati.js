/* Testi del diorama, nello stesso formato delle esplorazioni immersive (qui senza immagini). */
window.ESPLORAZIONE = {
 "id": "bottiglia-e-tessuto",
 "lingua": "it",
 "radice": "fabbrica",
 "catena": {
  "etichetta": "Percorso",
  "fasi": [
   "bottiglia",
   "scaglie",
   "granuli",
   "filo",
   "tessuto"
  ]
 },
 "nodi": {
  "fabbrica": {
   "titolo": "Dalla bottiglia al tessuto",
   "testo": "Una bottiglia d'acqua e una maglietta sportiva possono essere fatte dello stesso materiale: il PET, che nei tessuti si chiama poliestere. In questa fabbrica le bottiglie usate diventano scaglie, poi granuli, poi fili sottilissimi e infine tessuto. Cambia la forma, non il materiale.",
   "fasi": [
    0,
    1,
    2,
    3,
    4
   ],
   "punti": [
    {
     "etichetta": "Triturazione",
     "vai": "triturazione"
    },
    {
     "etichetta": "Lavaggio",
     "vai": "lavaggio"
    },
    {
     "etichetta": "Dalle scaglie ai granuli",
     "vai": "estrusione"
    },
    {
     "etichetta": "Filatura",
     "vai": "filatura"
    },
    {
     "etichetta": "Il tessuto",
     "vai": "tessitura"
    }
   ],
   "note": [
    {
     "etichetta": "Balle di bottiglie",
     "testo": "Arrivano pressate dall'impianto di selezione. Qui entrano solo bottiglie di PET."
    }
   ]
  },
  "triturazione": {
   "titolo": "Triturazione",
   "testo": "Un rotore con le lame taglia le bottiglie in scaglie grandi come un'unghia. In pezzi piccoli il materiale si lava meglio, si asciuga prima e fonde in modo uniforme.",
   "fasi": [
    0,
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Tramoggia",
     "testo": "L'imbuto da cui le bottiglie cadono sulle lame."
    },
    {
     "etichetta": "Scaglie",
     "testo": "Hanno ancora il colore delle bottiglie. Quelle trasparenti valgono di più, perché si possono tingere di ogni colore."
    }
   ]
  },
  "lavaggio": {
   "titolo": "Lavaggio",
   "testo": "Acqua calda e detergente tolgono colla, etichette e resti di bibita. Poi le scaglie passano in una vasca che separa i materiali senza bisogno di riconoscerli uno a uno. L'acqua si filtra e si riusa più volte.",
   "fasi": [
    1
   ],
   "punti": [
    {
     "etichetta": "Chi galleggia e chi affonda",
     "vai": "galleggia"
    }
   ],
   "note": [
    {
     "etichetta": "Vasca",
     "testo": "Le pale girano piano e spingono avanti le scaglie."
    }
   ]
  },
  "galleggia": {
   "titolo": "Chi galleggia e chi affonda",
   "testo": "Il PET pesa più dell'acqua, a parità di volume: affonda. I tappi sono di un'altra plastica, più leggera dell'acqua: galleggiano. Basta raccogliere gli uni in alto e gli altri in basso. È la densità a fare la selezione.",
   "fasi": [
    1
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Pezzi di tappo",
     "testo": "Sono di polietilene o polipropilene. Si raccolgono e si riciclano a parte."
    },
    {
     "etichetta": "Scaglie di PET",
     "testo": "Scendono sul fondo e una coclea, una grande vite, le porta fuori."
    }
   ]
  },
  "estrusione": {
   "titolo": "Dalle scaglie ai granuli",
   "testo": "Le scaglie asciutte entrano nell'estrusore, un tubo riscaldato. A circa 260 gradi il PET diventa una pasta densa, passa in un filtro ed esce in cordoncini. Raffreddati in acqua e tagliati, diventano granuli tutti uguali, facili da trasportare e da dosare.",
   "fasi": [
    1,
    2
   ],
   "punti": [
    {
     "etichetta": "Dentro l'estrusore",
     "vai": "vite"
    }
   ],
   "note": [
    {
     "etichetta": "Vasca di raffreddamento",
     "testo": "I cordoncini entrano morbidi ed escono duri."
    },
    {
     "etichetta": "Granuli",
     "testo": "Chicchi grandi come lenticchie. Possono diventare fili, vaschette o di nuovo bottiglie."
    }
   ]
  },
  "vite": {
   "titolo": "Dentro l'estrusore",
   "testo": "Nel tubo gira una lunga vite. Spinge avanti le scaglie, le schiaccia e le mescola; il calore viene in parte dalle resistenze intorno al tubo e in parte dallo sfregamento. All'inizio il materiale è solido, alla fine è fuso.",
   "fasi": [
    2
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Vite",
     "testo": "Il filetto lascia sempre meno spazio: così il materiale si comprime e l'aria esce."
    },
    {
     "etichetta": "Resistenze",
     "testo": "Fasce elettriche che scaldano il tubo, come in un tostapane."
    }
   ]
  },
  "filatura": {
   "titolo": "Filatura",
   "testo": "I granuli vengono fusi di nuovo in cima a una torre. Il materiale scende in fili sottili, l'aria li raffredda mentre cadono e in basso una bobina li avvolge velocissima, a chilometri al minuto. Non si fila come la lana: qui il filo nasce già lungo, senza fine.",
   "fasi": [
    2,
    3
   ],
   "punti": [
    {
     "etichetta": "La filiera",
     "vai": "filiera"
    },
    {
     "etichetta": "Lo stiro",
     "vai": "stiro"
    }
   ],
   "note": [
    {
     "etichetta": "Aria fresca",
     "testo": "Indurisce i fili prima che arrivino alla bobina, così non si incollano tra loro."
    },
    {
     "etichetta": "Bobina",
     "testo": "Una sola può portare centinaia di chilometri di filo."
    }
   ]
  },
  "filiera": {
   "titolo": "La filiera",
   "testo": "È una piastra d'acciaio piena di forellini, come una doccia. Il PET fuso viene spinto attraverso i fori ed esce in tanti filamenti insieme. La forma del foro decide la forma del filo: tondo, a stella, cavo. Si copia un'idea antica: anche dal baco da seta esce un filo liquido, che diventa solido mentre viene tirato.",
   "fasi": [
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Fori",
     "testo": "Sono larghi meno di mezzo millimetro. Un granello di sporco può tapparli: per questo il materiale va filtrato."
    },
    {
     "etichetta": "Filamenti",
     "testo": "Appena usciti sono ancora caldi e morbidi. Vengono riuniti a decine per fare un solo filo."
    }
   ]
  },
  "stiro": {
   "titolo": "Lo stiro",
   "testo": "Il filo passa su rulli che girano a velocità diverse: il secondo è più veloce del primo, quindi lo tira. Il filo si allunga, diventa più sottile e soprattutto più resistente. Il motivo si vede solo scendendo fino alle molecole.",
   "fasi": [
    3
   ],
   "punti": [
    {
     "etichetta": "Le catene del PET",
     "vai": "polimero"
    }
   ],
   "note": [
    {
     "etichetta": "Rullo lento",
     "testo": "Trattiene il filo."
    },
    {
     "etichetta": "Rullo veloce",
     "testo": "Tira il filo e lo allunga di alcune volte."
    }
   ]
  },
  "polimero": {
   "titolo": "Le catene del PET",
   "testo": "Questa è un'illustrazione: le molecole sono troppo piccole per vederle. Il PET è un polimero, una catena lunghissima fatta ripetendo lo stesso pezzo, come una collana di perline. Prima dello stiro le catene sono aggrovigliate; dopo sono in fila e si tengono strette. Per questo il filo resiste di più.",
   "fasi": [
    3
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Catene aggrovigliate",
     "testo": "Scivolano facilmente una sull'altra: il materiale cede prima."
    },
    {
     "etichetta": "Catene allineate",
     "testo": "Vicine e parallele, si attirano su tutta la lunghezza."
    }
   ]
  },
  "tessitura": {
   "titolo": "Il tessuto",
   "testo": "Con il filo si può fare un tessuto a telaio, dove i fili si incrociano ad angolo retto, oppure una maglia, dove un filo forma tante anelle. Le magliette sportive sono a maglia, perché si allungano e seguono il corpo. Poi arrivano tintura, taglio e cucitura.",
   "fasi": [
    4
   ],
   "punti": [
    {
     "etichetta": "Le anelle della maglia",
     "vai": "maglia"
    }
   ],
   "note": [
    {
     "etichetta": "Rotolo di tessuto",
     "testo": "Da qui parte per la tintura e la confezione."
    }
   ]
  },
  "maglia": {
   "titolo": "Le anelle della maglia",
   "testo": "Vista da vicino, una maglia è un filo piegato in tante anelle, ognuna infilata in quella sotto. Quando tiri, le anelle cambiano forma senza che il filo si allunghi: per questo il tessuto è elastico. Tra un'anella e l'altra passa l'aria.",
   "fasi": [
    4
   ],
   "punti": [
    {
     "etichetta": "La fibra al microscopio",
     "vai": "fibra"
    },
    {
     "etichetta": "I pezzetti che scappano",
     "vai": "microplastiche"
    }
   ],
   "note": [
    {
     "etichetta": "Anella",
     "testo": "Se si rompe, quella sopra perde l'appoggio: è così che nasce una smagliatura."
    }
   ]
  },
  "fibra": {
   "titolo": "La fibra al microscopio",
   "testo": "Una fibra di poliestere è liscia come un bastoncino di plastica, e non assorbe l'acqua: il sudore resta in superficie e asciuga in fretta. Il cotone è diverso: è un nastrino piatto e ritorto, che l'acqua la beve. Per questo un asciugamano è di cotone e una maglia da corsa no.",
   "fasi": [
    4
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Poliestere",
     "testo": "Le gocce restano fuori dalla fibra."
    },
    {
     "etichetta": "Cotone",
     "testo": "È fatto di cellulosa e trattiene l'acqua anche dentro la fibra."
    }
   ]
  },
  "microplastiche": {
   "titolo": "I pezzetti che scappano",
   "testo": "A ogni lavaggio lo sfregamento stacca dal tessuto minuscoli frammenti di fibra: sono microplastiche. I depuratori ne fermano molte, non tutte. Aiuta lavare solo quando serve, a bassa temperatura e a carico pieno. E usare un capo per anni conta spesso più del materiale con cui è fatto.",
   "fasi": [
    4
   ],
   "punti": [],
   "note": [
    {
     "etichetta": "Frammenti di fibra",
     "testo": "Lunghi meno di cinque millimetri, spesso invisibili a occhio nudo."
    },
    {
     "etichetta": "Cestello",
     "testo": "Più i panni vengono sbattuti e più acqua si usa, più frammenti si staccano."
    }
   ]
  }
 }
};
