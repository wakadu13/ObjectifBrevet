OB.add({
  id: "pc-forces-gravitation",
  subject: "physique",
  theme: "Mouvement et interactions",
  title: "Interactions, forces et gravitation",
  order: 7,
  weight: 3,
  summary: `
## L'essentiel

Quand deux objets agissent l'un sur l'autre, on dit qu'ils sont en **interaction**. Une action mécanique est modélisée par une **force**. Parmi les forces, le **poids**, lié à la gravitation, tombe très souvent au brevet avec la relation $P = m \\times g$.

## Actions de contact et actions à distance

Une **action mécanique** peut mettre un objet en mouvement, modifier son mouvement (trajectoire ou vitesse) ou le déformer.

- Action **de contact** : les deux objets se touchent (la main qui pousse, le sol qui soutient, le fil qui retient).
- Action **à distance** : elle s'exerce sans contact (action gravitationnelle de la Terre, action d'un aimant, action électrostatique).

> Une interaction est toujours **réciproque** : si A agit sur B, alors B agit sur A.

Un **diagramme objet-interaction** recense tous les objets en interaction avec l'objet étudié : on relie les objets par une double flèche, en trait plein pour un contact, en pointillés pour une action à distance.

## Modéliser une action par une force

> Une force possède quatre caractéristiques : un **point d'application**, une **direction**, un **sens** et une **valeur** exprimée en **newton (N)**.

On la représente par un segment fléché (une flèche) partant du point d'application, dont la longueur est proportionnelle à la valeur, selon une échelle donnée. La valeur d'une force se mesure avec un **dynamomètre**.

## Poids et masse

| | Masse $m$ | Poids $P$ |
|---|---|---|
| Ce que c'est | quantité de matière de l'objet | force d'attraction exercée par l'astre sur l'objet |
| Unité | kilogramme (kg) | newton (N) |
| Instrument | balance | dynamomètre |
| Dépend du lieu ? | **non** | **oui** |

> $P = m \\times g$ avec $P$ en N, $m$ en kg et $g$, l'intensité de la pesanteur, en N/kg. Sur Terre, $g \\approx 9{,}8$ N/kg ; sur la Lune, $g \\approx 1{,}6$ N/kg.

Caractéristiques du poids d'un objet sur Terre :

- point d'application : le centre de gravité de l'objet ;
- direction : la verticale du lieu ;
- sens : vers le bas (vers le centre de la Terre) ;
- valeur : $P = m \\times g$.

Le poids et la masse sont **proportionnels** : le graphique de $P$ en fonction de $m$ est une droite passant par l'origine, de coefficient $g$.

## La gravitation universelle

> Deux objets qui ont une masse exercent l'un sur l'autre une action **attractive à distance** : c'est la gravitation. Elle est d'autant plus grande que les masses sont grandes et que la distance qui les sépare est petite.

La gravitation explique le mouvement des planètes autour du Soleil et celui de la Lune et des satellites autour de la Terre. Le poids d'un objet sur Terre est, en pratique, la force de gravitation exercée par la Terre sur cet objet.

## Équilibre sous l'action de deux forces

Un objet soumis à deux forces est **en équilibre** (immobile) si ces deux forces ont la **même direction**, des **sens opposés** et la **même valeur** : elles se compensent. Exemple : une lampe suspendue est soumise à son poids (vers le bas) et à l'action du fil (vers le haut), de même valeur.

## Rédaction attendue au brevet

« $P = m \\times g = 50 \\times 9{,}8 = 490$ N. » Toujours : formule littérale, conversion de la masse en **kilogramme**, application numérique, unité.

## Pièges classiques

- Dire « je pèse 50 kg » en physique : 50 kg est une **masse** ; le poids correspondant est 490 N.
- Oublier de convertir les grammes en kilogrammes.
- Affirmer que la masse change sur la Lune : seule la valeur du poids change.
- Croire que les astronautes en orbite n'ont plus de poids : la Terre les attire toujours.
`,
  cards: [
    { q: "Quelle différence entre une action de contact et une action à distance ?", a: "Contact : les objets se touchent (pousser, tirer, soutenir). À distance : sans contact (gravitation, aimant, électrostatique)." },
    { q: "Quelles sont les quatre caractéristiques d'une force ?", a: "Point d'application, direction, sens et valeur (en newton)." },
    { q: "Avec quel instrument mesure-t-on la valeur d'une force ? Dans quelle unité ?", a: "Avec un dynamomètre, en newton (N)." },
    { q: "Donne la relation entre le poids et la masse.", a: "$P = m \\times g$, avec $P$ en N, $m$ en kg et $g$ en N/kg." },
    { q: "Quelle est la valeur de l'intensité de la pesanteur sur Terre ? Sur la Lune ?", a: "Terre : $g \\approx 9{,}8$ N/kg. Lune : $g \\approx 1{,}6$ N/kg (environ six fois moins)." },
    { q: "Quelle différence entre masse et poids ?", a: "La masse (kg) est la quantité de matière, elle ne dépend pas du lieu. Le poids (N) est une force, sa valeur dépend du lieu." },
    { q: "Quelles sont la direction et le sens du poids ?", a: "Direction : verticale. Sens : vers le bas (vers le centre de la Terre)." },
    { q: "Qu'est-ce que la gravitation ?", a: "Une interaction attractive, à distance, entre deux objets qui ont une masse." },
    { q: "De quoi dépend la valeur de la force de gravitation entre deux objets ?", a: "De leurs masses (elle augmente avec elles) et de la distance qui les sépare (elle diminue quand la distance augmente)." },
    { q: "À quelles conditions un objet soumis à deux forces est-il en équilibre ?", a: "Les deux forces ont même direction, des sens opposés et la même valeur." },
    { q: "Que signifie « une interaction est réciproque » ?", a: "Si un objet A exerce une action sur B, alors B exerce aussi une action sur A." },
    { q: "Quelle est l'allure du graphique du poids en fonction de la masse ?", a: "Une droite passant par l'origine : $P$ et $m$ sont proportionnels, le coefficient est $g$." },
    { q: "Quels effets une action mécanique peut-elle avoir sur un objet ?", a: "Le mettre en mouvement, modifier son mouvement (vitesse ou trajectoire) ou le déformer." },
    { q: "Qu'est-ce qu'un diagramme objet-interaction ?", a: "Un schéma qui recense les objets en interaction avec l'objet étudié, reliés par des doubles flèches (trait plein : contact ; pointillés : à distance)." }
  ],
  qcm: [
    { q: "Le poids d'un objet de masse 2,0 kg sur Terre ($g = 9{,}8$ N/kg) vaut :", choices: ["2,0 N", "4,9 N", "19,6 N", "19,6 kg"], answer: 2, explain: "$P = m \\times g = 2{,}0 \\times 9{,}8 = 19{,}6$ N. Le poids s'exprime en newton." },
    { q: "Un astronaute de masse 80 kg se rend sur la Lune. Sur la Lune :", choices: ["sa masse est toujours 80 kg, son poids est plus faible", "sa masse et son poids sont plus faibles", "sa masse est plus faible, son poids est le même", "sa masse et son poids sont inchangés"], answer: 0, explain: "La masse ne dépend pas du lieu. Le poids, lui, dépend de $g$, plus faible sur la Lune." },
    { q: "Laquelle de ces actions s'exerce à distance ?", choices: ["l'action du pied sur un ballon", "l'action de la table sur un livre", "l'action du vent sur une voile", "l'action de la Terre sur la Lune"], answer: 3, explain: "L'attraction gravitationnelle s'exerce sans contact. Les trois autres nécessitent un contact." },
    { q: "Une pomme de 150 g est posée sur une table. Son poids vaut environ ($g = 9{,}8$ N/kg) :", choices: ["1 470 N", "1,5 N", "150 N", "15 N"], answer: 1, explain: "Il faut convertir : 150 g = 0,150 kg. $P = 0{,}150 \\times 9{,}8 \\approx 1{,}5$ N." },
    { q: "Un objet a un poids de 49 N sur Terre ($g = 9{,}8$ N/kg). Sa masse est :", choices: ["480 kg", "49 kg", "5,0 kg", "0,20 kg"], answer: 2, explain: "$m = \\dfrac{P}{g} = \\dfrac{49}{9{,}8} = 5{,}0$ kg." },
    { q: "Si la distance entre deux astres augmente, la force de gravitation qu'ils exercent l'un sur l'autre :", choices: ["augmente", "diminue", "ne change pas", "s'annule immédiatement"], answer: 1, explain: "L'attraction gravitationnelle diminue quand la distance augmente, sans jamais s'annuler complètement." },
    { q: "Un lustre est suspendu, immobile, au plafond. Les deux forces qui s'exercent sur lui ont :", choices: ["même direction, même sens, même valeur", "des directions différentes", "même direction, sens opposés, valeurs différentes", "même direction, sens opposés, même valeur"], answer: 3, explain: "À l'équilibre, le poids (vers le bas) et l'action du fil (vers le haut) se compensent exactement." },
    { q: "La Terre attire la Lune. Peut-on dire que la Lune attire la Terre ?", choices: ["Oui : l'interaction est réciproque", "Non : seul le plus gros astre attire l'autre", "Non : la Lune est trop loin", "Oui, mais seulement pendant la pleine Lune"], answer: 0, explain: "Toute interaction est réciproque. L'attraction de la Lune sur la Terre est d'ailleurs à l'origine des marées." },
    { q: "Sur un schéma, une force de 6 N est représentée à l'échelle 1 cm pour 2 N. La flèche mesure :", choices: ["12 cm", "6 cm", "3 cm", "2 cm"], answer: 2, explain: "$\\dfrac{6}{2} = 3$ : la flèche mesure 3 cm." },
    { q: "Sur Mars, un objet de masse 10 kg a un poids de 37 N. L'intensité de la pesanteur sur Mars vaut :", choices: ["370 N/kg", "3,7 N/kg", "0,27 N/kg", "9,8 N/kg"], answer: 1, explain: "$g = \\dfrac{P}{m} = \\dfrac{37}{10} = 3{,}7$ N/kg." }
  ],
  exercises: [
    {
      title: "Du poids à la masse, de la masse au poids",
      level: 1,
      statement: `On prendra $g = 9{,}8$ N/kg sur Terre.

1. Calculer le poids d'une élève de masse 50 kg.
2. Calculer le poids d'une tablette de chocolat de 200 g.
3. Un dynamomètre auquel est suspendu un sac indique 29,4 N. Quelle est la masse du sac ?
4. Donner les quatre caractéristiques du poids de la tablette de chocolat.`,
      solution: `**1.** $P = m \\times g = 50 \\times 9{,}8 = 490$ N.

**2.** $m = 200$ g $= 0{,}200$ kg. $P = 0{,}200 \\times 9{,}8 = 1{,}96$ N, soit environ 2,0 N.

**3.** $m = \\dfrac{P}{g} = \\dfrac{29{,}4}{9{,}8} = 3{,}0$ kg.

**4.** Point d'application : le centre de gravité de la tablette. Direction : verticale. Sens : vers le bas. Valeur : 1,96 N.`
    },
    {
      title: "Mesurer l'intensité de la pesanteur",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Des élèves veulent vérifier la relation entre le poids et la masse. Ils suspendent successivement différentes masses marquées à un dynamomètre.

**Document 1 — Mesures**

| Masse $m$ (g) | 100 | 200 | 300 | 500 |
|---|---|---|---|---|
| Poids $P$ (N) | 0,98 | 1,96 | 2,94 | 4,90 |

**Document 2 — Intensité de la pesanteur sur quelques astres**

| Astre | Lune | Mars | Terre | Jupiter |
|---|---|---|---|---|
| $g$ (N/kg) | 1,6 | 3,7 | 9,8 | 24,8 |

1. Quel instrument mesure le poids ? Dans quelle unité ?
2. Convertir les masses en kilogrammes, puis calculer le quotient $\\dfrac{P}{m}$ pour chaque mesure.
3. Que peut-on dire du poids et de la masse ? Quelle serait l'allure du graphique représentant $P$ en fonction de $m$ ?
4. Que représente le quotient calculé ? Les mesures sont-elles en accord avec le document 2 ?
5. Quel serait le poids de la masse de 500 g sur Mars ?
6. Sur quel astre du document 2 un objet de 500 g aurait-il un poids de 12,4 N ?`,
      solution: `**1.** Le poids se mesure avec un **dynamomètre**, en **newton (N)**.

**2.**

| $m$ (kg) | 0,100 | 0,200 | 0,300 | 0,500 |
|---|---|---|---|---|
| $\\dfrac{P}{m}$ (N/kg) | 9,8 | 9,8 | 9,8 | 9,8 |

**3.** Le quotient $\\dfrac{P}{m}$ est constant : le poids est **proportionnel** à la masse. Le graphique de $P$ en fonction de $m$ serait une **droite passant par l'origine**.

**4.** Ce quotient est l'**intensité de la pesanteur** $g$, puisque $P = m \\times g$. On trouve $g = 9{,}8$ N/kg, ce qui correspond à la valeur donnée pour la Terre.

**5.** $P = m \\times g_{\\text{Mars}} = 0{,}500 \\times 3{,}7 = 1{,}85$ N, soit environ 1,9 N.

**6.** $g = \\dfrac{P}{m} = \\dfrac{12{,}4}{0{,}500} = 24{,}8$ N/kg : il s'agit de **Jupiter**.`
    },
    {
      title: "Un robot sur Mars",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Un robot d'exploration de masse 1 025 kg a été déposé à la surface de Mars au moyen d'une grue volante : pendant la phase finale, le robot était suspendu à des câbles et descendait lentement, à vitesse constante.

Données : $g_{\\text{Terre}} = 9{,}8$ N/kg ; $g_{\\text{Mars}} = 3{,}7$ N/kg.

1. Quelle est la masse du robot sur Mars ? Justifier.
2. Calculer le poids du robot sur Terre, puis sur Mars.
3. L'action de Mars sur le robot est-elle une action de contact ou à distance ?
4. Une fois posé et immobile sur le sol martien, le robot est soumis à deux forces. Les nommer et donner leurs caractéristiques (direction, sens, valeur).
5. Représenter ces deux forces sur un schéma, en modélisant le robot par un rectangle, à l'échelle 1 cm pour 2 000 N. Indiquer la longueur des flèches.`,
      hints: ["Question 4 : le robot est en équilibre."],
      solution: `**1.** La masse ne dépend pas du lieu : sur Mars, elle vaut toujours **1 025 kg**.

**2.** Sur Terre : $P_T = m \\times g_{\\text{Terre}} = 1\\,025 \\times 9{,}8 = 10\\,045$ N, soit environ $1{,}0 \\times 10^{4}$ N.

Sur Mars : $P_M = m \\times g_{\\text{Mars}} = 1\\,025 \\times 3{,}7 = 3\\,792{,}5$ N, soit environ $3{,}8 \\times 10^{3}$ N.

**3.** C'est une action **à distance** : l'attraction gravitationnelle s'exerce sans contact.

**4.** Le robot est soumis à :

- son **poids** (action de Mars) : direction verticale, sens vers le bas, valeur environ 3 800 N ;
- l'**action du sol** (réaction du support) : direction verticale, sens vers le haut.

Le robot est immobile, donc en équilibre : les deux forces se compensent. L'action du sol a la **même valeur**, environ 3 800 N.

**5.** Longueur des flèches : $\\dfrac{3\\,800}{2\\,000} = 1{,}9$ cm. On trace, sur une même verticale, une flèche de 1,9 cm vers le bas partant du centre du rectangle (le poids) et une flèche de 1,9 cm vers le haut partant du milieu de la base du rectangle, au contact du sol (l'action du sol).`
    },
    {
      title: "Objectif mention : d'où vient la valeur de g ?",
      level: 3,
      statement: `La valeur de la force de gravitation qui s'exerce entre deux objets de masses $m_A$ et $m_B$, dont les centres sont séparés par la distance $d$, est donnée par :

$$F = G \\times \\dfrac{m_A \\times m_B}{d^2}$$

avec $F$ en N, les masses en kg, $d$ en m et $G = 6{,}67 \\times 10^{-11}$ N·m²/kg².

Données :
- masse de la Terre : $M_T = 5{,}97 \\times 10^{24}$ kg ; rayon de la Terre : $R_T = 6{,}37 \\times 10^{6}$ m ;
- masse de la Lune : $M_L = 7{,}35 \\times 10^{22}$ kg ; rayon de la Lune : $R_L = 1{,}74 \\times 10^{6}$ m.

1. Un objet de masse $m$ est posé à la surface de la Terre. En écrivant que son poids $P = m \\times g$ est égal à la force de gravitation exercée par la Terre, montrer que $g = \\dfrac{G \\times M_T}{R_T^2}$.
2. Calculer $g$ à la surface de la Terre et comparer à la valeur connue.
3. Calculer de même l'intensité de la pesanteur à la surface de la Lune.
4. La Station spatiale internationale orbite à environ 400 km d'altitude. Calculer l'intensité de la pesanteur à cette altitude.
5. Un journaliste écrit : « Dans la station, les astronautes flottent car il n'y a plus de gravité. » Critiquer cette phrase à l'aide du résultat précédent.`,
      hints: ["Question 1 : la distance entre l'objet et le centre de la Terre est le rayon terrestre.", "Question 4 : la distance au centre de la Terre vaut $R_T + 400$ km. Attention aux unités."],
      solution: `**1.** À la surface, l'objet est à la distance $R_T$ du centre de la Terre. La force de gravitation vaut $F = G \\times \\dfrac{M_T \\times m}{R_T^2}$.

En écrivant $P = F$ : $m \\times g = G \\times \\dfrac{M_T \\times m}{R_T^2}$. En divisant les deux membres par $m$ :

$$g = \\dfrac{G \\times M_T}{R_T^2}$$

On remarque que $g$ ne dépend pas de la masse de l'objet.

**2.** $G \\times M_T = 6{,}67 \\times 10^{-11} \\times 5{,}97 \\times 10^{24} \\approx 3{,}98 \\times 10^{14}$ et $R_T^2 = (6{,}37 \\times 10^{6})^2 \\approx 4{,}06 \\times 10^{13}$.

$$g = \\dfrac{3{,}98 \\times 10^{14}}{4{,}06 \\times 10^{13}} \\approx 9{,}8 \\text{ N/kg}$$

On retrouve bien la valeur connue.

**3.** $G \\times M_L = 6{,}67 \\times 10^{-11} \\times 7{,}35 \\times 10^{22} \\approx 4{,}90 \\times 10^{12}$ et $R_L^2 = (1{,}74 \\times 10^{6})^2 \\approx 3{,}03 \\times 10^{12}$.

$$g_L = \\dfrac{4{,}90 \\times 10^{12}}{3{,}03 \\times 10^{12}} \\approx 1{,}6 \\text{ N/kg}$$

**4.** $d = R_T + 400 \\text{ km} = 6{,}37 \\times 10^{6} + 0{,}40 \\times 10^{6} = 6{,}77 \\times 10^{6}$ m, donc $d^2 \\approx 4{,}58 \\times 10^{13}$.

$$g_{\\text{station}} = \\dfrac{3{,}98 \\times 10^{14}}{4{,}58 \\times 10^{13}} \\approx 8{,}7 \\text{ N/kg}$$

**5.** La phrase est fausse : à 400 km d'altitude, l'intensité de la pesanteur vaut encore environ 8,7 N/kg, soit près de 90 % de sa valeur au sol ($\\dfrac{8{,}7}{9{,}8} \\approx 0{,}89$). Les astronautes ont donc toujours un poids. C'est d'ailleurs cette attraction qui maintient la station en orbite autour de la Terre au lieu de la laisser partir en ligne droite. Les astronautes flottent parce que la station et eux-mêmes sont en chute permanente autour de la Terre, avec le même mouvement : ils ne s'appuient plus sur le plancher.`
    }
  ]
});
