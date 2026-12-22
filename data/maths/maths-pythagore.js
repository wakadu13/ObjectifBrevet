OB.add({
  id: "maths-pythagore",
  subject: "maths",
  theme: "Espace et géométrie",
  title: "Théorème de Pythagore et sa réciproque",
  order: 13,
  weight: 3,
  summary: `
## L'essentiel

Le théorème de Pythagore relie les longueurs des trois côtés d'un **triangle rectangle**. Il sert à deux choses très différentes, qu'il ne faut jamais confondre :

- **calculer une longueur** quand on sait que le triangle est rectangle (théorème direct) ;
- **prouver qu'un triangle est rectangle, ou qu'il ne l'est pas**, quand on connaît ses trois longueurs (réciproque et contraposée).

<svg viewBox="0 0 260 150" width="260" role="img" aria-label="Triangle ABC rectangle en A, d'hypoténuse BC">
  <polygon points="40,120 200,120 40,30" fill="none" stroke="currentColor" stroke-width="2"/>
  <polyline points="40,108 52,108 52,120" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="26" y="134" font-size="14" fill="currentColor">A</text>
  <text x="206" y="134" font-size="14" fill="currentColor">B</text>
  <text x="26" y="26" font-size="14" fill="currentColor">C</text>
  <text x="128" y="66" font-size="13" fill="currentColor">hypoténuse</text>
</svg>

## Le théorème (calculer une longueur)

> **Si** le triangle $ABC$ est rectangle en $A$, **alors** $BC^2 = AB^2 + AC^2$.

L'**hypoténuse** est le côté opposé à l'angle droit : c'est toujours le plus long côté, et c'est lui qui est « seul » dans l'égalité.

- Pour calculer l'hypoténuse : on **additionne** les carrés. Exemple : $AB = 3$ et $AC = 4$ donnent $BC^2 = 9 + 16 = 25$, donc $BC = \\sqrt{25} = 5$.
- Pour calculer un côté de l'angle droit : on **soustrait**. Exemple : $BC = 13$ et $AB = 5$ donnent $AC^2 = 13^2 - 5^2 = 144$, donc $AC = 12$.

## La réciproque (prouver qu'un triangle est rectangle)

> **Si** dans un triangle $ABC$ on a $BC^2 = AB^2 + AC^2$, **alors** ce triangle est rectangle en $A$.

Méthode : on repère le **plus long côté**, puis on calcule **séparément** son carré d'une part, et la somme des carrés des deux autres d'autre part. On compare seulement à la fin.

- Les deux résultats sont égaux → le triangle est rectangle (réciproque).
- Ils sont différents → le triangle **n'est pas** rectangle (contraposée du théorème).

## Rédaction attendue au brevet

1. « Le triangle $ABC$ est rectangle en $A$. »
2. « D'après le théorème de Pythagore : $BC^2 = AB^2 + AC^2$. »
3. On remplace par les valeurs, on calcule, puis on prend la racine carrée.
4. On conclut avec l'**unité** et l'arrondi demandé (valeur exacte $\\sqrt{52}$, valeur approchée $\\approx 7{,}2$ cm).

## Pièges classiques

- Écrire $BC = AB + AC$ : ce sont les **carrés** qui s'additionnent, pas les longueurs.
- Oublier la racine carrée à la fin, ou l'unité.
- Pour la réciproque, écrire l'égalité dès la première ligne alors qu'on cherche justement à savoir si elle est vraie.
- Utiliser le théorème dans un triangle dont on n'a pas justifié qu'il est rectangle.

## Triplets à connaître par cœur

$(3\\,;4\\,;5)$, $(5\\,;12\\,;13)$, $(6\\,;8\\,;10)$, $(8\\,;15\\,;17)$ : ils reviennent sans cesse dans la partie « automatismes ».
`,
  cards: [
    { q: "Énonce le théorème de Pythagore pour un triangle $ABC$ rectangle en $A$.", a: "Si $ABC$ est rectangle en $A$, alors $BC^2 = AB^2 + AC^2$ : le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés." },
    { q: "Qu'est-ce que l'hypoténuse ?", a: "Le côté opposé à l'angle droit. C'est le plus long côté du triangle rectangle." },
    { q: "À quoi sert le théorème de Pythagore (sens direct) ?", a: "À **calculer une longueur** dans un triangle dont on sait qu'il est rectangle, quand on connaît les deux autres côtés." },
    { q: "À quoi sert la réciproque du théorème de Pythagore ?", a: "À **prouver qu'un triangle est rectangle** quand on connaît ses trois longueurs." },
    { q: "Comment prouver qu'un triangle n'est **pas** rectangle ?", a: "On montre que le carré du plus long côté est différent de la somme des carrés des deux autres : d'après la contraposée du théorème de Pythagore, le triangle n'est pas rectangle." },
    { q: "Dans un triangle rectangle, comment calculer un côté de l'angle droit ?", a: "On **soustrait** : (côté)² = (hypoténuse)² − (autre côté)², puis on prend la racine carrée." },
    { q: "Triangle rectangle de côtés de l'angle droit 6 et 8. Hypoténuse ?", a: "$\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$." },
    { q: "Hypoténuse 13, un côté 5. Troisième côté ?", a: "$\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$." },
    { q: "Dans la rédaction de la réciproque, quelle erreur faut-il éviter ?", a: "Écrire l'égalité dès le départ. On calcule **séparément** le carré du plus long côté et la somme des deux autres carrés, puis on compare." },
    { q: "Quelle est la longueur de la diagonale d'un carré de côté $a$ ?", a: "$a\\sqrt{2}$, car $d^2 = a^2 + a^2 = 2a^2$." },
    { q: "Cite trois triplets pythagoriciens.", a: "$(3\\,;4\\,;5)$, $(5\\,;12\\,;13)$, $(8\\,;15\\,;17)$ — et leurs multiples, comme $(6\\,;8\\,;10)$." }
  ],
  qcm: [
    { q: "$EFG$ est rectangle en $F$. Quelle égalité est vraie ?", choices: ["$EF^2 = EG^2 + FG^2$", "$EG^2 = EF^2 + FG^2$", "$FG^2 = EF^2 + EG^2$", "$EG = EF + FG$"], answer: 1, explain: "L'angle droit est en $F$, donc l'hypoténuse est le côté opposé : $[EG]$." },
    { q: "Un triangle rectangle a pour côtés de l'angle droit 9 cm et 12 cm. Son hypoténuse mesure :", choices: ["21 cm", "15 cm", "225 cm", "$\\sqrt{21}$ cm"], answer: 1, explain: "$9^2 + 12^2 = 81 + 144 = 225$ et $\\sqrt{225} = 15$." },
    { q: "Un triangle a pour côtés 7 cm, 24 cm et 25 cm. Il est :", choices: ["rectangle", "non rectangle", "équilatéral", "impossible à construire"], answer: 0, explain: "$25^2 = 625$ et $7^2 + 24^2 = 49 + 576 = 625$ : égalité, donc rectangle d'après la réciproque." },
    { q: "Un triangle a pour côtés 5 cm, 6 cm et 8 cm. Que peut-on dire ?", choices: ["Il est rectangle d'après le théorème", "Il est rectangle d'après la réciproque", "Il n'est pas rectangle", "On ne peut pas savoir"], answer: 2, explain: "$8^2 = 64$ mais $5^2 + 6^2 = 61$. Comme $64 \\neq 61$, le triangle n'est pas rectangle." },
    { q: "Hypoténuse 10 cm, un côté de l'angle droit 6 cm. L'autre côté mesure :", choices: ["4 cm", "8 cm", "$\\sqrt{136}$ cm", "16 cm"], answer: 1, explain: "$10^2 - 6^2 = 100 - 36 = 64$ et $\\sqrt{64} = 8$." },
    { q: "La diagonale d'un rectangle de 3 m sur 4 m mesure :", choices: ["7 m", "12 m", "5 m", "3,5 m"], answer: 2, explain: "La diagonale est l'hypoténuse d'un triangle rectangle de côtés 3 et 4 : $\\sqrt{9 + 16} = 5$." },
    { q: "Pour utiliser le théorème de Pythagore, il faut d'abord savoir que :", choices: ["le triangle est isocèle", "le triangle est rectangle", "on connaît un angle aigu", "les droites sont parallèles"], answer: 1, explain: "Le théorème ne s'applique que dans un triangle rectangle : c'est la première phrase de la rédaction." },
    { q: "Valeur arrondie au dixième de l'hypoténuse d'un triangle rectangle de côtés 4 cm et 6 cm :", choices: ["7,2 cm", "10 cm", "52 cm", "7,3 cm"], answer: 0, explain: "$\\sqrt{16 + 36} = \\sqrt{52} \\approx 7{,}21$, soit 7,2 cm au dixième." }
  ],
  exercises: [
    {
      title: "Calculer une hypoténuse",
      level: 1,
      statement: `Le triangle $RST$ est rectangle en $S$ avec $RS = 4{,}5$ cm et $ST = 6$ cm.

Calculer $RT$.`,
      hints: ["Quel côté est l'hypoténuse ?"],
      solution: `Le triangle $RST$ est rectangle en $S$. D'après le théorème de Pythagore :

$$RT^2 = RS^2 + ST^2 = 4{,}5^2 + 6^2 = 20{,}25 + 36 = 56{,}25$$

Donc $RT = \\sqrt{56{,}25} = 7{,}5$ cm.`
    },
    {
      title: "L'échelle contre le mur",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Une échelle de 5,20 m est appuyée contre un mur vertical. Son pied est posé sur un sol horizontal, à 2 m du mur.

1. À quelle hauteur l'échelle touche-t-elle le mur ?
2. Pour des raisons de sécurité, le pied doit être placé à une distance du mur comprise entre le quart et le tiers de la longueur de l'échelle. L'installation est-elle sûre ?
3. On recule le pied de 80 cm. De combien descend le haut de l'échelle ? Arrondir au centimètre.`,
      hints: ["Le mur et le sol sont perpendiculaires : l'échelle est l'hypoténuse.", "Question 3 : attention, la réponse n'est pas 80 cm. Refais le calcul avec 2,80 m."],
      solution: `**1.** Le mur est vertical et le sol horizontal : le triangle formé est rectangle, d'hypoténuse l'échelle. D'après le théorème de Pythagore :

$$h^2 = 5{,}2^2 - 2^2 = 27{,}04 - 4 = 23{,}04 \\quad\\text{donc}\\quad h = \\sqrt{23{,}04} = 4{,}8 \\text{ m}$$

**2.** $5{,}2 \\div 4 = 1{,}3$ m et $5{,}2 \\div 3 \\approx 1{,}73$ m. Or $2 > 1{,}73$ : le pied est trop loin du mur, l'installation **n'est pas sûre**.

**3.** Nouveau pied à $2{,}8$ m : $h'^2 = 27{,}04 - 7{,}84 = 19{,}2$, donc $h' = \\sqrt{19{,}2} \\approx 4{,}38$ m.

Le haut descend de $4{,}80 - 4{,}38 \\approx 0{,}42$ m, soit environ **42 cm** (et non 80 cm : les longueurs ne varient pas proportionnellement).`
    },
    {
      title: "Le terrain est-il d'équerre ?",
      level: 2,
      brevet: true,
      points: 4,
      statement: `Un maçon trace un triangle $ABC$ au sol avec $AB = 2{,}4$ m, $AC = 3{,}2$ m et $BC = 4{,}1$ m.

1. Le triangle $ABC$ est-il rectangle ?
2. Quelle longueur $BC$ aurait-il fallu obtenir pour que l'angle en $A$ soit droit ?`,
      solution: `**1.** Le plus long côté est $[BC]$.

- D'une part : $BC^2 = 4{,}1^2 = 16{,}81$.
- D'autre part : $AB^2 + AC^2 = 5{,}76 + 10{,}24 = 16$.

$16{,}81 \\neq 16$ : l'égalité de Pythagore n'est pas vérifiée, donc le triangle **n'est pas rectangle**.

**2.** Il aurait fallu $BC^2 = 16$, soit $BC = 4$ m.`
    },
    {
      title: "Objectif mention : la plus grande tige dans une boîte",
      level: 3,
      statement: `Une boîte a la forme d'un pavé droit de dimensions $12$ cm, $9$ cm et $8$ cm.

1. Calculer la diagonale de la face rectangulaire de $12$ cm sur $9$ cm.
2. Peut-on ranger dans cette boîte une tige rigide de $17$ cm ? Justifier.
3. Montrer que, dans un pavé de dimensions $a$, $b$ et $c$, la grande diagonale $D$ vérifie $D^2 = a^2 + b^2 + c^2$.`,
      hints: ["La grande diagonale est l'hypoténuse d'un triangle rectangle dont un côté est la diagonale de la base et l'autre la hauteur."],
      solution: `**1.** La face est un rectangle : $d^2 = 12^2 + 9^2 = 225$, donc $d = 15$ cm.

**2.** L'arête verticale est perpendiculaire à la base, donc à la diagonale de la base. Le triangle formé par la diagonale de base ($15$), la hauteur ($8$) et la grande diagonale $D$ est rectangle :

$$D^2 = 15^2 + 8^2 = 289 \\quad\\text{donc}\\quad D = 17 \\text{ cm}$$

La tige de $17$ cm rentre **tout juste**, placée d'un sommet au sommet opposé.

**3.** Dans la base : $d^2 = a^2 + b^2$. Dans le triangle rectangle « debout » : $D^2 = d^2 + c^2$. En remplaçant : $D^2 = a^2 + b^2 + c^2$.`
    }
  ]
});
