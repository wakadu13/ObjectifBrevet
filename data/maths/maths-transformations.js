OB.add({
  id: "maths-transformations",
  subject: "maths",
  theme: "Espace et géométrie",
  title: "Transformations : symétries, translation, rotation, homothétie",
  order: 17,
  weight: 2,
  summary: `
## L'essentiel

Une **transformation** associe à chaque point du plan un point image. Au brevet, il faut savoir **reconnaître** une transformation sur une figure, un pavage ou une frise, la **décrire avec précision** et utiliser ses **propriétés**.

## Les cinq transformations

| Transformation | Définie par | Idée |
|---|---|---|
| **Symétrie axiale** | un axe (une droite) | pliage le long de l'axe ; la figure est retournée |
| **Symétrie centrale** | un centre $O$ | demi-tour autour de $O$ |
| **Translation** | un point et son image ($A \\mapsto B$) | glissement sans tourner : même direction, même sens, même longueur |
| **Rotation** | un centre, un angle, un sens | la figure tourne autour du centre |
| **Homothétie** | un centre et un rapport $k$ | agrandissement ou réduction depuis le centre |

Précisions à connaître :

- **Symétrie axiale** : l'axe est la **médiatrice** du segment joignant un point à son image.
- **Symétrie centrale** : le centre est le **milieu** du segment joignant un point à son image. C'est une rotation de $180°$.
- **Translation** qui transforme $A$ en $B$ : si $M'$ est l'image de $M$, alors $ABM'M$ est un parallélogramme (éventuellement aplati).
- **Rotation** de centre $O$ : $OM' = OM$ et l'angle $\\widehat{MOM'}$ est l'angle de la rotation. Le **sens direct** (ou anti-horaire) est le sens inverse des aiguilles d'une montre.

## L'homothétie

L'image $M'$ d'un point $M$ par l'homothétie de centre $O$ et de rapport $k$ est sur la droite $(OM)$, avec $OM' = |k| \\times OM$, où $|k|$ est le rapport sans son signe :

- si $k > 0$ : $M$ et $M'$ sont **du même côté** de $O$ ;
- si $k < 0$ : $M$ et $M'$ sont **de part et d'autre** de $O$.

| Rapport | Effet |
|---|---|
| $k > 1$ ou $k < -1$ | agrandissement |
| $-1 < k < 1$ (avec $k \\neq 0$) | réduction |
| $k = -1$ | symétrie centrale de centre $O$ |

> Par une homothétie de rapport $k$ : les longueurs sont multipliées par $|k|$, les aires par $k^2$, les volumes par $|k|^3$.

Une homothétie donne une configuration de Thalès : « triangle » si $k > 0$, « papillon » si $k < 0$.

## Propriétés de conservation

> Les **symétries**, les **translations** et les **rotations** conservent les longueurs, les angles, l'alignement, le parallélisme et les aires : la figure image est **superposable** à la figure de départ.

> Une **homothétie** conserve les angles, l'alignement et le parallélisme, mais **pas les longueurs** (sauf si $k = 1$ ou $k = -1$) : la figure image a la même forme.

De plus, par une translation, une symétrie centrale ou une homothétie, l'image d'une droite est une droite qui lui est **parallèle**.

## Frises, pavages, rosaces

- Une **frise** est obtenue en répétant un motif par une même **translation**, dans une seule direction.
- Un **pavage** recouvre le plan sans trou ni superposition, à l'aide de translations dans deux directions (et souvent de symétries ou de rotations à l'intérieur du motif).
- Une **rosace** est obtenue en répétant un motif par des **rotations** de même centre.

## Rédaction attendue au brevet

Il faut donner **tous** les éléments caractéristiques :

- « la symétrie axiale d'axe $(d)$ » ;
- « la symétrie centrale de centre $O$ » ;
- « la translation qui transforme $A$ en $B$ » ;
- « la rotation de centre $O$, d'angle $90°$, dans le sens anti-horaire » ;
- « l'homothétie de centre $O$ et de rapport $-2$ ».

## Pièges classiques

- Répondre « une rotation » sans préciser le centre, l'angle et le sens.
- Confondre symétrie axiale (figure **retournée**, comme dans un miroir) et symétrie centrale (demi-tour).
- Multiplier une aire par $k$ au lieu de $k^2$ dans une homothétie.
- Oublier qu'un rapport négatif place l'image de l'autre côté du centre.
`,
  cards: [
    { q: "Quels éléments définissent une symétrie axiale ? une symétrie centrale ?", a: "Symétrie axiale : son axe (une droite). Symétrie centrale : son centre (un point)." },
    { q: "Quels éléments définissent une translation ?", a: "Un point et son image : « la translation qui transforme $A$ en $B$ » (direction, sens et longueur du déplacement)." },
    { q: "Quels éléments définissent une rotation ?", a: "Son centre, son angle et son sens (horaire ou anti-horaire)." },
    { q: "Quels éléments définissent une homothétie ?", a: "Son centre et son rapport $k$ (nombre non nul, positif ou négatif)." },
    { q: "Que représente l'axe d'une symétrie axiale pour un point $M$ et son image $M'$ ?", a: "L'axe est la médiatrice du segment $[MM']$." },
    { q: "Que représente le centre $O$ d'une symétrie centrale pour un point $M$ et son image $M'$ ?", a: "$O$ est le milieu du segment $[MM']$." },
    { q: "À quelle rotation correspond la symétrie centrale de centre $O$ ?", a: "À la rotation de centre $O$ et d'angle $180°$ (demi-tour)." },
    { q: "Que conservent les symétries, les translations et les rotations ?", a: "Les longueurs, les angles, l'alignement, le parallélisme et les aires : l'image est superposable à la figure de départ." },
    { q: "Que conserve une homothétie ? Que ne conserve-t-elle pas ?", a: "Elle conserve les angles, l'alignement et le parallélisme, mais pas les longueurs (sauf si $k = 1$ ou $k = -1$)." },
    { q: "Homothétie de rapport $k$ : par combien sont multipliées les longueurs et les aires ?", a: "Les longueurs par $|k|$ (le rapport sans son signe), les aires par $k^2$." },
    { q: "Quel est l'effet d'une homothétie de rapport négatif ?", a: "L'image est de l'autre côté du centre : la figure est « retournée » d'un demi-tour (configuration papillon)." },
    { q: "Quelle homothétie est une symétrie centrale ?", a: "L'homothétie de rapport $-1$." },
    { q: "Quelle transformation permet de construire une frise ? une rosace ?", a: "Une frise : la translation (répétée dans une direction). Une rosace : la rotation (répétée autour d'un même centre)." },
    { q: "Quel est le sens direct (ou anti-horaire) ?", a: "Le sens inverse de celui des aiguilles d'une montre." }
  ],
  qcm: [
    { q: "Une figure « glisse » sans tourner ni se retourner. La transformation est :", choices: ["une rotation", "une symétrie axiale", "une translation", "une homothétie"], answer: 2, explain: "La translation fait glisser la figure : tous les points se déplacent dans la même direction, le même sens et de la même longueur." },
    { q: "Par une symétrie centrale, l'image d'un segment de 5 cm est :", choices: ["un segment de 5 cm", "un segment de 10 cm", "un segment de 2,5 cm", "une demi-droite"], answer: 0, explain: "La symétrie centrale conserve les longueurs." },
    { q: "Par une homothétie de rapport 3, un triangle d'aire 4 cm² a pour image un triangle d'aire :", choices: ["12 cm²", "7 cm²", "64 cm²", "36 cm²"], answer: 3, explain: "Les aires sont multipliées par $k^2 = 9$ : $4 \\times 9 = 36$ cm²." },
    { q: "Une homothétie de rapport $-0{,}5$ est :", choices: ["un agrandissement", "une réduction, l'image étant de l'autre côté du centre", "une réduction, l'image étant du même côté du centre", "une symétrie centrale"], answer: 1, explain: "$-1 < -0{,}5 < 1$ : c'est une réduction. Le rapport est négatif : l'image est de l'autre côté du centre." },
    { q: "Dans le repère d'origine $O$, l'image du point $A(3\\,;2)$ par la symétrie centrale de centre $O$ est :", choices: ["$(-3\\,;-2)$", "$(3\\,;-2)$", "$(-3\\,;2)$", "$(2\\,;3)$"], answer: 0, explain: "$O$ doit être le milieu de $[AA']$ : les deux coordonnées changent de signe." },
    { q: "La translation qui transforme $A(1\\,;2)$ en $B(4\\,;1)$ transforme $C(0\\,;5)$ en :", choices: ["$(4\\,;6)$", "$(-3\\,;6)$", "$(3\\,;4)$", "$(5\\,;3)$"], answer: 2, explain: "De $A$ à $B$ : $+3$ en abscisse, $-1$ en ordonnée. Donc $C$ devient $(0 + 3\\,;5 - 1) = (3\\,;4)$." },
    { q: "Pour décrire complètement une rotation, il faut donner :", choices: ["son centre", "son centre et son angle", "son axe et son angle", "son centre, son angle et son sens"], answer: 3, explain: "Sans le sens (horaire ou anti-horaire), la rotation n'est pas entièrement déterminée." },
    { q: "Quelle transformation ne conserve pas les longueurs en général ?", choices: ["La translation", "L'homothétie", "La rotation", "La symétrie axiale"], answer: 1, explain: "L'homothétie multiplie les longueurs par $|k|$. Les trois autres donnent une image superposable." },
    { q: "Par une homothétie de centre $O$ et de rapport 2, l'image $M'$ d'un point $M$ tel que $OM = 3$ cm vérifie :", choices: ["$OM' = 5$ cm", "$MM' = 6$ cm", "$OM' = 6$ cm, avec $M'$ sur la demi-droite $[OM)$", "$OM' = 6$ cm, avec $O$ entre $M$ et $M'$"], answer: 2, explain: "$OM' = 2 \\times 3 = 6$ cm, et comme le rapport est positif, $M'$ est du même côté de $O$ que $M$." },
    { q: "Un carré tourne autour de son centre. Quel est le plus petit angle de rotation (non nul) qui le superpose à lui-même ?", choices: ["$90°$", "$45°$", "$180°$", "$360°$"], answer: 0, explain: "Un carré a 4 sommets régulièrement répartis autour du centre : $360° \\div 4 = 90°$." }
  ],
  exercises: [
    {
      title: "Images dans un repère",
      level: 1,
      statement: `Dans un repère d'origine $O$, on considère le triangle $ABC$ avec $A(2\\,;1)$, $B(5\\,;1)$ et $C(5\\,;3)$.

1. Donner les coordonnées des images de $A$, $B$, $C$ par la symétrie centrale de centre $O$.
2. Donner les coordonnées des images de $A$, $B$, $C$ par la symétrie axiale d'axe l'axe des ordonnées.
3. Donner les coordonnées des images de $B$ et $C$ par la translation qui transforme $A$ en $A'(4\\,;4)$.`,
      hints: ["Question 3 : de combien avance-t-on en abscisse et en ordonnée pour aller de $A$ à $A'$ ?"],
      solution: `**1.** Par la symétrie de centre $O$, les deux coordonnées sont remplacées par leurs opposées : $A_1(-2\\,;-1)$, $B_1(-5\\,;-1)$, $C_1(-5\\,;-3)$.

**2.** Par la symétrie d'axe l'axe des ordonnées, l'abscisse est remplacée par son opposée et l'ordonnée ne change pas : $A_2(-2\\,;1)$, $B_2(-5\\,;1)$, $C_2(-5\\,;3)$.

**3.** Pour aller de $A(2\\,;1)$ à $A'(4\\,;4)$, on ajoute 2 à l'abscisse et 3 à l'ordonnée. Il en est de même pour tous les points :

$B'(5 + 2\\,;1 + 3) = (7\\,;4)$ et $C'(5 + 2\\,;3 + 3) = (7\\,;6)$.`
    },
    {
      title: "Agrandir et réduire un triangle",
      level: 2,
      brevet: true,
      points: 6,
      statement: `$ABC$ est un triangle rectangle en $B$ avec $AB = 3$ cm et $BC = 4$ cm.

1. Calculer $AC$, puis l'aire du triangle $ABC$.
2. On construit l'image $AB'C'$ du triangle $ABC$ par l'homothétie de centre $A$ et de rapport $2{,}5$.
   - Calculer $AB'$, $B'C'$ et $AC'$.
   - Que peut-on dire des droites $(BC)$ et $(B'C')$ ?
   - Calculer l'aire du triangle $AB'C'$ de deux façons.
3. On construit l'image $AB''C''$ du triangle $ABC$ par l'homothétie de centre $A$ et de rapport $-0{,}5$. Décrire la position du point $B''$ et donner l'aire du triangle $AB''C''$.`,
      hints: ["L'image du centre d'une homothétie est lui-même.", "Le triangle image est lui aussi rectangle : l'homothétie conserve les angles."],
      solution: `**1.** $ABC$ est rectangle en $B$. D'après le théorème de Pythagore : $AC^2 = AB^2 + BC^2 = 9 + 16 = 25$, donc $AC = 5$ cm.

Aire : $\\dfrac{AB \\times BC}{2} = \\dfrac{3 \\times 4}{2} = 6$ cm².

**2.** Par une homothétie de rapport $2{,}5$, les longueurs sont multipliées par $2{,}5$ :

- $AB' = 2{,}5 \\times 3 = 7{,}5$ cm ;
- $B'C' = 2{,}5 \\times 4 = 10$ cm ;
- $AC' = 2{,}5 \\times 5 = 12{,}5$ cm.

Par une homothétie, l'image d'une droite est une droite parallèle : $(B'C') \\parallel (BC)$.

Aire, première façon : les aires sont multipliées par $2{,}5^2 = 6{,}25$, donc l'aire de $AB'C'$ est $6 \\times 6{,}25 = 37{,}5$ cm².

Seconde façon : l'homothétie conserve les angles, donc $AB'C'$ est rectangle en $B'$ et son aire est $\\dfrac{7{,}5 \\times 10}{2} = 37{,}5$ cm².

**3.** Le rapport est négatif : $B''$ est sur la droite $(AB)$, **de l'autre côté de $A$** par rapport à $B$, à la distance $AB'' = 0{,}5 \\times 3 = 1{,}5$ cm de $A$.

Les aires sont multipliées par $(-0{,}5)^2 = 0{,}25$ : l'aire de $AB''C''$ est $6 \\times 0{,}25 = 1{,}5$ cm².`
    },
    {
      title: "Reconnaître des transformations",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Dans un repère d'origine $O$ (unité : 1 carreau), le motif n° 1 est le triangle de sommets $O(0\\,;0)$, $P(2\\,;0)$ et $Q(0\\,;1)$. On a construit cinq autres triangles :

| Motif | Images de $O$, $P$, $Q$ (dans cet ordre) |
|---|---|
| n° 2 | $(3\\,;0)$, $(5\\,;0)$, $(3\\,;1)$ |
| n° 3 | $(0\\,;0)$, $(-2\\,;0)$, $(0\\,;-1)$ |
| n° 4 | $(0\\,;0)$, $(0\\,;2)$, $(-1\\,;0)$ |
| n° 5 | $(0\\,;0)$, $(6\\,;0)$, $(0\\,;3)$ |
| n° 6 | $(4\\,;0)$, $(2\\,;0)$, $(4\\,;1)$ |

1. Pour chacun des motifs n° 2 à n° 6, indiquer la transformation qui permet de l'obtenir à partir du motif n° 1, en précisant ses éléments caractéristiques. (Il est conseillé de faire la figure sur un quadrillage.)
2. Calculer l'aire du motif n° 1. En déduire, sans nouveau calcul de base et de hauteur, l'aire de chacun des autres motifs.`,
      hints: ["Motif n° 6 : quel point est sa propre image ? L'axe passe par ce point.", "Motif n° 4 : le point $P$, situé sur l'axe des abscisses, se retrouve sur l'axe des ordonnées."],
      solution: `**1.**

- **Motif n° 2** : chaque abscisse augmente de 3, les ordonnées ne changent pas. C'est la **translation** qui transforme $O$ en le point $(3\\,;0)$.
- **Motif n° 3** : toutes les coordonnées sont remplacées par leurs opposées. C'est la **symétrie centrale de centre $O$** (ou la rotation de centre $O$ et d'angle $180°$).
- **Motif n° 4** : $O$ est fixe, $P(2\\,;0)$ devient $(0\\,;2)$ et $Q(0\\,;1)$ devient $(-1\\,;0)$ : chaque point a tourné d'un quart de tour autour de $O$. C'est la **rotation de centre $O$, d'angle $90°$, dans le sens anti-horaire**.
- **Motif n° 5** : $O$ est fixe et toutes les coordonnées sont multipliées par 3. C'est l'**homothétie de centre $O$ et de rapport 3**.
- **Motif n° 6** : $P(2\\,;0)$ est sa propre image ; $O(0\\,;0)$ devient $(4\\,;0)$ et $Q(0\\,;1)$ devient $(4\\,;1)$ : les ordonnées sont conservées et la figure est retournée. C'est la **symétrie axiale** dont l'axe est la droite parallèle à l'axe des ordonnées passant par $P$ (cette droite est bien la médiatrice des segments joignant $O$ et $Q$ à leurs images).

**2.** Le motif n° 1 est un triangle rectangle en $O$ : son aire est $\\dfrac{2 \\times 1}{2} = 1$ carreau.

Les translations, symétries et rotations conservent les aires : les motifs n° 2, 3, 4 et 6 ont aussi une aire de **1 carreau**.

L'homothétie de rapport 3 multiplie les aires par $3^2 = 9$ : le motif n° 5 a une aire de **9 carreaux**.`
    },
    {
      title: "La rosace",
      level: 2,
      statement: `On construit une rosace en faisant tourner un motif autour d'un point $O$. Le motif est reproduit par des rotations successives de centre $O$ et de même angle, dans le sens horaire, jusqu'à revenir à la position de départ. La rosace complète comporte 8 motifs régulièrement répartis.

1. Quel est l'angle de la rotation qui fait passer d'un motif au suivant ?
2. Par quelle rotation passe-t-on du motif n° 1 au motif n° 4 ?
3. Quelle autre transformation, vue en cours, permet de passer du motif n° 1 au motif n° 5 ?
4. Le motif n° 1 a un périmètre de 14 cm. Quel est le périmètre du motif n° 6 ? Justifier.`,
      solution: `**1.** Les 8 motifs se répartissent régulièrement sur un tour complet : $360° \\div 8 = 45°$. L'angle est de **45°**.

**2.** Du motif n° 1 au motif n° 4, on applique 3 fois la rotation : $3 \\times 45° = 135°$. C'est la rotation de centre $O$, d'angle $135°$, dans le sens horaire.

**3.** Du motif n° 1 au motif n° 5 : $4 \\times 45° = 180°$. Une rotation d'angle $180°$ est un demi-tour : c'est la **symétrie centrale de centre $O$**.

**4.** Une rotation conserve les longueurs, donc les périmètres : le motif n° 6 a aussi un périmètre de **14 cm**.`
    },
    {
      title: "Objectif mention : enchaîner deux symétries centrales",
      level: 3,
      statement: `**Partie A — Conjecture dans un repère**

On donne $A(1\\,;2)$ et $B(4\\,;3)$.

1. Soit $M(0\\,;0)$. Déterminer les coordonnées de $M_1$, symétrique de $M$ par rapport à $A$, puis de $M_2$, symétrique de $M_1$ par rapport à $B$.
2. Recommencer avec $N(2\\,;5)$ : déterminer $N_1$ puis $N_2$.
3. Quelle transformation semble faire passer directement de $M$ à $M_2$ et de $N$ à $N_2$ ?

**Partie B — Démonstration**

$A$ et $B$ sont deux points distincts, et $M$ un point qui n'appartient pas à la droite $(AB)$. On note $M_1$ le symétrique de $M$ par rapport à $A$, et $M_2$ le symétrique de $M_1$ par rapport à $B$.

4. Démontrer que les droites $(AB)$ et $(MM_2)$ sont parallèles.
5. Démontrer que $MM_2 = 2 \\times AB$.
6. Conclure : que peut-on dire de l'enchaînement de deux symétries centrales ?`,
      hints: ["Partie A : $A$ est le milieu de $[MM_1]$. Pour aller de $M$ à $A$ on fait un certain déplacement ; on le refait pour aller de $A$ à $M_1$.", "Partie B : place-toi dans le triangle $M_1MM_2$ et pense à la réciproque du théorème de Thalès."],
      solution: `**Partie A**

**1.** $A$ est le milieu de $[MM_1]$. De $M(0\\,;0)$ à $A(1\\,;2)$ : $+1$ en abscisse et $+2$ en ordonnée. On recommence à partir de $A$ : $M_1(2\\,;4)$.

$B$ est le milieu de $[M_1M_2]$. De $M_1(2\\,;4)$ à $B(4\\,;3)$ : $+2$ et $-1$. Donc $M_2(6\\,;2)$.

**2.** De $N(2\\,;5)$ à $A(1\\,;2)$ : $-1$ et $-3$. Donc $N_1(0\\,;-1)$.

De $N_1(0\\,;-1)$ à $B(4\\,;3)$ : $+4$ et $+4$. Donc $N_2(8\\,;7)$.

**3.** De $M(0\\,;0)$ à $M_2(6\\,;2)$ : $+6$ et $+2$. De $N(2\\,;5)$ à $N_2(8\\,;7)$ : $+6$ et $+2$.

Le déplacement est le même : il semble s'agir d'une **translation**. De plus, de $A$ à $B$ le déplacement est $+3$ et $+1$ : celui de la translation est le double.

**Partie B**

**4.** Par définition de la symétrie centrale, $A$ est le milieu de $[M_1M]$ et $B$ est le milieu de $[M_1M_2]$. Comme $M$ n'est pas sur $(AB)$, les points $M_1$, $M$, $M_2$ forment un triangle.

Les points $M_1$, $A$, $M$ d'une part et $M_1$, $B$, $M_2$ d'autre part sont alignés dans le même ordre, et :

$$\\dfrac{M_1A}{M_1M} = \\dfrac{1}{2} \\qquad\\text{et}\\qquad \\dfrac{M_1B}{M_1M_2} = \\dfrac{1}{2}$$

Les rapports sont égaux : d'après la réciproque du théorème de Thalès, $(AB) \\parallel (MM_2)$.

**5.** Les droites $(MA)$ et $(M_2B)$ sont sécantes en $M_1$ et $(AB) \\parallel (MM_2)$. D'après le théorème de Thalès :

$$\\dfrac{AB}{MM_2} = \\dfrac{M_1A}{M_1M} = \\dfrac{1}{2} \\quad\\text{donc}\\quad MM_2 = 2 \\times AB$$

**6.** Quel que soit le point $M$, le segment $[MM_2]$ est parallèle à $(AB)$ et de longueur $2 \\times AB$, toujours dans le sens « de $A$ vers $B$ ». Le déplacement de $M$ à $M_2$ ne dépend donc pas du point $M$ choisi.

Enchaîner la symétrie de centre $A$ puis la symétrie de centre $B$ revient à effectuer une **translation** : celle qui transforme $A$ en le symétrique de $A$ par rapport à $B$ (déplacement de même direction et de même sens que de $A$ vers $B$, de longueur double).`
    }
  ]
});
