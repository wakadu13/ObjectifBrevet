OB.add({
  id: "pc-atomes-molecules",
  subject: "physique",
  theme: "Organisation et transformations de la matière",
  title: "Atomes, molécules et structure de l'atome",
  order: 2,
  weight: 2,
  summary: `
## L'essentiel

Toute la matière est constituée d'**atomes**. Les atomes peuvent s'assembler en **molécules** ou se transformer en **ions**. Connaître la structure de l'atome permet de comprendre les formules chimiques, la classification périodique et, plus loin, les transformations chimiques.

## La structure de l'atome

Un atome est formé :

- d'un **noyau** central, chargé **positivement**, qui contient des **protons** (charge positive) et des **neutrons** (charge nulle). Protons et neutrons sont appelés **nucléons** ;
- d'**électrons**, chargés **négativement**, en mouvement autour du noyau.

> Le **numéro atomique** $Z$ est le nombre de protons du noyau. Il caractérise l'élément chimique : tous les atomes de carbone ont 6 protons.

> Un atome est **électriquement neutre** : il possède autant d'électrons (charges −) que de protons (charges +).

Méthode : pour un atome de numéro atomique $Z$ qui possède $A$ nucléons :

- nombre de protons : $Z$ ;
- nombre d'électrons : $Z$ ;
- nombre de neutrons : $A - Z$.

Exemple : l'atome d'aluminium ($Z = 13$, 27 nucléons) possède 13 protons, 13 électrons et $27 - 13 = 14$ neutrons.

## Ordres de grandeur

| | Dimension | Remarque |
|---|---|---|
| Atome | environ $10^{-10}$ m (0,1 nm) | |
| Noyau | environ $10^{-15}$ m | environ 100 000 fois plus petit que l'atome |

> La **masse** de l'atome est presque entièrement concentrée dans son **noyau** : les électrons sont environ 2 000 fois plus légers qu'un nucléon. Entre le noyau et les électrons, il y a du vide : la matière a une **structure lacunaire**.

## Symboles et formules

Chaque élément est représenté par un **symbole** : une majuscule, parfois suivie d'une minuscule.

| Élément | H | C | N | O | Na | Al | Cl | Fe | Cu | Zn |
|---|---|---|---|---|---|---|---|---|---|---|
| Nom | hydrogène | carbone | azote | oxygène | sodium | aluminium | chlore | fer | cuivre | zinc |
| $Z$ | 1 | 6 | 7 | 8 | 11 | 13 | 17 | 26 | 29 | 30 |

Une **molécule** est un assemblage d'atomes liés entre eux. Sa **formule** indique la nature et le nombre de ses atomes : l'indice, écrit en bas à droite du symbole, s'applique à l'atome qui le précède.

| Molécule | Formule | Composition |
|---|---|---|
| Dioxygène | O₂ | 2 atomes d'oxygène |
| Diazote | N₂ | 2 atomes d'azote |
| Dihydrogène | H₂ | 2 atomes d'hydrogène |
| Eau | H₂O | 2 atomes d'hydrogène, 1 d'oxygène |
| Dioxyde de carbone | CO₂ | 1 atome de carbone, 2 d'oxygène |
| Méthane | CH₄ | 1 atome de carbone, 4 d'hydrogène |

## La classification périodique

Les éléments chimiques connus (118) sont rangés dans un tableau par **numéro atomique croissant**. Les éléments d'une même **colonne** forment une **famille** : ils ont des propriétés chimiques voisines. La première version de ce tableau a été proposée par le chimiste russe Mendeleïev en 1869.

Dans une case, on lit le symbole, le nom et le numéro atomique de l'élément.

## Rédaction attendue au brevet

Pour donner la composition d'un atome, on justifie chaque nombre : « Le numéro atomique du fer est 26, donc son noyau contient 26 protons. L'atome est électriquement neutre, il possède donc aussi 26 électrons. »

## Pièges classiques

- Confondre **atome** et **molécule** : O désigne un atome d'oxygène, O₂ une molécule de dioxygène.
- Confondre **indice** et **coefficient** : dans « 2 H₂O », il y a 2 molécules, donc 4 atomes d'hydrogène et 2 atomes d'oxygène.
- Écrire « CO » pour le cobalt (Co) : la deuxième lettre d'un symbole est toujours une minuscule. CO est le monoxyde de carbone.
- Dire que le noyau est neutre : il est chargé positivement ; c'est l'atome entier qui est neutre.
`,
  cards: [
    { q: "De quoi est constitué un atome ?", a: "D'un noyau chargé positivement (protons et neutrons) et d'électrons chargés négativement qui se déplacent autour." },
    { q: "Que représente le numéro atomique $Z$ ?", a: "Le nombre de protons du noyau. Il caractérise l'élément chimique." },
    { q: "Pourquoi un atome est-il électriquement neutre ?", a: "Il possède autant d'électrons (charges négatives) que de protons (charges positives)." },
    { q: "Qu'appelle-t-on nucléons ?", a: "Les particules du noyau : les protons et les neutrons." },
    { q: "Quelle est la charge du proton, du neutron, de l'électron ?", a: "Proton : positive. Neutron : nulle. Électron : négative." },
    { q: "Quel est l'ordre de grandeur de la taille d'un atome ? D'un noyau ?", a: "Atome : $10^{-10}$ m (0,1 nm). Noyau : $10^{-15}$ m, soit environ 100 000 fois plus petit." },
    { q: "Où est concentrée la masse d'un atome ?", a: "Presque entièrement dans son noyau : les électrons ont une masse négligeable devant celle des nucléons." },
    { q: "Que signifie « la matière a une structure lacunaire » ?", a: "Elle est essentiellement constituée de vide : le noyau est minuscule par rapport à l'atome." },
    { q: "Comment calcule-t-on le nombre de neutrons d'un atome ?", a: "Nombre de nucléons − nombre de protons, soit $A - Z$." },
    { q: "Qu'est-ce qu'une molécule ?", a: "Un assemblage d'atomes liés entre eux. Sa formule donne la nature et le nombre des atomes." },
    { q: "Donne les formules de l'eau, du dioxygène, du dioxyde de carbone et du méthane.", a: "H₂O, O₂, CO₂ et CH₄." },
    { q: "Comment sont classés les éléments dans le tableau périodique ?", a: "Par numéro atomique croissant ; les éléments d'une même colonne (famille) ont des propriétés chimiques voisines." },
    { q: "Donne les symboles du fer, du cuivre, du zinc, du sodium et du chlore.", a: "Fe, Cu, Zn, Na et Cl." },
    { q: "Combien d'atomes de chaque sorte y a-t-il dans 3 CO₂ ?", a: "3 atomes de carbone et $3 \\times 2 = 6$ atomes d'oxygène." }
  ],
  qcm: [
    { q: "L'atome de sodium a pour numéro atomique $Z = 11$. Il possède :", choices: ["11 protons et 11 électrons", "11 protons et 11 neutrons, sans électron", "11 nucléons", "11 électrons et aucun proton"], answer: 0, explain: "$Z$ est le nombre de protons, et l'atome étant neutre il possède autant d'électrons : 11." },
    { q: "Le noyau d'un atome est :", choices: ["neutre", "chargé négativement", "chargé positivement", "tantôt positif, tantôt négatif"], answer: 2, explain: "Le noyau contient des protons (positifs) et des neutrons (neutres) : sa charge est positive. C'est l'atome entier qui est neutre." },
    { q: "Un atome de chlore possède 17 protons et 35 nucléons. Son nombre de neutrons est :", choices: ["17", "35", "52", "18"], answer: 3, explain: "Neutrons = nucléons − protons = $35 - 17 = 18$." },
    { q: "Le rapport entre le diamètre d'un atome et celui de son noyau est d'environ :", choices: ["10", "100 000", "1 000", "1 milliard"], answer: 1, explain: "$\\dfrac{10^{-10}}{10^{-15}} = 10^{5}$, soit 100 000." },
    { q: "La molécule de glucose a pour formule C₆H₁₂O₆. Elle contient au total :", choices: ["3 atomes", "18 atomes", "24 atomes", "12 atomes"], answer: 2, explain: "$6 + 12 + 6 = 24$ atomes : 6 de carbone, 12 d'hydrogène et 6 d'oxygène." },
    { q: "Dans l'écriture 2 H₂O, combien y a-t-il d'atomes d'hydrogène ?", choices: ["2", "4", "3", "6"], answer: 1, explain: "Il y a 2 molécules contenant chacune 2 atomes d'hydrogène : $2 \\times 2 = 4$." },
    { q: "Dans le tableau périodique, les éléments sont rangés par :", choices: ["ordre alphabétique", "date de découverte", "taille de l'atome", "numéro atomique croissant"], answer: 3, explain: "Le classement suit le numéro atomique $Z$, c'est-à-dire le nombre de protons." },
    { q: "La masse d'un atome est essentiellement due :", choices: ["à ses protons et à ses neutrons", "à ses électrons", "à ses protons uniquement", "au vide entre le noyau et les électrons"], answer: 0, explain: "La masse est concentrée dans le noyau, formé des nucléons (protons et neutrons). Les électrons sont environ 2 000 fois plus légers." },
    { q: "Laquelle de ces écritures désigne une molécule ?", choices: ["Fe", "Cu", "N₂", "Zn"], answer: 2, explain: "N₂ est la molécule de diazote, formée de deux atomes d'azote. Fe, Cu et Zn sont des symboles d'atomes." },
    { q: "Deux atomes appartiennent au même élément chimique s'ils ont le même nombre de :", choices: ["neutrons", "protons", "nucléons", "molécules"], answer: 1, explain: "C'est le nombre de protons (numéro atomique) qui définit l'élément." }
  ],
  exercises: [
    {
      title: "Composition de quelques atomes",
      level: 1,
      statement: `Compléter le tableau en justifiant la première ligne par des phrases.

| Atome | $Z$ | Nombre de nucléons | Protons | Neutrons | Électrons |
|---|---|---|---|---|---|
| Carbone | 6 | 12 | … | … | … |
| Oxygène | 8 | 16 | … | … | … |
| Sodium | 11 | 23 | … | … | … |
| Fer | 26 | 56 | … | … | … |`,
      solution: `Pour le carbone : $Z = 6$, donc le noyau contient **6 protons**. L'atome est électriquement neutre, il possède donc **6 électrons**. Le noyau contient 12 nucléons, dont 6 protons : il y a $12 - 6 = 6$ **neutrons**.

| Atome | Protons | Neutrons | Électrons |
|---|---|---|---|
| Carbone | 6 | 6 | 6 |
| Oxygène | 8 | 8 | 8 |
| Sodium | 11 | 12 | 11 |
| Fer | 26 | 30 | 26 |`
    },
    {
      title: "Le cuivre d'un fil électrique",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Les fils électriques sont le plus souvent en cuivre, un métal bon conducteur.

**Document 1 — Carte d'identité de l'atome de cuivre**

- Symbole : Cu
- Numéro atomique : $Z = 29$
- Nombre de nucléons : 63
- Masse d'un atome : $1{,}05 \\times 10^{-25}$ kg
- Diamètre de l'atome : environ $2{,}6 \\times 10^{-10}$ m

**Document 2 — Le fil étudié**

Un morceau de fil de cuivre dénudé a une masse de 3,15 g.

1. Donner la composition du noyau de l'atome de cuivre.
2. Combien d'électrons possède cet atome ? Justifier.
3. Où est concentrée la masse de l'atome ?
4. Convertir la masse du fil en kilogramme, puis calculer le nombre d'atomes de cuivre qu'il contient.
5. Combien d'atomes de cuivre faudrait-il aligner pour obtenir une longueur de 1,3 mm ?`,
      hints: ["Question 4 : nombre d'atomes = masse du fil ÷ masse d'un atome, dans la même unité.", "Question 5 : 1,3 mm = $1{,}3 \\times 10^{-3}$ m."],
      solution: `**1.** $Z = 29$ : le noyau contient **29 protons**. Il contient 63 nucléons, donc $63 - 29 = 34$ **neutrons**.

**2.** Un atome est électriquement neutre : il possède autant d'électrons que de protons, soit **29 électrons**.

**3.** La masse de l'atome est presque entièrement concentrée dans son **noyau**.

**4.** $m = 3{,}15$ g $= 3{,}15 \\times 10^{-3}$ kg.

$$N = \\dfrac{m_{\\text{fil}}}{m_{\\text{atome}}} = \\dfrac{3{,}15 \\times 10^{-3}}{1{,}05 \\times 10^{-25}} = 3{,}0 \\times 10^{22}$$

Le fil contient environ $3{,}0 \\times 10^{22}$ atomes de cuivre, soit trente mille milliards de milliards.

**5.** $1{,}3$ mm $= 1{,}3 \\times 10^{-3}$ m.

$$n = \\dfrac{1{,}3 \\times 10^{-3}}{2{,}6 \\times 10^{-10}} = 0{,}5 \\times 10^{7} = 5 \\times 10^{6}$$

Il faudrait aligner environ **5 millions** d'atomes.`
    },
    {
      title: "Lire des formules chimiques",
      level: 2,
      statement: `Le butane, utilisé dans certains briquets, a pour formule C₄H₁₀. L'éthanol, présent dans les solutions hydroalcooliques, a pour formule C₂H₆O.

1. Donner la composition d'une molécule de butane, puis d'une molécule d'éthanol.
2. Combien d'atomes de chaque sorte trouve-t-on dans 3 molécules de butane ?
3. Une molécule est formée de 3 atomes de carbone et de 8 atomes d'hydrogène. Écrire sa formule.
4. Les atomes de carbone ($Z = 6$), d'hydrogène ($Z = 1$) et d'oxygène ($Z = 8$) sont neutres. Combien d'électrons possède au total une molécule d'éthanol ?`,
      solution: `**1.** Butane : 4 atomes de carbone et 10 atomes d'hydrogène. Éthanol : 2 atomes de carbone, 6 atomes d'hydrogène et 1 atome d'oxygène.

**2.** Dans 3 C₄H₁₀ : $3 \\times 4 = 12$ atomes de carbone et $3 \\times 10 = 30$ atomes d'hydrogène.

**3.** C₃H₈ (c'est le propane).

**4.** Chaque atome neutre possède $Z$ électrons : $2 \\times 6 + 6 \\times 1 + 1 \\times 8 = 12 + 6 + 8 = 26$ électrons.`
    },
    {
      title: "Objectif mention : un atome presque vide",
      level: 3,
      statement: `On étudie l'atome de carbone ($Z = 6$, 12 nucléons).

Données :
- masse d'un nucléon : $1{,}67 \\times 10^{-27}$ kg ;
- masse d'un électron : $9{,}11 \\times 10^{-31}$ kg ;
- diamètre de l'atome : environ 100 000 fois celui du noyau.

1. Calculer la masse du noyau, puis la masse de l'ensemble des électrons de l'atome.
2. Combien de fois le noyau est-il plus lourd que l'ensemble des électrons ? Quel pourcentage de la masse de l'atome les électrons représentent-ils ? Conclure.
3. Pour construire une maquette, on représente le noyau par une balle de 4 cm de diamètre. Quel serait le diamètre de l'atome à la même échelle ? Commenter.
4. Rédiger en quelques lignes une explication de l'expression « structure lacunaire de la matière ».`,
      hints: ["La masse de l'atome est la somme de la masse du noyau et de celle des électrons.", "Question 3 : convertis le résultat en kilomètres."],
      solution: `**1.** Masse du noyau : $m_n = 12 \\times 1{,}67 \\times 10^{-27} = 2{,}00 \\times 10^{-26}$ kg.

L'atome est neutre, il possède 6 électrons : $m_e = 6 \\times 9{,}11 \\times 10^{-31} = 5{,}47 \\times 10^{-30}$ kg.

**2.** $\\dfrac{m_n}{m_e} = \\dfrac{2{,}00 \\times 10^{-26}}{5{,}47 \\times 10^{-30}} \\approx 3{,}7 \\times 10^{3}$ : le noyau est environ **3 700 fois** plus lourd que l'ensemble des électrons.

La masse de l'atome vaut $m_n + m_e \\approx 2{,}00 \\times 10^{-26}$ kg, donc la part des électrons est :

$$\\dfrac{5{,}47 \\times 10^{-30}}{2{,}00 \\times 10^{-26}} \\approx 2{,}7 \\times 10^{-4} = 0{,}027\\,\\%$$

Les électrons représentent moins de 0,03 % de la masse : la masse de l'atome est **concentrée dans le noyau**.

**3.** $4 \\text{ cm} \\times 100\\,000 = 400\\,000$ cm $= 4\\,000$ m $= 4$ km.

À cette échelle, l'atome serait une sphère de 4 km de diamètre avec, en son centre, une balle de 4 cm : presque tout le volume est vide.

**4.** Le noyau, qui contient presque toute la masse, est environ 100 000 fois plus petit que l'atome, et les électrons sont minuscules. Entre le noyau et les électrons, il n'y a rien : l'atome est donc essentiellement constitué de **vide**. Comme toute la matière est faite d'atomes, on dit qu'elle a une structure lacunaire (pleine de « lacunes », c'est-à-dire de vide).`
    }
  ]
});
