OB.add({
  id: "pc-univers",
  subject: "physique",
  theme: "Organisation et transformations de la matière",
  title: "Organisation de la matière dans l'Univers",
  order: 5,
  weight: 1,
  summary: `
## L'essentiel

De l'atome aux galaxies, la matière est organisée en structures de tailles très différentes, séparées par beaucoup de vide. Pour décrire l'Univers, on utilise les **puissances de dix** et une unité de distance adaptée : l'**année-lumière**.

## Du système solaire à l'Univers

- Le **système solaire** est formé d'une étoile, le **Soleil**, autour de laquelle tournent huit **planètes** et de nombreux petits corps (planètes naines, astéroïdes, comètes). Il s'est formé il y a environ 4,6 milliards d'années.
- Dans l'ordre à partir du Soleil : **Mercure, Vénus, la Terre, Mars** (planètes rocheuses, ou telluriques), puis **Jupiter, Saturne, Uranus, Neptune** (planètes géantes gazeuses).
- Une **étoile** produit sa propre lumière ; une planète ou un satellite (comme la Lune) ne fait que **diffuser** la lumière reçue de son étoile.
- Le Soleil est l'une des centaines de milliards d'étoiles de notre **galaxie**, la **Voie lactée**. L'Univers observable contient des centaines de milliards de galaxies.
- L'Univers est en expansion depuis environ **13,8 milliards d'années** (modèle du Big Bang).

> Emboîtement à retenir : Terre → système solaire → Voie lactée (galaxie) → Univers.

## Ordres de grandeur des distances

| Distance | Valeur | Durée du trajet de la lumière |
|---|---|---|
| Terre – Lune | 384 000 km ≈ $3{,}8 \\times 10^{5}$ km | environ 1,3 s |
| Terre – Soleil | 150 millions de km = $1{,}5 \\times 10^{8}$ km | environ 8 min 20 s |
| Soleil – Neptune | environ $4{,}5 \\times 10^{9}$ km | environ 4 h |
| Soleil – Proxima du Centaure (étoile la plus proche) | environ $4 \\times 10^{13}$ km | 4,2 ans |
| Diamètre de la Voie lactée | environ $10^{18}$ km | environ 100 000 ans |

L'Univers, comme l'atome, a une **structure lacunaire** : il est essentiellement constitué de vide.

## L'année-lumière

> La lumière se propage dans le vide à la vitesse $c \\approx 300\\,000$ km/s $= 3{,}00 \\times 10^{8}$ m/s.

> L'**année-lumière** (a.l.) est la **distance** parcourue par la lumière dans le vide en une année : 1 a.l. ≈ $9{,}5 \\times 10^{12}$ km, soit environ $10^{13}$ km.

Calcul : $d = v \\times t$ avec $t = 365{,}25 \\times 24 \\times 3\\,600 \\approx 3{,}16 \\times 10^{7}$ s, d'où $d = 300\\,000 \\times 3{,}16 \\times 10^{7} \\approx 9{,}5 \\times 10^{12}$ km.

**Voir loin, c'est voir dans le passé.** La lumière d'une étoile située à 4,2 a.l. met 4,2 ans à nous parvenir : nous voyons l'étoile telle qu'elle était il y a 4,2 ans.

## L'origine des éléments chimiques

La matière de l'Univers est faite des mêmes éléments chimiques partout. Les plus abondants sont l'**hydrogène** et l'**hélium**, formés peu après le Big Bang. Les autres éléments (carbone, oxygène, fer…) ont été fabriqués **dans les étoiles**, par des réactions nucléaires, puis dispersés dans l'espace à la mort de ces étoiles. Les atomes qui constituent la Terre et les êtres vivants proviennent donc d'anciennes étoiles.

## Méthode : calculer une durée ou une distance

1. Écrire la relation : $v = \\dfrac{d}{t}$, donc $t = \\dfrac{d}{v}$ et $d = v \\times t$.
2. Vérifier la cohérence des unités (km avec km/s, m avec m/s).
3. Calculer avec les puissances de dix, puis convertir le résultat (secondes en minutes, par exemple).

Exemple : la lumière du Soleil nous parvient en $t = \\dfrac{1{,}5 \\times 10^{8}}{3{,}00 \\times 10^{5}} = 500$ s, soit 8 min 20 s.

## Pièges classiques

- Croire que l'année-lumière est une durée : c'est une **distance**.
- Confondre étoile (source primaire de lumière) et planète (objet diffusant).
- Confondre système solaire et galaxie : la galaxie contient des centaines de milliards d'étoiles.
- Mélanger km/s et m/s dans un calcul : $3{,}00 \\times 10^{5}$ km/s $= 3{,}00 \\times 10^{8}$ m/s.
`,
  cards: [
    { q: "Cite les huit planètes du système solaire dans l'ordre à partir du Soleil.", a: "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune." },
    { q: "Quelle différence entre une étoile et une planète ?", a: "Une étoile produit sa propre lumière ; une planète diffuse la lumière qu'elle reçoit de son étoile." },
    { q: "Qu'est-ce qu'une galaxie ? Quel est le nom de la nôtre ?", a: "Un immense ensemble d'étoiles (des centaines de milliards), de gaz et de poussières. La nôtre est la Voie lactée." },
    { q: "Définis l'année-lumière.", a: "C'est la **distance** parcourue par la lumière dans le vide en une année, soit environ $9{,}5 \\times 10^{12}$ km." },
    { q: "Quelle est la vitesse de la lumière dans le vide ?", a: "Environ 300 000 km/s, soit $3{,}00 \\times 10^{8}$ m/s." },
    { q: "Quelle est la distance Terre – Soleil ?", a: "Environ 150 millions de kilomètres ($1{,}5 \\times 10^{8}$ km)." },
    { q: "Combien de temps la lumière du Soleil met-elle pour atteindre la Terre ?", a: "Environ 500 s, soit 8 min 20 s." },
    { q: "Quelle est la distance Terre – Lune ?", a: "Environ 384 000 km ; la lumière la parcourt en un peu plus d'une seconde." },
    { q: "Quel est l'âge de l'Univers ? Celui du système solaire ?", a: "Univers : environ 13,8 milliards d'années. Système solaire : environ 4,6 milliards d'années." },
    { q: "Pourquoi dit-on que « voir loin, c'est voir dans le passé » ?", a: "La lumière met du temps à nous parvenir : on voit un astre tel qu'il était quand la lumière l'a quitté." },
    { q: "Quels sont les deux éléments chimiques les plus abondants dans l'Univers ?", a: "L'hydrogène et l'hélium, formés peu après le Big Bang." },
    { q: "Où ont été formés les éléments comme le carbone, l'oxygène ou le fer ?", a: "Dans les étoiles, par des réactions nucléaires, avant d'être dispersés dans l'espace." },
    { q: "Quelles planètes sont rocheuses (telluriques) ? Lesquelles sont des géantes gazeuses ?", a: "Rocheuses : Mercure, Vénus, Terre, Mars. Géantes gazeuses : Jupiter, Saturne, Uranus, Neptune." }
  ],
  qcm: [
    { q: "L'année-lumière est une unité de :", choices: ["durée", "vitesse", "distance", "luminosité"], answer: 2, explain: "C'est la distance parcourue par la lumière dans le vide en un an, malgré le mot « année »." },
    { q: "Quelle est la plus grande de ces structures ?", choices: ["le système solaire", "la Voie lactée", "le Soleil", "l'orbite de Neptune"], answer: 1, explain: "La Voie lactée est une galaxie : elle contient des centaines de milliards d'étoiles, dont le Soleil et tout le système solaire." },
    { q: "Une étoile est située à 25 années-lumière. La lumière que nous recevons d'elle aujourd'hui est partie :", choices: ["il y a 25 ans", "il y a 25 secondes", "il y a 25 millions d'années", "à l'instant"], answer: 0, explain: "Par définition de l'année-lumière, la lumière met 25 ans à parcourir 25 a.l." },
    { q: "La lumière met environ 500 s pour venir du Soleil. La distance Terre – Soleil vaut donc environ :", choices: ["600 km", "150 000 km", "1,5 milliard de km", "150 millions de km"], answer: 3, explain: "$d = v \\times t = 300\\,000 \\times 500 = 150\\,000\\,000$ km." },
    { q: "Laquelle de ces planètes est une géante gazeuse ?", choices: ["Mars", "Vénus", "Saturne", "Mercure"], answer: 2, explain: "Les géantes gazeuses sont Jupiter, Saturne, Uranus et Neptune. Mars, Vénus et Mercure sont rocheuses." },
    { q: "La Lune est visible depuis la Terre parce que :", choices: ["elle produit sa propre lumière", "elle diffuse la lumière du Soleil", "elle réfléchit la lumière de la Terre uniquement", "elle est une petite étoile"], answer: 1, explain: "La Lune est un objet diffusant : elle renvoie une partie de la lumière qu'elle reçoit du Soleil." },
    { q: "Une année-lumière vaut environ :", choices: ["$9{,}5 \\times 10^{12}$ km", "$3{,}0 \\times 10^{5}$ km", "$1{,}5 \\times 10^{8}$ km", "$9{,}5 \\times 10^{6}$ km"], answer: 0, explain: "$300\\,000 \\text{ km/s} \\times 3{,}16 \\times 10^{7} \\text{ s} \\approx 9{,}5 \\times 10^{12}$ km." },
    { q: "Les atomes de fer présents sur Terre ont été formés :", choices: ["au moment du Big Bang", "par les volcans", "dans le Soleil", "dans des étoiles plus anciennes que le Soleil"], answer: 3, explain: "Les éléments autres que l'hydrogène et l'hélium ont été fabriqués dans des étoiles qui ont disparu avant la formation du système solaire." },
    { q: "Quel est l'ordre correct, du plus petit au plus grand ?", choices: ["galaxie, étoile, planète, Univers", "planète, galaxie, étoile, Univers", "planète, étoile, galaxie, Univers", "étoile, planète, Univers, galaxie"], answer: 2, explain: "Une planète tourne autour d'une étoile, une galaxie regroupe des milliards d'étoiles, et l'Univers contient toutes les galaxies." }
  ],
  exercises: [
    {
      title: "Convertir des années-lumière en kilomètres",
      level: 1,
      statement: `Donnée : 1 a.l. = $9{,}46 \\times 10^{12}$ km.

1. L'étoile Proxima du Centaure est située à 4,2 a.l. du Soleil. Exprimer cette distance en kilomètres.
2. Combien de temps sa lumière met-elle à nous parvenir ?
3. Une étoile est située à $8{,}1 \\times 10^{13}$ km. Exprimer cette distance en années-lumière.`,
      solution: `**1.** $d = 4{,}2 \\times 9{,}46 \\times 10^{12} \\approx 39{,}7 \\times 10^{12}$ km, soit environ $4{,}0 \\times 10^{13}$ km.

**2.** Par définition de l'année-lumière, la lumière met **4,2 ans**.

**3.** $\\dfrac{8{,}1 \\times 10^{13}}{9{,}46 \\times 10^{12}} \\approx 8{,}6$. L'étoile est située à environ 8,6 a.l.`
    },
    {
      title: "Piloter un robot sur Mars",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Des robots mobiles explorent la surface de Mars. Ils communiquent avec la Terre par des signaux radio, qui se propagent dans le vide à la même vitesse que la lumière.

**Document 1 — Données**

- Vitesse de la lumière dans le vide : $c = 3{,}00 \\times 10^{5}$ km/s.
- La distance entre la Terre et Mars varie au cours du temps. Dans cet exercice, on prendra une distance minimale de 78 millions de km et une distance maximale de 378 millions de km.

**Document 2 — Le système solaire**

Mars est la quatrième planète à partir du Soleil. Comme la Terre, c'est une planète rocheuse.

1. Citer les trois planètes plus proches du Soleil que Mars, dans l'ordre.
2. Mars est-elle une source primaire de lumière ? Expliquer pourquoi on peut la voir dans le ciel.
3. Écrire la distance minimale Terre – Mars en notation scientifique, en km.
4. Calculer la durée mise par un signal radio pour aller de la Terre à Mars lorsque la distance est minimale. Donner le résultat en secondes, puis en minutes et secondes.
5. Calculer cette durée lorsque la distance est maximale. Donner le résultat en minutes.
6. Expliquer pourquoi on ne peut pas piloter le robot « en direct » depuis la Terre, comme une voiture télécommandée.`,
      hints: ["$t = \\dfrac{d}{v}$, avec $d$ en km et $v$ en km/s.", "Question 6 : pense à l'aller-retour (image envoyée par le robot, puis ordre envoyé par la Terre)."],
      solution: `**1.** Mercure, Vénus et la Terre.

**2.** Non : Mars est une planète, elle ne produit pas de lumière. On la voit parce qu'elle **diffuse** une partie de la lumière qu'elle reçoit du Soleil.

**3.** $78$ millions de km $= 78 \\times 10^{6}$ km $= 7{,}8 \\times 10^{7}$ km.

**4.** $v = \\dfrac{d}{t}$ donc $t = \\dfrac{d}{v}$.

$$t = \\dfrac{7{,}8 \\times 10^{7}}{3{,}00 \\times 10^{5}} = 260 \\text{ s}$$

$260 = 4 \\times 60 + 20$ : le signal met **4 min 20 s**.

**5.** $t = \\dfrac{3{,}78 \\times 10^{8}}{3{,}00 \\times 10^{5}} = 1\\,260$ s, soit $\\dfrac{1\\,260}{60} = 21$ min.

**6.** Les images envoyées par le robot arrivent sur Terre avec un retard de 4 à 21 minutes, et l'ordre envoyé en réponse met encore autant de temps pour atteindre Mars. Entre le moment où le robot « voit » un obstacle et celui où il reçoit l'ordre de l'éviter, il s'écoule donc entre environ 9 et 42 minutes : le pilotage en direct est impossible. Les déplacements doivent être programmés à l'avance et le robot doit être en partie autonome.`
    },
    {
      title: "Le système solaire à l'échelle",
      level: 2,
      statement: `Pour une exposition, on veut réaliser une maquette du système solaire à l'échelle $\\dfrac{1}{10^{10}}$ : toutes les longueurs réelles sont divisées par $10^{10}$ (dix milliards).

| Objet | Dimension réelle |
|---|---|
| Diamètre du Soleil | $1{,}4 \\times 10^{6}$ km |
| Diamètre de la Terre | $1{,}3 \\times 10^{4}$ km |
| Distance Terre – Soleil | $1{,}5 \\times 10^{8}$ km |
| Distance Soleil – Neptune | $4{,}5 \\times 10^{9}$ km |

1. Calculer le diamètre du Soleil sur la maquette, en centimètres.
2. Calculer le diamètre de la Terre sur la maquette, en millimètres.
3. À quelle distance du Soleil faut-il placer la Terre ? Neptune ?
4. Que met en évidence cette maquette ?`,
      hints: ["1 km = $10^{3}$ m = $10^{5}$ cm = $10^{6}$ mm."],
      solution: `**1.** $\\dfrac{1{,}4 \\times 10^{6}}{10^{10}} = 1{,}4 \\times 10^{-4}$ km $= 1{,}4 \\times 10^{-4} \\times 10^{5}$ cm $= 14$ cm. Le Soleil est une boule de 14 cm de diamètre.

**2.** $\\dfrac{1{,}3 \\times 10^{4}}{10^{10}} = 1{,}3 \\times 10^{-6}$ km $= 1{,}3 \\times 10^{-6} \\times 10^{6}$ mm $= 1{,}3$ mm. La Terre est une tête d'épingle.

**3.** Terre : $\\dfrac{1{,}5 \\times 10^{8}}{10^{10}} = 1{,}5 \\times 10^{-2}$ km $= 15$ m.

Neptune : $\\dfrac{4{,}5 \\times 10^{9}}{10^{10}} = 0{,}45$ km $= 450$ m.

**4.** Les astres sont minuscules par rapport aux distances qui les séparent : le système solaire est essentiellement constitué de **vide**. On retrouve une structure lacunaire, comme pour l'atome.`
    },
    {
      title: "Objectif mention : rejoindre l'étoile la plus proche",
      level: 3,
      statement: `La sonde Voyager 1, lancée en 1977, s'éloigne du Soleil à une vitesse d'environ 17 km/s. C'est l'un des objets les plus rapides jamais envoyés hors du système solaire.

Données :
- vitesse de la lumière dans le vide : $c = 3{,}00 \\times 10^{5}$ km/s ;
- distance de Proxima du Centaure : 4,2 a.l. ;
- une année dure environ $3{,}16 \\times 10^{7}$ s.

1. Retrouver par le calcul la valeur d'une année-lumière en kilomètres.
2. Calculer la distance de Proxima du Centaure en kilomètres.
3. Combien de temps faudrait-il à une sonde voyageant à 17 km/s pour parcourir cette distance ? Donner le résultat en années.
4. Sans refaire tout le calcul, retrouver ce résultat en comparant la vitesse de la sonde à celle de la lumière.
5. Commenter le résultat : un voyage vers une autre étoile est-il envisageable avec les techniques actuelles ?`,
      hints: ["Question 4 : si la sonde va $k$ fois moins vite que la lumière, elle met $k$ fois plus de temps."],
      solution: `**1.** $d = c \\times t = 3{,}00 \\times 10^{5} \\times 3{,}16 \\times 10^{7} = 9{,}48 \\times 10^{12}$ km. Une année-lumière vaut environ $9{,}5 \\times 10^{12}$ km.

**2.** $D = 4{,}2 \\times 9{,}48 \\times 10^{12} \\approx 3{,}98 \\times 10^{13}$ km.

**3.** $t = \\dfrac{D}{v} = \\dfrac{3{,}98 \\times 10^{13}}{17} \\approx 2{,}34 \\times 10^{12}$ s.

En années : $\\dfrac{2{,}34 \\times 10^{12}}{3{,}16 \\times 10^{7}} \\approx 7{,}4 \\times 10^{4}$ ans, soit environ **74 000 ans**.

**4.** $\\dfrac{c}{v} = \\dfrac{3{,}00 \\times 10^{5}}{17} \\approx 17\\,600$ : la sonde va environ 17 600 fois moins vite que la lumière. La lumière met 4,2 ans ; la sonde mettrait donc $4{,}2 \\times 17\\,600 \\approx 74\\,000$ ans. On retrouve le même résultat.

**5.** 74 000 ans représentent des milliers de générations humaines, et bien plus que toute l'histoire écrite (quelques milliers d'années). Avec les vitesses atteintes aujourd'hui, un voyage vers l'étoile la plus proche est hors de portée : les distances entre les étoiles sont immenses par rapport à celles du système solaire.`
    }
  ]
});
