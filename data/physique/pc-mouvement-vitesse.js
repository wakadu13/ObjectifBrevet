OB.add({
  id: "pc-mouvement-vitesse",
  subject: "physique",
  theme: "Mouvement et interactions",
  title: "Mouvements et vitesse",
  order: 6,
  weight: 3,
  summary: `
## L'essentiel

Décrire un mouvement, c'est préciser **par rapport à quoi** on l'observe (le référentiel), **quelle forme** a le chemin suivi (la trajectoire) et **comment évolue la vitesse**. La relation $v = \\dfrac{d}{t}$ et les conversions entre km/h et m/s sont des incontournables du brevet.

## Référentiel et relativité du mouvement

Le **référentiel** est l'objet de référence par rapport auquel on étudie le mouvement.

> Le mouvement est **relatif** : un même objet peut être immobile dans un référentiel et en mouvement dans un autre.

Exemple : un passager assis dans un train est **immobile par rapport au train**, mais **en mouvement par rapport au quai**. Toute description de mouvement commence donc par : « Dans le référentiel … ».

## Trajectoire

La **trajectoire** est l'ensemble des positions occupées successivement par un point de l'objet.

- **Rectiligne** : la trajectoire est une droite.
- **Circulaire** : la trajectoire est un cercle ou un arc de cercle.
- **Curviligne** : la trajectoire est une courbe quelconque.

## Évolution de la vitesse

- Mouvement **uniforme** : la valeur de la vitesse reste constante.
- Mouvement **accéléré** : la valeur de la vitesse augmente.
- Mouvement **ralenti** (ou décéléré) : la valeur de la vitesse diminue.

On décrit un mouvement en combinant les deux informations : « mouvement rectiligne uniforme », « mouvement circulaire accéléré »…

La vitesse d'un objet à un instant donné est caractérisée par une **direction**, un **sens** et une **valeur**.

## La chronophotographie

Une **chronophotographie** superpose les positions d'un objet photographié à **intervalles de temps égaux**.

- Écarts entre positions **constants** → mouvement uniforme.
- Écarts qui **augmentent** → mouvement accéléré.
- Écarts qui **diminuent** → mouvement ralenti.

## Calculer une vitesse

> $v = \\dfrac{d}{t}$ : $v$ vitesse moyenne, $d$ distance parcourue, $t$ durée du parcours. On en déduit $d = v \\times t$ et $t = \\dfrac{d}{v}$.

Les unités doivent être cohérentes : $d$ en m et $t$ en s donnent $v$ en m/s ; $d$ en km et $t$ en h donnent $v$ en km/h.

> **1 m/s = 3,6 km/h.** Pour passer des m/s aux km/h, on multiplie par 3,6 ; pour passer des km/h aux m/s, on divise par 3,6.

Justification : 1 m/s, c'est 3 600 m en 3 600 s, donc 3,6 km en 1 h.

Exemples : 90 km/h $= \\dfrac{90}{3{,}6} = 25$ m/s ; 10 m/s $= 10 \\times 3{,}6 = 36$ km/h.

**Durées** : attention, 1 h 30 min = 1,5 h (et non 1,30 h) ; 45 min = 0,75 h ; 20 min = $\\dfrac{1}{3}$ h.

## Rédaction attendue au brevet

1. Formule littérale : $v = \\dfrac{d}{t}$.
2. Conversions, puis application numérique.
3. Résultat avec l'**unité**, arrondi de façon raisonnable.
4. Phrase de conclusion répondant à la question (« le véhicule est en excès de vitesse car 120 km/h > 110 km/h »).

## Pièges classiques

- Oublier de préciser le référentiel.
- Écrire 1 h 15 min = 1,15 h (c'est 1,25 h).
- Multiplier par 3,6 au lieu de diviser (ordre de grandeur : la valeur en km/h est toujours la plus grande).
- Calculer une vitesse moyenne en faisant la moyenne des vitesses : il faut diviser la **distance totale** par la **durée totale**.
- Confondre trajectoire (forme) et vitesse (rapidité) : un mouvement circulaire peut être uniforme.
`,
  cards: [
    { q: "Qu'est-ce qu'un référentiel ?", a: "L'objet de référence par rapport auquel on décrit le mouvement." },
    { q: "Que signifie « le mouvement est relatif » ?", a: "Le mouvement d'un objet dépend du référentiel choisi : immobile dans l'un, il peut être en mouvement dans un autre." },
    { q: "Qu'est-ce que la trajectoire d'un point ?", a: "L'ensemble des positions successives occupées par ce point au cours du mouvement." },
    { q: "Quels sont les trois types de trajectoires ?", a: "Rectiligne (droite), circulaire (cercle) et curviligne (courbe quelconque)." },
    { q: "Qu'est-ce qu'un mouvement uniforme ?", a: "Un mouvement dont la valeur de la vitesse reste constante." },
    { q: "Comment qualifie-t-on un mouvement dont la vitesse augmente ? diminue ?", a: "Accéléré si la vitesse augmente, ralenti (décéléré) si elle diminue." },
    { q: "Donne la relation entre vitesse, distance et durée.", a: "$v = \\dfrac{d}{t}$, donc $d = v \\times t$ et $t = \\dfrac{d}{v}$." },
    { q: "Comment convertir des m/s en km/h ? Et l'inverse ?", a: "m/s → km/h : on multiplie par 3,6. km/h → m/s : on divise par 3,6." },
    { q: "Convertis 72 km/h en m/s.", a: "$\\dfrac{72}{3{,}6} = 20$ m/s." },
    { q: "Qu'est-ce qu'une chronophotographie ?", a: "Une image qui superpose les positions d'un objet prises à intervalles de temps égaux." },
    { q: "Sur une chronophotographie, comment reconnaît-on un mouvement accéléré ?", a: "Les écarts entre deux positions successives augmentent." },
    { q: "Convertis 1 h 15 min et 20 min en heures décimales.", a: "1 h 15 min = 1,25 h ; 20 min = $\\dfrac{1}{3}$ h ≈ 0,33 h." },
    { q: "Quelles sont les trois caractéristiques de la vitesse d'un objet à un instant donné ?", a: "Sa direction, son sens et sa valeur." },
    { q: "Comment calcule-t-on une vitesse moyenne sur un trajet en plusieurs étapes ?", a: "Distance totale divisée par durée totale (et non la moyenne des vitesses)." }
  ],
  qcm: [
    { q: "Un passager est assis dans un bus qui roule. Il est :", choices: ["immobile par rapport à la route", "en mouvement par rapport au bus", "immobile par rapport au bus", "immobile dans tous les référentiels"], answer: 2, explain: "Sa position ne change pas par rapport au bus ; elle change par rapport à la route. Le mouvement dépend du référentiel." },
    { q: "108 km/h correspondent à :", choices: ["30 m/s", "388,8 m/s", "10,8 m/s", "18 m/s"], answer: 0, explain: "$\\dfrac{108}{3{,}6} = 30$ m/s. Multiplier par 3,6 donnerait 388,8, valeur absurde (plus rapide que le son)." },
    { q: "Un cycliste parcourt 45 km en 1 h 30 min. Sa vitesse moyenne est :", choices: ["34,6 km/h", "30 km/h", "67,5 km/h", "45 km/h"], answer: 1, explain: "1 h 30 min = 1,5 h, donc $v = \\dfrac{45}{1{,}5} = 30$ km/h. Diviser par 1,30 est l'erreur classique." },
    { q: "Sur une chronophotographie, les positions successives sont de plus en plus rapprochées. Le mouvement est :", choices: ["uniforme", "accéléré", "circulaire", "ralenti"], answer: 3, explain: "L'objet parcourt des distances de plus en plus petites pendant des durées égales : sa vitesse diminue." },
    { q: "Dans le référentiel terrestre, l'extrémité d'une pale d'éolienne tournant régulièrement a un mouvement :", choices: ["rectiligne uniforme", "circulaire uniforme", "circulaire accéléré", "curviligne ralenti"], answer: 1, explain: "La trajectoire est un cercle et la valeur de la vitesse reste constante." },
    { q: "Un son parcourt 1 020 m en 3 s. Sa vitesse est :", choices: ["3 060 m/s", "34 m/s", "340 m/s", "1 017 m/s"], answer: 2, explain: "$v = \\dfrac{d}{t} = \\dfrac{1\\,020}{3} = 340$ m/s." },
    { q: "Une voiture roule à 90 km/h pendant 20 minutes. Elle parcourt :", choices: ["1 800 km", "4,5 km", "18 km", "30 km"], answer: 3, explain: "20 min = $\\dfrac{1}{3}$ h, donc $d = v \\times t = 90 \\times \\dfrac{1}{3} = 30$ km." },
    { q: "Un train parcourt 300 km à la vitesse moyenne de 200 km/h. La durée du trajet est :", choices: ["1 h 30 min", "1 h 50 min", "1 h 05 min", "40 min"], answer: 0, explain: "$t = \\dfrac{d}{v} = \\dfrac{300}{200} = 1{,}5$ h, soit 1 h 30 min." },
    { q: "Une bille lâchée sans vitesse tombe verticalement. Dans le référentiel terrestre, son mouvement est :", choices: ["rectiligne uniforme", "circulaire accéléré", "rectiligne accéléré", "rectiligne ralenti"], answer: 2, explain: "La trajectoire est une droite verticale et la vitesse augmente pendant la chute." },
    { q: "Un randonneur monte 6 km à 3 km/h, puis redescend les 6 km à 6 km/h. Sa vitesse moyenne sur l'ensemble est :", choices: ["4,5 km/h", "4 km/h", "5 km/h", "9 km/h"], answer: 1, explain: "Distance totale : 12 km. Durée totale : 2 h + 1 h = 3 h. $v = \\dfrac{12}{3} = 4$ km/h, et non la moyenne 4,5 km/h." }
  ],
  exercises: [
    {
      title: "Conversions et calculs directs",
      level: 1,
      statement: `1. Convertir 54 km/h en m/s.
2. Convertir 15 m/s en km/h.
3. Un sprinteur parcourt 100 m en 9,8 s. Calculer sa vitesse moyenne en m/s, puis en km/h.
4. Un avion vole à 840 km/h. Quelle distance parcourt-il en 2 h 15 min ?`,
      solution: `**1.** $\\dfrac{54}{3{,}6} = 15$ m/s.

**2.** $15 \\times 3{,}6 = 54$ km/h.

**3.** $v = \\dfrac{d}{t} = \\dfrac{100}{9{,}8} \\approx 10{,}2$ m/s, soit $10{,}2 \\times 3{,}6 \\approx 36{,}7$ km/h.

**4.** 2 h 15 min = 2,25 h. $d = v \\times t = 840 \\times 2{,}25 = 1\\,890$ km.`
    },
    {
      title: "La chute d'une balle",
      level: 2,
      brevet: true,
      points: 7,
      statement: `On filme la chute verticale d'une balle lâchée sans vitesse initiale devant une règle graduée. À partir de la vidéo, on réalise une chronophotographie : la position de la balle est repérée toutes les 0,10 s.

**Document — Positions de la balle**

| Position | A₀ | A₁ | A₂ | A₃ | A₄ |
|---|---|---|---|---|---|
| Date $t$ (s) | 0 | 0,10 | 0,20 | 0,30 | 0,40 |
| Distance parcourue depuis A₀ (cm) | 0 | 4,9 | 19,6 | 44,1 | 78,4 |

1. Dans quel référentiel le mouvement de la balle est-il étudié ?
2. Quelle est la trajectoire de la balle ?
3. Calculer les distances A₀A₁, A₁A₂, A₂A₃ et A₃A₄.
4. En déduire la nature du mouvement de la balle. Justifier.
5. Calculer la vitesse moyenne de la balle entre A₃ et A₄, en m/s.
6. Calculer la vitesse moyenne de la balle sur l'ensemble du trajet A₀A₄, en m/s puis en km/h.`,
      hints: ["Les positions sont séparées par la même durée : compare les distances parcourues.", "Convertis les centimètres en mètres avant de calculer une vitesse en m/s."],
      solution: `**1.** Le mouvement est étudié dans le **référentiel terrestre** (la règle, le sol, la caméra fixe).

**2.** La balle tombe verticalement : sa trajectoire est une **droite** (trajectoire rectiligne).

**3.** A₀A₁ = 4,9 cm ; A₁A₂ = $19{,}6 - 4{,}9 = 14{,}7$ cm ; A₂A₃ = $44{,}1 - 19{,}6 = 24{,}5$ cm ; A₃A₄ = $78{,}4 - 44{,}1 = 34{,}3$ cm.

**4.** Pendant des durées égales (0,10 s), la balle parcourt des distances **de plus en plus grandes** : sa vitesse augmente. Le mouvement est **rectiligne accéléré**.

**5.** $d = 34{,}3$ cm $= 0{,}343$ m et $t = 0{,}10$ s.

$$v = \\dfrac{d}{t} = \\dfrac{0{,}343}{0{,}10} = 3{,}43 \\text{ m/s}$$

**6.** $d = 78{,}4$ cm $= 0{,}784$ m et $t = 0{,}40$ s.

$$v = \\dfrac{0{,}784}{0{,}40} = 1{,}96 \\text{ m/s}$$

En km/h : $1{,}96 \\times 3{,}6 \\approx 7{,}1$ km/h.`
    },
    {
      title: "Le radar tronçon",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Un radar tronçon mesure la vitesse moyenne d'un véhicule entre deux points d'une route.

**Document 1 — Principe**

Deux caméras, placées à l'entrée et à la sortie du tronçon, photographient la plaque du véhicule et enregistrent l'heure de passage.

**Document 2 — Données**

- Longueur du tronçon : 2,4 km.
- Vitesse maximale autorisée : 110 km/h.
- Heure de passage d'une voiture à l'entrée : 14 h 32 min 10 s ; à la sortie : 14 h 33 min 22 s.

1. Calculer la durée du parcours de la voiture, en secondes.
2. Calculer la vitesse moyenne de la voiture en m/s.
3. La voiture est-elle en infraction ? Justifier.
4. Quelle durée minimale un conducteur doit-il mettre pour parcourir le tronçon en respectant la limitation ? Arrondir à la seconde.
5. Un conducteur roule à 130 km/h sur la première moitié du tronçon, puis à 90 km/h sur la seconde. Il pense que sa vitesse moyenne est de 110 km/h. A-t-il raison ?`,
      hints: ["Question 5 : calcule la durée de chaque moitié (1,2 km), puis divise la distance totale par la durée totale."],
      solution: `**1.** De 14 h 32 min 10 s à 14 h 33 min 22 s, il s'écoule 1 min 12 s, soit $t = 60 + 12 = 72$ s.

**2.** $d = 2{,}4$ km $= 2\\,400$ m.

$$v = \\dfrac{d}{t} = \\dfrac{2\\,400}{72} \\approx 33{,}3 \\text{ m/s}$$

**3.** $33{,}3 \\times 3{,}6 = 120$ km/h. Or $120 > 110$ : la voiture est **en infraction**.

**4.** $t = \\dfrac{d}{v} = \\dfrac{2{,}4}{110} \\approx 0{,}0218$ h, soit $0{,}0218 \\times 3\\,600 \\approx 79$ s. Il faut mettre au moins 79 s (1 min 19 s).

**5.** Durée de la première moitié : $\\dfrac{1{,}2}{130} \\approx 0{,}00923$ h. Durée de la seconde : $\\dfrac{1{,}2}{90} \\approx 0{,}01333$ h. Durée totale : environ 0,02256 h.

$$v = \\dfrac{2{,}4}{0{,}02256} \\approx 106 \\text{ km/h}$$

Il a tort : sa vitesse moyenne est d'environ 106 km/h, et non 110 km/h. Il passe plus de temps sur la partie où il roule lentement, ce qui abaisse la moyenne. (Il n'est donc pas sanctionné par le radar tronçon, bien qu'il ait dépassé la limite sur la première moitié.)`
    },
    {
      title: "Objectif mention : le train rattrapé",
      level: 3,
      statement: `Un train régional quitte une gare à 8 h 00 et roule à la vitesse constante de 90 km/h. À 8 h 20, un train rapide quitte la même gare, sur une voie parallèle, dans le même sens, à la vitesse constante de 120 km/h.

1. Quelle distance le train régional a-t-il parcourue à 8 h 20 ?
2. On note $t$ la durée, en heures, écoulée depuis 8 h 20. Exprimer en fonction de $t$ la distance à la gare de chaque train.
3. À quelle heure et à quelle distance de la gare le train rapide rattrape-t-il le train régional ?
4. Retrouver ce résultat par un raisonnement sans équation, en se plaçant dans le référentiel du train régional.
5. Décrire le mouvement du train rapide dans le référentiel terrestre, puis dans le référentiel du train régional.`,
      hints: ["Question 3 : au moment du dépassement, les deux distances sont égales.", "Question 4 : vu du train régional, à quelle vitesse le train rapide se rapproche-t-il ?"],
      solution: `**1.** Entre 8 h 00 et 8 h 20, il s'écoule 20 min $= \\dfrac{1}{3}$ h. $d = v \\times t = 90 \\times \\dfrac{1}{3} = 30$ km.

**2.** Train régional : il a 30 km d'avance et continue à 90 km/h : $d_1 = 30 + 90t$.

Train rapide : $d_2 = 120t$.

**3.** Le train rapide rattrape le train régional quand $d_2 = d_1$ :

$$120t = 30 + 90t \\quad\\text{donc}\\quad 30t = 30 \\quad\\text{donc}\\quad t = 1 \\text{ h}$$

Le dépassement a lieu à **9 h 20**, à $d_2 = 120 \\times 1 = 120$ km de la gare. Vérification : $d_1 = 30 + 90 \\times 1 = 120$ km.

**4.** Par rapport au train régional, le train rapide se rapproche à la vitesse $120 - 90 = 30$ km/h. Il doit combler un retard de 30 km : $t = \\dfrac{30}{30} = 1$ h. On retrouve 9 h 20.

**5.** Dans le référentiel terrestre, le train rapide a un mouvement **rectiligne uniforme** à 120 km/h (en supposant la voie droite). Dans le référentiel du train régional, son mouvement est aussi rectiligne uniforme, mais à **30 km/h** seulement : la valeur de la vitesse dépend du référentiel, c'est la relativité du mouvement.`
    }
  ]
});
