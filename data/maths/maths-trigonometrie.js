OB.add({
  id: "maths-trigonometrie",
  subject: "maths",
  theme: "Espace et géométrie",
  title: "Trigonométrie dans le triangle rectangle",
  order: 15,
  weight: 3,
  summary: `
## L'essentiel

La trigonométrie relie les **angles aigus** et les **longueurs des côtés** d'un **triangle rectangle**. Elle permet de calculer une longueur quand on connaît un angle et un côté, ou de calculer un angle quand on connaît deux côtés.

## Nommer les côtés

Tout dépend de l'angle aigu que l'on regarde. Dans le triangle $ABC$ rectangle en $A$, pour l'angle $\\widehat{ABC}$ :

<svg viewBox="0 0 300 160" width="300" role="img" aria-label="Triangle ABC rectangle en A. Pour l'angle de sommet B : le côté adjacent est AB, le côté opposé est AC, l'hypoténuse est BC">
  <polygon points="50,125 230,125 50,30" fill="none" stroke="currentColor" stroke-width="2"/>
  <polyline points="50,113 62,113 62,125" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M 200 125 A 30 30 0 0 1 203.5 111" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="36" y="140" font-size="14" fill="currentColor">A</text>
  <text x="236" y="140" font-size="14" fill="currentColor">B</text>
  <text x="36" y="26" font-size="14" fill="currentColor">C</text>
  <text x="100" y="145" font-size="13" fill="currentColor">côté adjacent</text>
  <text x="150" y="68" font-size="13" fill="currentColor">hypoténuse</text>
  <text x="2" y="82" font-size="13" fill="currentColor">opposé</text>
</svg>

- l'**hypoténuse** est le côté opposé à l'angle droit : $[BC]$ ;
- le **côté adjacent** à l'angle $\\widehat{B}$ est le côté de l'angle droit qui touche $B$ : $[AB]$ ;
- le **côté opposé** à l'angle $\\widehat{B}$ est celui qui est en face de $B$ : $[AC]$.

## Les trois formules

> $\\cos(\\widehat{B}) = \\dfrac{\\text{adjacent}}{\\text{hypoténuse}} \\qquad \\sin(\\widehat{B}) = \\dfrac{\\text{opposé}}{\\text{hypoténuse}} \\qquad \\tan(\\widehat{B}) = \\dfrac{\\text{opposé}}{\\text{adjacent}}$

Moyen mnémotechnique : **CAH – SOH – TOA** (Cosinus = Adjacent sur Hypoténuse, Sinus = Opposé sur Hypoténuse, Tangente = Opposé sur Adjacent).

Le cosinus et le sinus d'un angle aigu sont toujours compris **entre 0 et 1** (l'hypoténuse est le plus long côté). La tangente peut dépasser 1.

## Choisir la bonne formule

On repère les **deux côtés en jeu** (celui qu'on connaît et celui qu'on cherche, ou les deux qu'on connaît) par rapport à l'angle :

| Côtés en jeu | Formule |
|---|---|
| adjacent et hypoténuse | cosinus |
| opposé et hypoténuse | sinus |
| opposé et adjacent | tangente |

## Calculer une longueur

Exemple : $ABC$ rectangle en $A$, $BC = 10$ cm et $\\widehat{ABC} = 40°$. On cherche $AB$ (adjacent), on connaît l'hypoténuse : cosinus.

$\\cos(40°) = \\dfrac{AB}{10}$, donc $AB = 10 \\times \\cos(40°) \\approx 7{,}7$ cm.

Quand l'inconnue est au dénominateur : $\\sin(40°) = \\dfrac{5}{BC}$ donne $BC = \\dfrac{5}{\\sin(40°)}$.

## Calculer un angle

Exemple : $ABC$ rectangle en $A$, $AB = 4$ cm et $AC = 3$ cm. Pour $\\widehat{ABC}$, on connaît l'opposé et l'adjacent : tangente.

$\\tan(\\widehat{ABC}) = \\dfrac{3}{4}$, donc $\\widehat{ABC} = \\arctan\\left(\\dfrac{3}{4}\\right) \\approx 37°$.

Sur la calculatrice, on utilise les touches **arccos**, **arcsin**, **arctan** (notées aussi $\\cos^{-1}$, $\\sin^{-1}$, $\\tan^{-1}$).

> La calculatrice doit être réglée en **degrés**. Vérification rapide : $\\cos(60°)$ doit afficher $0{,}5$.

## Rédaction attendue au brevet

1. « Le triangle $ABC$ est rectangle en $A$. »
2. On écrit la formule avec les **lettres** : $\\cos(\\widehat{ABC}) = \\dfrac{AB}{BC}$.
3. On remplace par les valeurs, on isole l'inconnue.
4. On calcule à la calculatrice **en une seule fois** et on conclut avec l'unité et l'arrondi demandé.

## Pièges classiques

- Utiliser la trigonométrie dans un triangle qui n'est pas rectangle.
- Confondre côté adjacent et côté opposé : ils changent selon l'angle choisi.
- Trouver un cosinus ou un sinus supérieur à 1 : c'est le signe d'une fraction écrite à l'envers.
- Calculatrice réglée en radians.
- Arrondir une valeur intermédiaire, puis la réutiliser.
- Oublier que les deux angles aigus d'un triangle rectangle sont complémentaires : leur somme vaut $90°$.
`,
  cards: [
    { q: "Formule du cosinus d'un angle aigu dans un triangle rectangle ?", a: "$\\cos = \\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$" },
    { q: "Formule du sinus d'un angle aigu dans un triangle rectangle ?", a: "$\\sin = \\dfrac{\\text{côté opposé}}{\\text{hypoténuse}}$" },
    { q: "Formule de la tangente d'un angle aigu dans un triangle rectangle ?", a: "$\\tan = \\dfrac{\\text{côté opposé}}{\\text{côté adjacent}}$" },
    { q: "Que signifie CAH – SOH – TOA ?", a: "Cosinus = Adjacent / Hypoténuse ; Sinus = Opposé / Hypoténuse ; Tangente = Opposé / Adjacent." },
    { q: "Qu'est-ce que le côté adjacent à un angle aigu d'un triangle rectangle ?", a: "Le côté de l'angle droit qui touche le sommet de cet angle (ce n'est pas l'hypoténuse)." },
    { q: "Qu'est-ce que le côté opposé à un angle aigu ?", a: "Le côté situé en face de cet angle, qui ne touche pas son sommet." },
    { q: "Entre quelles valeurs sont compris le cosinus et le sinus d'un angle aigu ?", a: "Entre 0 et 1, car l'hypoténuse est le plus long côté." },
    { q: "Quelle touche de la calculatrice permet de retrouver un angle à partir de son cosinus ?", a: "**arccos** (ou $\\cos^{-1}$). De même : arcsin et arctan." },
    { q: "Comment vérifier que la calculatrice est en mode degrés ?", a: "$\\cos(60°)$ doit afficher $0{,}5$." },
    { q: "$\\sin(35°) = \\dfrac{4}{BC}$. Comment obtenir $BC$ ?", a: "$BC = \\dfrac{4}{\\sin(35°)}$ : quand l'inconnue est au dénominateur, on divise." },
    { q: "$\\cos(50°) = \\dfrac{AB}{8}$. Comment obtenir $AB$ ?", a: "$AB = 8 \\times \\cos(50°)$." },
    { q: "Quelle formule choisir quand on connaît l'opposé et l'adjacent et qu'on cherche l'angle ?", a: "La tangente, puis la touche arctan." },
    { q: "Que vaut la somme des deux angles aigus d'un triangle rectangle ?", a: "$90°$ : ils sont complémentaires." },
    { q: "Quelle relation lie $\\tan$, $\\sin$ et $\\cos$ d'un même angle aigu ?", a: "$\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)}$" }
  ],
  qcm: [
    { q: "Dans le triangle $DEF$ rectangle en $E$, $\\cos(\\widehat{EDF})$ est égal à :", choices: ["$\\dfrac{EF}{DF}$", "$\\dfrac{DE}{DF}$", "$\\dfrac{EF}{DE}$", "$\\dfrac{DF}{DE}$"], answer: 1, explain: "L'hypoténuse est $[DF]$ ; le côté adjacent à l'angle de sommet $D$ est $[DE]$." },
    { q: "Dans le triangle $DEF$ rectangle en $E$, $\\dfrac{EF}{DE}$ est égal à :", choices: ["$\\sin(\\widehat{EDF})$", "$\\cos(\\widehat{EDF})$", "$\\tan(\\widehat{DFE})$", "$\\tan(\\widehat{EDF})$"], answer: 3, explain: "Pour l'angle de sommet $D$ : $[EF]$ est le côté opposé et $[DE]$ le côté adjacent. Opposé sur adjacent : tangente." },
    { q: "$ABC$ est rectangle en $A$, $BC = 12$ cm et $\\widehat{ABC} = 30°$. On donne $\\sin(30°) = 0{,}5$. Alors $AC$ vaut :", choices: ["6 cm", "24 cm", "10,4 cm", "12,5 cm"], answer: 0, explain: "$[AC]$ est le côté opposé à $\\widehat{B}$ : $AC = BC \\times \\sin(30°) = 12 \\times 0{,}5 = 6$ cm." },
    { q: "$ABC$ est rectangle en $A$, $AB = 5$ cm et $\\widehat{ABC} = 50°$. Pour calculer $BC$, on écrit :", choices: ["$BC = 5 \\times \\cos(50°)$", "$BC = 5 \\times \\sin(50°)$", "$BC = \\dfrac{5}{\\cos(50°)}$", "$BC = \\dfrac{\\cos(50°)}{5}$"], answer: 2, explain: "$\\cos(50°) = \\dfrac{AB}{BC} = \\dfrac{5}{BC}$, donc $BC = \\dfrac{5}{\\cos(50°)}$." },
    { q: "Un élève trouve $\\sin(\\widehat{A}) = 1{,}25$. Que peut-on en dire ?", choices: ["L'angle mesure plus de $90°$", "C'est possible si l'angle est grand", "Il faut utiliser arcsin", "C'est impossible : il y a une erreur"], answer: 3, explain: "Le sinus d'un angle aigu est toujours compris entre 0 et 1. La fraction a sans doute été écrite à l'envers." },
    { q: "$ABC$ est rectangle en $A$, $AB = 6$ cm et $AC = 6$ cm. L'angle $\\widehat{ABC}$ mesure :", choices: ["$30°$", "$45°$", "$60°$", "$90°$"], answer: 1, explain: "$\\tan(\\widehat{ABC}) = \\dfrac{6}{6} = 1$, donc l'angle mesure $45°$ (triangle rectangle isocèle)." },
    { q: "$ABC$ est rectangle en $A$, $AB = 3$ cm et $BC = 6$ cm. L'angle $\\widehat{ABC}$ mesure :", choices: ["$60°$", "$30°$", "$27°$", "$45°$"], answer: 0, explain: "$\\cos(\\widehat{ABC}) = \\dfrac{AB}{BC} = \\dfrac{3}{6} = 0{,}5$, et $\\arccos(0{,}5) = 60°$." },
    { q: "Dans un triangle rectangle, un angle aigu mesure $32°$. L'autre angle aigu mesure :", choices: ["$148°$", "$32°$", "$58°$", "$68°$"], answer: 2, explain: "Les deux angles aigus sont complémentaires : $90° - 32° = 58°$." },
    { q: "Une échelle de 4 m est appuyée contre un mur vertical et fait un angle de $70°$ avec le sol horizontal. La hauteur atteinte se calcule par :", choices: ["$4 \\times \\cos(70°)$", "$\\dfrac{4}{\\sin(70°)}$", "$4 \\times \\tan(70°)$", "$4 \\times \\sin(70°)$"], answer: 3, explain: "La hauteur est le côté opposé à l'angle de $70°$ et l'échelle est l'hypoténuse : hauteur $= 4 \\times \\sin(70°) \\approx 3{,}76$ m." },
    { q: "Pour calculer un angle connaissant son côté adjacent et l'hypoténuse, on utilise la touche :", choices: ["arccos", "cos", "arctan", "arcsin"], answer: 0, explain: "Adjacent et hypoténuse : cosinus. Pour retrouver l'angle à partir du cosinus : arccos." }
  ],
  exercises: [
    {
      title: "Calculer deux longueurs",
      level: 1,
      statement: `Le triangle $ABC$ est rectangle en $A$, avec $BC = 8$ cm et $\\widehat{ABC} = 35°$.

Calculer $AB$ et $AC$. Arrondir au dixième.`,
      hints: ["Par rapport à l'angle $\\widehat{B}$ : $[AB]$ est adjacent, $[AC]$ est opposé, $[BC]$ est l'hypoténuse."],
      solution: `Le triangle $ABC$ est rectangle en $A$.

$$\\cos(\\widehat{ABC}) = \\dfrac{AB}{BC} \\quad\\text{soit}\\quad \\cos(35°) = \\dfrac{AB}{8} \\quad\\text{donc}\\quad AB = 8 \\times \\cos(35°) \\approx 6{,}6 \\text{ cm}$$

$$\\sin(\\widehat{ABC}) = \\dfrac{AC}{BC} \\quad\\text{soit}\\quad \\sin(35°) = \\dfrac{AC}{8} \\quad\\text{donc}\\quad AC = 8 \\times \\sin(35°) \\approx 4{,}6 \\text{ cm}$$`
    },
    {
      title: "La rampe d'accès",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Pour accéder à une salle surélevée de 0,45 m, on construit une rampe. Vue de profil, la rampe est représentée par le triangle $SPH$ rectangle en $H$ : $[PH]$ est au sol (horizontal) avec $PH = 6$ m, $[SH]$ est vertical avec $SH = 0{,}45$ m, et $[PS]$ est la rampe.

1. Calculer la longueur $PS$ de la rampe. Arrondir au centimètre.
2. Calculer la mesure de l'angle $\\widehat{SPH}$ que fait la rampe avec le sol. Arrondir au dixième de degré.
3. Le cahier des charges du chantier impose un angle d'au plus $3°$. La rampe est-elle conforme ?
4. Quelle longueur $PH$ minimale faudrait-il prévoir pour respecter ce cahier des charges ? Arrondir au centimètre par excès.`,
      hints: ["Question 2 : on connaît le côté opposé et le côté adjacent à l'angle cherché.", "Question 4 : écris $\\tan(3°) = \\dfrac{0{,}45}{PH}$."],
      solution: `**1.** Le triangle $SPH$ est rectangle en $H$. D'après le théorème de Pythagore :

$$PS^2 = PH^2 + SH^2 = 6^2 + 0{,}45^2 = 36 + 0{,}2025 = 36{,}2025$$

Donc $PS = \\sqrt{36{,}2025} \\approx 6{,}02$ m.

**2.** Dans le triangle $SPH$ rectangle en $H$ :

$$\\tan(\\widehat{SPH}) = \\dfrac{SH}{PH} = \\dfrac{0{,}45}{6} = 0{,}075$$

Donc $\\widehat{SPH} = \\arctan(0{,}075) \\approx 4{,}3°$.

**3.** $4{,}3° > 3°$ : la rampe **n'est pas conforme**, elle est trop raide.

**4.** Pour un angle de $3°$ exactement :

$$\\tan(3°) = \\dfrac{0{,}45}{PH} \\quad\\text{donc}\\quad PH = \\dfrac{0{,}45}{\\tan(3°)} \\approx 8{,}586 \\text{ m}$$

Plus $PH$ est grand, plus l'angle est petit. Il faut donc une longueur au sol d'**au moins 8,59 m**.`
    },
    {
      title: "Le cerf-volant",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Lina fait voler un cerf-volant. Le fil, supposé parfaitement tendu, mesure 50 m et fait un angle de $62°$ avec l'horizontale. Lina tient l'extrémité du fil à 1,50 m du sol, supposé horizontal.

On note $M$ la main de Lina, $C$ le cerf-volant et $H$ le point situé à la verticale de $C$, à la même hauteur que $M$. Le triangle $MHC$ est rectangle en $H$.

1. Calculer $CH$, puis la hauteur du cerf-volant par rapport au sol. Arrondir au dixième de mètre.
2. Calculer la distance horizontale $MH$ entre Lina et le cerf-volant. Arrondir au dixième de mètre.
3. Le vent faiblit : le cerf-volant n'est plus qu'à 30 m du sol, le fil étant toujours tendu. Quel angle le fil fait-il alors avec l'horizontale ? Arrondir au degré.`,
      hints: ["Le fil est l'hypoténuse du triangle $MHC$.", "Question 3 : n'oublie pas de retirer la hauteur de la main pour obtenir la nouvelle longueur $CH$."],
      solution: `**1.** Dans le triangle $MHC$ rectangle en $H$, $[MC]$ est l'hypoténuse et $[CH]$ est le côté opposé à l'angle $\\widehat{HMC}$ :

$$\\sin(\\widehat{HMC}) = \\dfrac{CH}{MC} \\quad\\text{soit}\\quad \\sin(62°) = \\dfrac{CH}{50} \\quad\\text{donc}\\quad CH = 50 \\times \\sin(62°) \\approx 44{,}1 \\text{ m}$$

Hauteur par rapport au sol : $50 \\times \\sin(62°) + 1{,}5 \\approx 45{,}6$ m. Le cerf-volant est à **environ 45,6 m** du sol.

**2.** $[MH]$ est le côté adjacent à l'angle $\\widehat{HMC}$ :

$$\\cos(62°) = \\dfrac{MH}{50} \\quad\\text{donc}\\quad MH = 50 \\times \\cos(62°) \\approx 23{,}5 \\text{ m}$$

**3.** La nouvelle longueur $CH$ est $30 - 1{,}5 = 28{,}5$ m, et le fil mesure toujours 50 m :

$$\\sin(\\widehat{HMC}) = \\dfrac{28{,}5}{50} = 0{,}57 \\quad\\text{donc}\\quad \\widehat{HMC} = \\arcsin(0{,}57) \\approx 35°$$`
    },
    {
      title: "Objectif mention : relations trigonométriques et double visée",
      level: 3,
      statement: `**Partie A — Deux formules à démontrer**

$ABC$ est un triangle rectangle en $A$. On note $x$ la mesure de l'angle $\\widehat{ABC}$.

1. Exprimer $\\cos(x)$ et $\\sin(x)$ en fonction des longueurs des côtés, puis démontrer que $\\cos^2(x) + \\sin^2(x) = 1$, où $\\cos^2(x)$ désigne $(\\cos(x))^2$.
2. Démontrer que $\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)}$.
3. Sans calculatrice : un angle aigu $x$ vérifie $\\cos(x) = 0{,}6$. Calculer $\\sin(x)$ puis $\\tan(x)$.

**Partie B — La falaise inaccessible**

Depuis un point $A$ du sol horizontal, on voit le sommet $S$ d'une falaise verticale sous un angle de $30°$ avec l'horizontale. On avance de 100 m en ligne droite vers la falaise jusqu'au point $B$ : l'angle est alors de $45°$. On note $H$ le pied de la falaise ($A$, $B$, $H$ alignés, triangle $SHA$ rectangle en $H$) et $h = SH$.

4. Montrer que $BH = h$.
5. Écrire une équation vérifiée par $h$ et en déduire la hauteur de la falaise, arrondie au mètre.`,
      hints: ["Question 1 : pense au théorème de Pythagore.", "Question 4 : que vaut $\\tan(45°)$ ? Ou bien : quelle est la nature du triangle $SHB$ ?", "Question 5 : dans le triangle $SHA$, $AH = h + 100$."],
      solution: `**Partie A**

**1.** Dans le triangle $ABC$ rectangle en $A$ : $\\cos(x) = \\dfrac{AB}{BC}$ et $\\sin(x) = \\dfrac{AC}{BC}$.

$$\\cos^2(x) + \\sin^2(x) = \\dfrac{AB^2}{BC^2} + \\dfrac{AC^2}{BC^2} = \\dfrac{AB^2 + AC^2}{BC^2}$$

Or, d'après le théorème de Pythagore, $AB^2 + AC^2 = BC^2$. Donc $\\cos^2(x) + \\sin^2(x) = \\dfrac{BC^2}{BC^2} = 1$.

**2.** $\\dfrac{\\sin(x)}{\\cos(x)} = \\dfrac{AC}{BC} \\div \\dfrac{AB}{BC} = \\dfrac{AC}{BC} \\times \\dfrac{BC}{AB} = \\dfrac{AC}{AB} = \\tan(x)$.

**3.** $\\sin^2(x) = 1 - \\cos^2(x) = 1 - 0{,}36 = 0{,}64$. Comme le sinus d'un angle aigu est positif, $\\sin(x) = \\sqrt{0{,}64} = 0{,}8$.

$\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)} = \\dfrac{0{,}8}{0{,}6} = \\dfrac{4}{3}$.

**Partie B**

**4.** Le triangle $SHB$ est rectangle en $H$ et $\\widehat{SBH} = 45°$, donc $\\widehat{BSH} = 90° - 45° = 45°$. Le triangle $SHB$ a deux angles égaux : il est isocèle en $H$, donc $BH = SH = h$.

(Autre méthode : $\\tan(45°) = \\dfrac{SH}{BH} = 1$.)

**5.** Dans le triangle $SHA$ rectangle en $H$, $AH = AB + BH = 100 + h$ et :

$$\\tan(30°) = \\dfrac{SH}{AH} = \\dfrac{h}{h + 100}$$

Donc $h = (h + 100) \\times \\tan(30°)$, soit $h = h \\times \\tan(30°) + 100 \\times \\tan(30°)$.

$$h \\times (1 - \\tan(30°)) = 100 \\times \\tan(30°) \\quad\\text{donc}\\quad h = \\dfrac{100 \\times \\tan(30°)}{1 - \\tan(30°)} \\approx 136{,}6$$

La falaise mesure **environ 137 m**.`
    }
  ]
});
