OB.add({
  id: "pc-transformations-chimiques",
  subject: "physique",
  theme: "Organisation et transformations de la matière",
  title: "Transformations chimiques",
  order: 3,
  weight: 3,
  summary: `
## L'essentiel

Lors d'une **transformation chimique**, des espèces chimiques disparaissent (les **réactifs**) et de nouvelles espèces apparaissent (les **produits**). Les atomes, eux, ne disparaissent pas : ils se **réarrangent** pour former de nouvelles molécules.

## Trois situations à distinguer

| Situation | Ce qui se passe | Exemple |
|---|---|---|
| Transformation **physique** | l'espèce reste la même, elle change d'état ou de forme | fusion de la glace |
| **Mélange** | les espèces sont toujours présentes, simplement mêlées | dissolution du sucre dans l'eau |
| Transformation **chimique** | des espèces disparaissent, de nouvelles apparaissent | combustion du carbone |

Indices d'une transformation chimique : apparition d'un gaz, d'un solide, changement de couleur, variation de température. Seul un **test d'identification** prouve qu'une nouvelle espèce s'est formée.

## Conservation de la masse et des atomes

> Au cours d'une transformation chimique, les **atomes se conservent** en nature et en nombre. Par conséquent, la **masse se conserve** : la masse des réactifs qui disparaissent est égale à la masse des produits qui se forment.

En revanche, les **molécules ne se conservent pas**.

Exemple : si 12 g de carbone réagissent avec 32 g de dioxygène, il se forme $12 + 32 = 44$ g de dioxyde de carbone.

## L'équation de réaction

On modélise la transformation par une **réaction chimique**, écrite sous forme d'**équation** : réactifs → produits.

> Une équation est **équilibrée (ajustée)** quand on trouve le même nombre d'atomes de chaque élément de part et d'autre de la flèche. On ajuste en plaçant des **coefficients** devant les formules, **sans jamais modifier les indices**.

Méthode pour la combustion du méthane, CH₄ + O₂ → CO₂ + H₂O :

1. Carbone : 1 à gauche, 1 à droite : rien à changer.
2. Hydrogène : 4 à gauche, 2 à droite : on écrit **2** H₂O.
3. Oxygène : à droite $2 + 2 = 4$ ; à gauche 2 : on écrit **2** O₂.

Résultat : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Conseil : terminer par l'élément présent dans un corps simple (ici l'oxygène de O₂).

## Les combustions

Une **combustion** est une transformation chimique entre un **combustible** et un **comburant** (le plus souvent le dioxygène de l'air), qui libère de l'énergie.

> Combustion du carbone : C + O₂ → CO₂.
> Combustion complète du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O.

Si le dioxygène manque, la combustion est **incomplète** : il se forme du carbone (fumées noires) et du **monoxyde de carbone** CO, gaz toxique, incolore et inodore.

## Tests d'identification à connaître

| Espèce | Test | Résultat positif |
|---|---|---|
| Dioxyde de carbone | eau de chaux | elle se **trouble** |
| Eau | sulfate de cuivre anhydre (blanc) | il devient **bleu** |
| Dioxygène | bûchette incandescente | elle se **rallume** |
| Dihydrogène | flamme approchée | **détonation** |

## Rédaction attendue au brevet

- Citer réactifs et produits en s'appuyant sur les documents (« l'eau de chaux se trouble, donc il s'est formé du dioxyde de carbone »).
- Pour un calcul de masse : écrire « D'après la conservation de la masse, … », poser l'égalité, calculer, donner l'unité.
- Pour vérifier une équation : compter les atomes de chaque élément à gauche et à droite.

## Pièges classiques

- Modifier un indice pour équilibrer (écrire H₂O₂ au lieu de 2 H₂O) : on change alors l'espèce chimique.
- Dire que « la masse diminue » lors d'une combustion : il faut compter aussi les gaz qui interviennent.
- Citer le diazote de l'air parmi les réactifs d'une combustion : il n'intervient pas.
- Confondre le dioxyde de carbone CO₂ (gaz à effet de serre) et le monoxyde de carbone CO (toxique).
`,
  cards: [
    { q: "Qu'est-ce qu'une transformation chimique ?", a: "Une transformation au cours de laquelle des espèces chimiques disparaissent (réactifs) et de nouvelles apparaissent (produits)." },
    { q: "Quelle différence entre réactif et produit ?", a: "Un réactif est consommé pendant la transformation ; un produit est formé." },
    { q: "Qu'est-ce qui se conserve lors d'une transformation chimique ?", a: "Les atomes (en nature et en nombre), donc la masse. Les molécules, elles, ne se conservent pas." },
    { q: "Énonce la conservation de la masse.", a: "La masse des réactifs consommés est égale à la masse des produits formés." },
    { q: "Que signifie « équilibrer une équation de réaction » ?", a: "Placer des coefficients devant les formules pour avoir le même nombre d'atomes de chaque élément des deux côtés de la flèche." },
    { q: "Lorsqu'on équilibre une équation, que n'a-t-on pas le droit de modifier ?", a: "Les indices des formules : les modifier changerait l'espèce chimique." },
    { q: "Écris l'équation de la combustion du carbone.", a: "C + O₂ → CO₂" },
    { q: "Écris l'équation de la combustion complète du méthane.", a: "CH₄ + 2 O₂ → CO₂ + 2 H₂O" },
    { q: "Quel test permet d'identifier le dioxyde de carbone ?", a: "L'eau de chaux : elle se trouble en présence de dioxyde de carbone." },
    { q: "Quel test permet d'identifier l'eau ?", a: "Le sulfate de cuivre anhydre, blanc, devient bleu au contact de l'eau." },
    { q: "Comment identifie-t-on le dioxygène ? Le dihydrogène ?", a: "Dioxygène : il rallume une bûchette incandescente. Dihydrogène : il produit une détonation à l'approche d'une flamme." },
    { q: "Qu'est-ce qu'une combustion incomplète et quel est son danger ?", a: "Une combustion qui manque de dioxygène. Elle produit du monoxyde de carbone (CO), gaz toxique, incolore et inodore." },
    { q: "Dans une combustion, que sont le combustible et le comburant ?", a: "Le combustible est l'espèce qui brûle (carbone, méthane…) ; le comburant est l'espèce qui permet la combustion (le dioxygène)." },
    { q: "La dissolution du sel dans l'eau est-elle une transformation chimique ?", a: "Non : c'est un mélange. Le sel et l'eau sont toujours présents, aucune nouvelle espèce n'est formée." }
  ],
  qcm: [
    { q: "Laquelle de ces situations est une transformation chimique ?", choices: ["la fusion d'un glaçon", "la dissolution du sucre dans le café", "l'évaporation de l'eau d'une flaque", "la combustion du bois"], answer: 3, explain: "Lors de la combustion, le bois et le dioxygène sont consommés et de nouvelles espèces se forment. Les trois autres sont des changements d'état ou un mélange." },
    { q: "Quels sont les produits de la combustion complète du méthane ?", choices: ["le méthane et le dioxygène", "le dioxyde de carbone et l'eau", "le carbone et le dihydrogène", "le dioxyde de carbone et le dioxygène"], answer: 1, explain: "CH₄ + 2 O₂ → CO₂ + 2 H₂O : les produits sont à droite de la flèche." },
    { q: "24 g de carbone réagissent entièrement avec 64 g de dioxygène. La masse de dioxyde de carbone formée est :", choices: ["88 g", "40 g", "64 g", "24 g"], answer: 0, explain: "Conservation de la masse : $24 + 64 = 88$ g." },
    { q: "Quel coefficient faut-il placer devant O₂ dans : C₃H₈ + … O₂ → 3 CO₂ + 4 H₂O ?", choices: ["3", "4", "5", "10"], answer: 2, explain: "À droite : $3 \\times 2 + 4 \\times 1 = 10$ atomes d'oxygène, soit 5 molécules O₂. L'erreur classique est de répondre 10 (nombre d'atomes)." },
    { q: "Au cours d'une transformation chimique, ce qui se conserve, c'est :", choices: ["le nombre de molécules", "le volume des gaz", "la nature des espèces chimiques", "le nombre d'atomes de chaque élément"], answer: 3, explain: "Les atomes se réarrangent mais ne sont ni créés ni détruits. Les molécules, elles, changent." },
    { q: "On recueille un gaz qui trouble l'eau de chaux. Ce gaz est :", choices: ["du dioxygène", "du dioxyde de carbone", "du dihydrogène", "de la vapeur d'eau"], answer: 1, explain: "Le trouble de l'eau de chaux est le test caractéristique du dioxyde de carbone." },
    { q: "L'équation 2 H₂ + O₂ → 2 H₂O est-elle équilibrée ?", choices: ["Oui : 4 H et 2 O de chaque côté", "Non : il y a 3 molécules à gauche et 2 à droite", "Non : il manque un atome d'oxygène à droite", "Oui, mais seulement si l'on écrit H₂O₂"], answer: 0, explain: "On compte les atomes, pas les molécules : 4 atomes d'hydrogène et 2 atomes d'oxygène de part et d'autre." },
    { q: "Le monoxyde de carbone est dangereux parce que :", choices: ["il est explosif", "il a une odeur très irritante", "il est toxique, incolore et inodore", "il trouble l'eau de chaux"], answer: 2, explain: "On ne peut ni le voir ni le sentir : c'est ce qui rend les combustions incomplètes (chauffage mal réglé, pièce mal aérée) si dangereuses." },
    { q: "Dans la combustion du carbone dans l'air, le diazote est :", choices: ["un réactif", "un produit", "le comburant", "une espèce qui n'intervient pas"], answer: 3, explain: "Le diazote est présent mais n'est ni consommé ni formé : il n'apparaît pas dans l'équation." },
    { q: "Un clou en fer rouille à l'air humide. La masse du clou rouillé est :", choices: ["plus petite que celle du clou neuf", "plus grande, car des atomes d'oxygène se sont fixés sur le fer", "identique, car la masse se conserve toujours", "impossible à comparer"], answer: 1, explain: "Le fer réagit avec le dioxygène : la masse du solide augmente de la masse de dioxygène consommé. La conservation porte sur l'ensemble des réactifs et des produits." }
  ],
  exercises: [
    {
      title: "Équilibrer des équations de réaction",
      level: 1,
      statement: `Ajuster les équations suivantes en plaçant les coefficients nécessaires.

1. … H₂ + … O₂ → … H₂O
2. … Cu + … O₂ → … CuO
3. … C₃H₈ + … O₂ → … CO₂ + … H₂O
4. … Fe + … O₂ → … Fe₃O₄`,
      hints: ["Compte les atomes de chaque élément à gauche puis à droite.", "Termine toujours par l'oxygène."],
      solution: `**1.** 2 H₂ + O₂ → 2 H₂O (4 H et 2 O de chaque côté).

**2.** 2 Cu + O₂ → 2 CuO (2 Cu et 2 O de chaque côté).

**3.** C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O (3 C, 8 H et 10 O de chaque côté).

**4.** 3 Fe + 2 O₂ → Fe₃O₄ (3 Fe et 4 O de chaque côté).`
    },
    {
      title: "Le réchaud à gaz",
      level: 2,
      brevet: true,
      points: 8,
      statement: `En randonnée, on utilise un réchaud alimenté par une cartouche de butane, de formule C₄H₁₀.

**Document 1 — Deux expériences réalisées au-dessus de la flamme**

- On place un verre froid et sec au-dessus de la flamme : de la buée se dépose. Du sulfate de cuivre anhydre mis au contact de cette buée devient bleu.
- On recueille les gaz produits dans un flacon, puis on y verse de l'eau de chaux et on agite : l'eau de chaux se trouble.

**Document 2 — Mesures**

La combustion complète de 58 g de butane consomme 208 g de dioxygène et produit 176 g de dioxyde de carbone.

**Document 3 — Notice de la cartouche (extrait rédigé pour l'exercice)**

« N'utiliser le réchaud que dans un endroit bien aéré. Ne jamais l'utiliser sous une tente fermée. »

1. Donner la composition de la molécule de butane.
2. À l'aide du document 1, identifier les deux produits de la combustion en justifiant.
3. Nommer les deux réactifs de cette combustion.
4. Recopier et ajuster l'équation de la réaction : 2 C₄H₁₀ + … O₂ → … CO₂ + … H₂O.
5. Calculer la masse d'eau produite par la combustion de 58 g de butane.
6. Une cartouche contient 232 g de butane. Quelle masse de dioxyde de carbone sa combustion complète produit-elle ?
7. Expliquer la consigne de sécurité du document 3.`,
      hints: ["Question 5 : utilise la conservation de la masse.", "Question 6 : 232 g, c'est combien de fois 58 g ?"],
      solution: `**1.** La molécule de butane est formée de 4 atomes de carbone et de 10 atomes d'hydrogène.

**2.** Le sulfate de cuivre anhydre devient bleu : la buée est de l'**eau**. L'eau de chaux se trouble : il s'est formé du **dioxyde de carbone**.

**3.** Les réactifs sont le **butane** et le **dioxygène** de l'air.

**4.** 2 C₄H₁₀ + **13** O₂ → **8** CO₂ + **10** H₂O.

Vérification : 8 C et 20 H de chaque côté ; oxygène : $13 \\times 2 = 26$ à gauche et $8 \\times 2 + 10 = 26$ à droite.

**5.** D'après la conservation de la masse :

$$m_{\\text{butane}} + m_{\\text{dioxygène}} = m_{\\text{dioxyde de carbone}} + m_{\\text{eau}}$$

$$m_{\\text{eau}} = 58 + 208 - 176 = 90 \\text{ g}$$

**6.** $232 = 4 \\times 58$. Les masses sont proportionnelles : $m = 4 \\times 176 = 704$ g de dioxyde de carbone.

**7.** Dans un endroit fermé, le dioxygène vient à manquer : la combustion devient **incomplète** et produit du **monoxyde de carbone**, un gaz toxique, incolore et inodore, qui peut provoquer une intoxication mortelle. Il faut donc aérer.`
    },
    {
      title: "Le comprimé effervescent",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On étudie ce qui se passe quand on plonge un comprimé effervescent dans l'eau.

**Document — Protocole et mesures**

- Expérience 1 : sur une balance, on pose un flacon **ouvert** contenant de l'eau et, à côté, un comprimé. La balance indique 186,4 g. On introduit le comprimé dans l'eau : une effervescence se produit. Quand elle a cessé, la balance indique 185,6 g.
- Expérience 2 : on recommence avec un flacon identique, que l'on **bouche hermétiquement** juste après avoir introduit le comprimé. La balance indique 186,4 g avant et 186,4 g après l'effervescence.
- Le gaz formé trouble l'eau de chaux.

1. Quelle observation montre qu'une transformation chimique a probablement lieu ?
2. Identifier le gaz formé en justifiant.
3. Que montre l'expérience 2 ?
4. Expliquer la diminution de masse observée dans l'expérience 1, puis calculer la masse de gaz qui s'est échappée.
5. Un élève affirme : « L'expérience 1 prouve que la masse ne se conserve pas lors d'une transformation chimique. » Que lui répondre ?`,
      solution: `**1.** L'**effervescence**, c'est-à-dire l'apparition de bulles de gaz : une nouvelle espèce chimique se forme.

**2.** Le gaz trouble l'eau de chaux : c'est du **dioxyde de carbone**.

**3.** Dans le flacon fermé, la masse est la même avant et après (186,4 g) : la **masse se conserve** au cours de la transformation chimique.

**4.** Dans le flacon ouvert, le dioxyde de carbone formé **s'échappe** dans l'air : sa masse n'est plus mesurée par la balance.

$m_{\\text{gaz}} = 186{,}4 - 185{,}6 = 0{,}8$ g.

**5.** La masse se conserve à condition de prendre en compte **tous** les réactifs et **tous** les produits, y compris les gaz. Dans l'expérience 1, un produit a quitté le flacon : la balance ne pèse plus l'ensemble du système. L'expérience 2, en système fermé, confirme la conservation.`
    },
    {
      title: "Objectif mention : le dioxyde de carbone d'une voiture",
      level: 3,
      statement: `On modélise l'essence par de l'octane, de formule C₈H₁₈. Une voiture consomme 6,0 L d'essence pour parcourir 100 km.

Données :
- masse volumique de l'essence : 0,75 kg/L ;
- la combustion complète de 114 g d'octane consomme 400 g de dioxygène et produit 162 g d'eau.

1. Ajuster l'équation de la combustion complète : 2 C₈H₁₈ + … O₂ → … CO₂ + … H₂O.
2. Calculer la masse de dioxyde de carbone produite par la combustion de 114 g d'octane.
3. Calculer la masse d'essence consommée pour 100 km.
4. En déduire la masse de dioxyde de carbone rejetée par kilomètre parcouru, en gramme.
5. La masse de dioxyde de carbone rejetée est supérieure à la masse d'essence brûlée. Est-ce contradictoire avec la conservation de la masse ? Expliquer.`,
      hints: ["Question 2 : conservation de la masse.", "Question 4 : la masse de CO₂ est proportionnelle à la masse d'octane brûlée."],
      solution: `**1.** 2 C₈H₁₈ + **25** O₂ → **16** CO₂ + **18** H₂O.

Vérification : 16 C et 36 H de chaque côté ; oxygène : $25 \\times 2 = 50$ à gauche, $16 \\times 2 + 18 = 50$ à droite.

**2.** D'après la conservation de la masse :

$$m_{\\text{CO}_2} = 114 + 400 - 162 = 352 \\text{ g}$$

**3.** $m = \\rho \\times V = 0{,}75 \\times 6{,}0 = 4{,}5$ kg, soit 4 500 g d'essence pour 100 km.

**4.** La masse de dioxyde de carbone est proportionnelle à la masse d'octane brûlée :

$$m_{\\text{CO}_2} = 4\\,500 \\times \\dfrac{352}{114} \\approx 13\\,900 \\text{ g pour 100 km}$$

Soit $\\dfrac{13\\,900}{100} \\approx 139$ g de dioxyde de carbone **par kilomètre**.

**5.** Il n'y a pas de contradiction. Le dioxyde de carbone contient les atomes de carbone de l'essence, mais aussi des atomes d'**oxygène** qui proviennent du **dioxygène de l'air**, l'autre réactif. La conservation de la masse porte sur l'ensemble : 114 g d'octane + 400 g de dioxygène = 352 g de dioxyde de carbone + 162 g d'eau, soit 514 g de chaque côté.`
    }
  ]
});
