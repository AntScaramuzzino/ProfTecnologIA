window.ESPLORAZIONE_TESTI = {
 "en": {
  "catena": {
   "etichetta": "Automation",
   "fasi": [
    "sensor",
    "control",
    "actuator"
   ]
  },
  "nodi": {
   "fabbrica": {
    "titolo": "The automated factory",
    "testo": "In this building, boxes are assembled with components inside. The parts travel on a belt, robots pick them up and fit them, cameras check them. Everything always follows the same pattern: sensors measure, a program decides, actuators act.",
    "punti": [
     "The robot arm",
     "Checking with the camera",
     "The robot that collaborates",
     "The control cabinet",
     "The driverless carts"
    ],
    "note": [
     {
      "etichetta": "Belt",
      "testo": "An electric motor moves it: that is an actuator too. It stops by itself if a sensor sees a problem."
     }
    ]
   },
   "robot": {
    "titolo": "The robot arm",
    "testo": "An industrial robot usually has six joints: like a shoulder, elbow and wrist, with a few extra movements. It is strong, fast and always returns to the same point. But it does not notice who is around it: that is why it works inside a cage. This is flexible automation, because a new program means a new job.",
    "punti": [
     "Inside a joint",
     "The gripper"
    ],
    "note": [
     {
      "etichetta": "Cage",
      "testo": "If someone opens the gate, a sensor stops the robot at once."
     },
     {
      "etichetta": "Elbow",
      "testo": "One of the six joints. Each one contains a motor, a reduction gear and a position sensor."
     }
    ]
   },
   "giunto": {
    "titolo": "Inside a joint",
    "testo": "Three parts in a line on the same axis. The motor spins fast but with little force, the reduction gear slows it down and makes it strong, the encoder counts how far it has moved. The program compares the position it wants with the one measured and corrects it hundreds of times a second.",
    "punti": [
     "The reduction gear",
     "The encoder"
    ],
    "note": [
     {
      "etichetta": "Motor",
      "testo": "It is the actuator: it turns current into rotation."
     },
     {
      "etichetta": "Brake",
      "testo": "It closes by itself when the power fails, so the arm does not fall."
     }
    ]
   },
   "riduttore": {
    "titolo": "The reduction gear",
    "testo": "A small gear spins fast in the centre, three planet gears roll around it and drag the output along, which turns much more slowly. You lose speed and gain force. The teeth fit with almost no play: if there were gaps, the tip of the arm would wobble.",
    "punti": [],
    "note": [
     {
      "etichetta": "Central gear",
      "testo": "It is connected to the motor."
     },
     {
      "etichetta": "Planet gear",
      "testo": "It rolls between the central gear and the outer ring, which stays still."
     }
    ]
   },
   "encoder": {
    "titolo": "The encoder",
    "testo": "This is the sensor that tells the robot where it is. A disc with many slits turns in front of a light; on the other side an electronic eye sees light, dark, light, dark. By counting the changes, you know how far the joint has turned. The more slits there are, the finer the measurement.",
    "punti": [],
    "note": [
     {
      "etichetta": "Slotted disc",
      "testo": "It is fixed to the axis and turns with it."
     },
     {
      "etichetta": "Electronic eye",
      "testo": "It turns the light into a signal: on or off, one or zero."
     }
    ]
   },
   "pinza": {
    "titolo": "The gripper",
    "testo": "This is the robot's hand, and it is changed to suit the job: fingers, suction cups, screwdrivers. This one has two fingers moved by compressed air. A force sensor feels how hard it grips: enough not to drop the part, not so much as to break it.",
    "punti": [],
    "note": [
     {
      "etichetta": "Fingers",
      "testo": "They have rubber pads, which increase friction."
     },
     {
      "etichetta": "Force sensor",
      "testo": "It bends very slightly under load, and the bending becomes an electrical signal."
     }
    ]
   },
   "visione": {
    "titolo": "Checking with the camera",
    "testo": "Every part passes under a camera. A program compares the image with that of a good part: is a screw missing? is there a scratch? In some factories an artificial intelligence decides, after learning from a great many examples. The faulty part is pushed aside.",
    "punti": [
     "The light barrier",
     "How a camera sees"
    ],
    "note": [
     {
      "etichetta": "Camera",
      "testo": "It takes the picture at the exact moment the part is in the centre."
     },
     {
      "etichetta": "Pusher",
      "testo": "A small air cylinder sends rejected parts into another box."
     }
    ]
   },
   "fotocellula": {
    "titolo": "The light barrier",
    "testo": "This is one of the simplest sensors. A beam of light leaves one side and a receiver waits on the other. When a part breaks the beam, the signal changes: \"part present\". The same sensor is found in lift doors and automatic gates.",
    "punti": [],
    "note": [
     {
      "etichetta": "Emitter",
      "testo": "It usually uses infrared light, which our eyes cannot see. Here it is coloured to show it."
     },
     {
      "etichetta": "Receiver",
      "testo": "While it sees the light it gives one signal; when it loses it, it gives another."
     }
    ]
   },
   "pixel": {
    "titolo": "How a camera sees",
    "testo": "The image sensor is a grid of millions of light-sensitive squares, the pixels. Each measures how much light it receives and turns it into a number. To the program a photo is just that: a table of numbers to compare with another.",
    "punti": [],
    "note": [
     {
      "etichetta": "Lens",
      "testo": "It gathers the light and focuses it on the sensor."
     },
     {
      "etichetta": "Pixel",
      "testo": "A single square says nothing: together they form the image."
     }
    ]
   },
   "cobot": {
    "titolo": "The robot that collaborates",
    "testo": "A cobot works next to people, without a cage. It is lighter and slower, has rounded shapes and sensors that stop it as soon as it touches something. It brings strength and precision, the person brings judgement and dexterity: here the robot holds the part and the worker screws it in.",
    "punti": [],
    "note": [
     {
      "etichetta": "Shared bench",
      "testo": "The person and the robot use the same table. The risks are assessed before they work together."
     }
    ]
   },
   "quadro": {
    "titolo": "The control cabinet",
    "testo": "The cables from all the sensors arrive here, and those to motors and valves leave from here. Inside is a computer suited to a factory: it withstands dust and vibration and repeats the same program without stopping. The red mushroom button stops everything and must be easy to reach.",
    "punti": [
     "The controller",
     "The air cylinder"
    ],
    "note": [
     {
      "etichetta": "Emergency stop",
      "testo": "Once pressed it stays locked in, until someone releases it on purpose."
     }
    ]
   },
   "controllore": {
    "titolo": "The controller",
    "testo": "It is called a PLC, programmable logic controller. It always repeats the same cycle: it reads the inputs, applies the rules, updates the outputs. The rules look like this: IF the part has arrived AND the gripper is open, THEN go down. One cycle takes a few thousandths of a second.",
    "punti": [],
    "note": [
     {
      "etichetta": "Inputs",
      "testo": "The green lights show which sensors are active."
     },
     {
      "etichetta": "Outputs",
      "testo": "The orange lights show which actuators are receiving an order."
     }
    ]
   },
   "cilindro": {
    "titolo": "The air cylinder",
    "testo": "Many simple back-and-forth movements are made with compressed air. An electric valve sends air to one side or the other of a piston, and the piston moves. It is cheap, fast and tough; for precise positions a motor is preferred.",
    "punti": [],
    "note": [
     {
      "etichetta": "Piston",
      "testo": "The air pushes on its whole surface: the wider it is, the more force it has."
     },
     {
      "etichetta": "Valve",
      "testo": "This is what receives the controller's order."
     }
    ]
   },
   "carrelli": {
    "titolo": "The driverless carts",
    "testo": "They bring parts from the warehouse to the line and finished products to dispatch. Some follow a strip on the floor, others measure distances with a laser beam and choose their route. If someone crosses, they stop and wait.",
    "punti": [],
    "note": [
     {
      "etichetta": "Laser sensor",
      "testo": "It sends pulses of light and measures how long they take to return: this gives the distance of obstacles."
     }
    ]
   }
  }
 },
 "fr": {
  "catena": {
   "etichetta": "Automatisation",
   "fasi": [
    "capteur",
    "contrôle",
    "actionneur"
   ]
  },
  "nodi": {
   "fabbrica": {
    "titolo": "L'usine automatisée",
    "testo": "Dans ce bâtiment, on assemble des boîtes avec des composants à l'intérieur. Les pièces voyagent sur un tapis, les robots les prennent et les montent, les caméras contrôlent. Tout suit toujours le même schéma : les capteurs mesurent, un programme décide, les actionneurs agissent.",
    "punti": [
     "Le bras robot",
     "Le contrôle par caméra",
     "Le robot qui collabore",
     "L'armoire de commande",
     "Les chariots sans conducteur"
    ],
    "note": [
     {
      "etichetta": "Tapis",
      "testo": "Un moteur électrique le fait avancer : c'est aussi un actionneur. Il s'arrête tout seul si un capteur voit un problème."
     }
    ]
   },
   "robot": {
    "titolo": "Le bras robot",
    "testo": "Un robot industriel a en général six articulations : comme l'épaule, le coude et le poignet, avec quelques mouvements en plus. Il est fort, rapide et revient toujours au même point. Mais il ne remarque pas qui l'entoure : c'est pourquoi il travaille dans une cage. C'est de l'automatisation flexible, car en changeant de programme il change de travail.",
    "punti": [
     "À l'intérieur d'une articulation",
     "La pince"
    ],
    "note": [
     {
      "etichetta": "Cage",
      "testo": "Si quelqu'un ouvre la porte, un capteur arrête aussitôt le robot."
     },
     {
      "etichetta": "Coude",
      "testo": "L'une des six articulations. Chacune contient un moteur, un réducteur et un capteur de position."
     }
    ]
   },
   "giunto": {
    "titolo": "À l'intérieur d'une articulation",
    "testo": "Trois pièces alignées sur le même axe. Le moteur tourne vite mais avec peu de force, le réducteur le ralentit et le rend fort, l'encodeur compte de combien il a bougé. Le programme compare la position voulue avec la position mesurée et corrige des centaines de fois par seconde.",
    "punti": [
     "Le réducteur",
     "L'encodeur"
    ],
    "note": [
     {
      "etichetta": "Moteur",
      "testo": "C'est l'actionneur : il transforme le courant en rotation."
     },
     {
      "etichetta": "Frein",
      "testo": "Il se ferme tout seul quand le courant manque, ainsi le bras ne tombe pas."
     }
    ]
   },
   "riduttore": {
    "titolo": "Le réducteur",
    "testo": "Une petite roue dentée tourne vite au centre, trois satellites roulent autour d'elle et entraînent la sortie, qui tourne beaucoup plus lentement. On perd en vitesse et on gagne en force. Les dents s'emboîtent presque sans jeu : s'il y avait de l'espace, la pointe du bras tremblerait.",
    "punti": [],
    "note": [
     {
      "etichetta": "Roue centrale",
      "testo": "Elle est reliée au moteur."
     },
     {
      "etichetta": "Satellite",
      "testo": "Il roule entre la roue centrale et la couronne extérieure, qui reste fixe."
     }
    ]
   },
   "encoder": {
    "titolo": "L'encodeur",
    "testo": "C'est le capteur qui dit au robot où il se trouve. Un disque avec beaucoup de fentes tourne devant une lumière ; de l'autre côté, un œil électronique voit clair, sombre, clair, sombre. En comptant les passages, on sait de combien l'articulation a tourné. Plus il y a de fentes, plus la mesure est fine.",
    "punti": [],
    "note": [
     {
      "etichetta": "Disque à fentes",
      "testo": "Il est fixé à l'axe et tourne avec lui."
     },
     {
      "etichetta": "Œil électronique",
      "testo": "Il transforme la lumière en signal : allumé ou éteint, un ou zéro."
     }
    ]
   },
   "pinza": {
    "titolo": "La pince",
    "testo": "C'est la main du robot, et on la change selon le travail : doigts, ventouses, visseuses. Celle-ci a deux doigts actionnés par l'air comprimé. Un capteur de force sent combien elle serre : assez pour ne pas laisser tomber la pièce, pas assez pour la casser.",
    "punti": [],
    "note": [
     {
      "etichetta": "Doigts",
      "testo": "Ils ont des coussinets en caoutchouc, qui augmentent le frottement."
     },
     {
      "etichetta": "Capteur de force",
      "testo": "Il se déforme très peu sous l'effort, et la déformation devient un signal électrique."
     }
    ]
   },
   "visione": {
    "titolo": "Le contrôle par caméra",
    "testo": "Chaque pièce passe sous une caméra. Un programme compare l'image avec celle d'une bonne pièce : manque-t-il une vis ? y a-t-il une rayure ? Dans certaines usines, c'est une intelligence artificielle qui décide, après avoir appris sur de très nombreux exemples. La pièce défectueuse est poussée de côté.",
    "punti": [
     "La cellule photoélectrique",
     "Comment voit une caméra"
    ],
    "note": [
     {
      "etichetta": "Caméra",
      "testo": "Elle prend la photo au moment exact où la pièce est au centre."
     },
     {
      "etichetta": "Poussoir",
      "testo": "Un petit vérin à air envoie les pièces rejetées dans une autre caisse."
     }
    ]
   },
   "fotocellula": {
    "titolo": "La cellule photoélectrique",
    "testo": "C'est l'un des capteurs les plus simples. D'un côté part un rayon de lumière, de l'autre un récepteur l'attend. Quand une pièce coupe le rayon, le signal change : « pièce présente ». Le même capteur se trouve dans les portes d'ascenseur et les portails automatiques.",
    "punti": [],
    "note": [
     {
      "etichetta": "Émetteur",
      "testo": "Il utilise en général de la lumière infrarouge, que nos yeux ne voient pas. Ici, elle est colorée pour la montrer."
     },
     {
      "etichetta": "Récepteur",
      "testo": "Tant qu'il voit la lumière, il donne un signal ; quand il la perd, il en donne un autre."
     }
    ]
   },
   "pixel": {
    "titolo": "Comment voit une caméra",
    "testo": "Le capteur d'image est une grille de millions de cases sensibles à la lumière, les pixels. Chacune mesure la lumière qu'elle reçoit et la transforme en nombre. Pour le programme, une photo n'est que cela : un tableau de nombres à comparer avec un autre.",
    "punti": [],
    "note": [
     {
      "etichetta": "Objectif",
      "testo": "La lentille qui recueille la lumière et la concentre sur le capteur."
     },
     {
      "etichetta": "Pixel",
      "testo": "Une seule case ne dit rien : c'est l'ensemble qui forme l'image."
     }
    ]
   },
   "cobot": {
    "titolo": "Le robot qui collabore",
    "testo": "Le cobot travaille à côté des personnes, sans cage. Il est plus léger et plus lent, il a des formes arrondies et des capteurs qui l'arrêtent dès qu'il touche quelque chose. Lui apporte la force et la précision, la personne le jugement et l'habileté : ici, le robot tient la pièce et l'ouvrière la visse.",
    "punti": [],
    "note": [
     {
      "etichetta": "Établi partagé",
      "testo": "La personne et le robot utilisent la même table. On évalue les risques avant de les faire travailler ensemble."
     }
    ]
   },
   "quadro": {
    "titolo": "L'armoire de commande",
    "testo": "Les câbles de tous les capteurs arrivent ici, et ceux vers les moteurs et les vannes partent d'ici. À l'intérieur, il y a un ordinateur adapté à l'usine : il résiste à la poussière et aux vibrations et répète le même programme sans arrêt. Le bouton rouge en forme de champignon arrête tout et doit être facile à atteindre.",
    "punti": [
     "L'automate",
     "Le vérin à air"
    ],
    "note": [
     {
      "etichetta": "Arrêt d'urgence",
      "testo": "Une fois enfoncé, il reste bloqué jusqu'à ce que quelqu'un le débloque exprès."
     }
    ]
   },
   "controllore": {
    "titolo": "L'automate",
    "testo": "On l'appelle automate programmable. Il répète toujours le même cycle : il lit les entrées, applique les règles, met à jour les sorties. Les règles ressemblent à ceci : SI la pièce est arrivée ET que la pince est ouverte, ALORS descends. Un cycle dure quelques millièmes de seconde.",
    "punti": [],
    "note": [
     {
      "etichetta": "Entrées",
      "testo": "Les voyants verts indiquent quels capteurs sont actifs."
     },
     {
      "etichetta": "Sorties",
      "testo": "Les voyants orange indiquent quels actionneurs reçoivent un ordre."
     }
    ]
   },
   "cilindro": {
    "titolo": "Le vérin à air",
    "testo": "Beaucoup de mouvements simples, en avant et en arrière, se font avec de l'air comprimé. Une vanne électrique envoie l'air d'un côté ou de l'autre d'un piston, et le piston bouge. C'est économique, rapide et robuste ; pour des positions précises, on préfère un moteur.",
    "punti": [],
    "note": [
     {
      "etichetta": "Piston",
      "testo": "L'air le pousse sur toute sa surface : plus il est large, plus il a de force."
     },
     {
      "etichetta": "Vanne",
      "testo": "C'est elle qui reçoit l'ordre de l'automate."
     }
    ]
   },
   "carrelli": {
    "titolo": "Les chariots sans conducteur",
    "testo": "Ils apportent les pièces du magasin à la ligne et les produits finis à l'expédition. Certains suivent une bande au sol, d'autres mesurent les distances avec un rayon laser et choisissent leur route. Si quelqu'un traverse, ils s'arrêtent et attendent.",
    "punti": [],
    "note": [
     {
      "etichetta": "Capteur laser",
      "testo": "Il envoie des impulsions de lumière et mesure le temps qu'elles mettent à revenir : il connaît ainsi la distance des obstacles."
     }
    ]
   }
  }
 }
};
