OB.add({
  id: "svt-immunite",
  subject: "svt",
  theme: "Le corps humain et la santé",
  title: "Micro-organismes et système immunitaire",
  order: 5,
  weight: 3,
  summary: `
## L'essentiel

Nous vivons entourés de **micro-organismes** (bactéries, virus, champignons microscopiques). La plupart sont inoffensifs ou utiles (microbiote) ; certains sont **pathogènes**, c'est-à-dire responsables de maladies. L'organisme s'en défend grâce au **système immunitaire**, que la médecine peut aider. C'est l'un des chapitres les plus fréquents à l'épreuve de sciences.

## Contamination, puis infection

- **Contamination** : entrée d'un micro-organisme dans le corps, en franchissant les barrières naturelles (peau, muqueuses) par une plaie, les voies respiratoires, digestives ou sexuelles.
- **Infection** : **multiplication** du micro-organisme dans l'organisme. Les bactéries se multiplient dans le milieu intérieur ; les virus doivent pénétrer **dans des cellules** pour se multiplier.

## Limiter les risques

| | Définition | Exemples |
|---|---|---|
| **Asepsie** | empêcher la contamination | lavage des mains, stérilisation des instruments, gants, masque |
| **Antisepsie** | détruire les micro-organismes déjà présents sur un tissu vivant | désinfecter une plaie avec un antiseptique |

## Les défenses de l'organisme

**1. La réaction rapide : la phagocytose.** Dès l'infection, des globules blancs appelés **phagocytes** quittent les vaisseaux sanguins, entourent les micro-organismes, les absorbent et les digèrent. Cette réaction est immédiate et **non spécifique** (la même pour tous les microbes). Elle s'accompagne de la réaction inflammatoire : rougeur, chaleur, gonflement, douleur.

**2. Les réactions lentes et spécifiques : les lymphocytes.** Si l'infection persiste, d'autres globules blancs se multiplient dans les ganglions lymphatiques.

- Les **lymphocytes B** produisent des **anticorps**, molécules libérées dans le sang qui se fixent sur un **antigène** précis (molécule étrangère) et neutralisent le micro-organisme, facilitant sa phagocytose.
- Les **lymphocytes T** détruisent par contact les **cellules infectées** par un virus.

> Un anticorps est **spécifique** : il ne reconnaît qu'un seul antigène. Une personne **séropositive** pour un microbe possède dans son sang des anticorps dirigés contre lui.

**3. La mémoire immunitaire.** Après un premier contact, des lymphocytes **mémoire** sont conservés. Lors d'un second contact avec le même antigène, la réponse est **plus rapide, plus intense et plus durable**.

## L'aide de la médecine

| | Vaccin | Antibiotique |
|---|---|---|
| Principe | antigène rendu inoffensif, qui déclenche une mémoire immunitaire | substance qui tue les bactéries ou bloque leur multiplication |
| Moment | **avant** la maladie (préventif) | **pendant** l'infection (curatif) |
| Cible | un microbe précis (virus ou bactérie) | les **bactéries uniquement** |

Les antibiotiques sont **sans effet sur les virus**. Leur usage excessif sélectionne des bactéries **résistantes**. La vaccination protège l'individu et, si la couverture vaccinale est suffisante, toute la population.

Le virus du sida (VIH) détruit certains lymphocytes T qui coordonnent les défenses : l'organisme ne peut plus lutter contre les autres infections.

## Rédaction attendue

Pour lire une courbe d'anticorps : comparer le **délai**, la **quantité maximale** et la **durée**, avec des valeurs chiffrées, puis conclure par la mémoire immunitaire.

## Pièges classiques

- Confondre vaccin (préventif, sollicite l'organisme) et antibiotique (curatif, agit directement sur la bactérie).
- Écrire que le vaccin « contient des anticorps » : il contient un **antigène** ; c'est l'organisme qui fabrique les anticorps.
- Confondre contamination et infection.
`,
  cards: [
    { q: "Qu'est-ce qu'un micro-organisme pathogène ?", a: "Un micro-organisme (bactérie, virus…) capable de provoquer une maladie." },
    { q: "Distingue contamination et infection.", a: "Contamination : entrée du micro-organisme dans le corps. Infection : sa multiplication dans l'organisme." },
    { q: "Quelles sont les barrières naturelles de l'organisme ?", a: "La peau et les muqueuses (voies respiratoires, digestives, génitales)." },
    { q: "Distingue asepsie et antisepsie.", a: "Asepsie : empêcher la contamination (stérilisation, gants). Antisepsie : détruire les microbes présents sur un tissu vivant (désinfection d'une plaie)." },
    { q: "Qu'est-ce que la phagocytose ?", a: "L'absorption puis la digestion d'un micro-organisme par un phagocyte. Réaction rapide et non spécifique." },
    { q: "Quels sont les quatre signes de la réaction inflammatoire ?", a: "Rougeur, chaleur, gonflement, douleur." },
    { q: "Quel est le rôle des lymphocytes B ?", a: "Produire des anticorps spécifiques d'un antigène." },
    { q: "Quel est le rôle des lymphocytes T (tueurs) ?", a: "Détruire par contact les cellules infectées par un virus." },
    { q: "Qu'est-ce qu'un anticorps ?", a: "Une molécule produite par les lymphocytes B, qui se fixe spécifiquement sur un antigène et neutralise le micro-organisme." },
    { q: "Qu'est-ce qu'un antigène ?", a: "Une molécule étrangère à l'organisme, reconnue par le système immunitaire et qui déclenche une réponse." },
    { q: "Que signifie « être séropositif » pour un microbe ?", a: "Posséder dans son sang des anticorps dirigés contre ce microbe : l'organisme a été en contact avec lui (ou vacciné)." },
    { q: "Qu'est-ce que la mémoire immunitaire ?", a: "La conservation de lymphocytes mémoire après un premier contact : la réponse suivante au même antigène est plus rapide, plus forte et plus durable." },
    { q: "Quel est le principe de la vaccination ?", a: "Injecter un antigène rendu inoffensif pour créer une mémoire immunitaire, sans provoquer la maladie. Action préventive." },
    { q: "Sur quoi agissent les antibiotiques ?", a: "Uniquement sur les bactéries. Ils sont sans effet sur les virus." }
  ],
  qcm: [
    { q: "L'infection correspond à :", choices: ["l'entrée d'un microbe dans l'organisme", "la multiplication d'un microbe dans l'organisme", "la destruction d'un microbe", "la fabrication d'anticorps"], answer: 1, explain: "L'entrée est la contamination ; l'infection est la phase de multiplication." },
    { q: "Quelle réaction immunitaire intervient en premier ?", choices: ["la production d'anticorps", "l'action des lymphocytes T", "la mémoire immunitaire", "la phagocytose"], answer: 3, explain: "La phagocytose est immédiate ; les réactions faisant intervenir les lymphocytes demandent plusieurs jours." },
    { q: "Les anticorps sont produits par :", choices: ["les lymphocytes B", "les phagocytes", "les globules rouges", "les bactéries"], answer: 0, explain: "Les lymphocytes B, après s'être multipliés, sécrètent des anticorps dans le sang." },
    { q: "Un médecin ne prescrit pas d'antibiotique contre la grippe car :", choices: ["la grippe guérit toujours seule", "les antibiotiques sont trop chers", "la grippe est due à un virus, insensible aux antibiotiques", "les antibiotiques détruisent les anticorps"], answer: 2, explain: "Les antibiotiques n'agissent que sur les bactéries." },
    { q: "Un vaccin contient :", choices: ["des anticorps", "un antigène rendu inoffensif", "un antibiotique", "des lymphocytes"], answer: 1, explain: "L'antigène déclenche la fabrication d'anticorps et de cellules mémoire par l'organisme lui-même." },
    { q: "Lors d'un second contact avec le même antigène, la production d'anticorps est :", choices: ["identique à la première", "plus lente mais plus forte", "nulle car l'organisme est protégé", "plus rapide et plus importante"], answer: 3, explain: "C'est la conséquence de la mémoire immunitaire." },
    { q: "Désinfecter une plaie avec un produit adapté est un geste :", choices: ["d'antisepsie", "d'asepsie", "de vaccination", "de phagocytose"], answer: 0, explain: "On détruit les micro-organismes déjà présents sur un tissu vivant : c'est l'antisepsie." },
    { q: "Une personne vaccinée contre le tétanos est-elle protégée contre la rougeole ?", choices: ["Oui, car le vaccin renforce toutes les défenses", "Oui, pendant quelques mois", "Non, car la mémoire immunitaire est spécifique d'un antigène", "Non, car les vaccins n'agissent que sur les bactéries"], answer: 2, explain: "Les anticorps et les cellules mémoire ne reconnaissent que l'antigène qui a provoqué leur formation." },
    { q: "Les lymphocytes T tueurs détruisent :", choices: ["les bactéries libres dans le sang", "les cellules infectées par un virus", "les anticorps", "les antibiotiques"], answer: 1, explain: "Le virus se multiplie à l'intérieur des cellules : en détruisant la cellule infectée, l'organisme arrête cette multiplication." },
    { q: "Pourquoi faut-il limiter l'usage des antibiotiques ?", choices: ["Ils affaiblissent les globules rouges", "Ils provoquent des mutations chez l'être humain", "Ils empêchent la vaccination", "Leur usage répété sélectionne des bactéries résistantes"], answer: 3, explain: "Les bactéries résistantes survivent au traitement et se multiplient : l'antibiotique devient inefficace." }
  ],
  exercises: [
    {
      title: "Une écharde dans le doigt",
      level: 1,
      statement: `Léo s'est planté une écharde dans le doigt. Le lendemain, la zone est rouge, chaude, gonflée et douloureuse. Deux jours plus tard, un peu de pus apparaît, puis tout rentre dans l'ordre.

1. Nommer l'étape qui correspond à l'entrée des bactéries sous la peau.
2. Comment s'appelle la réaction observée le lendemain ? Citer ses quatre signes.
3. Quelles cellules interviennent à cet endroit ? Décrire leur action.
4. Quel geste Léo aurait-il dû faire après avoir retiré l'écharde ? Comment s'appelle ce type de geste ?`,
      solution: `**1.** C'est la **contamination** : les bactéries franchissent la barrière de la peau grâce à la plaie.

**2.** C'est la **réaction inflammatoire** : rougeur, chaleur, gonflement, douleur.

**3.** Des **phagocytes** quittent les vaisseaux sanguins et réalisent la **phagocytose** : ils s'approchent des bactéries, les entourent, les absorbent et les digèrent. Le pus contient les restes de bactéries et de phagocytes.

**4.** Il aurait dû nettoyer la plaie à l'eau et au savon puis appliquer un antiseptique : c'est un geste d'**antisepsie**, qui détruit les micro-organismes déjà présents et limite le risque d'infection.`
    },
    {
      title: "Comprendre le rappel d'un vaccin",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Le tétanos.** Le tétanos est une maladie grave due à une bactérie présente dans le sol, qui peut pénétrer par une plaie. Elle produit une toxine qui provoque des contractions musculaires pouvant être mortelles. Le vaccin contient cette toxine rendue inoffensive (anatoxine).

**Document 2 — Quantité d'anticorps antitétaniques dans le sang d'une personne après deux injections de vaccin (valeurs rédigées pour l'exercice, en unités arbitraires).** La première injection a lieu au jour 0, la seconde au jour 42.

| Jour | 0 | 7 | 14 | 21 | 28 | 42 | 45 | 49 | 56 | 70 |
|---|---|---|---|---|---|---|---|---|---|---|
| Anticorps | 0 | 0 | 4 | 10 | 6 | 2 | 30 | 100 | 95 | 80 |

**Document 3 — Seuil de protection.** On considère que la personne est protégée lorsque la quantité d'anticorps dépasse 20 unités.

1. Indiquer ce que contient le vaccin et expliquer pourquoi il ne rend pas malade. (2 points)
2. Décrire la production d'anticorps après la première injection : délai d'apparition, valeur maximale, évolution. (3 points)
3. Comparer la réponse à la seconde injection avec la première, en citant des valeurs. (4 points)
4. La personne est-elle protégée après la première injection ? après la seconde ? Justifier et expliquer l'intérêt du rappel. (4 points)`,
      hints: ["Compare trois choses : le délai, le maximum, la durée."],
      solution: `**1.** Le vaccin contient l'**anatoxine**, c'est-à-dire la toxine tétanique rendue inoffensive. Elle garde son rôle d'antigène (elle est reconnue par le système immunitaire) mais ne provoque plus la maladie.

**2.** Après la première injection, aucun anticorps n'est détecté pendant 7 jours. La quantité augmente ensuite jusqu'à un maximum de **10 unités au jour 21**, puis diminue rapidement : il n'en reste que 2 unités au jour 42. La réponse est **lente, faible et peu durable**.

**3.** Après la seconde injection (jour 42) :

- la réponse est **plus rapide** : 30 unités dès 3 jours après l'injection, alors qu'il n'y avait rien 7 jours après la première ;
- elle est **plus intense** : le maximum atteint 100 unités (jour 49), soit dix fois plus que les 10 unités de la première réponse ;
- elle est **plus durable** : 28 jours après la seconde injection (jour 70), il reste 80 unités, contre 6 unités 28 jours après la première.

**4.** Après la première injection, le maximum (10 unités) reste inférieur au seuil de 20 unités : la personne **n'est pas protégée**. Après la seconde, la quantité d'anticorps dépasse largement 20 unités, et durablement : elle **est protégée**.

Explication : lors du premier contact, l'organisme a fabriqué des lymphocytes **mémoire** spécifiques de l'anatoxine. Au second contact, ils permettent une réponse plus rapide, plus forte et plus longue. Le rappel sert donc à atteindre puis à entretenir un niveau d'anticorps protecteur.`
    },
    {
      title: "Choisir le bon antibiotique",
      level: 2,
      brevet: true,
      points: 12,
      statement: `Une patiente souffre d'une infection urinaire. Le laboratoire recherche le traitement le plus adapté.

**Document 1 — Principe de l'antibiogramme.** On étale les bactéries prélevées chez la patiente sur un milieu nutritif, puis on dépose des pastilles imprégnées de différents antibiotiques. Après 24 h à 37 °C, les bactéries ont formé un tapis, sauf là où un antibiotique les a empêchées de se développer : on mesure le diamètre de la zone claire autour de chaque pastille.

**Document 2 — Résultats (cas rédigé pour l'exercice).**

| Pastille | Diamètre de la zone sans bactéries (mm) | Diamètre minimal pour que l'antibiotique soit jugé efficace (mm) |
|---|---|---|
| Antibiotique A | 6 (diamètre de la pastille) | 17 |
| Antibiotique B | 14 | 19 |
| Antibiotique C | 26 | 18 |
| Pastille sans antibiotique | 6 (diamètre de la pastille) | — |

**Document 3 — Une information.** La patiente a déjà été traitée trois fois avec l'antibiotique A au cours des deux dernières années.

1. Quel est le rôle de la pastille sans antibiotique ? (2 points)
2. Pour chaque antibiotique, indiquer si les bactéries y sont sensibles ou résistantes. Justifier. (4 points)
3. Quel antibiotique le médecin doit-il prescrire ? (1 point)
4. Proposer une explication à la résistance des bactéries à l'antibiotique A. (3 points)
5. La patiente demande si ce traitement la protégera d'une future grippe. Que lui répondre ? (2 points)`,
      solution: `**1.** C'est un **témoin** : les bactéries se développent jusqu'au bord de la pastille. Cela prouve que la pastille elle-même n'empêche pas la croissance des bactéries, et que les zones claires sont bien dues aux antibiotiques.

**2.**

- Antibiotique A : aucune zone claire (6 mm = diamètre de la pastille), bien moins que 17 mm. Les bactéries sont **résistantes**.
- Antibiotique B : 14 mm, inférieur aux 19 mm requis. L'effet est insuffisant : les bactéries sont **résistantes** (ou trop peu sensibles).
- Antibiotique C : 26 mm, supérieur aux 18 mm requis. Les bactéries sont **sensibles**.

**3.** Le médecin doit prescrire l'**antibiotique C**, le seul efficace sur cette souche.

**4.** Dans une population de bactéries, des mutations survenant au hasard peuvent rendre quelques bactéries résistantes à un antibiotique. Lors des traitements répétés à l'antibiotique A, les bactéries sensibles ont été tuées, tandis que les résistantes ont survécu et se sont multipliées. Les traitements successifs ont ainsi **sélectionné** une souche résistante.

**5.** Non. La grippe est due à un **virus**, et les antibiotiques n'agissent que sur les bactéries. De plus, un antibiotique est un traitement curatif : il ne crée aucune mémoire immunitaire. Pour se protéger de la grippe, le moyen préventif est la **vaccination**.`
    },
    {
      title: "Lire un test de dépistage",
      level: 2,
      statement: `Un test sanguin recherche la présence d'anticorps dirigés contre le virus de la rubéole chez trois femmes.

| Personne | Anticorps anti-rubéole | Renseignement |
|---|---|---|
| Aïcha | présents | vaccinée dans l'enfance |
| Bérénice | absents | jamais vaccinée, n'a jamais eu la rubéole |
| Clara | présents | jamais vaccinée |

1. Laquelle de ces personnes est séronégative pour la rubéole ?
2. Comment expliquer la présence d'anticorps chez Clara ?
3. Laquelle de ces trois femmes n'est pas protégée ? Quel conseil lui donner ?
4. Pourquoi la présence d'anticorps anti-rubéole ne renseigne-t-elle pas sur la protection contre la rougeole ?`,
      solution: `**1.** **Bérénice** est séronégative : son sang ne contient pas d'anticorps anti-rubéole.

**2.** Clara n'a pas été vaccinée mais possède des anticorps : elle a donc déjà été **en contact avec le virus** (elle a eu la rubéole, peut-être sans s'en rendre compte). Son organisme a produit des anticorps et gardé une mémoire immunitaire.

**3.** Bérénice n'est pas protégée : elle n'a ni anticorps ni cellules mémoire contre ce virus. Il faut lui conseiller de se faire **vacciner**.

**4.** Les anticorps sont **spécifiques** : un anticorps anti-rubéole ne reconnaît que les antigènes du virus de la rubéole. Il ne se fixe pas sur le virus de la rougeole.`
    },
    {
      title: "Objectif mention : vaccin ou sérum ?",
      level: 3,
      statement: `On réalise une série d'expériences sur des souris de même lignée (protocole classique, présenté de façon simplifiée). La toxine tétanique est mortelle ; l'anatoxine tétanique est cette toxine rendue inoffensive. Le sérum est la partie liquide du sang, sans cellules.

| Souris | Jour 0 | Jour 15 | Résultat |
|---|---|---|---|
| A | rien | injection de toxine tétanique | meurt |
| B | injection d'anatoxine tétanique | injection de toxine tétanique | survit |
| C | injection d'anatoxine tétanique | injection de toxine diphtérique | meurt |
| D | rien | injection de sérum de la souris B, puis de toxine tétanique | survit |
| E | rien | injection de sérum d'une souris non traitée, puis de toxine tétanique | meurt |

1. Comparer A et B. Que montre cette comparaison ?
2. Que montre la comparaison de B et C ?
3. À l'aide des expériences D et E, déterminer la nature de ce qui protège la souris B, et où cela se trouve.
4. Trois mois plus tard, on injecte de la toxine tétanique aux souris B et D sans autre traitement : B survit, D meurt. Expliquer cette différence.
5. Une personne non vaccinée se blesse profondément avec un outil souillé de terre. Le médecin lui injecte un sérum antitétanique **et** commence une vaccination. Justifier chacune de ces deux décisions.`,
      hints: ["Le sérum ne contient pas de cellules : que peut-il contenir d'utile ?", "Question 4 : qui a fabriqué les anticorps de la souris D ?"],
      solution: `**1.** La souris A, non préparée, meurt ; la souris B, qui a reçu l'anatoxine 15 jours plus tôt, survit. L'injection d'anatoxine **protège** contre la toxine tétanique : la souris B a été immunisée (c'est le principe du vaccin).

**2.** La souris C a reçu la même anatoxine tétanique que B, mais elle meurt lorsqu'on lui injecte la toxine diphtérique. La protection acquise est **spécifique** : elle ne vaut que contre l'antigène qui l'a provoquée.

**3.** Le sérum de la souris B protège la souris D, alors que le sérum d'une souris non traitée ne protège pas la souris E. Le sérum de B contient donc une substance protectrice, apparue à la suite de l'injection d'anatoxine. Comme le sérum ne contient pas de cellules, il s'agit de molécules dissoutes dans le sang : des **anticorps** antitétaniques, qui neutralisent la toxine.

**4.** La souris B a fabriqué elle-même ses anticorps et possède des **lymphocytes mémoire** : au nouveau contact, elle produit rapidement beaucoup d'anticorps. La souris D a seulement reçu des anticorps fabriqués par une autre souris : ils ont disparu en quelques semaines, et son organisme, qui n'a jamais rencontré l'antigène, n'a aucune mémoire. Protection **active et durable** dans un cas, **passive et temporaire** dans l'autre.

**5.** La vaccination demande plusieurs semaines pour être efficace (réponse lente au premier contact) : elle arriverait trop tard pour cette blessure. Le **sérum** apporte immédiatement des anticorps qui neutralisent la toxine : c'est une protection d'urgence, mais de courte durée. La **vaccination**, commencée en même temps, permettra à la personne de fabriquer ses propres anticorps et une mémoire immunitaire, pour être protégée lors de futures blessures.`
    }
  ]
});
