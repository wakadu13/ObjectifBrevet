OB.add({
  id: "svt-genetique",
  subject: "svt",
  theme: "Le vivant et son évolution",
  title: "Génétique : ADN, chromosomes, gènes et allèles",
  order: 1,
  weight: 3,
  summary: `
## L'essentiel

Chaque être vivant possède des **caractères héréditaires**, transmis par ses parents. Ils dépendent d'une **information génétique** contenue dans le noyau de chaque cellule. Ce chapitre explique où se trouve cette information, comment elle se conserve dans le corps et pourquoi chaque individu est pourtant unique.

## Du noyau à l'allèle

| Niveau | Ce qu'il faut savoir |
|---|---|
| **ADN** | Longue molécule, support de l'information génétique, présente dans le noyau |
| **Chromosome** | Une molécule d'ADN très enroulée, visible pendant la division cellulaire |
| **Gène** | Portion d'ADN qui détermine un caractère héréditaire (exemple : groupe sanguin) |
| **Allèle** | Une version d'un gène (exemples : allèles A, B et O du gène du groupe sanguin) |

> Une cellule humaine contient **46 chromosomes**, soit **23 paires** : 22 paires communes aux deux sexes et une paire de chromosomes sexuels, **XX** chez la femme, **XY** chez l'homme.

Le **caryotype** est le classement des chromosomes d'une cellule par paires et par taille. Il permet de repérer le sexe et une anomalie du nombre de chromosomes (trisomie 21 : trois chromosomes 21, donc 47 chromosomes).

Chaque gène occupe la même position sur les deux chromosomes d'une paire : on possède donc **deux allèles** de chaque gène, identiques ou différents. Un allèle **dominant** s'exprime même en un seul exemplaire ; un allèle **récessif** ne s'exprime que s'il est présent en deux exemplaires.

## Conserver l'information : la mitose

Avant de se diviser, la cellule **copie son ADN** : chaque chromosome passe de un à deux exemplaires identiques, encore attachés. Pendant la **mitose**, ces deux exemplaires se séparent.

> La mitose produit **deux cellules génétiquement identiques** à la cellule de départ : 46 chromosomes chacune. Toutes les cellules du corps ont donc la même information génétique.

## Créer de la diversité : méiose et fécondation

- La **méiose** fabrique les gamètes (spermatozoïdes, ovules). Les chromosomes de chaque paire se séparent **au hasard** : un gamète ne reçoit que **23 chromosomes**, un de chaque paire, donc un seul allèle de chaque gène.
- La **fécondation** réunit au hasard un spermatozoïde et un ovule : la cellule-œuf retrouve **46 chromosomes**, une moitié venant du père, l'autre de la mère.

Ces deux hasards successifs expliquent que chaque individu soit **unique** (sauf les vrais jumeaux). Les **mutations**, modifications de l'ADN, créent de nouveaux allèles : elles sont à l'origine de la diversité des allèles.

## Méthode : le tableau de croisement

1. Écrire les deux allèles de chaque parent.
2. Indiquer les gamètes possibles de chacun (un seul allèle par gamète).
3. Remplir le tableau : chaque case est une fécondation possible.
4. Conclure par des proportions (« 1 risque sur 4 », « 25 % »).

## Pièges classiques

- Confondre **gène** (le caractère concerné) et **allèle** (la version).
- Écrire qu'un gamète contient 23 paires : il contient 23 chromosomes, **un seul de chaque paire**.
- Dire que c'est la mère qui détermine le sexe : l'ovule porte toujours X, c'est le spermatozoïde (X ou Y) qui fait la différence.
- Croire qu'un caractère récessif « disparaît » : deux parents porteurs sains peuvent le transmettre.
`,
  cards: [
    { q: "Où se trouve l'information génétique dans une cellule ?", a: "Dans le **noyau**, portée par les chromosomes, eux-mêmes constitués d'ADN." },
    { q: "Qu'est-ce qu'un chromosome ?", a: "Une molécule d'ADN très enroulée, visible au microscope pendant la division de la cellule." },
    { q: "Qu'est-ce qu'un gène ?", a: "Une portion d'ADN (donc de chromosome) qui porte une information déterminant un caractère héréditaire." },
    { q: "Qu'est-ce qu'un allèle ?", a: "Une version d'un gène. Exemple : les allèles A, B et O du gène du groupe sanguin." },
    { q: "Combien de chromosomes contient une cellule humaine (hors gamètes) ?", a: "46 chromosomes, soit 23 paires." },
    { q: "Quels sont les chromosomes sexuels de la femme ? de l'homme ?", a: "Femme : XX. Homme : XY." },
    { q: "Qu'est-ce qu'un caryotype ?", a: "Le classement, par paires et par taille décroissante, des chromosomes d'une cellule." },
    { q: "Que produit une mitose ?", a: "Deux cellules génétiquement identiques à la cellule de départ, avec le même nombre de chromosomes (46 chez l'être humain)." },
    { q: "Que produit la méiose ?", a: "Des gamètes à 23 chromosomes : un seul chromosome de chaque paire, réparti au hasard." },
    { q: "Quel est le rôle de la fécondation pour le nombre de chromosomes ?", a: "Elle réunit 23 chromosomes du père et 23 de la mère : la cellule-œuf retrouve 46 chromosomes." },
    { q: "Qu'est-ce qu'une mutation ?", a: "Une modification de l'ADN. Elle peut créer un nouvel allèle." },
    { q: "Que signifie « allèle récessif » ?", a: "Un allèle qui ne s'exprime que s'il est présent en deux exemplaires (hérité des deux parents)." },
    { q: "Pourquoi chaque individu est-il génétiquement unique ?", a: "À cause de deux hasards : la répartition des chromosomes lors de la méiose, puis la rencontre des gamètes à la fécondation." },
    { q: "Qu'est-ce que la trisomie 21 ?", a: "Une anomalie du caryotype : trois chromosomes 21 au lieu de deux, donc 47 chromosomes." }
  ],
  qcm: [
    { q: "Un gène est :", choices: ["une version d'un chromosome", "une portion d'ADN déterminant un caractère héréditaire", "une cellule reproductrice", "le noyau d'une cellule"], answer: 1, explain: "Le gène est un fragment d'ADN, situé à un endroit précis d'un chromosome, qui gouverne un caractère." },
    { q: "Combien de chromosomes contient un spermatozoïde humain ?", choices: ["46", "23 paires", "2", "23"], answer: 3, explain: "La méiose ne laisse qu'un chromosome de chaque paire : 23 chromosomes, et non 23 paires." },
    { q: "Une cellule de peau se divise par mitose. Les deux cellules obtenues possèdent :", choices: ["46 chromosomes chacune, identiques à ceux de la cellule de départ", "23 chromosomes chacune", "92 chromosomes chacune", "46 chromosomes chacune, mais des allèles différents"], answer: 0, explain: "L'ADN est copié avant la mitose, puis les copies sont réparties : l'information génétique est conservée." },
    { q: "Le sexe d'un enfant est déterminé par :", choices: ["le chromosome sexuel de l'ovule", "l'alimentation de la mère", "le chromosome sexuel du spermatozoïde", "le nombre total de chromosomes"], answer: 2, explain: "L'ovule porte toujours X. Le spermatozoïde porte X (fille XX) ou Y (garçon XY)." },
    { q: "Deux parents sont porteurs sains d'une maladie due à un allèle récessif m (ils sont N/m). La probabilité que leur enfant soit malade est :", choices: ["0", "1/4", "1/2", "3/4"], answer: 1, explain: "Le tableau de croisement donne N/N, N/m, N/m, m/m : une case sur quatre correspond à un enfant malade (m/m)." },
    { q: "Un caryotype présente 47 chromosomes, dont trois chromosomes 21 et une paire XY. Il s'agit :", choices: ["d'une femme sans anomalie", "d'un homme sans anomalie", "d'une femme atteinte de trisomie 21", "d'un homme atteint de trisomie 21"], answer: 3, explain: "XY indique un homme ; trois chromosomes 21 au lieu de deux indiquent une trisomie 21." },
    { q: "D'où viennent les nouveaux allèles d'un gène ?", choices: ["des mutations de l'ADN", "de la mitose", "de la fécondation", "de l'alimentation"], answer: 0, explain: "Méiose et fécondation brassent des allèles existants ; seules les mutations en créent de nouveaux." },
    { q: "Pour un gène donné, une cellule de foie humaine possède :", choices: ["un seul allèle", "23 allèles", "deux allèles, identiques ou différents", "46 allèles"], answer: 2, explain: "Le gène est présent sur chacun des deux chromosomes de la paire : deux allèles, un hérité de chaque parent." },
    { q: "Une personne de groupe sanguin A peut avoir comme allèles :", choices: ["uniquement A et A", "A et A, ou bien A et O", "A et B", "O et O"], answer: 1, explain: "L'allèle A est dominant sur O : les combinaisons A/A et A/O donnent toutes deux le groupe A." },
    { q: "On transfère un gène de méduse dans une cellule-œuf de souris ; la souris devient fluorescente. Cela montre que :", choices: ["la souris est devenue une méduse", "la fluorescence est due à l'environnement", "les chromosomes de la souris ont disparu", "un gène détermine un caractère et l'ADN est lu de la même façon chez tous les êtres vivants"], answer: 3, explain: "Le gène transféré s'exprime chez la souris : l'ADN est un support universel de l'information génétique." }
  ],
  exercises: [
    {
      title: "Lire un caryotype",
      level: 1,
      statement: `On observe le caryotype d'une cellule humaine. On y compte 22 paires de chromosomes numérotées de 1 à 22, ainsi que deux chromosomes sexuels : un grand chromosome X et un petit chromosome Y.

1. Combien de chromosomes cette cellule contient-elle ?
2. Cette cellule provient-elle d'un homme ou d'une femme ? Justifier.
3. Cette cellule peut-elle être un gamète ? Justifier.`,
      hints: ["Un gamète ne contient qu'un chromosome de chaque paire."],
      solution: `**1.** $22 \\times 2 + 2 = 46$ chromosomes.

**2.** Les chromosomes sexuels sont X et Y : la cellule provient d'un **homme** (une femme possède deux chromosomes X).

**3.** Non. Un gamète ne contient que 23 chromosomes, un seul de chaque paire. Ici les chromosomes sont par paires (46 chromosomes) : c'est une cellule du corps, pas un gamète.`
    },
    {
      title: "Groupes sanguins dans une famille",
      level: 2,
      statement: `Le groupe sanguin dépend d'un gène situé sur le chromosome 9. Ce gène existe sous trois allèles : A, B et O. Les allèles A et B s'expriment tous les deux lorsqu'ils sont réunis (groupe AB) ; l'allèle O est récessif.

Un père est de groupe A et une mère de groupe B. Leur premier enfant est de groupe O.

1. Quels sont les deux allèles de l'enfant ? Justifier.
2. En déduire les allèles du père et ceux de la mère.
3. À l'aide d'un tableau de croisement, déterminer les groupes sanguins possibles pour un deuxième enfant, avec leur probabilité.`,
      hints: ["L'enfant a reçu un allèle de chaque parent.", "Chaque gamète ne contient qu'un seul des deux allèles du parent."],
      solution: `**1.** L'allèle O est récessif : pour être de groupe O, l'enfant doit le posséder en deux exemplaires. Ses allèles sont **O/O**.

**2.** L'enfant a reçu un allèle O de chaque parent. Le père, de groupe A, possède donc **A/O** ; la mère, de groupe B, possède **B/O**.

**3.** Le père produit des spermatozoïdes portant A ou O ; la mère des ovules portant B ou O.

| | Ovule B | Ovule O |
|---|---|---|
| **Spermatozoïde A** | A/B : groupe AB | A/O : groupe A |
| **Spermatozoïde O** | B/O : groupe B | O/O : groupe O |

Les quatre cases sont équiprobables : le deuxième enfant a **une chance sur quatre (25 %)** d'être de chacun des groupes AB, A, B ou O.`
    },
    {
      title: "Une souris fluorescente",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Une méduse fluorescente.** La méduse *Aequorea victoria* émet une lumière verte lorsqu'elle est éclairée en lumière bleue ou ultraviolette. Cette fluorescence est due à une protéine, la GFP. Les souris ne fabriquent pas naturellement cette protéine.

**Document 2 — Une expérience de transfert de gène (description simplifiée).**

| Étape | Lot 1 | Lot 2 (témoin) |
|---|---|---|
| Cellules-œufs de souris | On injecte dans le noyau un fragment d'ADN de méduse, appelé gène GFP | Aucune injection |
| Développement | Les cellules-œufs sont implantées dans l'utérus de souris porteuses | Même protocole |
| Souriceaux éclairés en lumière ultraviolette | Fluorescence verte dans toutes les cellules observées | Aucune fluorescence |

**Document 3 — Une observation complémentaire.** Avant chaque division, une cellule copie la totalité de son ADN. Les souriceaux du lot 1, devenus adultes, peuvent avoir des descendants fluorescents.

1. Indiquer le caractère étudié dans cette expérience et préciser s'il est présent naturellement chez la souris. (2 points)
2. Expliquer l'intérêt du lot 2. (2 points)
3. À partir du document 2, montrer qu'un gène détermine un caractère. (3 points)
4. Expliquer pourquoi **toutes** les cellules des souriceaux du lot 1 sont fluorescentes alors que le gène n'a été injecté que dans une seule cellule. (3 points)
5. Que montre le fait que certains descendants soient fluorescents ? (2 points)`,
      hints: ["Question 4 : pense à la façon dont la cellule-œuf donne toutes les cellules de l'organisme."],
      solution: `**1.** Le caractère étudié est la **fluorescence verte** en lumière ultraviolette. Il n'existe pas naturellement chez la souris (document 1) : il est propre à la méduse.

**2.** Le lot 2 est un **témoin** : les souris ont subi le même protocole, sauf l'injection. Il prouve que la fluorescence du lot 1 est bien due au fragment d'ADN injecté et non à la manipulation ou à l'éclairage.

**3.** La seule différence entre les deux lots est la présence du gène GFP dans le noyau. Or seuls les souriceaux du lot 1 sont fluorescents. Donc le caractère « fluorescence » est déterminé par ce fragment d'ADN : **un gène porte l'information qui détermine un caractère**.

**4.** Toutes les cellules d'un organisme proviennent de la cellule-œuf par des **mitoses** successives. Avant chaque mitose, l'ADN est copié en totalité (document 3), gène GFP compris, puis réparti à l'identique entre les deux cellules formées. Toutes les cellules possèdent donc le gène GFP et sont fluorescentes.

**5.** Le gène GFP est aussi présent dans les gamètes des souris du lot 1 : il est transmis à la descendance lors de la fécondation. Le caractère est devenu **héréditaire**.

*Remarque : le fait qu'un gène de méduse s'exprime chez une souris montre que l'ADN est un support universel de l'information génétique.*`
    },
    {
      title: "Un risque génétique dans une famille",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — La mucoviscidose.** La mucoviscidose est une maladie génétique qui provoque notamment des difficultés respiratoires. Elle est due à un gène situé sur le chromosome 7. Ce gène existe sous deux allèles : l'allèle N, qui permet un fonctionnement normal, et l'allèle m, apparu par mutation, responsable de la maladie.

**Document 2 — Résultats d'analyses dans une famille (cas rédigé pour l'exercice).**

| Personne | État de santé | Allèles détectés |
|---|---|---|
| Père | non malade | N et m |
| Mère | non malade | N et m |
| Léa, premier enfant | malade | m et m |

1. Sur quel chromosome se trouve le gène étudié ? Combien d'exemplaires de ce chromosome une cellule du père contient-elle ? (2 points)
2. À l'aide du document 2, montrer que l'allèle m est récessif. (3 points)
3. Expliquer comment Léa peut être malade alors que ses parents ne le sont pas. (3 points)
4. Les parents attendent un deuxième enfant. À l'aide d'un tableau de croisement, calculer la probabilité qu'il soit malade, puis la probabilité qu'il ne soit pas malade mais porteur de l'allèle m. (5 points)`,
      solution: `**1.** Le gène est situé sur le **chromosome 7**. Une cellule du père contient **deux** chromosomes 7 (une paire), donc deux exemplaires du gène.

**2.** Le père et la mère possèdent chacun l'allèle m et pourtant ils ne sont pas malades : en présence de N, l'allèle m ne s'exprime pas. Léa, qui possède m en deux exemplaires, est malade. L'allèle m ne s'exprime que lorsqu'il est présent deux fois : il est **récessif** (et N est dominant).

**3.** Lors de la méiose, chaque parent produit des gamètes qui ne contiennent qu'un chromosome 7, donc un seul allèle : N ou m. Léa est issue de la fécondation d'un ovule portant m par un spermatozoïde portant m. Elle possède donc m/m et l'allèle récessif s'exprime.

**4.** Tableau de croisement :

| | Ovule N | Ovule m |
|---|---|---|
| **Spermatozoïde N** | N/N : non malade | N/m : non malade, porteur |
| **Spermatozoïde m** | N/m : non malade, porteur | m/m : malade |

Les quatre cases sont équiprobables.

- Probabilité que l'enfant soit malade : **1/4, soit 25 %**.
- Probabilité qu'il soit non malade et porteur : **2/4 = 1/2, soit 50 %**.

Le fait que le premier enfant soit malade ne change rien : à chaque grossesse, le hasard de la méiose et de la fécondation joue de nouveau.`
    },
    {
      title: "Objectif mention : combien d'enfants différents un couple peut-il avoir ?",
      level: 3,
      statement: `On cherche à comprendre pourquoi deux frères ou deux sœurs (hors vrais jumeaux) n'ont jamais la même information génétique.

1. On considère d'abord une espèce imaginaire à 2 paires de chromosomes, notées (1a, 1b) et (2a, 2b). Donner la liste de tous les gamètes possibles pour un individu.
2. Même question pour 3 paires : combien de gamètes différents ? Proposer une formule donnant le nombre de gamètes différents pour $n$ paires.
3. Appliquer la formule à l'être humain. Donner le résultat exact puis un ordre de grandeur.
4. En déduire le nombre de cellules-œufs différentes qu'un couple peut théoriquement produire. Écrire le résultat sous la forme d'une puissance de 2, puis en donner l'écriture scientifique arrondie.
5. Comparer ce nombre à la population mondiale (environ 8 milliards de personnes) et conclure. Pourquoi le nombre réel est-il encore plus grand ?`,
      hints: ["Pour chaque paire, le gamète reçoit l'un ou l'autre chromosome : deux possibilités.", "Fécondation : chaque spermatozoïde possible peut rencontrer chaque ovule possible."],
      solution: `**1.** Un gamète reçoit un chromosome de chaque paire. Les gamètes possibles sont : (1a, 2a), (1a, 2b), (1b, 2a), (1b, 2b), soit **4** gamètes.

**2.** Avec 3 paires, il y a 2 choix pour chaque paire : $2 \\times 2 \\times 2 = 8$ gamètes. Pour $n$ paires, le nombre de gamètes différents est $2^n$.

**3.** L'être humain possède 23 paires : $2^{23} = 8\\,388\\,608$, soit **plus de 8 millions** de gamètes différents par personne.

**4.** Chacun des $2^{23}$ spermatozoïdes possibles peut féconder chacun des $2^{23}$ ovules possibles :

$$2^{23} \\times 2^{23} = 2^{46} \\approx 7{,}0 \\times 10^{13}$$

soit environ 70 000 milliards de cellules-œufs différentes.

**5.** $\\dfrac{7{,}0 \\times 10^{13}}{8 \\times 10^{9}} \\approx 8\\,800$ : un seul couple pourrait produire près de 9 000 fois plus d'enfants différents qu'il n'y a d'êtres humains sur Terre. La probabilité que deux enfants d'un même couple reçoivent exactement la même combinaison est donc pratiquement nulle : **chaque individu est unique**.

Le nombre réel est encore plus grand, car lors de la méiose les deux chromosomes d'une paire peuvent échanger des fragments, ce qui crée de nouvelles combinaisons d'allèles ; s'y ajoutent les mutations.`
    }
  ]
});
