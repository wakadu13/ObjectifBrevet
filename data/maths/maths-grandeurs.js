OB.add({
  id: "maths-grandeurs",
  subject: "maths",
  theme: "Grandeurs et mesures",
  title: "Grandeurs, conversions, aires et volumes",
  order: 12,
  weight: 3,
  summary: `
## L'essentiel

Presque tous les sujets de brevet contiennent un calcul d'aire ou de volume, une conversion ou une vitesse. Les formules doivent être sues **par cœur**, et chaque résultat doit être donné avec son **unité**.

## Conversions

- **Longueurs** : chaque unité vaut 10 fois la suivante ($1$ m $= 100$ cm).
- **Aires** : chaque unité vaut **100** fois la suivante ($1$ m² $= 10\\,000$ cm² ; $1$ ha $= 10\\,000$ m²).
- **Volumes** : chaque unité vaut **1 000** fois la suivante ($1$ m³ $= 1\\,000$ dm³).

> $1$ L $= 1$ dm³ $\\qquad 1$ m³ $= 1\\,000$ L $\\qquad 1$ mL $= 1$ cm³

**Durées** : $1$ h $= 60$ min $= 3\\,600$ s. Attention, $1{,}5$ h $= 1$ h $30$ min (et non 1 h 50). Pour convertir des minutes en heures, on divise par 60 : $24$ min $= 0{,}4$ h.

## Aires

| Figure | Aire |
|---|---|
| Rectangle | $L \\times l$ |
| Carré | $c^2$ |
| Triangle | $\\dfrac{b \\times h}{2}$ |
| Parallélogramme | $b \\times h$ |
| Disque de rayon $r$ | $\\pi r^2$ |

Le périmètre d'un cercle de rayon $r$ est $2\\pi r$. Ne pas confondre avec l'aire du disque.

## Volumes

| Solide | Volume |
|---|---|
| Pavé droit | $L \\times l \\times h$ |
| Cube | $c^3$ |
| Prisme droit, cylindre | $\\text{aire de la base} \\times h$ (cylindre : $\\pi r^2 h$) |
| Pyramide, cône | $\\dfrac{\\text{aire de la base} \\times h}{3}$ (cône : $\\dfrac{\\pi r^2 h}{3}$) |
| Boule de rayon $r$ | $\\dfrac{4}{3}\\pi r^3$ |

> « Pointu » (pyramide, cône) : on divise par **3**. « Droit » (prisme, cylindre) : base × hauteur.

## Grandeurs composées

| Grandeur | Formule | Unités usuelles |
|---|---|---|
| Vitesse moyenne | $v = \\dfrac{d}{t}$ | km/h, m/s |
| Débit | $D = \\dfrac{V}{t}$ | L/min, m³/h |
| Masse volumique | $\\rho = \\dfrac{m}{V}$ | kg/m³, g/cm³ |

De $v = \\dfrac{d}{t}$ on tire $d = v \\times t$ et $t = \\dfrac{d}{v}$.

> Pour passer des m/s aux km/h, on **multiplie par 3,6** ; des km/h aux m/s, on **divise par 3,6**.

Exemple : $90$ km/h $= 90 \\div 3{,}6 = 25$ m/s.

Avant tout calcul, les unités doivent être **cohérentes** : une vitesse en km/h demande une distance en km et une durée en heures décimales.

## Agrandissement et réduction

Quand on multiplie toutes les longueurs d'une figure ou d'un solide par un nombre $k$ ($k > 1$ : agrandissement ; $0 < k < 1$ : réduction) :

> les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$. Les angles sont conservés.

Exemple : une maquette à l'échelle $\\dfrac{1}{10}$ a une aire 100 fois plus petite et un volume 1 000 fois plus petit que l'objet réel.

## Rédaction attendue au brevet

On écrit la formule littérale, on remplace, on donne la **valeur exacte** (avec $\\pi$) puis la **valeur approchée** demandée, avec l'unité :

$V = \\pi r^2 h = \\pi \\times 3^2 \\times 10 = 90\\pi \\approx 283$ cm³.

## Pièges classiques

- Utiliser le **diamètre** à la place du rayon.
- Oublier le « divisé par 3 » pour un cône ou une pyramide.
- Convertir une aire ou un volume comme une longueur ($1$ m² n'est pas $100$ cm²).
- Calculer une vitesse moyenne en faisant la moyenne de deux vitesses : il faut diviser la **distance totale** par la **durée totale**.
- Arrondir trop tôt : on garde les valeurs exactes jusqu'au dernier calcul.
`,
  cards: [
    { q: "Aire d'un disque de rayon $r$ ?", a: "$\\pi r^2$" },
    { q: "Périmètre d'un cercle de rayon $r$ ?", a: "$2\\pi r$ (ou $\\pi \\times d$ avec le diamètre)." },
    { q: "Aire d'un triangle ?", a: "$\\dfrac{\\text{base} \\times \\text{hauteur}}{2}$, la hauteur étant relative à la base choisie." },
    { q: "Volume d'un cylindre de rayon $r$ et de hauteur $h$ ?", a: "$\\pi r^2 h$ (aire de la base × hauteur)." },
    { q: "Volume d'une pyramide ou d'un cône ?", a: "$\\dfrac{\\text{aire de la base} \\times \\text{hauteur}}{3}$. Pour le cône : $\\dfrac{\\pi r^2 h}{3}$." },
    { q: "Volume d'une boule de rayon $r$ ?", a: "$\\dfrac{4}{3}\\pi r^3$" },
    { q: "Volume d'un prisme droit ?", a: "Aire de la base × hauteur." },
    { q: "À combien de litres correspond 1 dm³ ? 1 m³ ?", a: "$1$ dm³ $= 1$ L et $1$ m³ $= 1\\,000$ L. (Et $1$ cm³ $= 1$ mL.)" },
    { q: "Combien de cm² dans 1 m² ? Combien de cm³ dans 1 m³ ?", a: "$1$ m² $= 10\\,000$ cm² et $1$ m³ $= 1\\,000\\,000$ cm³." },
    { q: "Formule de la vitesse moyenne, et les deux formules qu'on en déduit ?", a: "$v = \\dfrac{d}{t}$, donc $d = v \\times t$ et $t = \\dfrac{d}{v}$." },
    { q: "Comment convertir des m/s en km/h, et inversement ?", a: "m/s → km/h : on multiplie par 3,6. km/h → m/s : on divise par 3,6." },
    { q: "Formule de la masse volumique ?", a: "$\\rho = \\dfrac{m}{V}$ (en kg/m³ ou g/cm³), donc $m = \\rho \\times V$." },
    { q: "Dans un agrandissement de rapport $k$, par combien sont multipliés les longueurs, les aires, les volumes ?", a: "Longueurs : $k$. Aires : $k^2$. Volumes : $k^3$. Les angles sont conservés." },
    { q: "Convertir 2 h 45 min en heures décimales.", a: "$45 \\div 60 = 0{,}75$, donc 2 h 45 min $= 2{,}75$ h." }
  ],
  qcm: [
    { q: "$3{,}2$ m² est égal à :", choices: ["$320$ cm²", "$3\\,200$ cm²", "$32\\,000$ cm²", "$0{,}032$ cm²"], answer: 2, explain: "$1$ m² $= 10\\,000$ cm², donc $3{,}2 \\times 10\\,000 = 32\\,000$ cm²." },
    { q: "Une vitesse de $54$ km/h correspond à :", choices: ["$15$ m/s", "$194{,}4$ m/s", "$5{,}4$ m/s", "$900$ m/s"], answer: 0, explain: "$54 \\div 3{,}6 = 15$ m/s (ou $54\\,000$ m en $3\\,600$ s)." },
    { q: "Le volume d'un cône de rayon 3 cm et de hauteur 4 cm est :", choices: ["$36\\pi$ cm³", "$12\\pi$ cm³", "$4\\pi$ cm³", "$16\\pi$ cm³"], answer: 1, explain: "$\\dfrac{\\pi \\times 3^2 \\times 4}{3} = \\dfrac{36\\pi}{3} = 12\\pi$ cm³." },
    { q: "On multiplie par 3 toutes les longueurs d'un solide. Son volume est multiplié par :", choices: ["3", "6", "9", "27"], answer: 3, explain: "Les volumes sont multipliés par $k^3 = 3^3 = 27$." },
    { q: "Un robinet a un débit de 12 L/min. Pour remplir une cuve de 0,3 m³, il faut :", choices: ["25 min", "2,5 min", "36 min", "40 min"], answer: 0, explain: "$0{,}3$ m³ $= 300$ L et $300 \\div 12 = 25$ min." },
    { q: "Le volume exact d'une boule de rayon 3 cm est :", choices: ["$12\\pi$ cm³", "$9\\pi$ cm³", "$36\\pi$ cm³", "$108\\pi$ cm³"], answer: 2, explain: "$\\dfrac{4}{3} \\times \\pi \\times 3^3 = \\dfrac{4}{3} \\times 27\\pi = 36\\pi$ cm³." },
    { q: "Une voiture parcourt 126 km en 1 h 45 min. Sa vitesse moyenne est :", choices: ["$86{,}9$ km/h", "$72$ km/h", "$220{,}5$ km/h", "$84$ km/h"], answer: 1, explain: "1 h 45 min $= 1{,}75$ h (et non 1,45 h) : $126 \\div 1{,}75 = 72$ km/h." },
    { q: "Une photo est agrandie : ses dimensions sont multipliées par 1,5. Son aire est multipliée par :", choices: ["1,5", "3", "3,375", "2,25"], answer: 3, explain: "Les aires sont multipliées par $k^2 = 1{,}5^2 = 2{,}25$." },
    { q: "Un objet de 60 cm³ a une masse de 162 g. Sa masse volumique est :", choices: ["$9{,}72$ g/cm³", "$0{,}37$ g/cm³", "$2{,}7$ g/cm³", "$102$ g/cm³"], answer: 2, explain: "$\\rho = \\dfrac{m}{V} = \\dfrac{162}{60} = 2{,}7$ g/cm³." },
    { q: "Un disque a pour diamètre 10 cm. Son aire est :", choices: ["$25\\pi$ cm²", "$100\\pi$ cm²", "$10\\pi$ cm²", "$20\\pi$ cm²"], answer: 0, explain: "Le rayon est $5$ cm : $\\pi \\times 5^2 = 25\\pi$ cm². Utiliser le diamètre donnerait $100\\pi$, ce qui est faux." }
  ],
  exercises: [
    {
      title: "Conversions en série",
      level: 1,
      statement: `Convertir :

1. $2{,}5$ m² en cm² ;
2. $3\\,500$ cm³ en litres ;
3. $72$ km/h en m/s ;
4. 1 h 24 min en heures décimales ;
5. $0{,}8$ m³ en litres.`,
      solution: `**1.** $1$ m² $= 10\\,000$ cm², donc $2{,}5$ m² $= 25\\,000$ cm².

**2.** $1\\,000$ cm³ $= 1$ dm³ $= 1$ L, donc $3\\,500$ cm³ $= 3{,}5$ L.

**3.** $72 \\div 3{,}6 = 20$, donc $72$ km/h $= 20$ m/s.

**4.** $24 \\div 60 = 0{,}4$, donc 1 h 24 min $= 1{,}4$ h.

**5.** $1$ m³ $= 1\\,000$ L, donc $0{,}8$ m³ $= 800$ L.`
    },
    {
      title: "Le silo à grains",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Un silo à grains est formé d'un cylindre de rayon 2 m et de hauteur 6 m, surmonté d'un cône de même rayon et de hauteur 1,5 m.

1. Montrer que le volume exact du silo est $26\\pi$ m³, puis en donner une valeur approchée au centième.
2. La masse volumique du blé stocké est de 780 kg/m³. Calculer la masse de blé contenue dans le silo plein. Donner le résultat en tonnes, arrondi au dixième.
3. Un camion peut transporter au maximum 25 tonnes de blé. Combien de trajets faut-il prévoir pour vider le silo ?
4. La vidange se fait avec un débit de 40 m³/h. Combien de temps dure-t-elle ? Donner le résultat en heures et minutes, arrondi à la minute.`,
      hints: ["Volume du silo = volume du cylindre + volume du cône.", "Question 4 : temps = volume ÷ débit, puis convertis la partie décimale des heures en minutes."],
      solution: `**1.** Volume du cylindre : $V_1 = \\pi r^2 h = \\pi \\times 2^2 \\times 6 = 24\\pi$ m³.

Volume du cône : $V_2 = \\dfrac{\\pi r^2 h}{3} = \\dfrac{\\pi \\times 2^2 \\times 1{,}5}{3} = \\dfrac{6\\pi}{3} = 2\\pi$ m³.

Volume du silo : $V = 24\\pi + 2\\pi = 26\\pi$ m³, soit $V \\approx 81{,}68$ m³.

**2.** $m = \\rho \\times V = 780 \\times 26\\pi = 20\\,280\\pi \\approx 63\\,711$ kg, soit environ **63,7 t**.

**3.** $63{,}7 \\div 25 \\approx 2{,}55$. Deux trajets ne suffisent pas : il faut prévoir **3 trajets**.

**4.** $t = \\dfrac{V}{D} = \\dfrac{26\\pi}{40} \\approx 2{,}042$ h.

$0{,}042 \\times 60 \\approx 2{,}5$ min. La vidange dure environ **2 h 03 min**.`
    },
    {
      title: "La sortie à vélo",
      level: 2,
      brevet: true,
      points: 5,
      statement: `Inès fait un aller-retour à vélo entre son village et un lac situé à 45 km.

- À l'aller, elle met 1 h 30 min.
- Au retour, fatiguée, elle roule à la vitesse moyenne de 20 km/h.

1. Calculer sa vitesse moyenne à l'aller, en km/h puis en m/s (arrondir au dixième).
2. Calculer la durée du retour, en heures et minutes.
3. Inès affirme : « Sur l'ensemble du trajet, ma vitesse moyenne est de 25 km/h. » A-t-elle raison ?`,
      hints: ["Question 3 : vitesse moyenne = distance totale ÷ durée totale."],
      solution: `**1.** 1 h 30 min $= 1{,}5$ h. $v = \\dfrac{d}{t} = \\dfrac{45}{1{,}5} = 30$ km/h.

En m/s : $30 \\div 3{,}6 \\approx 8{,}3$ m/s.

**2.** $t = \\dfrac{d}{v} = \\dfrac{45}{20} = 2{,}25$ h. Or $0{,}25 \\times 60 = 15$ min : le retour dure **2 h 15 min**.

**3.** Distance totale : $45 + 45 = 90$ km. Durée totale : $1{,}5 + 2{,}25 = 3{,}75$ h.

$$v = \\dfrac{90}{3{,}75} = 24 \\text{ km/h}$$

**Inès a tort** : sa vitesse moyenne est de 24 km/h. On ne peut pas faire la moyenne des deux vitesses ($\\dfrac{30 + 20}{2} = 25$), car elle a roulé plus longtemps à 20 km/h qu'à 30 km/h.`
    },
    {
      title: "Le parterre de fleurs",
      level: 2,
      statement: `Un parterre a la forme d'un rectangle de 8 m sur 5 m dont on a retiré, à l'intérieur, un bassin circulaire de 3 m de diamètre.

1. Calculer l'aire de la partie plantée, arrondie au dixième de m².
2. On recouvre la partie plantée d'une couche de paillis de 6 cm d'épaisseur. Quel volume de paillis faut-il, en litres (arrondir à la dizaine) ?
3. Le paillis est vendu par sacs de 50 L. Combien de sacs faut-il acheter ?`,
      hints: ["Attention : 3 m est le diamètre du bassin.", "Convertis 6 cm en mètres avant de calculer le volume."],
      solution: `**1.** Aire du rectangle : $8 \\times 5 = 40$ m².

Le bassin a pour rayon $1{,}5$ m : son aire est $\\pi \\times 1{,}5^2 = 2{,}25\\pi \\approx 7{,}07$ m².

Aire plantée : $40 - 2{,}25\\pi \\approx 32{,}9$ m².

**2.** $6$ cm $= 0{,}06$ m. Le paillis forme un prisme droit dont la base est la partie plantée :

$$V = (40 - 2{,}25\\pi) \\times 0{,}06 \\approx 1{,}976 \\text{ m³}$$

Comme $1$ m³ $= 1\\,000$ L, il faut environ $1\\,976$ L, soit **environ 1 980 L**.

**3.** $1\\,976 \\div 50 \\approx 39{,}5$ : il faut acheter **40 sacs**.`
    },
    {
      title: "Objectif mention : le verre conique à moitié plein",
      level: 3,
      statement: `Un verre a la forme d'un cône de hauteur 12 cm et de rayon 5 cm, pointe en bas.

1. Calculer le volume du verre, en valeur exacte puis arrondi au cm³.
2. On verse du liquide jusqu'à **mi-hauteur** (6 cm). Le liquide forme un cône qui est une réduction du verre.
   - Quel est le rapport de réduction ?
   - Quelle fraction du volume du verre le liquide occupe-t-il ? En déduire son volume, arrondi au cm³.
3. Le verre est-il « à moitié plein » ? À l'aide de la calculatrice et par essais successifs, déterminer à 0,1 cm près la hauteur de liquide pour laquelle le verre est rempli à la moitié de son volume.`,
      hints: ["Dans une réduction de rapport $k$, les volumes sont multipliés par $k^3$.", "Question 3 : on cherche $k$ tel que $k^3 = 0{,}5$. Essaie $0{,}7$, $0{,}8$, puis affine."],
      solution: `**1.** $V = \\dfrac{\\pi r^2 h}{3} = \\dfrac{\\pi \\times 5^2 \\times 12}{3} = 100\\pi$ cm³ $\\approx 314$ cm³.

**2.** Le cône de liquide a pour hauteur 6 cm et le verre 12 cm : le rapport de réduction est $k = \\dfrac{6}{12} = \\dfrac{1}{2}$.

Les volumes sont multipliés par $k^3 = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$ : le liquide n'occupe qu'**un huitième** du verre.

$$V_{\\text{liquide}} = \\dfrac{100\\pi}{8} = 12{,}5\\pi \\approx 39 \\text{ cm³}$$

(Vérification : le rayon à mi-hauteur est $2{,}5$ cm et $\\dfrac{\\pi \\times 2{,}5^2 \\times 6}{3} = 12{,}5\\pi$.)

**3.** Non : rempli à mi-hauteur, le verre ne contient que 12,5 % de son volume.

Pour une hauteur de liquide $h$, le rapport de réduction est $k = \\dfrac{h}{12}$ et le liquide occupe la fraction $k^3$ du verre. On cherche $k$ tel que $k^3 = 0{,}5$.

- $0{,}7^3 = 0{,}343$ : trop petit ; $0{,}8^3 = 0{,}512$ : trop grand.
- $0{,}79^3 \\approx 0{,}493$ : trop petit ; $0{,}80^3 = 0{,}512$ : trop grand.
- $0{,}793^3 \\approx 0{,}4987$ et $0{,}794^3 \\approx 0{,}5006$.

Donc $k \\approx 0{,}794$ et $h \\approx 0{,}794 \\times 12 \\approx 9{,}5$ cm.

Il faut remplir le verre jusqu'à **environ 9,5 cm** de hauteur (sur 12) pour qu'il soit à moitié plein : la partie haute, plus large, contient l'essentiel du volume.`
    }
  ]
});
