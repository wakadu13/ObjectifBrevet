OB.add({
  id: "pc-energie",
  subject: "physique",
  theme: "L'énergie et ses conversions",
  title: "Énergie : formes, transferts et conservation",
  order: 8,
  weight: 3,
  summary: `
## L'essentiel

L'énergie existe sous différentes **formes**, peut être **transférée** d'un objet à un autre et **convertie** d'une forme en une autre. Elle ne peut être ni créée ni détruite : elle se **conserve**. Son unité est le **joule (J)**.

## Sources et formes d'énergie

| Sources **renouvelables** (se reconstituent rapidement) | Sources **non renouvelables** (stock limité) |
|---|---|
| Soleil, vent, eau (hydraulique), biomasse, géothermie | charbon, pétrole, gaz naturel (énergies fossiles), uranium |

Formes d'énergie : **cinétique** (liée au mouvement), **potentielle de position** (liée à l'altitude), **thermique**, **électrique**, **chimique** (stockée dans les combustibles, les piles, les aliments), **lumineuse**, **nucléaire**.

## Énergie cinétique

> $E_c = \\dfrac{1}{2} \\times m \\times v^2$ avec $E_c$ en joule (J), $m$ en kilogramme (kg) et $v$ en mètre par seconde (m/s).

- L'énergie cinétique est **proportionnelle à la masse** : masse doublée, $E_c$ doublée.
- Elle est proportionnelle au **carré de la vitesse** : vitesse doublée, $E_c$ multipliée par 4 ; vitesse triplée, $E_c$ multipliée par 9.

Exemple : une voiture de 1 200 kg roulant à 90 km/h, soit $\\dfrac{90}{3{,}6} = 25$ m/s, possède $E_c = \\dfrac{1}{2} \\times 1\\,200 \\times 25^2 = 375\\,000$ J.

## Énergie potentielle de position et énergie mécanique

Un objet possède une **énergie potentielle de position** $E_p$ d'autant plus grande que sa masse et son altitude sont grandes. Quand la formule est utile, elle est donnée : $E_p = m \\times g \\times h$.

L'**énergie mécanique** est la somme $E_m = E_c + E_p$.

> Lors d'une chute **sans frottement**, l'énergie potentielle se convertit en énergie cinétique et l'énergie mécanique se conserve. Avec des frottements, une partie de l'énergie mécanique est convertie en énergie thermique.

## Conservation et chaîne énergétique

> L'énergie se conserve : l'énergie reçue par un convertisseur est égale à la somme des énergies qu'il restitue (énergie utile + énergie dissipée).

Une **chaîne énergétique** représente un convertisseur (dans un ovale ou un cadre), la forme d'énergie reçue (flèche entrante) et les formes d'énergie fournies (flèches sortantes).

Exemple, pour une lampe : énergie électrique → [lampe] → énergie lumineuse (utile) + énergie thermique (dissipée).

Le **rendement** d'un convertisseur est d'autant meilleur que la part d'énergie utile est grande : $\\text{rendement} = \\dfrac{\\text{énergie utile}}{\\text{énergie reçue}}$, toujours inférieur à 1 (ou à 100 %).

## Énergie et sécurité routière

Lors d'un freinage, l'énergie cinétique du véhicule est convertie en **énergie thermique** dans les freins. Lors d'un choc, elle provoque les déformations.

> Distance d'arrêt = distance de réaction + distance de freinage.

- La **distance de réaction** est parcourue pendant le temps de réaction du conducteur (environ 1 s, davantage en cas de fatigue, d'alcool ou d'usage du téléphone) : $d_R = v \\times t_R$.
- La **distance de freinage** dépend de la vitesse, de l'état de la route et des pneus. Comme l'énergie cinétique, elle est à peu près multipliée par 4 quand la vitesse double.

## Rédaction attendue au brevet

1. Formule littérale.
2. Conversions : vitesse en **m/s**, masse en **kg**.
3. Application numérique en n'oubliant pas le carré.
4. Résultat en joules, puis phrase de conclusion.

## Pièges classiques

- Laisser la vitesse en km/h dans la formule.
- Oublier le carré, ou mettre au carré le produit $m \\times v$.
- Dire qu'une énergie est « perdue » ou « consommée » : elle est **convertie** en une forme moins utile, souvent thermique.
- Confondre source d'énergie (le vent) et forme d'énergie (cinétique).
`,
  cards: [
    { q: "Quelle est l'unité de l'énergie dans le Système international ?", a: "Le joule, de symbole J." },
    { q: "Donne la formule de l'énergie cinétique et ses unités.", a: "$E_c = \\dfrac{1}{2} \\times m \\times v^2$, avec $E_c$ en J, $m$ en kg et $v$ en m/s." },
    { q: "Que devient l'énergie cinétique si la vitesse est doublée ?", a: "Elle est multipliée par 4, car elle dépend du carré de la vitesse." },
    { q: "De quoi dépend l'énergie potentielle de position d'un objet ?", a: "De sa masse et de son altitude : plus il est lourd et haut, plus elle est grande." },
    { q: "Qu'est-ce que l'énergie mécanique ?", a: "La somme de l'énergie cinétique et de l'énergie potentielle de position : $E_m = E_c + E_p$." },
    { q: "Énonce le principe de conservation de l'énergie.", a: "L'énergie ne peut être ni créée ni détruite : elle est seulement transférée ou convertie d'une forme en une autre." },
    { q: "Cite quatre sources d'énergie renouvelables.", a: "Le Soleil, le vent, l'eau (hydraulique), la biomasse, la géothermie (quatre parmi ces cinq)." },
    { q: "Cite quatre sources d'énergie non renouvelables.", a: "Le charbon, le pétrole, le gaz naturel (fossiles) et l'uranium." },
    { q: "Que représente une chaîne énergétique ?", a: "Un convertisseur, la forme d'énergie qu'il reçoit et les formes d'énergie qu'il fournit (utile et dissipée)." },
    { q: "Lors d'une chute sans frottement, quelle conversion d'énergie a lieu ?", a: "L'énergie potentielle de position est convertie en énergie cinétique ; l'énergie mécanique se conserve." },
    { q: "Que devient l'énergie cinétique d'une voiture lors d'un freinage ?", a: "Elle est convertie en énergie thermique au niveau des freins." },
    { q: "Comment calcule-t-on la distance d'arrêt d'un véhicule ?", a: "Distance d'arrêt = distance de réaction + distance de freinage." },
    { q: "Comment calcule-t-on la distance de réaction ?", a: "$d_R = v \\times t_R$ : vitesse (en m/s) multipliée par le temps de réaction (environ 1 s)." },
    { q: "Qu'est-ce que le rendement d'un convertisseur ?", a: "Le quotient de l'énergie utile par l'énergie reçue. Il est toujours inférieur à 1 (100 %)." }
  ],
  qcm: [
    { q: "L'énergie cinétique d'un cycliste de 80 kg (vélo compris) roulant à 5 m/s vaut :", choices: ["200 J", "400 J", "2 000 J", "1 000 J"], answer: 3, explain: "$E_c = \\dfrac{1}{2} \\times 80 \\times 5^2 = 40 \\times 25 = 1\\,000$ J. Répondre 200 J, c'est oublier le carré." },
    { q: "Une voiture passe de 50 km/h à 100 km/h. Son énergie cinétique est multipliée par :", choices: ["2", "4", "50", "100"], answer: 1, explain: "La vitesse est doublée, donc $E_c$ est multipliée par $2^2 = 4$." },
    { q: "Laquelle de ces sources d'énergie est renouvelable ?", choices: ["la biomasse", "le gaz naturel", "l'uranium", "le charbon"], answer: 0, explain: "La biomasse (bois, déchets végétaux) se reconstitue à l'échelle humaine. Les trois autres ont des stocks limités." },
    { q: "Dans une éolienne, la conversion d'énergie principale est :", choices: ["électrique → cinétique", "thermique → électrique", "cinétique → électrique", "chimique → électrique"], answer: 2, explain: "L'énergie cinétique du vent met les pales en rotation ; l'alternateur la convertit en énergie électrique." },
    { q: "Un skieur descend une piste sans frotter (cas idéal). Pendant la descente :", choices: ["son énergie potentielle augmente", "son énergie mécanique diminue", "son énergie cinétique diminue", "son énergie potentielle se convertit en énergie cinétique"], answer: 3, explain: "L'altitude diminue, donc $E_p$ diminue ; la vitesse augmente, donc $E_c$ augmente. Sans frottement, la somme se conserve." },
    { q: "Dans la formule $E_c = \\dfrac{1}{2} m v^2$, la vitesse doit être exprimée en :", choices: ["km/h", "m/s", "km/s", "m/h"], answer: 1, explain: "Pour obtenir des joules, il faut la masse en kg et la vitesse en m/s." },
    { q: "Une lampe reçoit 100 J d'énergie électrique et fournit 15 J d'énergie lumineuse. L'énergie thermique dissipée vaut :", choices: ["85 J", "115 J", "15 J", "0 J"], answer: 0, explain: "Conservation de l'énergie : $100 = 15 + E_{\\text{thermique}}$, donc 85 J." },
    { q: "Un conducteur roule à 20 m/s. Son temps de réaction est de 1,5 s. Sa distance de réaction est :", choices: ["13,3 m", "21,5 m", "30 m", "300 m"], answer: 2, explain: "$d_R = v \\times t_R = 20 \\times 1{,}5 = 30$ m." },
    { q: "Lors du freinage d'un vélo, l'énergie cinétique :", choices: ["disparaît", "est convertie en énergie thermique", "est convertie en énergie potentielle", "est convertie en énergie chimique"], answer: 1, explain: "L'énergie ne disparaît jamais : les frottements des freins la convertissent en énergie thermique (les patins chauffent)." },
    { q: "Un camion de 10 t et une voiture de 1 t roulent à la même vitesse. L'énergie cinétique du camion est :", choices: ["la même que celle de la voiture", "100 fois plus grande", "10 fois plus petite", "10 fois plus grande"], answer: 3, explain: "À vitesse égale, l'énergie cinétique est proportionnelle à la masse : masse 10 fois plus grande, énergie 10 fois plus grande." }
  ],
  exercises: [
    {
      title: "Calculer une énergie cinétique",
      level: 1,
      statement: `1. Calculer l'énergie cinétique d'une balle de tennis de masse 58 g lancée à 50 m/s.
2. Calculer l'énergie cinétique d'une voiture de masse 1 200 kg roulant à 90 km/h.
3. Un scooter et son pilote (masse totale 160 kg) ont une énergie cinétique de 8 000 J. Calculer leur vitesse en m/s, puis en km/h.`,
      hints: ["Convertis d'abord : 58 g en kg, 90 km/h en m/s.", "Question 3 : isole $v^2$."],
      solution: `**1.** $m = 58$ g $= 0{,}058$ kg.

$E_c = \\dfrac{1}{2} \\times m \\times v^2 = \\dfrac{1}{2} \\times 0{,}058 \\times 50^2 = 0{,}029 \\times 2\\,500 = 72{,}5$ J.

**2.** $v = \\dfrac{90}{3{,}6} = 25$ m/s.

$E_c = \\dfrac{1}{2} \\times 1\\,200 \\times 25^2 = 600 \\times 625 = 375\\,000$ J.

**3.** $E_c = \\dfrac{1}{2} \\times m \\times v^2$ donc $v^2 = \\dfrac{2 \\times E_c}{m} = \\dfrac{2 \\times 8\\,000}{160} = 100$.

$v = \\sqrt{100} = 10$ m/s, soit $10 \\times 3{,}6 = 36$ km/h.`
    },
    {
      title: "Vitesse en ville et distance d'arrêt",
      level: 2,
      brevet: true,
      points: 8,
      statement: `Une commune envisage de faire passer la vitesse maximale dans une rue de 72 km/h à 36 km/h aux abords d'un collège (valeurs choisies pour simplifier les calculs).

**Document 1 — Le véhicule étudié**

Voiture de masse 1 000 kg (conducteur compris). Temps de réaction du conducteur attentif : 1,0 s.

**Document 2 — Distance de freinage sur route sèche (données pour l'exercice)**

| Vitesse (km/h) | 36 | 54 | 72 |
|---|---|---|---|
| Distance de freinage (m) | 6,5 | 14,5 | 26 |

1. Convertir 36 km/h et 72 km/h en m/s.
2. Calculer l'énergie cinétique de la voiture à 36 km/h, puis à 72 km/h.
3. Par combien l'énergie cinétique est-elle multipliée lorsque la vitesse double ? Ce résultat était-il prévisible ?
4. Sous quelle forme l'énergie cinétique est-elle convertie lors du freinage ?
5. Calculer la distance de réaction, puis la distance d'arrêt, à 36 km/h et à 72 km/h.
6. Un enfant surgit sur la chaussée à 25 m devant la voiture. À l'aide des résultats précédents, rédiger un argument en faveur de la limitation à 36 km/h.
7. Citer deux facteurs qui augmentent le temps de réaction d'un conducteur.`,
      hints: ["Distance de réaction : la voiture continue à la même vitesse pendant le temps de réaction.", "Distance d'arrêt = distance de réaction + distance de freinage."],
      solution: `**1.** $\\dfrac{36}{3{,}6} = 10$ m/s et $\\dfrac{72}{3{,}6} = 20$ m/s.

**2.** À 36 km/h : $E_c = \\dfrac{1}{2} \\times m \\times v^2 = \\dfrac{1}{2} \\times 1\\,000 \\times 10^2 = 50\\,000$ J.

À 72 km/h : $E_c = \\dfrac{1}{2} \\times 1\\,000 \\times 20^2 = 200\\,000$ J.

**3.** $\\dfrac{200\\,000}{50\\,000} = 4$ : l'énergie cinétique est multipliée par **4**. C'était prévisible : elle est proportionnelle au carré de la vitesse, et $2^2 = 4$.

**4.** Elle est convertie en **énergie thermique** par les frottements dans les freins.

**5.** $d_R = v \\times t_R$.

- À 36 km/h : $d_R = 10 \\times 1{,}0 = 10$ m ; distance d'arrêt : $10 + 6{,}5 = 16{,}5$ m.
- À 72 km/h : $d_R = 20 \\times 1{,}0 = 20$ m ; distance d'arrêt : $20 + 26 = 46$ m.

**6.** À 36 km/h, la voiture s'arrête en 16,5 m : c'est moins que 25 m, l'enfant n'est pas percuté. À 72 km/h, il faut 46 m pour s'arrêter : la voiture heurte l'enfant, et avec une énergie cinétique encore importante. Réduire la vitesse diminue donc à la fois le risque d'accident et la gravité d'un éventuel choc.

**7.** Par exemple : la fatigue, la consommation d'alcool ou de drogues, certains médicaments, l'usage du téléphone.`
    },
    {
      title: "La centrale hydroélectrique",
      level: 2,
      brevet: true,
      points: 6,
      statement: `**Document 1 — Principe d'une centrale hydroélectrique (texte rédigé pour l'exercice)**

Un barrage retient l'eau d'un lac situé en altitude. Lorsqu'on ouvre les vannes, l'eau descend dans une conduite forcée et acquiert une grande vitesse. En bas, elle fait tourner une turbine reliée à un alternateur, qui produit de l'électricité.

**Document 2 — Bilan pour l'ensemble turbine-alternateur, pendant une seconde (données pour l'exercice)**

- Énergie reçue de l'eau en mouvement : 50 MJ.
- Énergie électrique fournie : 45 MJ.

(1 MJ = 1 mégajoule = $10^{6}$ J.)

1. L'eau d'un barrage est-elle une source d'énergie renouvelable ? Justifier.
2. Quelle forme d'énergie possède l'eau du lac du fait de son altitude ? Quelle forme d'énergie possède-t-elle en arrivant sur la turbine ?
3. Schématiser la chaîne énergétique de l'ensemble turbine-alternateur (on peut la décrire par une phrase avec des flèches).
4. Calculer l'énergie dissipée chaque seconde. Sous quelle forme l'est-elle ?
5. Calculer le rendement de l'ensemble turbine-alternateur.`,
      solution: `**1.** Oui : l'eau du lac est renouvelée en permanence par les pluies et la fonte des neiges (cycle de l'eau). La source se reconstitue à l'échelle humaine.

**2.** En altitude, l'eau possède de l'**énergie potentielle de position**. En descendant, celle-ci est convertie en **énergie cinétique** : c'est sous cette forme qu'elle arrive sur la turbine.

**3.** Énergie cinétique (de l'eau) → [turbine + alternateur] → énergie électrique (utile) + énergie thermique (dissipée).

**4.** D'après la conservation de l'énergie : $E_{\\text{dissipée}} = E_{\\text{reçue}} - E_{\\text{électrique}} = 50 - 45 = 5$ MJ, dissipée sous forme d'**énergie thermique** (frottements, échauffement).

**5.** $\\text{rendement} = \\dfrac{E_{\\text{utile}}}{E_{\\text{reçue}}} = \\dfrac{45}{50} = 0{,}90$, soit **90 %**.`
    },
    {
      title: "Objectif mention : le wagon des montagnes russes",
      level: 3,
      statement: `Un wagon de montagnes russes, de masse 500 kg avec ses passagers, est lâché sans vitesse du sommet d'une descente, à une hauteur $h = 20$ m au-dessus du point le plus bas.

Données : énergie potentielle de position $E_p = m \\times g \\times h$ (en prenant $E_p = 0$ au point le plus bas) ; $g = 9{,}8$ N/kg.

1. Calculer l'énergie potentielle de position et l'énergie mécanique du wagon au sommet.
2. On néglige d'abord les frottements. Quelle est l'énergie cinétique du wagon au point le plus bas ? En déduire sa vitesse en m/s, puis en km/h.
3. Un capteur mesure en réalité une vitesse de 18 m/s au point le plus bas. Calculer l'énergie dissipée pendant la descente et le pourcentage de l'énergie initiale qu'elle représente. Qu'est-elle devenue ?
4. Montrer que, sans frottement, la vitesse en bas s'écrit $v = \\sqrt{2 \\times g \\times h}$. Que peut-on en conclure sur l'influence de la masse du wagon ?
5. Le wagon réel pourra-t-il remonter, sans moteur, jusqu'au sommet d'une bosse haute de 18 m située juste après ? Justifier par un calcul.`,
      hints: ["Sans frottement, l'énergie mécanique se conserve : $E_c$ en bas = $E_p$ en haut.", "Question 5 : compare l'énergie disponible en bas à l'énergie potentielle nécessaire en haut de la bosse."],
      solution: `**1.** $E_p = m \\times g \\times h = 500 \\times 9{,}8 \\times 20 = 98\\,000$ J.

Au sommet, la vitesse est nulle, donc $E_c = 0$ et $E_m = E_c + E_p = 98\\,000$ J.

**2.** Sans frottement, l'énergie mécanique se conserve. Au point le plus bas, $E_p = 0$, donc $E_c = 98\\,000$ J.

$E_c = \\dfrac{1}{2} \\times m \\times v^2$ donc $v^2 = \\dfrac{2 \\times E_c}{m} = \\dfrac{2 \\times 98\\,000}{500} = 392$.

$v = \\sqrt{392} \\approx 19{,}8$ m/s, soit $19{,}8 \\times 3{,}6 \\approx 71$ km/h.

**3.** Énergie cinétique réelle : $E_c = \\dfrac{1}{2} \\times 500 \\times 18^2 = 250 \\times 324 = 81\\,000$ J.

Énergie dissipée : $98\\,000 - 81\\,000 = 17\\,000$ J, soit $\\dfrac{17\\,000}{98\\,000} \\approx 0{,}17$, environ **17 %** de l'énergie initiale. Elle a été convertie en **énergie thermique** par les frottements (rails, air).

**4.** Sans frottement : $\\dfrac{1}{2} \\times m \\times v^2 = m \\times g \\times h$. En divisant les deux membres par $m$ : $\\dfrac{1}{2} v^2 = g \\times h$, donc $v^2 = 2 \\times g \\times h$ et

$$v = \\sqrt{2 \\times g \\times h}$$

La masse n'apparaît plus : sans frottement, la vitesse en bas **ne dépend pas de la masse** du wagon, seulement de la hauteur de chute. Vérification : $\\sqrt{2 \\times 9{,}8 \\times 20} = \\sqrt{392} \\approx 19{,}8$ m/s.

**5.** Pour atteindre le sommet d'une bosse de 18 m, il faut une énergie potentielle $E_p = 500 \\times 9{,}8 \\times 18 = 88\\,200$ J.

Or le wagon ne dispose en bas que de 81 000 J, et il perdra encore de l'énergie par frottement pendant la montée. Comme $81\\,000 < 88\\,200$, il **ne peut pas** atteindre le sommet de la bosse : il s'arrêtera avant et repartira en arrière.`
    }
  ]
});
