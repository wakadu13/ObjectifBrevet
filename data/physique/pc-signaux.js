OB.add({
  id: "pc-signaux",
  subject: "physique",
  theme: "Des signaux pour observer et communiquer",
  title: "Signaux lumineux et sonores",
  order: 11,
  weight: 2,
  summary: `
## L'essentiel

La lumière et le son sont des **signaux** : ils se propagent d'un émetteur vers un récepteur et peuvent transporter une **information**. Ils diffèrent par leur nature, leur milieu de propagation et surtout leur vitesse.

| | Lumière | Son |
|---|---|---|
| Se propage dans le vide ? | **oui** | **non** : il faut un milieu matériel |
| Vitesse | 300 000 km/s $= 3{,}00 \\times 10^{8}$ m/s dans le vide (et dans l'air) | environ **340 m/s** dans l'air |
| Origine | source lumineuse | vibration d'un objet |

## La lumière

- Une **source primaire** produit sa propre lumière (Soleil, flamme, lampe, écran). Un **objet diffusant** renvoie dans toutes les directions une partie de la lumière qu'il reçoit (Lune, mur, page d'un livre).
- Pour voir un objet, il faut que de la lumière provenant de cet objet **entre dans l'œil**.

> Dans un milieu transparent et homogène, la lumière se propage **en ligne droite**. On modélise son trajet par un **rayon lumineux** : une droite munie d'une flèche indiquant le sens de propagation.

La lumière visible n'est qu'une partie des rayonnements : il existe aussi les infrarouges et les ultraviolets, invisibles. La lumière des lasers et les ultraviolets sont dangereux pour les yeux.

## Le son

Un son est produit par la **vibration** d'un objet (corde, membrane de haut-parleur, cordes vocales). Cette vibration se transmet de proche en proche dans un milieu matériel : gaz, liquide ou solide. Le son se propage plus vite dans l'eau (environ 1 500 m/s) et dans les solides que dans l'air.

> La **fréquence** $f$ d'un son est le nombre de vibrations par seconde. Elle s'exprime en **hertz (Hz)**. Plus la fréquence est élevée, plus le son est **aigu**.

La fréquence est liée à la **période** $T$ (durée d'une vibration, en secondes) par $f = \\dfrac{1}{T}$.

> L'oreille humaine perçoit les sons de fréquence comprise entre **20 Hz et 20 000 Hz**. En dessous de 20 Hz : **infrasons**. Au-dessus de 20 000 Hz : **ultrasons**.

Le **niveau sonore** se mesure en **décibels (dB)** avec un sonomètre. Les risques pour l'audition dépendent du niveau **et** de la durée d'exposition : le seuil de danger se situe vers 85 dB, le seuil de douleur vers 120 dB. Les lésions de l'oreille interne sont irréversibles.

## Calculer une distance ou une durée

> $v = \\dfrac{d}{t}$, donc $d = v \\times t$ et $t = \\dfrac{d}{v}$.

**Écho (sonar, échographie, télémètre)** : le signal fait un **aller-retour**. Si $t$ est la durée entre l'émission et la réception, la distance de l'obstacle est

$$d = \\dfrac{v \\times t}{2}$$

Exemple : un sonar reçoit l'écho 0,40 s après l'émission. Avec $v = 1\\,500$ m/s dans l'eau : $d = \\dfrac{1\\,500 \\times 0{,}40}{2} = 300$ m.

**Orage** : la lumière de l'éclair arrive presque instantanément, le tonnerre met 3 s environ par kilomètre. Si 6 s séparent l'éclair du tonnerre : $d = 340 \\times 6 = 2\\,040$ m.

## Signal et information

Un signal transporte une information lorsqu'il est **codé** : feu tricolore, sirène, code Morse, télécommande infrarouge, fibre optique (lumière), sonar et échographie (ultrasons).

## Pièges classiques

- Oublier de **diviser par 2** dans un calcul d'écho.
- Confondre fréquence (Hz, grave ou aigu) et niveau sonore (dB, faible ou fort).
- Dessiner un rayon lumineux qui part de l'œil : la lumière **entre** dans l'œil.
- Mélanger km/s et m/s.
- Croire que le son se propage dans l'espace : dans le vide, il n'y a pas de son.
`,
  cards: [
    { q: "Quelle est la vitesse de la lumière dans le vide ?", a: "300 000 km/s, soit $3{,}00 \\times 10^{8}$ m/s." },
    { q: "Quelle est la vitesse du son dans l'air ?", a: "Environ 340 m/s." },
    { q: "Le son peut-il se propager dans le vide ? Et la lumière ?", a: "Le son non : il a besoin d'un milieu matériel. La lumière oui." },
    { q: "Quelle différence entre une source primaire et un objet diffusant ?", a: "La source primaire produit sa lumière (Soleil, lampe) ; l'objet diffusant renvoie la lumière qu'il reçoit (Lune, mur)." },
    { q: "Comment la lumière se propage-t-elle dans un milieu transparent et homogène ?", a: "En ligne droite. On la modélise par un rayon lumineux, droite fléchée dans le sens de propagation." },
    { q: "Qu'est-ce que la fréquence d'un son ? Quelle est son unité ?", a: "Le nombre de vibrations par seconde, en hertz (Hz). Plus elle est élevée, plus le son est aigu." },
    { q: "Quel est le domaine des fréquences audibles par l'être humain ?", a: "De 20 Hz à 20 000 Hz environ." },
    { q: "Qu'appelle-t-on infrasons et ultrasons ?", a: "Infrasons : fréquence inférieure à 20 Hz. Ultrasons : fréquence supérieure à 20 000 Hz. Ils sont inaudibles pour l'être humain." },
    { q: "Dans quelle unité mesure-t-on le niveau sonore ? À partir de quel niveau y a-t-il danger ?", a: "En décibels (dB). Le seuil de danger se situe vers 85 dB, le seuil de douleur vers 120 dB." },
    { q: "Comment calcule-t-on la distance d'un obstacle à partir de la durée d'un écho ?", a: "$d = \\dfrac{v \\times t}{2}$ : on divise par 2 car le signal fait un aller-retour." },
    { q: "Quelle relation lie la fréquence et la période ?", a: "$f = \\dfrac{1}{T}$, avec $f$ en hertz et $T$ en seconde." },
    { q: "Comment un son est-il produit ?", a: "Par la vibration d'un objet, qui se transmet de proche en proche dans un milieu matériel." },
    { q: "De quoi dépendent les risques auditifs ?", a: "Du niveau sonore (en dB) et de la durée d'exposition. Les lésions de l'oreille interne sont irréversibles." },
    { q: "Cite deux utilisations des ultrasons.", a: "Le sonar (mesure de profondeur) et l'échographie (imagerie médicale)." }
  ],
  qcm: [
    { q: "Lors d'un orage, on voit l'éclair avant d'entendre le tonnerre parce que :", choices: ["l'éclair se produit avant le tonnerre", "le son est arrêté par les nuages", "la lumière se propage beaucoup plus vite que le son", "l'œil réagit plus vite que l'oreille"], answer: 2, explain: "La lumière va à 300 000 km/s, le son à 340 m/s seulement : la lumière arrive presque instantanément." },
    { q: "Lequel de ces objets est une source primaire de lumière ?", choices: ["la Lune", "un miroir", "un écran de cinéma", "une flamme de bougie"], answer: 3, explain: "La flamme produit sa propre lumière. La Lune, le miroir et l'écran de cinéma renvoient la lumière qu'ils reçoivent." },
    { q: "Un son de fréquence 30 000 Hz est :", choices: ["un ultrason, inaudible pour l'être humain", "un son très aigu mais audible", "un infrason", "un son très fort"], answer: 0, explain: "Au-delà de 20 000 Hz, on parle d'ultrasons. La fréquence ne dit rien du niveau sonore." },
    { q: "Un sonar émet un signal dans l'eau ($v = 1\\,500$ m/s) et reçoit l'écho 2,0 s plus tard. La profondeur est :", choices: ["3 000 m", "1 500 m", "750 m", "340 m"], answer: 1, explain: "$d = \\dfrac{v \\times t}{2} = \\dfrac{1\\,500 \\times 2{,}0}{2} = 1\\,500$ m. Oublier l'aller-retour donne 3 000 m." },
    { q: "Dans l'espace, un astronaute ne peut pas entendre une explosion lointaine parce que :", choices: ["son casque est insonorisé", "le son est trop lent", "l'explosion est trop loin", "le son ne se propage pas dans le vide"], answer: 3, explain: "Le son a besoin d'un milieu matériel pour se propager ; il n'y en a pas dans le vide spatial." },
    { q: "Un son a une période de 0,002 s. Sa fréquence est :", choices: ["0,002 Hz", "2 000 Hz", "500 Hz", "50 Hz"], answer: 2, explain: "$f = \\dfrac{1}{T} = \\dfrac{1}{0{,}002} = 500$ Hz." },
    { q: "On voit un livre posé sur une table parce que :", choices: ["l'œil envoie de la lumière vers le livre", "le livre diffuse vers l'œil une partie de la lumière qu'il reçoit", "le livre produit de la lumière", "la lumière contourne le livre"], answer: 1, explain: "Le livre est un objet diffusant : il renvoie la lumière reçue, dont une partie entre dans l'œil." },
    { q: "Le tonnerre est entendu 9 s après l'éclair. L'orage est à environ :", choices: ["3 km", "340 m", "9 km", "38 m"], answer: 0, explain: "$d = v \\times t = 340 \\times 9 = 3\\,060$ m, soit environ 3 km." },
    { q: "Pour comparer deux sons, l'un grave et l'autre aigu, on compare :", choices: ["leur niveau sonore en dB", "leur vitesse", "leur fréquence en Hz", "leur durée"], answer: 2, explain: "La hauteur d'un son (grave ou aigu) est liée à sa fréquence. Le niveau sonore indique s'il est faible ou fort." },
    { q: "Dans quel milieu le son se propage-t-il le plus vite ?", choices: ["l'air", "l'acier", "le vide", "l'eau"], answer: 1, explain: "Le son se propage plus vite dans les solides que dans les liquides, et plus vite dans les liquides que dans les gaz. Il ne se propage pas dans le vide." }
  ],
  exercises: [
    {
      title: "À quelle distance est l'orage ?",
      level: 1,
      statement: `Lors d'un orage, Lina voit un éclair, puis entend le tonnerre 6,0 s plus tard.

Données : vitesse du son dans l'air : 340 m/s ; vitesse de la lumière : $3{,}00 \\times 10^{8}$ m/s.

1. Calculer la distance à laquelle la foudre est tombée.
2. Calculer la durée mise par la lumière de l'éclair pour parcourir cette distance. Pourquoi peut-on la négliger ?
3. Quelques minutes plus tard, la durée entre l'éclair et le tonnerre n'est plus que de 2,5 s. L'orage se rapproche-t-il ? À quelle distance se trouve-t-il ?`,
      solution: `**1.** $d = v \\times t = 340 \\times 6{,}0 = 2\\,040$ m, soit environ 2,0 km.

**2.** $t = \\dfrac{d}{v} = \\dfrac{2\\,040}{3{,}00 \\times 10^{8}} = 6{,}8 \\times 10^{-6}$ s, soit moins de 7 millionièmes de seconde. Cette durée est totalement négligeable devant les 6,0 s mises par le son : on peut considérer que l'on voit l'éclair à l'instant où il se produit.

**3.** $d = 340 \\times 2{,}5 = 850$ m. La distance a diminué : l'orage **se rapproche**.`
    },
    {
      title: "Le sonar du bateau de pêche",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Un bateau de pêche est équipé d'un sonar pour mesurer la profondeur et repérer les bancs de poissons.

**Document 1 — Principe du sonar**

Un émetteur placé sous la coque envoie verticalement de brèves salves d'ultrasons. Elles se réfléchissent sur le fond (ou sur un obstacle) et reviennent vers un récepteur placé à côté de l'émetteur. Un ordinateur mesure la durée entre l'émission et la réception.

**Document 2 — Données**

- Fréquence des ultrasons émis : 50 kHz.
- Vitesse du son dans l'eau de mer : 1 500 m/s.
- Durée mesurée entre l'émission et la réception de l'écho sur le fond : 0,12 s.
- Un second écho, plus faible, est reçu 0,040 s après l'émission.

1. Convertir la fréquence des ultrasons en hertz. Pourquoi ne les entend-on pas ?
2. Comparer la vitesse du son dans l'eau à sa vitesse dans l'air (340 m/s).
3. Quelle distance les ultrasons parcourent-ils en 0,12 s dans l'eau ?
4. En déduire la profondeur de la mer sous le bateau. Justifier.
5. À quelle profondeur se trouve le banc de poissons responsable du second écho ?
6. Un sonar pourrait-il fonctionner avec de la lumière à la place des ultrasons si l'eau est trouble ? Proposer une raison.`,
      hints: ["Les ultrasons font un aller-retour."],
      solution: `**1.** $f = 50$ kHz $= 50\\,000$ Hz. Cette fréquence est supérieure à 20 000 Hz, limite supérieure des sons audibles par l'être humain : ce sont des **ultrasons**, inaudibles.

**2.** $\\dfrac{1\\,500}{340} \\approx 4{,}4$ : le son se propage environ 4,4 fois plus vite dans l'eau que dans l'air.

**3.** $d = v \\times t = 1\\,500 \\times 0{,}12 = 180$ m.

**4.** Les ultrasons font un **aller-retour** entre le bateau et le fond : la profondeur est la moitié de la distance parcourue.

$$p = \\dfrac{v \\times t}{2} = \\dfrac{180}{2} = 90 \\text{ m}$$

**5.** $p' = \\dfrac{v \\times t'}{2} = \\dfrac{1\\,500 \\times 0{,}040}{2} = 30$ m. Le banc de poissons se trouve à 30 m de profondeur.

**6.** Non : dans une eau trouble, la lumière est absorbée et diffusée par les particules en suspension ; elle ne peut pas parcourir de grandes distances ni revenir vers le bateau. Les ultrasons, eux, se propagent bien dans l'eau, même trouble.`
    },
    {
      title: "Le concert et les oreilles",
      level: 2,
      brevet: true,
      points: 6,
      statement: `**Document 1 — Enregistrement d'un son**

Un microphone relié à un ordinateur enregistre une note jouée par un instrument. Le signal obtenu se répète identique à lui-même toutes les 2,5 ms.

**Document 2 — Durée d'exposition quotidienne maximale sans protection (repères de prévention)**

| Niveau sonore (dB) | 85 | 94 | 100 |
|---|---|---|---|
| Durée maximale | 8 h | 1 h | 15 min |

**Document 3 — Niveaux sonores mesurés lors d'un concert (données pour l'exercice)**

- Devant les enceintes : 105 dB.
- Au fond de la salle : 94 dB.

1. Que représente la durée de 2,5 ms pour le signal ? La convertir en secondes.
2. Calculer la fréquence du son enregistré. Ce son est-il audible ?
3. Avec quel appareil mesure-t-on un niveau sonore ?
4. Le concert dure 2 h. Un spectateur placé au fond de la salle, sans protection, met-il son audition en danger ? Justifier.
5. Proposer trois conseils à un spectateur pour protéger son audition, en lien avec les documents.`,
      solution: `**1.** C'est la **période** $T$ du signal. $T = 2{,}5$ ms $= 0{,}0025$ s.

**2.** $f = \\dfrac{1}{T} = \\dfrac{1}{0{,}0025} = 400$ Hz. Cette fréquence est comprise entre 20 Hz et 20 000 Hz : le son est **audible**.

**3.** Avec un **sonomètre**.

**4.** Au fond de la salle, le niveau est de 94 dB. D'après le document 2, la durée maximale d'exposition à ce niveau est de 1 h. Le concert dure 2 h, soit le double : **oui**, le spectateur met son audition en danger.

**5.** Par exemple :

- **s'éloigner des enceintes** : le niveau passe de 105 dB devant les enceintes à 94 dB au fond de la salle ;
- **porter des bouchons d'oreilles**, qui diminuent le niveau sonore reçu ;
- **réduire la durée d'exposition** en faisant des pauses dans un endroit calme, puisque le risque dépend aussi de la durée.`
    },
    {
      title: "Objectif mention : mesurer la distance Terre – Lune",
      level: 3,
      statement: `Des réflecteurs ont été déposés sur la Lune. Depuis un observatoire terrestre, on envoie vers l'un d'eux une impulsion de lumière laser très brève et on mesure la durée qui s'écoule jusqu'au retour de la lumière réfléchie.

Données :
- vitesse de la lumière : $c = 3{,}00 \\times 10^{8}$ m/s ;
- durée mesurée pour un aller-retour : $t = 2{,}56$ s.

1. Calculer la distance entre l'observatoire et le réflecteur lunaire, en mètres puis en kilomètres.
2. Pourquoi ne peut-on pas utiliser des ultrasons pour faire cette mesure ?
3. L'horloge utilisée mesure la durée avec une précision d'un milliardième de seconde ($10^{-9}$ s). À quelle précision sur la distance cela correspond-il ?
4. Une chauve-souris émet des ultrasons et perçoit l'écho renvoyé par un insecte 10 ms plus tard (vitesse du son dans l'air : 340 m/s). À quelle distance se trouve l'insecte ?
5. Comparer les deux situations : quels points communs et quelles différences entre le « télémètre laser » et l'écholocation de la chauve-souris ?`,
      hints: ["Dans les deux cas, le signal fait un aller-retour.", "Question 3 : calcule la distance correspondant à un écart de durée de $10^{-9}$ s, sans oublier l'aller-retour."],
      solution: `**1.** La lumière fait un aller-retour :

$$d = \\dfrac{c \\times t}{2} = \\dfrac{3{,}00 \\times 10^{8} \\times 2{,}56}{2} = 3{,}84 \\times 10^{8} \\text{ m}$$

soit $3{,}84 \\times 10^{5}$ km $= 384\\,000$ km.

**2.** Entre la Terre et la Lune, il y a du **vide** : le son (audible ou non) a besoin d'un milieu matériel pour se propager, il ne peut pas traverser l'espace. La lumière, elle, se propage dans le vide.

**3.** Un écart de $10^{-9}$ s sur la durée de l'aller-retour correspond à un écart de distance :

$$\\dfrac{c \\times 10^{-9}}{2} = \\dfrac{3{,}00 \\times 10^{8} \\times 10^{-9}}{2} = 0{,}15 \\text{ m}$$

La distance Terre – Lune est donc connue à environ **15 cm** près, sur 384 000 km.

**4.** $t = 10$ ms $= 0{,}010$ s. $d = \\dfrac{v \\times t}{2} = \\dfrac{340 \\times 0{,}010}{2} = 1{,}7$ m.

**5.** Points communs : dans les deux cas, un **signal** est émis, se réfléchit sur un obstacle et revient ; on déduit la distance de la **durée de l'aller-retour** avec la même relation $d = \\dfrac{v \\times t}{2}$. Le signal transporte donc une information (la distance).

Différences : la nature du signal (lumière pour le laser, ultrasons pour la chauve-souris), le milieu de propagation (le vide et l'air pour la lumière, l'air uniquement pour le son) et la vitesse (la lumière est environ un million de fois plus rapide que le son), ce qui adapte chaque méthode à des distances très différentes.`
    }
  ]
});
