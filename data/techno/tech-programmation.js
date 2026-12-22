OB.add({
  id: "tech-programmation",
  subject: "techno",
  theme: "Technologie",
  title: "Algorithmes et programmation d'un système",
  order: 5,
  weight: 3,
  summary: `
## L'essentiel

Un système automatisé obéit à un **programme** enregistré dans sa carte programmable. Ce programme traduit un **algorithme** : il lit les **capteurs** (entrées), décide, puis commande les **actionneurs** (sorties). À l'épreuve, il faut savoir **lire**, **compléter**, **corriger** et **modifier** un algorithme ou un programme par blocs.

## Algorithme, programme, organigramme

- Un **algorithme** est une suite finie et ordonnée d'instructions qui permet de résoudre un problème. Il s'écrit en langage courant.
- Un **programme** est la traduction de l'algorithme dans un langage compris par la machine (blocs ou texte).
- Un **organigramme** (ou algorigramme) est la représentation graphique d'un algorithme :

| Symbole | Signification |
|---|---|
| Ovale (rectangle arrondi) | début ou fin |
| Rectangle | action (allumer la DEL, attendre 2 s) |
| Losange | test, avec deux sorties : oui et non |
| Parallélogramme | entrée ou sortie (lire un capteur, afficher) |
| Flèches | sens de déroulement |

## Les briques de base

**La séquence** : les instructions s'exécutent l'une après l'autre, dans l'ordre.

**La condition** : elle permet de choisir.

- Si (la condition est vraie) alors
  - instructions A
- Sinon
  - instructions B

**Les boucles** : elles permettent de répéter.

| Boucle | Usage |
|---|---|
| Répéter n fois | nombre de répétitions connu à l'avance |
| Répéter jusqu'à (condition) | on s'arrête quand la condition devient vraie |
| Tant que (condition) | on continue tant que la condition est vraie |
| Répéter indéfiniment | boucle principale d'un système embarqué, qui surveille ses capteurs en permanence |

**La variable** : une « boîte » qui porte un nom et contient une valeur que le programme peut lire et modifier (un compteur, une mesure, un état). On l'**initialise** au début du programme. « Mettre compteur à compteur + 1 » augmente sa valeur de 1.

**L'événement** : il déclenche une suite d'instructions (« quand le bouton est pressé », « quand la carte démarre »).

**Les opérateurs** : comparaisons (<, >, =) et opérateurs logiques.

| A | B | A ET B | A OU B |
|---|---|---|---|
| faux | faux | faux | faux |
| faux | vrai | faux | vrai |
| vrai | faux | faux | vrai |
| vrai | vrai | vrai | vrai |

> **ET** : vrai seulement si les deux conditions sont vraies. **OU** : vrai dès qu'une des deux est vraie. **NON** : inverse la condition.

## Programmer un système embarqué

Structure typique :

- Initialiser les variables et les sorties
- Répéter indéfiniment
  - lire les capteurs
  - Si (condition sur les capteurs) alors
    - commander les actionneurs
  - Sinon
    - mettre les actionneurs dans l'autre état

Un capteur logique renvoie 0 ou 1 ; un capteur analogique renvoie une valeur que l'on compare à un **seuil**.

## Méthode : dérouler un programme « à la main »

1. Dresser un tableau avec une colonne par variable et par sortie.
2. Exécuter les instructions une à une, en notant chaque changement de valeur.
3. À chaque test, écrire la valeur de la condition (vrai ou faux) avant de choisir la branche.

C'est la seule façon fiable de répondre aux questions « que fait ce programme ? » et de repérer une erreur.

## Pièges classiques

- Confondre « répéter jusqu'à » (on sort quand c'est vrai) et « tant que » (on reste tant que c'est vrai).
- Oublier d'initialiser une variable.
- Placer une instruction dans la boucle alors qu'elle doit être exécutée une seule fois (ou l'inverse).
- Confondre ET et OU dans une condition double.
- Oublier le cas « Sinon » : l'actionneur reste alors dans son état précédent.
`,
  cards: [
    { q: "Qu'est-ce qu'un algorithme ?", a: "Une suite finie et ordonnée d'instructions permettant de résoudre un problème." },
    { q: "Quelle différence entre algorithme et programme ?", a: "L'algorithme est écrit en langage courant ; le programme est sa traduction dans un langage exécutable par la machine." },
    { q: "Dans un organigramme, que représente un losange ?", a: "Un test (une condition), avec deux sorties : oui et non." },
    { q: "Dans un organigramme, que représente un rectangle ?", a: "Une action (une instruction à exécuter)." },
    { q: "Qu'est-ce qu'une variable ?", a: "Un emplacement mémoire désigné par un nom, contenant une valeur que le programme peut lire et modifier." },
    { q: "Que signifie « initialiser une variable » ?", a: "Lui donner une valeur de départ, au début du programme." },
    { q: "Qu'est-ce qu'une boucle ?", a: "Une structure qui répète une suite d'instructions : un nombre de fois donné, jusqu'à une condition, ou indéfiniment." },
    { q: "Qu'est-ce qu'une instruction conditionnelle ?", a: "Une structure « Si… alors… sinon… » qui exécute des instructions différentes selon qu'une condition est vraie ou fausse." },
    { q: "Quand la condition « A ET B » est-elle vraie ?", a: "Uniquement si A et B sont vraies toutes les deux." },
    { q: "Quand la condition « A OU B » est-elle vraie ?", a: "Dès que l'une au moins des deux conditions est vraie." },
    { q: "Dans un système programmé, que sont les entrées et les sorties ?", a: "Les entrées sont les informations des capteurs ; les sorties sont les commandes envoyées aux actionneurs." },
    { q: "Pourquoi le programme d'un système embarqué contient-il une boucle « répéter indéfiniment » ?", a: "Pour surveiller les capteurs et réagir en permanence, tant que le système est sous tension." },
    { q: "Qu'est-ce qu'un événement en programmation ?", a: "Un fait qui déclenche l'exécution d'un bloc d'instructions : appui sur un bouton, démarrage de la carte, réception d'un message." },
    { q: "Comment vérifier ce que fait un programme sans l'exécuter ?", a: "En le déroulant pas à pas dans un tableau de suivi des variables et des sorties." }
  ],
  qcm: [
    { q: "Dans un organigramme, un test s'écrit dans :", choices: ["un rectangle", "un ovale", "un losange", "un parallélogramme"], answer: 2, explain: "Le losange possède deux sorties, oui et non." },
    { q: "La variable n vaut 3. Après « mettre n à n + 2 » exécuté deux fois, n vaut :", choices: ["5", "7", "6", "3"], answer: 1, explain: "$3 + 2 = 5$, puis $5 + 2 = 7$." },
    { q: "Une lampe doit s'allumer s'il fait sombre ET qu'une présence est détectée. Il fait sombre, personne n'est présent. La lampe est :", choices: ["éteinte", "allumée", "clignotante", "dans un état impossible à prévoir"], answer: 0, explain: "Avec ET, les deux conditions doivent être vraies ; une seule l'est." },
    { q: "Quelle boucle utiliser pour faire clignoter une DEL exactement 5 fois ?", choices: ["répéter indéfiniment", "répéter jusqu'à ce que le bouton soit pressé", "tant que le capteur est activé", "répéter 5 fois"], answer: 3, explain: "Le nombre de répétitions est connu à l'avance." },
    { q: "« Répéter 4 fois : allumer la DEL, attendre 0,5 s, éteindre la DEL, attendre 0,5 s ». La durée totale est de :", choices: ["2 s", "4 s", "1 s", "8 s"], answer: 1, explain: "Chaque passage dure $0{,}5 + 0{,}5 = 1$ s ; $4 \\times 1 = 4$ s." },
    { q: "Une alarme doit sonner si la porte est ouverte OU si la fenêtre est ouverte. Porte fermée, fenêtre ouverte : l'alarme :", choices: ["ne sonne pas", "sonne seulement si la porte s'ouvre aussi", "sonne", "s'éteint"], answer: 2, explain: "Avec OU, une seule condition vraie suffit." },
    { q: "Dans le programme d'un portail, le capteur de fin de course est :", choices: ["une entrée", "une sortie", "une variable", "une boucle"], answer: 0, explain: "Un capteur fournit une information au programme : c'est une entrée. Le moteur est une sortie." },
    { q: "« Répéter jusqu'à (distance < 10 cm) : avancer ». Le robot s'arrête d'avancer quand :", choices: ["la distance est supérieure à 10 cm", "il a avancé 10 fois", "la distance vaut exactement 10 cm", "la distance devient inférieure à 10 cm"], answer: 3, explain: "La boucle « répéter jusqu'à » s'arrête dès que la condition devient vraie." },
    { q: "Un programme compte les passages devant un capteur, mais le compteur affiche toujours 1. L'erreur probable est que :", choices: ["le capteur est une sortie", "l'instruction « mettre compteur à 0 » est placée dans la boucle", "la boucle est répétée indéfiniment", "la variable est trop grande"], answer: 1, explain: "Le compteur est remis à zéro à chaque tour de boucle : l'initialisation doit être placée avant la boucle." },
    { q: "Un capteur de température renvoie une valeur ; le chauffage doit s'allumer en dessous de 19 °C. Le nombre 19 est :", choices: ["une sortie", "un événement", "un seuil", "une boucle"], answer: 2, explain: "On compare la mesure à une valeur de référence, le seuil, pour prendre la décision." }
  ],
  exercises: [
    {
      title: "Lire un programme de signalisation",
      level: 1,
      statement: `Un gilet de cycliste est équipé d'une bande de DEL commandée par le programme suivant.

- Quand le bouton est pressé
  - Répéter 6 fois
    - allumer les DEL
    - attendre 0,3 s
    - éteindre les DEL
    - attendre 0,2 s
  - allumer les DEL
  - attendre 2 s
  - éteindre les DEL

1. Quel événement déclenche le programme ?
2. Combien de fois les DEL s'allument-elles au total ?
3. Calculer la durée totale du programme.
4. Quelle modification faut-il faire pour que le clignotement dure deux fois plus longtemps, sans changer son rythme ?`,
      solution: `**1.** L'**appui sur le bouton**.

**2.** 6 fois dans la boucle, puis une fois après : **7 allumages**.

**3.** Un passage dans la boucle dure $0{,}3 + 0{,}2 = 0{,}5$ s. Boucle : $6 \\times 0{,}5 = 3$ s. Total : $3 + 2 = 5$ s.

**4.** Remplacer « Répéter 6 fois » par « **Répéter 12 fois** » : le clignotement dure alors $12 \\times 0{,}5 = 6$ s, au même rythme.`
    },
    {
      title: "La barrière d'un parking",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Description (rédigée pour l'exercice).** L'entrée d'un parking de 50 places est fermée par une barrière motorisée. Un capteur placé dans le sol détecte la présence d'un véhicule devant la barrière d'entrée ; un second capteur détecte les véhicules qui sortent (la sortie est libre, sans barrière). Un afficheur indique « LIBRE » ou « COMPLET ». Une carte programmable gère l'ensemble.

**Document 2 — Algorithme (incomplet).**

- mettre places à 50
- Répéter indéfiniment
  - Si (véhicule détecté à l'entrée) ET (places > 0) alors
    - ouvrir la barrière
    - attendre que le véhicule ne soit plus détecté
    - attendre 3 s
    - fermer la barrière
    - (A)
  - Si (véhicule détecté à la sortie) alors
    - attendre que le véhicule ne soit plus détecté
    - (B)
  - Si (places = 0) alors
    - afficher « COMPLET »
  - Sinon
    - (C)

1. Citer les entrées et les sorties de la carte programmable. (4 points)
2. Que représente la variable « places » ? Pourquoi est-elle mise à 50 avant la boucle et non dans la boucle ? (4 points)
3. Compléter les instructions (A), (B) et (C). (6 points)
4. À 8 h, le parking est vide. Entre 8 h et 10 h, 44 véhicules entrent et 9 sortent. Quelle est la valeur de la variable à 10 h ? Qu'indique l'afficheur ? (3 points)
5. Le parking est complet et une voiture se présente à l'entrée. Dérouler l'algorithme et dire ce qui se passe. (3 points)
6. Un élève propose de remplacer ET par OU dans la première condition. Expliquer la conséquence. (3 points)
7. Pourquoi l'algorithme attend-il que le véhicule ne soit plus détecté avant de fermer la barrière ? (2 points)`,
      hints: ["Une voiture qui entre occupe une place ; une voiture qui sort en libère une."],
      solution: `**1.** Entrées : le **capteur de présence à l'entrée** et le **capteur de sortie**. Sorties : le **moteur de la barrière** et l'**afficheur**.

**2.** La variable « places » contient le **nombre de places libres**. Elle est initialisée à 50 une seule fois, au démarrage, quand le parking est vide. Placée dans la boucle, cette instruction remettrait la variable à 50 à chaque tour : le comptage serait perdu.

**3.**

- (A) : **mettre places à places − 1**
- (B) : **mettre places à places + 1**
- (C) : **afficher « LIBRE »**

**4.** $50 - 44 + 9 = 15$ : la variable vaut **15**. Comme elle n'est pas nulle, l'afficheur indique « **LIBRE** ».

**5.** La variable vaut 0. La condition « véhicule détecté à l'entrée » est vraie, mais « places > 0 » est fausse : avec ET, la condition complète est **fausse**. La barrière **reste fermée**, et l'afficheur indique « COMPLET ». Dès qu'un véhicule sort, la variable passe à 1 et, au tour de boucle suivant, la barrière s'ouvre.

**6.** Avec OU, la condition serait vraie dès qu'une seule des deux l'est : la barrière s'ouvrirait pour un véhicule même si le parking est complet et, pire, elle s'ouvrirait en permanence dès qu'il reste des places, même **sans aucun véhicule**. Le comptage deviendrait faux.

**7.** Pour des raisons de **sécurité** : fermer la barrière alors que le véhicule est encore dessous l'endommagerait. L'attente supplémentaire de 3 s laisse au véhicule le temps de s'éloigner.`
    },
    {
      title: "L'éclairage automatique d'un couloir",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Description (rédigée pour l'exercice).** Le couloir d'un collège est équipé d'un détecteur de présence (il renvoie 1 si une personne est détectée, 0 sinon), d'un capteur de luminosité (il renvoie une valeur en lux) et d'une rampe de DEL commandée par une carte programmable à travers un relais.

**Document 2 — Cahier des charges.** L'éclairage doit s'allumer uniquement si une présence est détectée et si la luminosité est inférieure à 150 lux. Il doit rester allumé 30 s après la dernière détection.

**Document 3 — Programme actuel.**

- Répéter indéfiniment
  - Si (présence = 1) OU (luminosité < 150) alors
    - allumer les DEL
  - Sinon
    - éteindre les DEL

**Document 4 — Tableau à compléter.**

| Cas | Présence | Luminosité | État des DEL |
|---|---|---|---|
| 1 | 0 | 400 lux | ? |
| 2 | 1 | 400 lux | ? |
| 3 | 0 | 60 lux | ? |
| 4 | 1 | 60 lux | ? |

1. Indiquer la nature (logique ou analogique) de l'information fournie par chaque capteur. (2 points)
2. Compléter le tableau du document 4 en indiquant l'état des DEL avec le programme actuel. (4 points)
3. Dans quels cas le programme ne respecte-t-il pas le cahier des charges ? Quelle en est la conséquence ? (4 points)
4. Corriger la condition. (3 points)
5. Modifier le programme pour que l'éclairage reste allumé 30 s après la dernière détection. (6 points)
6. Les DEL ont une puissance de 40 W. Avant l'installation, elles restaient allumées 10 h par jour ; elles ne fonctionnent plus que 2 h par jour. Calculer l'énergie économisée en 180 jours de classe, en kWh. (4 points)
7. Quelle fonction de la chaîne d'énergie le relais assure-t-il ? (2 points)`,
      hints: ["Question 5 : après l'allumage, on peut attendre 30 s avant de refaire le test.", "Énergie = puissance × durée."],
      solution: `**1.** Détecteur de présence : information **logique** (0 ou 1). Capteur de luminosité : information **analogique** (valeur variable en lux).

**2.**

| Cas | Présence | Luminosité | Condition (OU) | État des DEL |
|---|---|---|---|---|
| 1 | 0 | 400 lux | faux OU faux = faux | éteintes |
| 2 | 1 | 400 lux | vrai OU faux = vrai | allumées |
| 3 | 0 | 60 lux | faux OU vrai = vrai | allumées |
| 4 | 1 | 60 lux | vrai OU vrai = vrai | allumées |

**3.** Le cahier des charges n'autorise l'allumage que dans le cas 4. Le programme allume aussi dans le **cas 2** (présence en plein jour) et dans le **cas 3** (obscurité sans personne : les DEL restent allumées toute la nuit). Conséquence : un gaspillage d'énergie.

**4.** Il faut remplacer OU par **ET** : Si (présence = 1) **ET** (luminosité < 150) alors allumer les DEL.

**5.**

- Répéter indéfiniment
  - Si (présence = 1) ET (luminosité < 150) alors
    - allumer les DEL
    - attendre 30 s
  - Sinon
    - éteindre les DEL

Après l'allumage, le programme attend 30 s puis refait le test : si une personne est encore détectée, les DEL restent allumées 30 s de plus ; sinon elles s'éteignent. Elles restent donc allumées environ 30 s après la dernière détection. (On peut aussi utiliser un chronomètre remis à zéro à chaque détection, ce qui est plus précis.)

**6.** Durée économisée : $10 - 2 = 8$ h par jour, soit $8 \\times 180 = 1\\,440$ h. Énergie : $40 \\times 1\\,440 = 57\\,600$ Wh $= 57{,}6$ kWh.

**7.** Le relais assure la fonction **distribuer** : il laisse passer ou non l'énergie vers les DEL, sur ordre de la carte.`
    },
    {
      title: "Un robot suiveur de ligne",
      level: 2,
      statement: `Un robot à deux roues motrices suit une ligne noire tracée sur un sol blanc. Deux capteurs placés à l'avant, de part et d'autre de la ligne, renvoient 1 lorsqu'ils sont au-dessus du noir et 0 au-dessus du blanc. Quand le robot est bien placé, les deux capteurs voient du blanc.

Pour tourner, le robot arrête la roue située du côté vers lequel il veut tourner.

**Tableau de décision à compléter.**

| Capteur gauche | Capteur droit | Situation | Moteur gauche | Moteur droit |
|---|---|---|---|---|
| 0 | 0 | robot centré sur la ligne | ? | ? |
| 1 | 0 | la ligne part vers la gauche | ? | ? |
| 0 | 1 | la ligne part vers la droite | ? | ? |
| 1 | 1 | bande noire transversale : arrivée | ? | ? |

1. Compléter le tableau de décision (marche ou arrêt pour chaque moteur).
2. Écrire l'algorithme correspondant.
3. Le robot oscille beaucoup de part et d'autre de la ligne. Proposer une amélioration du programme.`,
      hints: ["Si la ligne part à gauche, le robot doit tourner à gauche : quelle roue faut-il arrêter ?"],
      solution: `**1.**

| Capteur gauche | Capteur droit | Situation | Moteur gauche | Moteur droit |
|---|---|---|---|---|
| 0 | 0 | robot centré sur la ligne | marche | marche |
| 1 | 0 | la ligne part vers la gauche | arrêt | marche |
| 0 | 1 | la ligne part vers la droite | marche | arrêt |
| 1 | 1 | bande noire transversale : arrivée | arrêt | arrêt |

**2.**

- Répéter indéfiniment
  - lire le capteur gauche et le capteur droit
  - Si (gauche = 0) ET (droit = 0) alors
    - mettre en marche les deux moteurs
  - Si (gauche = 1) ET (droit = 0) alors
    - arrêter le moteur gauche, mettre en marche le moteur droit
  - Si (gauche = 0) ET (droit = 1) alors
    - mettre en marche le moteur gauche, arrêter le moteur droit
  - Si (gauche = 1) ET (droit = 1) alors
    - arrêter les deux moteurs

**3.** Au lieu d'arrêter complètement une roue, on peut seulement la **ralentir** (par exemple la faire tourner à 40 % de sa vitesse) : le virage est plus doux et le robot oscille moins. On peut aussi réduire la vitesse générale ou rapprocher les capteurs de la ligne.`
    },
    {
      title: "Objectif mention : corriger le programme d'un store automatique",
      level: 3,
      statement: `Un store banne est équipé d'un capteur de luminosité (en lux), d'un anémomètre (vitesse du vent en km/h) et d'un moteur. Les instructions « sortir le store » et « rentrer le store » font tourner le moteur jusqu'à la fin de course correspondante ; si le store est déjà dans la position demandée, elles ne font rien.

**Cahier des charges.**

- Le store sort quand la luminosité dépasse 30 000 lux.
- Il rentre quand la luminosité descend sous 20 000 lux.
- **Priorité à la sécurité** : si le vent dépasse 40 km/h, le store doit rentrer et rester rentré.

**Programme proposé par un élève.**

- Répéter indéfiniment
  - Si (luminosité > 30 000) alors
    - sortir le store
  - Sinon
    - rentrer le store
  - Si (vent > 40) alors
    - rentrer le store

1. Dérouler le programme sur deux tours de boucle dans la situation suivante : luminosité de 45 000 lux, vent de 55 km/h, store rentré au départ. Que constate-t-on ?
2. Un nuage fait varier la luminosité entre 28 000 et 32 000 lux par temps calme. Décrire le comportement du store avec ce programme. Quelle exigence du cahier des charges n'a pas été traduite ?
3. Réécrire l'algorithme pour qu'il respecte les trois exigences.
4. Avec l'algorithme corrigé, donner la position du store dans chaque situation : (a) 35 000 lux, 20 km/h, store rentré ; (b) 25 000 lux, 20 km/h, store sorti ; (c) 25 000 lux, 20 km/h, store rentré ; (d) 50 000 lux, 45 km/h, store sorti.
5. Par vent en rafales autour de 40 km/h, le store risque encore de sortir et de rentrer sans cesse. Proposer une amélioration utilisant une variable ou une temporisation.`,
      hints: ["Question 1 : note la position du store après chaque instruction.", "Question 3 : teste d'abord le vent ; entre 20 000 et 30 000 lux, le store ne doit pas bouger."],
      solution: `**1.** Premier tour : la luminosité (45 000) est supérieure à 30 000, donc le store **sort** ; puis le vent (55) est supérieur à 40, donc le store **rentre**. Deuxième tour : le store sort de nouveau, puis rentre de nouveau. Le store **sort et rentre sans arrêt** : il est déployé en plein vent à chaque tour, ce qui est dangereux, et le moteur s'use. La priorité à la sécurité n'est pas respectée, car le test du vent arrive trop tard.

**2.** À 32 000 lux le store sort ; dès que la luminosité repasse à 28 000 lux, la branche « Sinon » le fait rentrer ; il ressort à 32 000 lux, et ainsi de suite : il **bat** au rythme des nuages. Le programme n'utilise qu'un seul seuil (30 000) : le seuil de rentrée à **20 000 lux** n'a pas été traduit.

**3.**

- Répéter indéfiniment
  - Si (vent > 40) alors
    - rentrer le store
  - Sinon
    - Si (luminosité > 30 000) alors
      - sortir le store
    - Si (luminosité < 20 000) alors
      - rentrer le store

Le vent est testé en premier : tant qu'il dépasse 40 km/h, la luminosité n'est même pas examinée. Entre 20 000 et 30 000 lux, aucune des deux conditions n'est vraie : le store **garde sa position**.

**4.**

- (a) Vent faible, plus de 30 000 lux : le store **sort**.
- (b) Vent faible, entre les deux seuils : le store **reste sorti**.
- (c) Vent faible, entre les deux seuils : le store **reste rentré**.
- (d) Vent supérieur à 40 km/h : le store **rentre**, malgré le soleil.

On remarque qu'en (b) et (c), pour les mêmes mesures, la position dépend de l'état précédent : c'est le rôle des deux seuils.

**5.** On peut imposer un délai de sécurité après une alerte au vent, à l'aide d'une variable :

- mettre alerte à 0
- Répéter indéfiniment
  - Si (vent > 40) alors
    - rentrer le store
    - mettre alerte à 1
    - remettre le chronomètre à zéro
  - Si (alerte = 1) ET (chronomètre > 10 min) alors
    - mettre alerte à 0
  - Si (alerte = 0) alors
    - Si (luminosité > 30 000) alors
      - sortir le store
    - Si (luminosité < 20 000) alors
      - rentrer le store

Chaque rafale remet le chronomètre à zéro : le store ne peut ressortir qu'après 10 minutes consécutives sans vent fort. On peut aussi utiliser deux seuils de vent (rentrer au-dessus de 40 km/h, autoriser la sortie en dessous de 30 km/h), comme pour la luminosité.`
    }
  ]
});
