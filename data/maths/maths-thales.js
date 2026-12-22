OB.add({
  id: "maths-thales",
  subject: "maths",
  theme: "Espace et géométrie",
  title: "Théorème de Thalès et sa réciproque",
  order: 14,
  weight: 3,
  summary: `
## L'essentiel

Le théorème de Thalès relie des longueurs dans une figure où deux droites **sécantes** sont coupées par deux droites **parallèles**. Comme pour Pythagore, il y a deux usages à ne pas confondre :

- **calculer une longueur** quand on sait que deux droites sont parallèles (théorème direct) ;
- **prouver que deux droites sont parallèles, ou non**, quand on connaît les longueurs (réciproque et contraposée).

## Les deux configurations

<svg viewBox="0 0 480 175" width="480" role="img" aria-label="Deux configurations de Thalès : à gauche le triangle, avec M sur le côté AB et N sur le côté AC ; à droite le papillon, où M et N sont de l'autre côté de A">
  <polygon points="130,20 30,150 230,150" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="80" y1="85" x2="180" y2="85" stroke="currentColor" stroke-width="2"/>
  <text x="125" y="14" font-size="14" fill="currentColor">A</text>
  <text x="14" y="160" font-size="14" fill="currentColor">B</text>
  <text x="236" y="160" font-size="14" fill="currentColor">C</text>
  <text x="62" y="84" font-size="14" fill="currentColor">M</text>
  <text x="186" y="84" font-size="14" fill="currentColor">N</text>
  <text x="96" y="172" font-size="12" fill="currentColor">« triangle »</text>
  <line x1="290" y1="20" x2="402" y2="100" stroke="currentColor" stroke-width="2"/>
  <line x1="410" y1="20" x2="330" y2="100" stroke="currentColor" stroke-width="2"/>
  <line x1="290" y1="20" x2="410" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="330" y1="100" x2="402" y2="100" stroke="currentColor" stroke-width="2"/>
  <text x="274" y="18" font-size="14" fill="currentColor">B</text>
  <text x="416" y="18" font-size="14" fill="currentColor">C</text>
  <text x="366" y="62" font-size="14" fill="currentColor">A</text>
  <text x="408" y="112" font-size="14" fill="currentColor">M</text>
  <text x="312" y="112" font-size="14" fill="currentColor">N</text>
  <text x="318" y="172" font-size="12" fill="currentColor">« papillon »</text>
</svg>

Dans les deux cas : les points $A$, $M$, $B$ sont alignés, les points $A$, $N$, $C$ sont alignés, et $(MN)$ est parallèle à $(BC)$.

## Le théorème (calculer une longueur)

> **Si** les droites $(BM)$ et $(CN)$ sont sécantes en $A$ et **si** $(MN) \\parallel (BC)$, **alors** $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.

Pour écrire les rapports sans se tromper : les deux triangles $AMN$ et $ABC$ ont le sommet $A$ en commun. En haut, les côtés du triangle $AMN$ ; en bas, les côtés correspondants du triangle $ABC$. Les deux premiers rapports partent **tous du point $A$** ; le troisième est celui des côtés parallèles.

On choisit ensuite les deux rapports utiles et on calcule avec un **produit en croix**.

Exemple : $AM = 3$, $AB = 5$, $BC = 8$. Alors $\\dfrac{3}{5} = \\dfrac{MN}{8}$, donc $MN = \\dfrac{3 \\times 8}{5} = 4{,}8$.

## La réciproque (prouver un parallélisme)

> **Si** les points $A$, $M$, $B$ d'une part et $A$, $N$, $C$ d'autre part sont alignés **dans le même ordre**, et **si** $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$, **alors** $(MN) \\parallel (BC)$.

Méthode : on calcule **séparément** les deux rapports, puis on compare.

- Rapports égaux (et même ordre) → les droites sont parallèles (réciproque).
- Rapports différents → les droites **ne sont pas** parallèles (contraposée du théorème).

Pour comparer deux rapports, on utilise des valeurs exactes : fractions simplifiées, ou produits en croix. Jamais des valeurs arrondies.

## Rédaction attendue au brevet

1. « Les droites $(BM)$ et $(CN)$ sont sécantes en $A$. »
2. « Les droites $(MN)$ et $(BC)$ sont parallèles. »
3. « D'après le théorème de Thalès : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$. »
4. On remplace, on calcule, on conclut avec l'unité.

Dans les problèmes concrets (ombre, visée, mât), il faut d'abord **justifier le parallélisme** : « les deux droites sont perpendiculaires à une même droite, donc elles sont parallèles entre elles ».

## Pièges classiques

- Utiliser $MB$ au lieu de $AB$ : les longueurs des deux premiers rapports partent toutes du point $A$. Si l'énoncé donne $MB$, on calcule d'abord $AB = AM + MB$ (configuration triangle).
- Mélanger les triangles : petit triangle en haut dans un rapport, en bas dans l'autre.
- Oublier la condition d'alignement « dans le même ordre » dans la réciproque.
- Appliquer le théorème sans avoir dit que les droites sont parallèles.
`,
  cards: [
    { q: "Énonce le théorème de Thalès (droites $(BM)$ et $(CN)$ sécantes en $A$).", a: "Si $(MN) \\parallel (BC)$, alors $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$." },
    { q: "À quoi sert le théorème de Thalès (sens direct) ?", a: "À **calculer une longueur** quand on sait que deux droites sont parallèles." },
    { q: "À quoi sert la réciproque du théorème de Thalès ?", a: "À **prouver que deux droites sont parallèles** à partir d'une égalité de rapports de longueurs." },
    { q: "Énonce la réciproque du théorème de Thalès.", a: "Si $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre et si $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$, alors $(MN) \\parallel (BC)$." },
    { q: "Quelles sont les deux configurations de Thalès ?", a: "La configuration « triangle » ($M$ et $N$ sur les côtés $[AB]$ et $[AC]$) et la configuration « papillon » ($M$ et $N$ de l'autre côté de $A$)." },
    { q: "Comment prouver que deux droites ne sont **pas** parallèles ?", a: "On montre que $\\dfrac{AM}{AB} \\neq \\dfrac{AN}{AC}$ : d'après la contraposée du théorème de Thalès, les droites ne sont pas parallèles." },
    { q: "Quelles sont les deux hypothèses à écrire avant d'appliquer le théorème de Thalès ?", a: "1. Deux droites sécantes en un point (ou deux alignements). 2. Deux droites parallèles." },
    { q: "Dans les rapports de Thalès, de quel point partent les longueurs des deux premiers rapports ?", a: "Du point d'intersection des deux sécantes (le sommet commun $A$) : $AM$, $AB$, $AN$, $AC$." },
    { q: "Dans la configuration triangle, on connaît $AM$ et $MB$. Comment obtenir $AB$ ?", a: "$AB = AM + MB$, car $M$ appartient au segment $[AB]$." },
    { q: "$\\dfrac{3}{5} = \\dfrac{x}{8}$. Comment trouver $x$ ?", a: "Produit en croix : $x = \\dfrac{3 \\times 8}{5} = 4{,}8$." },
    { q: "Comment justifier que deux droites sont parallèles dans un problème concret (mur, poteau, arbre) ?", a: "Deux droites perpendiculaires à une même droite (le sol) sont parallèles entre elles." },
    { q: "Dans la réciproque, pourquoi faut-il vérifier l'ordre des points ?", a: "Parce que l'égalité des rapports ne suffit pas : sans le même ordre d'alignement, les droites peuvent ne pas être parallèles." },
    { q: "Comment comparer rigoureusement deux rapports $\\dfrac{a}{b}$ et $\\dfrac{c}{d}$ ?", a: "Avec des valeurs exactes : fractions simplifiées ou produits en croix ($a \\times d$ et $b \\times c$). Jamais avec des arrondis." }
  ],
  qcm: [
    { q: "Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. Quelle égalité est correcte ?", choices: ["$\\dfrac{AM}{MB} = \\dfrac{MN}{BC}$", "$\\dfrac{AM}{AB} = \\dfrac{AC}{AN}$", "$\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$", "$\\dfrac{AM}{AN} = \\dfrac{BC}{MN}$"], answer: 2, explain: "Petit triangle $AMN$ au numérateur, grand triangle $ABC$ au dénominateur, côtés correspondants : $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$." },
    { q: "Même configuration avec $AM = 2$, $AB = 5$ et $BC = 7{,}5$. Alors $MN$ vaut :", choices: ["3", "18,75", "4,5", "1,33"], answer: 0, explain: "$\\dfrac{2}{5} = \\dfrac{MN}{7{,}5}$ donc $MN = \\dfrac{2 \\times 7{,}5}{5} = 3$." },
    { q: "Même configuration avec $AM = 4$, $MB = 2$ et $AN = 6$. Alors $AC$ vaut :", choices: ["3", "12", "4", "9"], answer: 3, explain: "$AB = AM + MB = 6$. $\\dfrac{4}{6} = \\dfrac{6}{AC}$ donc $AC = \\dfrac{6 \\times 6}{4} = 9$. Utiliser $MB$ à la place de $AB$ donnerait 3." },
    { q: "Pour démontrer que deux droites sont parallèles à partir de longueurs, on utilise :", choices: ["le théorème de Thalès", "la réciproque du théorème de Thalès", "le théorème de Pythagore", "la contraposée du théorème de Thalès"], answer: 1, explain: "La réciproque part de l'égalité des rapports pour conclure au parallélisme." },
    { q: "$A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre avec $AM = 3$, $AB = 4{,}5$, $AN = 4$ et $AC = 6$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?", choices: ["Oui, d'après la réciproque du théorème de Thalès", "Oui, d'après le théorème de Thalès", "Non, car les rapports sont différents", "On ne peut pas savoir"], answer: 0, explain: "$\\dfrac{3}{4{,}5} = \\dfrac{2}{3}$ et $\\dfrac{4}{6} = \\dfrac{2}{3}$ : rapports égaux et même ordre, donc parallèles d'après la réciproque." },
    { q: "$A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre avec $AM = 2$, $AB = 5$, $AN = 3$ et $AC = 7$. Que peut-on dire de $(MN)$ et $(BC)$ ?", choices: ["Elles sont parallèles", "Elles sont perpendiculaires", "On ne peut rien dire", "Elles ne sont pas parallèles"], answer: 3, explain: "$2 \\times 7 = 14$ et $5 \\times 3 = 15$ : les produits en croix sont différents, donc $\\dfrac{2}{5} \\neq \\dfrac{3}{7}$ et les droites ne sont pas parallèles." },
    { q: "Configuration papillon : $(BM)$ et $(CN)$ se coupent en $A$, $(MN) \\parallel (BC)$, $AM = 3$, $AB = 6$ et $BC = 10$. Alors $MN$ vaut :", choices: ["20", "5", "7", "1,8"], answer: 1, explain: "$\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$ donc $MN = \\dfrac{3 \\times 10}{6} = 5$. Le théorème s'écrit de la même façon dans les deux configurations." },
    { q: "Un bâton vertical de 1 m a une ombre de 1,5 m. Au même moment, l'ombre d'un arbre mesure 12 m. L'arbre mesure :", choices: ["18 m", "12,5 m", "8 m", "11,5 m"], answer: 2, explain: "Les rayons du soleil sont parallèles : $\\dfrac{h}{1} = \\dfrac{12}{1{,}5}$, donc $h = 8$ m." },
    { q: "Dans le triangle $ABC$, $M$ est le milieu de $[AB]$ et $(MN) \\parallel (BC)$ avec $N \\in [AC]$. Alors :", choices: ["$MN = BC$", "$MN = \\dfrac{BC}{2}$", "$MN = 2 \\times BC$", "$MN = \\dfrac{BC}{4}$"], answer: 1, explain: "$\\dfrac{AM}{AB} = \\dfrac{1}{2}$, donc $\\dfrac{MN}{BC} = \\dfrac{1}{2}$ : $MN$ est la moitié de $BC$." },
    { q: "Dans la rédaction du théorème de Thalès, quelle hypothèse est indispensable ?", choices: ["Le triangle est rectangle", "Les droites sont perpendiculaires", "Les longueurs sont entières", "Deux droites sont parallèles"], answer: 3, explain: "Sans parallélisme (et sans droites sécantes), on ne peut pas écrire l'égalité des trois rapports." }
  ],
  exercises: [
    {
      title: "Calculer deux longueurs",
      level: 1,
      statement: `Dans le triangle $ABC$, le point $M$ appartient à $[AB]$, le point $N$ appartient à $[AC]$ et les droites $(MN)$ et $(BC)$ sont parallèles.

On donne $AM = 3$ cm, $AB = 7{,}5$ cm, $AC = 10$ cm et $BC = 9$ cm.

Calculer $AN$ et $MN$.`,
      hints: ["Écris les trois rapports égaux, puis remplace les longueurs connues."],
      solution: `Les droites $(BM)$ et $(CN)$ sont sécantes en $A$, et les droites $(MN)$ et $(BC)$ sont parallèles. D'après le théorème de Thalès :

$$\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC} \\quad\\text{soit}\\quad \\dfrac{3}{7{,}5} = \\dfrac{AN}{10} = \\dfrac{MN}{9}$$

- $AN = \\dfrac{3 \\times 10}{7{,}5} = 4$ cm.
- $MN = \\dfrac{3 \\times 9}{7{,}5} = 3{,}6$ cm.`
    },
    {
      title: "La hauteur de l'arbre",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Pour mesurer la hauteur d'un arbre, Noé plante verticalement un bâton $[BT]$ de 1,50 m dans un sol horizontal. Il se couche ensuite au sol et place son œil au point $O$ de façon à voir, dans le même alignement, le sommet $T$ du bâton et la cime $S$ de l'arbre.

Le pied $B$ du bâton est à 2 m de $O$. Le pied $P$ de l'arbre est à 14 m de $O$. Les points $O$, $B$, $P$ sont alignés, ainsi que les points $O$, $T$, $S$. L'arbre $[PS]$ est vertical.

1. Justifier que les droites $(BT)$ et $(PS)$ sont parallèles.
2. Calculer la hauteur $PS$ de l'arbre.
3. Noé veut utiliser la même méthode pour un arbre de 18 m de haut, en plaçant encore son œil à 14 m du pied de l'arbre. À quelle distance de $O$ doit-il planter le bâton ? Arrondir au centimètre.`,
      hints: ["Les deux sécantes sont $(OP)$ et $(OS)$ : elles se coupent en $O$."],
      solution: `**1.** Le bâton et l'arbre sont verticaux et le sol est horizontal : les droites $(BT)$ et $(PS)$ sont toutes deux perpendiculaires à la droite $(OP)$. Or deux droites perpendiculaires à une même droite sont parallèles entre elles. Donc $(BT) \\parallel (PS)$.

**2.** Les droites $(BP)$ et $(TS)$ sont sécantes en $O$ et $(BT) \\parallel (PS)$. D'après le théorème de Thalès :

$$\\dfrac{OB}{OP} = \\dfrac{OT}{OS} = \\dfrac{BT}{PS} \\quad\\text{soit}\\quad \\dfrac{2}{14} = \\dfrac{1{,}5}{PS}$$

$$PS = \\dfrac{14 \\times 1{,}5}{2} = 10{,}5 \\text{ m}$$

L'arbre mesure **10,5 m**.

**3.** La configuration est la même, avec $PS = 18$ m et $OB$ inconnue :

$$\\dfrac{OB}{14} = \\dfrac{1{,}5}{18} \\quad\\text{donc}\\quad OB = \\dfrac{14 \\times 1{,}5}{18} = \\dfrac{21}{18} \\approx 1{,}17 \\text{ m}$$

Il doit planter le bâton à environ **1,17 m** de son œil.`
    },
    {
      title: "Parallèles ou non ?",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Les droites $(AB)$ et $(CD)$ se coupent en $O$. Le point $O$ est situé entre $A$ et $B$, et entre $C$ et $D$ (configuration « papillon »).

On donne : $OA = 4{,}2$ cm, $OB = 6{,}3$ cm, $OC = 5$ cm, $OD = 7{,}5$ cm et $AC = 3{,}6$ cm.

1. Démontrer que les droites $(AC)$ et $(BD)$ sont parallèles.
2. Calculer $BD$.
3. Le triangle $OAC$ est-il rectangle ? Justifier.
4. On place $E$ sur $[OB]$ tel que $OE = 2{,}8$ cm et $F$ sur $[OD]$ tel que $OF = 3{,}5$ cm. Les droites $(EF)$ et $(BD)$ sont-elles parallèles ?`,
      hints: ["Question 1 : calcule séparément $\\dfrac{OA}{OB}$ et $\\dfrac{OC}{OD}$.", "Question 4 : compare avec des fractions simplifiées ou des produits en croix."],
      solution: `**1.** Les points $A$, $O$, $B$ et les points $C$, $O$, $D$ sont alignés dans le même ordre.

- D'une part : $\\dfrac{OA}{OB} = \\dfrac{4{,}2}{6{,}3} = \\dfrac{42}{63} = \\dfrac{2}{3}$.
- D'autre part : $\\dfrac{OC}{OD} = \\dfrac{5}{7{,}5} = \\dfrac{50}{75} = \\dfrac{2}{3}$.

Donc $\\dfrac{OA}{OB} = \\dfrac{OC}{OD}$. D'après la réciproque du théorème de Thalès, les droites $(AC)$ et $(BD)$ sont **parallèles**.

**2.** Les droites $(AB)$ et $(CD)$ sont sécantes en $O$ et $(AC) \\parallel (BD)$. D'après le théorème de Thalès :

$$\\dfrac{OA}{OB} = \\dfrac{OC}{OD} = \\dfrac{AC}{BD} \\quad\\text{soit}\\quad \\dfrac{2}{3} = \\dfrac{3{,}6}{BD}$$

$$BD = \\dfrac{3 \\times 3{,}6}{2} = 5{,}4 \\text{ cm}$$

**3.** Dans le triangle $OAC$, le plus long côté est $[OC]$.

- D'une part : $OC^2 = 5^2 = 25$.
- D'autre part : $OA^2 + AC^2 = 4{,}2^2 + 3{,}6^2 = 17{,}64 + 12{,}96 = 30{,}6$.

$25 \\neq 30{,}6$ : d'après la contraposée du théorème de Pythagore, le triangle $OAC$ **n'est pas rectangle**.

**4.** Les points $O$, $E$, $B$ et $O$, $F$, $D$ sont alignés dans le même ordre.

- D'une part : $\\dfrac{OE}{OB} = \\dfrac{2{,}8}{6{,}3} = \\dfrac{28}{63} = \\dfrac{4}{9}$.
- D'autre part : $\\dfrac{OF}{OD} = \\dfrac{3{,}5}{7{,}5} = \\dfrac{35}{75} = \\dfrac{7}{15}$.

Produits en croix : $4 \\times 15 = 60$ et $9 \\times 7 = 63$. Comme $60 \\neq 63$, on a $\\dfrac{OE}{OB} \\neq \\dfrac{OF}{OD}$.

Si les droites étaient parallèles, les rapports seraient égaux d'après le théorème de Thalès. Ce n'est pas le cas : les droites $(EF)$ et $(BD)$ **ne sont pas parallèles**.`
    },
    {
      title: "Objectif mention : les diagonales du trapèze",
      level: 3,
      statement: `$ABCD$ est un trapèze de bases $[AB]$ et $[CD]$ : les droites $(AB)$ et $(CD)$ sont parallèles, avec $AB = 4$ cm et $CD = 6$ cm. Ses diagonales $[AC]$ et $[BD]$ se coupent en $O$. On donne $AC = 7{,}5$ cm.

1. Montrer que $\\dfrac{OA}{OC} = \\dfrac{2}{3}$, puis calculer $OA$ et $OC$.
2. La parallèle aux bases passant par $O$ coupe $[AD]$ en $E$ et $[BC]$ en $F$.
   - Calculer $OE$.
   - Montrer que $O$ est le milieu de $[EF]$ et calculer $EF$.
3. Vérifier que $EF = \\dfrac{2 \\times AB \\times CD}{AB + CD}$.`,
      hints: ["Question 1 : configuration papillon de sommet $O$. Si $OA = \\dfrac{2}{3}\\,OC$, que vaut $OA + OC$ en fonction de $OC$ ?", "Question 2 : travaille dans le triangle $ADC$ (pour $OE$) puis dans le triangle $BDC$ (pour $OF$)."],
      solution: `**1.** Les droites $(AC)$ et $(BD)$ sont sécantes en $O$ et $(AB) \\parallel (CD)$. D'après le théorème de Thalès (configuration papillon) :

$$\\dfrac{OA}{OC} = \\dfrac{OB}{OD} = \\dfrac{AB}{CD} = \\dfrac{4}{6} = \\dfrac{2}{3}$$

Donc $OA = \\dfrac{2}{3}\\,OC$. Comme $O \\in [AC]$ : $OA + OC = 7{,}5$, soit $\\dfrac{2}{3}\\,OC + OC = \\dfrac{5}{3}\\,OC = 7{,}5$.

D'où $OC = 7{,}5 \\times \\dfrac{3}{5} = 4{,}5$ cm et $OA = 7{,}5 - 4{,}5 = 3$ cm.

**2.** *Calcul de $OE$.* Dans le triangle $ADC$ : $E \\in [AD]$, $O \\in [AC]$ et $(EO) \\parallel (DC)$. D'après le théorème de Thalès :

$$\\dfrac{AO}{AC} = \\dfrac{EO}{DC} \\quad\\text{soit}\\quad \\dfrac{3}{7{,}5} = \\dfrac{EO}{6} \\quad\\text{donc}\\quad EO = \\dfrac{3 \\times 6}{7{,}5} = 2{,}4 \\text{ cm}$$

*Calcul de $OF$.* D'après la question 1, $\\dfrac{OB}{OD} = \\dfrac{2}{3}$, donc $OB = \\dfrac{2}{3}\\,OD$ et $BD = OB + OD = \\dfrac{5}{3}\\,OD$. Ainsi $\\dfrac{BO}{BD} = \\dfrac{2}{5}$.

Dans le triangle $BDC$ : $O \\in [BD]$, $F \\in [BC]$ et $(OF) \\parallel (DC)$. D'après le théorème de Thalès :

$$\\dfrac{BO}{BD} = \\dfrac{OF}{DC} \\quad\\text{soit}\\quad \\dfrac{2}{5} = \\dfrac{OF}{6} \\quad\\text{donc}\\quad OF = 2{,}4 \\text{ cm}$$

Les points $E$, $O$, $F$ sont alignés (sur la parallèle aux bases passant par $O$), $O$ est entre $E$ et $F$, et $OE = OF = 2{,}4$ cm : $O$ est le **milieu** de $[EF]$, et $EF = 4{,}8$ cm.

**3.** $\\dfrac{2 \\times AB \\times CD}{AB + CD} = \\dfrac{2 \\times 4 \\times 6}{4 + 6} = \\dfrac{48}{10} = 4{,}8$ cm. On retrouve bien $EF$.

*Remarque* : ce résultat ne dépend pas de la longueur $AC$ ; il reste vrai pour tout trapèze.`
    }
  ]
});
