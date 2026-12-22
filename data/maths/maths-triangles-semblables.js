OB.add({
  id: "maths-triangles-semblables",
  subject: "maths",
  theme: "Espace et géométrie",
  title: "Angles, triangles égaux et triangles semblables",
  order: 16,
  weight: 2,
  summary: `
## L'essentiel

Ce chapitre fournit les outils pour **démontrer** : calculer un angle sans le mesurer, prouver que deux triangles sont superposables (égaux) ou qu'ils ont la même forme (semblables), et en déduire des longueurs.

## Angles et parallélisme

> La somme des mesures des angles d'un triangle est égale à $180°$.

Conséquences : dans un triangle **équilatéral**, chaque angle mesure $60°$ ; dans un triangle **isocèle**, les deux angles à la base sont égaux ; dans un triangle **rectangle**, les deux angles aigus ont pour somme $90°$.

| Angles | Propriété |
|---|---|
| **Opposés par le sommet** | toujours égaux |
| **Alternes-internes** (de part et d'autre de la sécante, entre les deux droites) | égaux **si** les droites sont parallèles |
| **Correspondants** (du même côté de la sécante, à la même position) | égaux **si** les droites sont parallèles |

La propriété fonctionne dans les deux sens :

- **si** deux droites sont parallèles, **alors** les angles alternes-internes qu'elles forment avec une sécante sont égaux ;
- **si** deux droites forment avec une sécante des angles alternes-internes égaux, **alors** elles sont parallèles.

## Triangles égaux

Deux triangles sont **égaux** s'ils sont superposables : leurs côtés sont deux à deux de même longueur et leurs angles deux à deux de même mesure.

> **Cas d'égalité.** Deux triangles sont égaux s'ils ont :
> - leurs trois côtés deux à deux de même longueur ;
> - **ou** un angle de même mesure compris entre deux côtés deux à deux de même longueur ;
> - **ou** un côté de même longueur compris entre deux angles deux à deux de même mesure.

Attention : trois angles égaux ne suffisent pas (les triangles ont la même forme, pas forcément la même taille).

## Triangles semblables

Deux triangles sont **semblables** s'ils ont leurs angles deux à deux de même mesure. Ils ont la même forme : l'un est un agrandissement ou une réduction de l'autre.

> **Pour prouver** que deux triangles sont semblables, il suffit de montrer :
> - qu'ils ont **deux** angles deux à deux de même mesure (le troisième suit, grâce à la somme $180°$) ;
> - **ou** que les longueurs de leurs côtés sont **proportionnelles**.

> **Conséquence** : si deux triangles sont semblables, les longueurs des côtés **homologues** sont proportionnelles.

Les côtés homologues sont ceux qui sont opposés aux angles égaux. Si $ABC$ et $DEF$ sont semblables avec $\\widehat{A} = \\widehat{D}$, $\\widehat{B} = \\widehat{E}$, $\\widehat{C} = \\widehat{F}$, alors :

$$\\dfrac{DE}{AB} = \\dfrac{EF}{BC} = \\dfrac{DF}{AC} = k$$

Le nombre $k$ est le **rapport** d'agrandissement ou de réduction. Les aires sont alors multipliées par $k^2$.

## Méthode : tester la proportionnalité des côtés

On **range les longueurs** de chaque triangle dans l'ordre croissant, puis on calcule les trois quotients (plus petit avec plus petit, moyen avec moyen, plus grand avec plus grand).

Exemple : triangles de côtés $3$ ; $4$ ; $6$ et $4{,}5$ ; $6$ ; $9$. On a $\\dfrac{4{,}5}{3} = \\dfrac{6}{4} = \\dfrac{9}{6} = 1{,}5$ : les triangles sont semblables, de rapport $1{,}5$.

## Lien avec Thalès

Dans une configuration de Thalès, les triangles $AMN$ et $ABC$ sont semblables : le théorème de Thalès est un cas particulier de la proportionnalité des côtés de triangles semblables.

## Rédaction attendue au brevet

« Dans les triangles $ABC$ et $DEF$ : $\\widehat{A} = \\widehat{D}$ (justification) et $\\widehat{B} = \\widehat{E}$ (justification). Les triangles ont deux angles deux à deux égaux, donc ils sont semblables. »

Puis on écrit les sommets homologues les uns sous les autres pour ne pas se tromper dans les rapports.

## Pièges classiques

- Affirmer que des angles alternes-internes sont égaux sans avoir dit que les droites sont parallèles.
- Confondre « égaux » (même forme et même taille) et « semblables » (même forme).
- Associer des côtés qui ne sont pas homologues dans les rapports.
- Lire les angles sur la figure : une figure n'est pas une preuve.
`,
  cards: [
    { q: "Que vaut la somme des angles d'un triangle ?", a: "$180°$." },
    { q: "Combien mesure chaque angle d'un triangle équilatéral ?", a: "$60°$." },
    { q: "Que sait-on des angles d'un triangle isocèle ?", a: "Les deux angles à la base sont de même mesure." },
    { q: "Que sait-on de deux angles opposés par le sommet ?", a: "Ils sont toujours de même mesure." },
    { q: "Quand des angles alternes-internes sont-ils égaux ?", a: "Quand les deux droites coupées par la sécante sont **parallèles**." },
    { q: "Comment prouver que deux droites sont parallèles à l'aide d'angles ?", a: "Si elles forment avec une sécante deux angles alternes-internes (ou correspondants) de même mesure, alors elles sont parallèles." },
    { q: "Que sont deux triangles égaux ?", a: "Deux triangles superposables : côtés deux à deux de même longueur et angles deux à deux de même mesure." },
    { q: "Cite les trois cas d'égalité des triangles.", a: "1. Trois côtés égaux deux à deux. 2. Un angle égal compris entre deux côtés égaux deux à deux. 3. Un côté égal compris entre deux angles égaux deux à deux." },
    { q: "Que sont deux triangles semblables ?", a: "Deux triangles dont les angles sont deux à deux de même mesure (même forme, tailles éventuellement différentes)." },
    { q: "Combien d'angles égaux suffit-il de trouver pour prouver que deux triangles sont semblables ?", a: "Deux : le troisième est alors égal aussi, car la somme des angles vaut $180°$." },
    { q: "Que peut-on dire des côtés de deux triangles semblables ?", a: "Les longueurs des côtés homologues sont proportionnelles." },
    { q: "Qu'appelle-t-on côtés homologues dans deux triangles semblables ?", a: "Les côtés opposés aux angles de même mesure." },
    { q: "Comment tester si deux triangles sont semblables à partir de leurs six longueurs ?", a: "On range les longueurs de chaque triangle dans l'ordre croissant et on vérifie que les trois quotients sont égaux." },
    { q: "Deux triangles semblables de rapport $k$ : par combien l'aire est-elle multipliée ?", a: "Par $k^2$." }
  ],
  qcm: [
    { q: "Dans un triangle, deux angles mesurent $47°$ et $68°$. Le troisième mesure :", choices: ["$75°$", "$65°$", "$115°$", "$245°$"], answer: 1, explain: "$180° - (47° + 68°) = 180° - 115° = 65°$." },
    { q: "Un triangle isocèle a un angle au sommet principal de $40°$. Chaque angle à la base mesure :", choices: ["$70°$", "$140°$", "$40°$", "$50°$"], answer: 0, explain: "$(180° - 40°) \\div 2 = 70°$." },
    { q: "Deux droites parallèles sont coupées par une sécante. Deux angles alternes-internes sont :", choices: ["supplémentaires", "complémentaires", "de même mesure", "opposés par le sommet"], answer: 2, explain: "Si les droites sont parallèles, les angles alternes-internes sont égaux." },
    { q: "Deux triangles ont leurs trois angles deux à deux égaux. Ils sont forcément :", choices: ["égaux", "isocèles", "rectangles", "semblables"], answer: 3, explain: "Angles égaux deux à deux : c'est la définition de triangles semblables. Ils ne sont pas forcément de même taille." },
    { q: "Les triangles de côtés 4 ; 6 ; 8 et 6 ; 9 ; 12 sont :", choices: ["égaux", "semblables", "ni égaux ni semblables", "rectangles"], answer: 1, explain: "$\\dfrac{6}{4} = \\dfrac{9}{6} = \\dfrac{12}{8} = 1{,}5$ : les côtés sont proportionnels, donc les triangles sont semblables." },
    { q: "Les triangles $ABC$ et $DEF$ sont semblables avec $\\widehat{A} = \\widehat{D}$ et $\\widehat{B} = \\widehat{E}$. Le côté homologue de $[AC]$ est :", choices: ["$[DE]$", "$[EF]$", "$[DF]$", "$[BC]$"], answer: 2, explain: "$[AC]$ est opposé à $\\widehat{B}$ ; son homologue est le côté opposé à $\\widehat{E}$, c'est-à-dire $[DF]$." },
    { q: "Un triangle a pour angles $50°$ et $60°$ ; un autre a pour angles $60°$ et $70°$. Ces triangles sont :", choices: ["semblables", "égaux", "non semblables", "on ne peut pas savoir"], answer: 0, explain: "Le troisième angle du premier est $70°$, celui du second est $50°$ : les deux triangles ont les angles $50°$, $60°$, $70°$." },
    { q: "Deux triangles ont chacun un côté de 5 cm compris entre deux angles de $40°$ et $75°$. Ils sont :", choices: ["semblables mais pas forcément égaux", "isocèles", "ni égaux ni semblables", "égaux"], answer: 3, explain: "Un côté de même longueur compris entre deux angles deux à deux égaux : c'est un cas d'égalité des triangles." },
    { q: "Un triangle $T'$ est un agrandissement de rapport 3 d'un triangle $T$ d'aire 5 cm². L'aire de $T'$ est :", choices: ["15 cm²", "45 cm²", "8 cm²", "135 cm²"], answer: 1, explain: "Les aires sont multipliées par $k^2 = 9$ : $5 \\times 9 = 45$ cm²." },
    { q: "Les triangles de côtés 3 ; 4 ; 5 et 6 ; 8 ; 11 sont-ils semblables ?", choices: ["Oui, de rapport 2", "Oui, car ils sont rectangles", "Non, car les quotients ne sont pas tous égaux", "Non, car ils n'ont pas le même périmètre"], answer: 2, explain: "$\\dfrac{6}{3} = 2$, $\\dfrac{8}{4} = 2$ mais $\\dfrac{11}{5} = 2{,}2$ : les côtés ne sont pas proportionnels." }
  ],
  exercises: [
    {
      title: "Calculs d'angles",
      level: 1,
      statement: `1. Dans le triangle $ABC$, $\\widehat{A} = 52°$ et $\\widehat{B} = 73°$. Calculer $\\widehat{C}$.
2. Le triangle $IJK$ est isocèle en $I$ et $\\widehat{J} = 64°$. Calculer $\\widehat{I}$.
3. Le triangle $DEF$ vérifie $\\widehat{D} = 55°$ et $\\widehat{E} = 73°$. Les triangles $ABC$ et $DEF$ sont-ils semblables ?`,
      solution: `**1.** La somme des angles d'un triangle vaut $180°$ : $\\widehat{C} = 180° - (52° + 73°) = 55°$.

**2.** Le triangle $IJK$ est isocèle en $I$, donc ses angles à la base sont égaux : $\\widehat{K} = \\widehat{J} = 64°$.

$\\widehat{I} = 180° - 2 \\times 64° = 52°$.

**3.** $\\widehat{F} = 180° - (55° + 73°) = 52°$.

Le triangle $ABC$ a pour angles $52°$, $73°$, $55°$ et le triangle $DEF$ a pour angles $55°$, $73°$, $52°$. Leurs angles sont deux à deux de même mesure : les triangles sont **semblables**.`
    },
    {
      title: "Deux triangles et leurs longueurs",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On considère deux triangles :

- $ABC$ avec $AB = 6$ cm, $BC = 9$ cm et $AC = 12$ cm ;
- $DEF$ avec $DE = 4$ cm, $EF = 6$ cm et $DF = 8$ cm.

1. Démontrer que les triangles $ABC$ et $DEF$ sont semblables.
2. Le triangle $ABC$ est-il rectangle ?
3. On admet que $\\widehat{BAC} \\approx 47°$. Quel angle du triangle $DEF$ a la même mesure ? Justifier.
4. L'aire du triangle $DEF$ est d'environ 11,6 cm². En déduire une valeur approchée de l'aire du triangle $ABC$.`,
      hints: ["Question 1 : range les longueurs de chaque triangle dans l'ordre croissant.", "Question 4 : $ABC$ est un agrandissement de $DEF$. Quel est son rapport ?"],
      solution: `**1.** On range les longueurs dans l'ordre croissant : $6$ ; $9$ ; $12$ pour $ABC$ et $4$ ; $6$ ; $8$ pour $DEF$.

$$\\dfrac{AB}{DE} = \\dfrac{6}{4} = 1{,}5 \\qquad \\dfrac{BC}{EF} = \\dfrac{9}{6} = 1{,}5 \\qquad \\dfrac{AC}{DF} = \\dfrac{12}{8} = 1{,}5$$

Les longueurs des côtés sont proportionnelles : les triangles $ABC$ et $DEF$ sont **semblables**.

**2.** Le plus long côté est $[AC]$.

- D'une part : $AC^2 = 12^2 = 144$.
- D'autre part : $AB^2 + BC^2 = 36 + 81 = 117$.

$144 \\neq 117$ : d'après la contraposée du théorème de Pythagore, $ABC$ **n'est pas rectangle**.

**3.** L'angle $\\widehat{BAC}$ est opposé au côté $[BC]$. Le côté homologue de $[BC]$ est $[EF]$, et l'angle opposé à $[EF]$ est $\\widehat{EDF}$. Dans deux triangles semblables, les angles opposés aux côtés homologues sont égaux : $\\widehat{EDF} \\approx 47°$.

**4.** $ABC$ est un agrandissement de $DEF$ de rapport $k = 1{,}5$. Les aires sont multipliées par $k^2 = 2{,}25$ :

$$\\text{Aire}(ABC) \\approx 11{,}6 \\times 2{,}25 \\approx 26{,}1 \\text{ cm²}$$`
    },
    {
      title: "Parallèles, angles et triangles semblables",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Les droites $(AD)$ et $(BC)$ se coupent en $O$ ; le point $O$ est entre $A$ et $D$, et entre $B$ et $C$. Les droites $(AB)$ et $(CD)$ sont parallèles.

On donne $\\widehat{OAB} = 38°$, $\\widehat{AOB} = 105°$, $OA = 3$ cm, $OD = 4{,}5$ cm et $AB = 4$ cm.

1. Calculer la mesure de l'angle $\\widehat{OBA}$.
2. Déterminer, en justifiant, la mesure de l'angle $\\widehat{ODC}$.
3. Démontrer que les triangles $OAB$ et $ODC$ sont semblables.
4. Calculer $CD$.`,
      hints: ["Question 2 : les angles $\\widehat{OAB}$ et $\\widehat{ODC}$ sont alternes-internes. Avec quelle sécante ?"],
      solution: `**1.** Dans le triangle $OAB$, la somme des angles vaut $180°$ :

$\\widehat{OBA} = 180° - (38° + 105°) = 37°$.

**2.** Les angles $\\widehat{OAB}$ (ou $\\widehat{DAB}$) et $\\widehat{ODC}$ (ou $\\widehat{ADC}$) sont alternes-internes, formés par les droites $(AB)$ et $(CD)$ et la sécante $(AD)$. Or $(AB) \\parallel (CD)$, donc ces angles sont égaux : $\\widehat{ODC} = 38°$.

**3.** Dans les triangles $OAB$ et $ODC$ :

- $\\widehat{OAB} = \\widehat{ODC}$ (question 2) ;
- $\\widehat{AOB} = \\widehat{DOC}$ car ces angles sont opposés par le sommet.

Les triangles ont deux angles deux à deux de même mesure : ils sont **semblables**.

**4.** Les sommets homologues sont $O \\leftrightarrow O$, $A \\leftrightarrow D$, $B \\leftrightarrow C$. Les côtés homologues sont proportionnels :

$$\\dfrac{OD}{OA} = \\dfrac{OC}{OB} = \\dfrac{DC}{AB} \\quad\\text{soit}\\quad \\dfrac{4{,}5}{3} = \\dfrac{DC}{4}$$

$$DC = \\dfrac{4{,}5 \\times 4}{3} = 6 \\text{ cm}$$`
    },
    {
      title: "Deux triangles égaux dans un parallélogramme",
      level: 2,
      statement: `$ABCD$ est un parallélogramme. On trace la diagonale $[AC]$.

1. Démontrer que les angles $\\widehat{BAC}$ et $\\widehat{DCA}$ sont égaux, ainsi que les angles $\\widehat{BCA}$ et $\\widehat{DAC}$.
2. En déduire que les triangles $ABC$ et $CDA$ sont égaux.
3. Quelle propriété du parallélogramme vient-on de démontrer sur les longueurs de ses côtés ?`,
      hints: ["Un parallélogramme a ses côtés opposés parallèles : pense aux angles alternes-internes avec la sécante $(AC)$.", "Les deux triangles ont un côté en commun."],
      solution: `**1.** $ABCD$ est un parallélogramme, donc $(AB) \\parallel (DC)$ et $(BC) \\parallel (AD)$.

- Les angles $\\widehat{BAC}$ et $\\widehat{DCA}$ sont alternes-internes, formés par les parallèles $(AB)$ et $(DC)$ et la sécante $(AC)$ : ils sont égaux.
- Les angles $\\widehat{BCA}$ et $\\widehat{DAC}$ sont alternes-internes, formés par les parallèles $(BC)$ et $(AD)$ et la sécante $(AC)$ : ils sont égaux.

**2.** Dans les triangles $ABC$ et $CDA$ :

- le côté $[AC]$ est commun ;
- $\\widehat{BAC} = \\widehat{DCA}$ ;
- $\\widehat{BCA} = \\widehat{DAC}$.

Ces triangles ont un côté de même longueur compris entre deux angles deux à deux de même mesure : ils sont **égaux**.

**3.** Les côtés homologues ont la même longueur : $AB = CD$ (opposés aux angles égaux $\\widehat{BCA}$ et $\\widehat{DAC}$) et $BC = DA$. On a démontré que **les côtés opposés d'un parallélogramme ont la même longueur**.`
    },
    {
      title: "Objectif mention : la hauteur du triangle rectangle",
      level: 3,
      statement: `$ABC$ est un triangle rectangle en $A$. On note $H$ le pied de la hauteur issue de $A$ : $H$ appartient à $[BC]$ et $(AH) \\perp (BC)$.

1. Démontrer que les triangles $ABH$ et $CBA$ sont semblables.
2. En déduire que $BA^2 = BH \\times BC$.
3. On admet que l'on démontre de même que $CA^2 = CH \\times CB$. Retrouver, à partir de ces deux égalités, le théorème de Pythagore dans le triangle $ABC$.
4. Application : $AB = 6$ cm et $AC = 8$ cm. Calculer $BC$, $BH$, $CH$ puis $AH$.`,
      hints: ["Question 1 : les deux triangles ont un angle en commun et chacun possède un angle droit.", "Question 3 : additionne les deux égalités et factorise par $BC$.", "Question 4 : pour $AH$, utilise la proportionnalité des côtés ou le théorème de Pythagore dans $ABH$."],
      solution: `**1.** Dans les triangles $ABH$ et $CBA$ :

- $\\widehat{ABH} = \\widehat{CBA}$ : c'est le même angle, de sommet $B$ ;
- $\\widehat{AHB} = \\widehat{CAB} = 90°$, car $(AH) \\perp (BC)$ et $ABC$ est rectangle en $A$.

Les triangles ont deux angles deux à deux de même mesure : ils sont **semblables**.

**2.** Les sommets homologues sont $B \\leftrightarrow B$, $H \\leftrightarrow A$ et $A \\leftrightarrow C$. Les côtés homologues sont proportionnels :

$$\\dfrac{BA}{BC} = \\dfrac{BH}{BA} = \\dfrac{AH}{CA}$$

De $\\dfrac{BA}{BC} = \\dfrac{BH}{BA}$, on tire par produit en croix : $BA^2 = BH \\times BC$.

**3.** On additionne les deux égalités :

$$BA^2 + CA^2 = BH \\times BC + CH \\times BC = BC \\times (BH + CH)$$

Comme $H$ appartient à $[BC]$, $BH + CH = BC$. Donc $BA^2 + CA^2 = BC \\times BC = BC^2$ : c'est le théorème de Pythagore.

**4.** $BC^2 = 6^2 + 8^2 = 100$, donc $BC = 10$ cm.

$BH = \\dfrac{BA^2}{BC} = \\dfrac{36}{10} = 3{,}6$ cm et $CH = \\dfrac{CA^2}{BC} = \\dfrac{64}{10} = 6{,}4$ cm (on vérifie : $3{,}6 + 6{,}4 = 10$).

D'après la question 2, $\\dfrac{AH}{CA} = \\dfrac{BA}{BC}$, donc $AH = \\dfrac{BA \\times CA}{BC} = \\dfrac{6 \\times 8}{10} = 4{,}8$ cm.

(Vérification avec Pythagore dans $ABH$ : $AH^2 = 6^2 - 3{,}6^2 = 36 - 12{,}96 = 23{,}04$ et $\\sqrt{23{,}04} = 4{,}8$.)`
    }
  ]
});
