OB.add({
  id: "maths-espace",
  subject: "maths",
  theme: "Espace et géométrie",
  title: "Géométrie dans l'espace",
  order: 18,
  weight: 2,
  summary: `
## L'essentiel

Il faut savoir reconnaître les solides usuels et leurs patrons, se repérer dans un pavé droit et sur une sphère, et connaître la nature des **sections planes** (ce qu'on obtient quand on coupe un solide par un plan). Les calculs de volumes s'appuient sur le chapitre « Grandeurs ».

## Les solides usuels

| Solide | Description | Patron |
|---|---|---|
| **Pavé droit** (cube) | 6 faces rectangulaires, 8 sommets, 12 arêtes | 6 rectangles |
| **Prisme droit** | 2 bases polygonales superposables et parallèles, faces latérales rectangulaires | 2 polygones + des rectangles |
| **Cylindre** | 2 disques de même rayon, parallèles | 2 disques + 1 rectangle de longueur $2\\pi r$ |
| **Pyramide** | 1 base polygonale, faces latérales triangulaires qui se rejoignent au sommet | 1 polygone + des triangles |
| **Cône** | 1 disque de base et un sommet | 1 disque + 1 secteur de disque |
| **Boule** / sphère | points situés à une distance du centre inférieure ou égale au rayon / égale au rayon | pas de patron |

La **hauteur** d'une pyramide ou d'un cône est le segment issu du sommet et **perpendiculaire à la base**.

## Sections planes

> - Pavé droit coupé par un plan **parallèle à une face** : un rectangle de mêmes dimensions que cette face.
> - Pavé droit coupé par un plan **parallèle à une arête** : un rectangle.
> - Cylindre coupé par un plan **parallèle à la base** : un disque de même rayon que la base.
> - Cylindre coupé par un plan **parallèle à son axe** : un rectangle.
> - Pyramide ou cône coupé par un plan **parallèle à la base** : une **réduction** de la base.
> - Sphère coupée par un plan : un **cercle** (boule : un disque).

**Pyramide et cône.** Si le plan coupe la hauteur $[SO]$ en $O'$, le rapport de réduction est $k = \\dfrac{SO'}{SO}$. La petite pyramide (ou le petit cône) est une réduction du solide de départ : longueurs $\\times k$, aire de la section $\\times k^2$, volume $\\times k^3$.

**Sphère.** Si le plan est à la distance $d$ du centre d'une sphère de rayon $R$, le rayon $r$ du cercle de section vérifie, d'après le théorème de Pythagore :

$$r^2 = R^2 - d^2$$

Si le plan passe par le centre ($d = 0$), la section est un **grand cercle**, de rayon $R$. Si $d = R$, le plan est tangent : il touche la sphère en un seul point.

## Se repérer dans un pavé droit

En choisissant un sommet comme origine et les trois arêtes issues de ce sommet comme axes, tout point est repéré par trois nombres :

> (**abscisse** ; **ordonnée** ; **altitude**)

Exemple : dans le pavé $ABCDEFGH$ repéré depuis $A$ avec $AB = 5$, $AD = 3$, $AE = 2$ ($E$ au-dessus de $A$, $G$ au-dessus de $C$), on a $C(5\\,;3\\,;0)$ et $G(5\\,;3\\,;2)$.

## Se repérer sur la sphère terrestre

- L'**équateur** est le grand cercle qui sépare l'hémisphère Nord de l'hémisphère Sud. Les **parallèles** sont les cercles parallèles à l'équateur.
- Les **méridiens** sont les demi-grands cercles qui relient les deux pôles. Le méridien d'origine est celui de **Greenwich**.

> **Latitude** : angle qui repère le parallèle, de $0°$ (équateur) à $90°$ Nord ou Sud.
> **Longitude** : angle qui repère le méridien, de $0°$ (Greenwich) à $180°$ Est ou Ouest.

Un point de la Terre est repéré par ses deux coordonnées, par exemple ($45°$ N ; $5°$ E). Tous les points d'un même parallèle ont la même latitude ; tous les points d'un même méridien ont la même longitude.

## Rédaction attendue au brevet

Pour un calcul dans l'espace, on **isole un triangle** (souvent rectangle) dans un plan, on le nomme, on justifie l'angle droit (« $[SO]$ est la hauteur, donc $(SO)$ est perpendiculaire à la base »), puis on applique Pythagore, Thalès ou la trigonométrie comme dans le plan.

## Pièges classiques

- Se fier à la perspective cavalière : sur le dessin, les angles droits ne paraissent pas droits et les longueurs fuyantes sont réduites.
- Confondre latitude (Nord/Sud) et longitude (Est/Ouest).
- Multiplier le volume par $k$ au lieu de $k^3$ après une section parallèle à la base.
- Confondre sphère (surface) et boule (solide plein).
`,
  cards: [
    { q: "Combien de faces, de sommets et d'arêtes possède un pavé droit ?", a: "6 faces, 8 sommets, 12 arêtes." },
    { q: "Quelle est la différence entre une sphère et une boule ?", a: "La sphère est la surface (points à la distance $R$ du centre) ; la boule est le solide plein (points à une distance inférieure ou égale à $R$)." },
    { q: "De quoi est constitué le patron d'un cylindre de rayon $r$ et de hauteur $h$ ?", a: "De deux disques de rayon $r$ et d'un rectangle de dimensions $h$ et $2\\pi r$." },
    { q: "Qu'est-ce que la hauteur d'une pyramide ou d'un cône ?", a: "Le segment issu du sommet et perpendiculaire à la base." },
    { q: "Quelle est la section d'un pavé droit par un plan parallèle à une face ?", a: "Un rectangle de mêmes dimensions que cette face." },
    { q: "Quelle est la section d'un cylindre par un plan parallèle à sa base ? par un plan parallèle à son axe ?", a: "Parallèle à la base : un disque de même rayon. Parallèle à l'axe : un rectangle." },
    { q: "Quelle est la section d'une pyramide ou d'un cône par un plan parallèle à la base ?", a: "Une réduction de la base (polygone de même forme, ou disque plus petit)." },
    { q: "Quelle est la section d'une sphère par un plan ?", a: "Un cercle. Si le plan passe par le centre, c'est un grand cercle, de même rayon que la sphère." },
    { q: "Sphère de rayon $R$ coupée par un plan à la distance $d$ du centre : rayon $r$ de la section ?", a: "$r^2 = R^2 - d^2$ (théorème de Pythagore), soit $r = \\sqrt{R^2 - d^2}$." },
    { q: "Comment repère-t-on un point dans un pavé droit ?", a: "Par trois coordonnées : (abscisse ; ordonnée ; altitude)." },
    { q: "Qu'est-ce que la latitude d'un point de la Terre ?", a: "L'angle qui repère son parallèle par rapport à l'équateur : de $0°$ à $90°$ Nord ou Sud." },
    { q: "Qu'est-ce que la longitude d'un point de la Terre ?", a: "L'angle qui repère son méridien par rapport au méridien de Greenwich : de $0°$ à $180°$ Est ou Ouest." },
    { q: "Pyramide coupée par un plan parallèle à la base, rapport de réduction $k$ : que devient le volume ?", a: "Le volume de la petite pyramide est celui de la grande multiplié par $k^3$ (et l'aire de la section est celle de la base multipliée par $k^2$)." },
    { q: "Que sont l'équateur et un méridien ?", a: "L'équateur est le grand cercle à égale distance des deux pôles (latitude $0°$). Un méridien est un demi-grand cercle joignant les deux pôles." }
  ],
  qcm: [
    { q: "La section d'un cylindre par un plan parallèle à son axe est :", choices: ["un disque", "un rectangle", "un triangle", "une ellipse"], answer: 1, explain: "Un plan parallèle à l'axe coupe le cylindre selon un rectangle ; c'est un plan parallèle à la base qui donne un disque." },
    { q: "Une pyramide à base carrée est coupée par un plan parallèle à sa base. La section est :", choices: ["un triangle", "un rectangle non carré", "un trapèze", "un carré"], answer: 3, explain: "La section est une réduction de la base : elle a la même forme, donc c'est un carré." },
    { q: "Une sphère de rayon 5 cm est coupée par un plan situé à 3 cm de son centre. Le rayon du cercle de section est :", choices: ["4 cm", "2 cm", "8 cm", "$\\sqrt{34}$ cm"], answer: 0, explain: "$r^2 = 5^2 - 3^2 = 16$, donc $r = 4$ cm." },
    { q: "Dans le pavé $ABCDEFGH$ repéré depuis $A$ avec $AB = 4$ (abscisses), $AD = 3$ (ordonnées), $AE = 2$ (altitudes), $F$ étant au-dessus de $B$, les coordonnées de $F$ sont :", choices: ["$(4\\,;3\\,;2)$", "$(0\\,;3\\,;2)$", "$(4\\,;0\\,;2)$", "$(4\\,;3\\,;0)$"], answer: 2, explain: "$F$ est à la verticale de $B(4\\,;0\\,;0)$, à l'altitude 2 : $F(4\\,;0\\,;2)$." },
    { q: "Tous les points situés sur l'équateur ont :", choices: ["une longitude de $0°$", "une latitude de $0°$", "une latitude de $90°$", "la même longitude"], answer: 1, explain: "La latitude mesure l'écart par rapport à l'équateur : elle y vaut $0°$." },
    { q: "Deux villes situées sur le même méridien ont :", choices: ["la même latitude", "des latitudes opposées", "la même altitude", "la même longitude"], answer: 3, explain: "La longitude repère le méridien : deux points du même méridien ont la même longitude." },
    { q: "Un cône de volume 240 cm³ est coupé à mi-hauteur par un plan parallèle à sa base. Le volume du petit cône obtenu est :", choices: ["30 cm³", "120 cm³", "60 cm³", "80 cm³"], answer: 0, explain: "Rapport de réduction $k = \\dfrac{1}{2}$ ; le volume est multiplié par $k^3 = \\dfrac{1}{8}$ : $240 \\div 8 = 30$ cm³." },
    { q: "Le patron d'un cylindre de rayon 3 cm et de hauteur 10 cm comporte un rectangle de dimensions 10 cm et :", choices: ["$3\\pi$ cm", "$9\\pi$ cm", "$6\\pi$ cm", "6 cm"], answer: 2, explain: "La longueur du rectangle est le périmètre du disque de base : $2 \\times \\pi \\times 3 = 6\\pi$ cm." },
    { q: "Une pyramide dont la base est un pentagone possède :", choices: ["5 faces", "6 faces", "7 faces", "10 faces"], answer: 1, explain: "Une base et 5 faces latérales triangulaires : 6 faces en tout." },
    { q: "Dans un cube $ABCDEFGH$, le triangle $ACG$ ($G$ étant au-dessus de $C$) est :", choices: ["équilatéral", "isocèle en $C$", "quelconque", "rectangle en $C$"], answer: 3, explain: "L'arête $[CG]$ est perpendiculaire à la face $ABCD$, donc à la droite $(AC)$ contenue dans cette face. Il n'est pas isocèle : $AC = a\\sqrt{2}$ et $CG = a$." }
  ],
  exercises: [
    {
      title: "Se repérer dans un pavé droit",
      level: 1,
      statement: `$ABCDEFGH$ est un pavé droit : $ABCD$ est la face du dessous, et les sommets $E$, $F$, $G$, $H$ sont respectivement au-dessus de $A$, $B$, $C$, $D$.

On se repère depuis $A$ : l'abscisse se lit sur $[AB]$, l'ordonnée sur $[AD]$ et l'altitude sur $[AE]$. On donne $AB = 6$, $AD = 4$ et $AE = 3$.

1. Donner les coordonnées des points $B$, $C$, $H$ et $G$.
2. Donner les coordonnées du milieu $I$ de l'arête $[FG]$.
3. Quel sommet a pour coordonnées $(6\\,;0\\,;3)$ ?`,
      solution: `**1.** $B(6\\,;0\\,;0)$, $C(6\\,;4\\,;0)$, $H(0\\,;4\\,;3)$, $G(6\\,;4\\,;3)$.

**2.** $F(6\\,;0\\,;3)$ et $G(6\\,;4\\,;3)$ : le long de $[FG]$, seule l'ordonnée varie, de 0 à 4. Le milieu est $I(6\\,;2\\,;3)$.

**3.** Abscisse 6, ordonnée 0, altitude 3 : c'est le point situé au-dessus de $B$, donc **$F$**.`
    },
    {
      title: "La pyramide coupée",
      level: 2,
      brevet: true,
      points: 6,
      statement: `$SABCD$ est une pyramide régulière dont la base $ABCD$ est un carré de côté 6 cm et de centre $O$. Sa hauteur $[SO]$ mesure 9 cm.

On coupe cette pyramide par un plan parallèle à sa base, passant par le point $O'$ de $[SO]$ tel que $SO' = 3$ cm. La section est le quadrilatère $A'B'C'D'$.

1. Calculer le volume de la pyramide $SABCD$.
2. Quelle est la nature de la section $A'B'C'D'$ ? Calculer la longueur $A'B'$.
3. Calculer le volume de la pyramide $SA'B'C'D'$.
4. En déduire le volume du solide situé entre la base et la section (le « tronc de pyramide »).`,
      hints: ["Le rapport de réduction est $\\dfrac{SO'}{SO}$.", "Question 3 : multiplie le volume par $k^3$, ou applique directement la formule à la petite pyramide."],
      solution: `**1.** $V = \\dfrac{\\text{aire de la base} \\times \\text{hauteur}}{3} = \\dfrac{6^2 \\times 9}{3} = \\dfrac{324}{3} = 108$ cm³.

**2.** La section d'une pyramide par un plan parallèle à la base est une réduction de la base : $A'B'C'D'$ est un **carré**.

Le rapport de réduction est $k = \\dfrac{SO'}{SO} = \\dfrac{3}{9} = \\dfrac{1}{3}$.

Donc $A'B' = \\dfrac{1}{3} \\times 6 = 2$ cm.

**3.** Les volumes sont multipliés par $k^3 = \\left(\\dfrac{1}{3}\\right)^3 = \\dfrac{1}{27}$ :

$$V' = \\dfrac{108}{27} = 4 \\text{ cm³}$$

(Vérification : $\\dfrac{2^2 \\times 3}{3} = 4$ cm³.)

**4.** Volume du tronc de pyramide : $108 - 4 = 104$ cm³.`
    },
    {
      title: "Sur la sphère terrestre",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On assimile la Terre à une sphère de centre $O$ et de rayon 6 370 km.

1. Calculer la longueur de l'équateur, arrondie au kilomètre.
2. Deux points $A$ et $B$ sont situés sur le même méridien. Le point $A$ a pour latitude $45°$ Nord et le point $B$ a pour latitude $15°$ Sud.
   - Quel est l'angle $\\widehat{AOB}$ ?
   - Calculer la distance entre $A$ et $B$ en suivant le méridien, arrondie au kilomètre.
3. Un point $M$ est situé à la latitude $60°$ Nord. On note $H$ le centre de son parallèle : le triangle $OHM$ est rectangle en $H$ et $\\widehat{HMO} = 60°$.
   - Calculer le rayon $HM$ de ce parallèle.
   - Comparer la longueur de ce parallèle à celle de l'équateur.`,
      hints: ["Question 2 : un méridien est un demi-grand cercle ; la longueur d'un arc est proportionnelle à l'angle au centre.", "Question 3 : $[OM]$ est un rayon de la Terre ; c'est l'hypoténuse du triangle $OHM$."],
      solution: `**1.** L'équateur est un grand cercle, de rayon 6 370 km :

$$L = 2 \\times \\pi \\times 6\\,370 = 12\\,740\\pi \\approx 40\\,024 \\text{ km}$$

**2.** $A$ est à $45°$ au nord de l'équateur et $B$ à $15°$ au sud, sur le même méridien : $\\widehat{AOB} = 45° + 15° = 60°$.

L'arc $AB$ est porté par un grand cercle de longueur $12\\,740\\pi$ km. La longueur d'un arc est proportionnelle à l'angle au centre :

$$\\dfrac{60}{360} \\times 12\\,740\\pi = \\dfrac{12\\,740\\pi}{6} \\approx 6\\,671 \\text{ km}$$

**3.** Dans le triangle $OHM$ rectangle en $H$, l'hypoténuse est $[OM]$ avec $OM = 6\\,370$ km, et $[HM]$ est le côté adjacent à l'angle $\\widehat{HMO}$ :

$$\\cos(\\widehat{HMO}) = \\dfrac{HM}{OM} \\quad\\text{donc}\\quad HM = 6\\,370 \\times \\cos(60°) = 6\\,370 \\times 0{,}5 = 3\\,185 \\text{ km}$$

Le rayon du parallèle est la moitié du rayon de l'équateur, donc sa longueur est aussi la **moitié** de celle de l'équateur : $2 \\times \\pi \\times 3\\,185 = 6\\,370\\pi \\approx 20\\,012$ km.`
    },
    {
      title: "L'emballage cylindrique",
      level: 2,
      statement: `Une boîte de conserve a la forme d'un cylindre de rayon 4 cm et de hauteur 11 cm.

1. Décrire le patron de cette boîte et donner les dimensions exactes de chacune de ses parties.
2. Calculer l'aire de l'étiquette qui recouvre exactement la surface latérale, arrondie au cm².
3. On coupe la boîte par un plan parallèle à son axe, passant à 2,4 cm de cet axe. Quelle est la nature de la section ? Calculer ses dimensions.`,
      hints: ["Question 3 : vue de dessus, le plan coupe le disque de base selon une corde. Trace le rayon qui aboutit à une extrémité de la corde et la perpendiculaire du centre à la corde."],
      solution: `**1.** Le patron est formé de **deux disques** de rayon 4 cm (les bases) et d'un **rectangle** (la surface latérale) dont une dimension est la hauteur, 11 cm, et l'autre le périmètre de la base : $2 \\times \\pi \\times 4 = 8\\pi$ cm (environ 25,1 cm).

**2.** Aire de l'étiquette : $8\\pi \\times 11 = 88\\pi \\approx 276$ cm².

**3.** La section d'un cylindre par un plan parallèle à son axe est un **rectangle**. L'une de ses dimensions est la hauteur du cylindre : 11 cm.

L'autre dimension est la longueur de la corde $[MN]$ découpée dans le disque de base. Soit $O$ le centre du disque et $K$ le pied de la perpendiculaire à $(MN)$ passant par $O$ : $OK = 2{,}4$ cm, $OM = 4$ cm, et le triangle $OKM$ est rectangle en $K$. D'après le théorème de Pythagore :

$$KM^2 = OM^2 - OK^2 = 16 - 5{,}76 = 10{,}24 \\quad\\text{donc}\\quad KM = 3{,}2 \\text{ cm}$$

Le triangle $OMN$ est isocèle en $O$ (deux rayons), donc sa hauteur $(OK)$ coupe $[MN]$ en son milieu : $MN = 2 \\times 3{,}2 = 6{,}4$ cm.

La section est un rectangle de **11 cm sur 6,4 cm**.`
    },
    {
      title: "Objectif mention : couper une boule, couper un cube",
      level: 3,
      statement: `**Partie A — La boule**

Une boule de centre $O$ et de rayon $R = 13$ cm est coupée par un plan situé à 5 cm de $O$.

1. Calculer le rayon de la section, puis son aire arrondie au dixième de cm².
2. À quelle distance $d$ du centre faut-il placer le plan pour que l'aire de la section soit exactement **la moitié** de l'aire du disque obtenu en coupant par le centre ? Donner la valeur exacte en fonction de $R$, puis une valeur approchée au dixième pour $R = 13$ cm.

**Partie B — Le cube**

$ABCDEFGH$ est un cube d'arête 6 cm ($E$, $F$, $G$, $H$ respectivement au-dessus de $A$, $B$, $C$, $D$). On le coupe par le plan qui contient les arêtes $[AB]$ et $[HG]$.

3. Justifier que la section $ABGH$ est un rectangle et calculer son aire, en valeur exacte puis arrondie au dixième.
4. Ce plan partage le cube en deux solides. Quelle est leur nature ? Quel est le volume de chacun ?`,
      hints: ["Question 2 : écris l'aire de la section en fonction de $R$ et $d$, et celle du grand disque en fonction de $R$.", "Question 3 : $[BG]$ est la diagonale d'une face carrée."],
      solution: `**Partie A**

**1.** Soit $H$ le centre de la section et $M$ un point du cercle de section. Le triangle $OHM$ est rectangle en $H$, avec $OM = 13$ et $OH = 5$. D'après le théorème de Pythagore :

$$HM^2 = 13^2 - 5^2 = 169 - 25 = 144 \\quad\\text{donc}\\quad HM = 12 \\text{ cm}$$

Aire de la section : $\\pi \\times 12^2 = 144\\pi \\approx 452{,}4$ cm².

**2.** Pour un plan à la distance $d$ du centre, le rayon $r$ de la section vérifie $r^2 = R^2 - d^2$ : l'aire de la section est $\\pi (R^2 - d^2)$. L'aire du grand disque est $\\pi R^2$. On veut :

$$\\pi (R^2 - d^2) = \\dfrac{\\pi R^2}{2}$$

En divisant par $\\pi$ : $R^2 - d^2 = \\dfrac{R^2}{2}$, donc $d^2 = \\dfrac{R^2}{2}$ et, comme $d$ est positif :

$$d = \\dfrac{R}{\\sqrt{2}}$$

Pour $R = 13$ cm : $d = \\dfrac{13}{\\sqrt{2}} \\approx 9{,}2$ cm. Il faut s'éloigner de plus des deux tiers du rayon pour que l'aire soit seulement divisée par deux.

**Partie B**

**3.** L'arête $[AB]$ est perpendiculaire à la face $BCGF$, donc à toute droite de cette face passant par $B$, en particulier à $(BG)$ : l'angle $\\widehat{ABG}$ est droit. De même, $[HG]$ est perpendiculaire à cette face, donc $\\widehat{HGB}$ est droit. Enfin $[AB]$ et $[HG]$ sont parallèles et de même longueur (6 cm) : $ABGH$ est un parallélogramme ayant un angle droit, c'est un **rectangle**.

$[BG]$ est la diagonale du carré $BCGF$ de côté 6 cm. Dans le triangle $BCG$ rectangle en $C$ : $BG^2 = 6^2 + 6^2 = 72$, donc $BG = \\sqrt{72} = 6\\sqrt{2}$ cm.

Aire de $ABGH$ : $6 \\times 6\\sqrt{2} = 36\\sqrt{2} \\approx 50{,}9$ cm².

**4.** Le plan partage la face $BCGF$ en deux triangles rectangles superposables ($BCG$ et $BFG$), et de même la face opposée $ADHE$. Chaque solide est un **prisme droit à base triangulaire** : par exemple, celui qui contient $C$ a pour bases les triangles $BCG$ et $ADH$ et pour hauteur $AB = 6$ cm.

Volume : $\\dfrac{6 \\times 6}{2} \\times 6 = 108$ cm³. Les deux prismes sont superposables : chacun a un volume de **108 cm³**, soit la moitié du volume du cube ($6^3 = 216$ cm³).`
    }
  ]
});
