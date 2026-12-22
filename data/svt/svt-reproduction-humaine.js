OB.add({
  id: "svt-reproduction-humaine",
  subject: "svt",
  theme: "Le corps humain et la santé",
  title: "Reproduction humaine et sexualité responsable",
  order: 8,
  weight: 2,
  summary: `
## L'essentiel

À la **puberté**, le corps devient capable de se reproduire. Le fonctionnement des appareils reproducteurs est commandé par des **hormones**. Connaître ces mécanismes permet de comprendre la contraception, la prévention des infections sexuellement transmissibles (IST) et l'aide médicale à la procréation.

## La puberté

Sous l'action d'hormones produites par le cerveau (hypophyse), les **testicules** et les **ovaires** se mettent à fonctionner. Ils produisent des gamètes et des hormones sexuelles, responsables de l'apparition des **caractères sexuels secondaires** (pilosité, mue de la voix, développement des seins…).

> Une **hormone** est une substance produite par un organe, transportée par le **sang**, qui modifie le fonctionnement d'un autre organe, appelé organe cible.

## Le fonctionnement des appareils reproducteurs

| | Chez l'homme | Chez la femme |
|---|---|---|
| Organes producteurs de gamètes | testicules | ovaires |
| Gamètes | spermatozoïdes, produits **en continu** de la puberté à la fin de la vie | un ovule émis par **cycle**, de la puberté à la ménopause |
| Hormones | testostérone | œstrogènes et progestérone |

**Le cycle féminin** dure en moyenne **28 jours**. Il commence le premier jour des **règles** (élimination de la couche superficielle de la muqueuse de l'utérus). La muqueuse utérine s'épaissit ensuite sous l'action des hormones ovariennes. Vers le **14e jour**, un ovaire libère un ovule : c'est l'**ovulation**. Sans fécondation, la chute des hormones en fin de cycle déclenche de nouvelles règles.

## De la fécondation à la naissance

- Lors d'un rapport sexuel, les spermatozoïdes déposés dans le vagin remontent l'utérus. La **fécondation** a lieu dans une **trompe** : un spermatozoïde s'unit à l'ovule et forme une cellule-œuf.
- La cellule-œuf se divise et devient un embryon, qui s'implante dans la muqueuse utérine environ une semaine plus tard : c'est la **nidation**. Les règles cessent.
- Le **placenta** assure les échanges entre le sang de la mère et celui du fœtus (dioxygène, nutriments, déchets), **sans que les sangs se mélangent**. Il laisse aussi passer l'alcool, la nicotine et certains virus.
- La grossesse dure environ **9 mois**.

## Maîtriser sa reproduction

| Méthode | Mode d'action |
|---|---|
| **Pilule**, implant | hormones de synthèse qui bloquent l'**ovulation** |
| **Préservatif** (externe ou interne) | empêche la rencontre des gamètes ; **seul moyen de protection contre les IST** |
| **Stérilet** (dispositif intra-utérin) | empêche la fécondation ou la nidation |
| **Contraception d'urgence** | à prendre le plus tôt possible après un rapport non protégé ; retarde l'ovulation |

Les **IST** (VIH, chlamydia, papillomavirus, hépatite B…) se transmettent lors de rapports sexuels non protégés. Prévention : préservatif, dépistage, vaccination (papillomavirus, hépatite B).

L'**assistance médicale à la procréation (AMP ou PMA)** aide les personnes qui ne parviennent pas à avoir un enfant : **insémination artificielle** (dépôt de spermatozoïdes dans l'utérus) ou **fécondation in vitro** (FIV : fécondation réalisée au laboratoire, puis transfert de l'embryon dans l'utérus).

Une sexualité responsable repose aussi sur le **respect** de soi et de l'autre, et sur le **consentement**.

## Pièges classiques

- Confondre fécondation (dans une trompe) et nidation (dans l'utérus).
- Croire que la pilule protège des IST : seul le préservatif le fait.
- Écrire que le sang de la mère circule dans le fœtus : les échanges se font à travers le placenta.
`,
  cards: [
    { q: "Qu'est-ce que la puberté ?", a: "La période où les organes reproducteurs deviennent fonctionnels et où apparaissent les caractères sexuels secondaires." },
    { q: "Définis une hormone.", a: "Substance produite par un organe, transportée par le sang, qui agit sur le fonctionnement d'un organe cible." },
    { q: "Que produisent les testicules ?", a: "Des spermatozoïdes, en continu à partir de la puberté, et une hormone, la testostérone." },
    { q: "Que produisent les ovaires ?", a: "Un ovule par cycle et des hormones : œstrogènes et progestérone." },
    { q: "Quelle est la durée moyenne d'un cycle féminin, et quel évènement en marque le début ?", a: "28 jours en moyenne ; le cycle débute le premier jour des règles." },
    { q: "Qu'est-ce que l'ovulation et quand a-t-elle lieu ?", a: "La libération d'un ovule par un ovaire, vers le 14e jour d'un cycle de 28 jours." },
    { q: "À quoi correspondent les règles ?", a: "À l'élimination de la couche superficielle de la muqueuse utérine, accompagnée de sang, en l'absence de fécondation." },
    { q: "Où a lieu la fécondation ?", a: "Dans une trompe." },
    { q: "Qu'est-ce que la nidation ?", a: "L'implantation de l'embryon dans la muqueuse de l'utérus, environ une semaine après la fécondation." },
    { q: "Quel est le rôle du placenta ?", a: "Assurer les échanges entre le sang maternel et le sang fœtal (dioxygène, nutriments, déchets), sans mélange des sangs." },
    { q: "Comment agit la pilule contraceptive ?", a: "Ses hormones de synthèse bloquent l'ovulation." },
    { q: "Quel moyen de contraception protège aussi des IST ?", a: "Le préservatif, externe ou interne. C'est le seul." },
    { q: "Qu'est-ce qu'une FIV ?", a: "Une fécondation in vitro : la fécondation est réalisée au laboratoire, puis l'embryon est transféré dans l'utérus." },
    { q: "Cite deux IST contre lesquelles il existe un vaccin.", a: "Les infections à papillomavirus et l'hépatite B." }
  ],
  qcm: [
    { q: "Une hormone est transportée par :", choices: ["les nerfs", "le sang", "le tube digestif", "les trompes"], answer: 1, explain: "Libérée dans le sang, elle atteint tous les organes mais n'agit que sur ses organes cibles." },
    { q: "Dans un cycle de 28 jours, l'ovulation se produit :", choices: ["le 1er jour", "pendant les règles", "le 28e jour", "vers le 14e jour"], answer: 3, explain: "L'ovulation a lieu environ au milieu du cycle, 14 jours avant les règles suivantes." },
    { q: "La fécondation a lieu dans :", choices: ["une trompe", "l'utérus", "le vagin", "un ovaire"], answer: 0, explain: "L'ovule libéré par l'ovaire est capté par la trompe, où il rencontre les spermatozoïdes." },
    { q: "Les règles correspondent à :", choices: ["l'ovulation", "la nidation", "l'élimination d'une partie de la muqueuse utérine", "la fécondation"], answer: 2, explain: "En l'absence d'embryon, la couche superficielle de la muqueuse utérine se détache." },
    { q: "La pilule contraceptive agit en :", choices: ["détruisant les spermatozoïdes", "bloquant l'ovulation", "protégeant des IST", "fermant les trompes"], answer: 1, explain: "Les hormones de synthèse empêchent la libération d'un ovule : sans ovule, pas de fécondation." },
    { q: "Quel moyen protège à la fois d'une grossesse et des IST ?", choices: ["la pilule", "le stérilet", "l'implant", "le préservatif"], answer: 3, explain: "Il forme une barrière qui empêche le contact avec les liquides pouvant contenir des microbes." },
    { q: "Au niveau du placenta :", choices: ["le sang de la mère et celui du fœtus échangent des substances sans se mélanger", "le sang maternel passe dans le fœtus", "le fœtus respire l'air de la mère", "aucun échange n'a lieu"], answer: 0, explain: "Les deux sangs restent séparés par une fine paroi que traversent dioxygène, nutriments et déchets." },
    { q: "Une femme enceinte ne doit pas boire d'alcool car :", choices: ["l'alcool bloque l'ovulation", "l'alcool empêche la nidation", "l'alcool traverse le placenta et perturbe le développement du fœtus", "l'alcool détruit le placenta en quelques heures"], answer: 2, explain: "Le placenta laisse passer l'alcool, toxique pour le système nerveux en formation." },
    { q: "Lors d'une FIV, la fécondation a lieu :", choices: ["dans l'utérus", "au laboratoire, hors du corps", "dans une trompe", "dans l'ovaire"], answer: 1, explain: "« In vitro » signifie « dans le verre » : l'embryon obtenu est ensuite transféré dans l'utérus." },
    { q: "À partir de la puberté, la production de spermatozoïdes est :", choices: ["cyclique, tous les 28 jours", "limitée à un par mois", "arrêtée vers 50 ans", "continue"], answer: 3, explain: "Contrairement à la production d'ovules, elle est continue et se poursuit toute la vie." }
  ],
  exercises: [
    {
      title: "Se repérer dans un cycle",
      level: 1,
      statement: `Emma a des cycles réguliers de 28 jours. Ses règles ont commencé le 3 mars et ont duré 5 jours.

1. Quel est le premier jour de ce cycle ?
2. À quelle date approximative a lieu l'ovulation ?
3. À quelle date commenceront les règles suivantes s'il n'y a pas de fécondation ?
4. Que se passe-t-il dans l'utérus entre la fin des règles et l'ovulation ?`,
      solution: `**1.** Le premier jour du cycle est le premier jour des règles : le **3 mars**.

**2.** L'ovulation a lieu vers le 14e jour du cycle. Le 3 mars étant le jour 1, le jour 14 est le **16 mars** ($3 + 13 = 16$).

**3.** Le cycle dure 28 jours : le jour 28 est le 30 mars ($3 + 27 = 30$). Les règles suivantes commenceront le **31 mars**.

**4.** La muqueuse utérine **s'épaissit** et s'enrichit en vaisseaux sanguins, sous l'action des hormones ovariennes : l'utérus se prépare à accueillir un éventuel embryon.`
    },
    {
      title: "Hormones et cycle utérin",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Concentrations sanguines des hormones ovariennes au cours d'un cycle de 28 jours (valeurs simplifiées, en unités arbitraires) et épaisseur de la muqueuse utérine.**

| Jour du cycle | 1 | 5 | 10 | 13 | 16 | 21 | 26 | 28 |
|---|---|---|---|---|---|---|---|---|
| Œstrogènes | 2 | 3 | 10 | 20 | 8 | 12 | 5 | 2 |
| Progestérone | 1 | 1 | 1 | 1 | 5 | 15 | 6 | 1 |
| Épaisseur de la muqueuse (mm) | 4 | 1 | 3 | 5 | 6 | 8 | 8 | 7 |

**Document 2 — Des expériences historiques chez un mammifère (présentation simplifiée).**

| Expérience | Résultat sur l'utérus |
|---|---|
| Ablation des ovaires d'une femelle adulte | La muqueuse utérine reste mince, les cycles s'arrêtent |
| Ablation des ovaires, puis injections régulières d'extraits d'ovaires dans le sang | La muqueuse utérine s'épaissit de nouveau |

1. Décrire l'évolution de l'épaisseur de la muqueuse utérine au cours du cycle. (3 points)
2. À quel moment la concentration en œstrogènes est-elle maximale ? Quel évènement se produit juste après dans l'ovaire ? (2 points)
3. À l'aide du document 2, montrer que les ovaires agissent sur l'utérus par l'intermédiaire d'hormones. (4 points)
4. Mettre en relation les documents pour expliquer le déclenchement des règles à la fin du cycle. (4 points)`,
      hints: ["Question 3 : comment une substance injectée dans le sang peut-elle agir sur l'utérus ?"],
      solution: `**1.** Du jour 1 au jour 5, l'épaisseur diminue de 4 mm à 1 mm : ce sont les règles. Elle augmente ensuite régulièrement pour atteindre 8 mm vers le jour 21, se maintient, puis commence à diminuer en toute fin de cycle (7 mm au jour 28).

**2.** La concentration en œstrogènes est maximale au **jour 13** (20 unités). Juste après, vers le jour 14, a lieu l'**ovulation**.

**3.** Sans ovaires, la muqueuse utérine reste mince : les ovaires sont nécessaires à son développement. Lorsqu'on injecte des extraits d'ovaires **dans le sang**, la muqueuse s'épaissit de nouveau alors que les ovaires sont absents. Les ovaires agissent donc sur l'utérus grâce à des substances qu'ils libèrent dans le sang : ce sont des **hormones** (œstrogènes et progestérone), dont l'utérus est l'organe cible.

**4.** La muqueuse s'épaissit quand les hormones sont abondantes : œstrogènes en première partie de cycle, œstrogènes et progestérone ensuite (12 et 15 unités au jour 21). En fin de cycle, les deux concentrations **chutent** (jour 28 : 2 et 1 unités). La muqueuse, qui dépend de ces hormones (document 2), n'est plus entretenue : sa couche superficielle se détache. Ce sont les **règles**, qui marquent le début d'un nouveau cycle.`
    },
    {
      title: "Un parcours de FIV",
      level: 2,
      brevet: true,
      points: 12,
      statement: `Un couple ne parvient pas à avoir d'enfant après deux ans d'essais. Des examens sont réalisés.

**Document 1 — Résultats des examens (cas rédigé pour l'exercice).**

| Examen | Résultat | Valeur de référence |
|---|---|---|
| Nombre de spermatozoïdes par mL de sperme | 60 millions | au moins 15 millions |
| Spermatozoïdes mobiles | 55 % | au moins 40 % |
| Dosages hormonaux de la femme | cycles normaux, ovulation présente | — |
| Radiographie de l'utérus et des trompes | utérus normal, les deux trompes obstruées | trompes perméables |

**Document 2 — Les étapes d'une fécondation in vitro (FIV).**

1. Traitement hormonal de la femme pour obtenir plusieurs ovules.
2. Prélèvement des ovules dans les ovaires ; recueil des spermatozoïdes.
3. Mise en contact des gamètes au laboratoire.
4. Deux à cinq jours plus tard, transfert d'un embryon dans l'utérus.

1. Les résultats de l'homme sont-ils normaux ? Justifier. (2 points)
2. Identifier la cause de l'infertilité du couple et expliquer en quoi elle empêche une grossesse. (4 points)
3. Expliquer pourquoi la FIV est une solution adaptée à ce couple. (4 points)
4. Une insémination artificielle (dépôt de spermatozoïdes dans l'utérus) aurait-elle pu convenir ? Justifier. (2 points)`,
      solution: `**1.** Oui. Le nombre de spermatozoïdes (60 millions par mL) est supérieur au minimum de 15 millions, et 55 % sont mobiles, plus que les 40 % requis.

**2.** La femme ovule normalement et son utérus est normal, mais ses **deux trompes sont obstruées**. Or la fécondation a lieu dans une trompe : les spermatozoïdes ne peuvent pas atteindre l'ovule, et l'ovule ne peut pas rejoindre l'utérus. La rencontre des gamètes est impossible : il n'y a pas de fécondation.

**3.** Avec la FIV, les ovules sont prélevés directement dans les ovaires et la fécondation est réalisée au laboratoire (étapes 2 et 3) : le passage par les trompes n'est plus nécessaire. L'embryon obtenu est déposé directement dans l'utérus (étape 4), qui est normal : la nidation et la grossesse peuvent s'y dérouler. La FIV **contourne l'obstacle** des trompes.

**4.** Non. Lors d'une insémination artificielle, les spermatozoïdes déposés dans l'utérus doivent encore remonter dans les trompes pour rencontrer l'ovule : les trompes étant obstruées, la fécondation resterait impossible.`
    },
    {
      title: "Choisir une contraception",
      level: 2,
      statement: `Trois personnes consultent dans un centre de santé sexuelle.

- Sofia, 17 ans, a un nouveau partenaire et souhaite éviter une grossesse.
- Karim, 18 ans, pense qu'il n'a pas besoin de préservatif puisque sa partenaire prend la pilule.
- Jeanne, 16 ans, a eu la veille un rapport sexuel au cours duquel le préservatif s'est déchiré.

1. Quel conseil donner à Sofia ? Justifier.
2. Corriger l'idée de Karim.
3. Que doit faire Jeanne, et dans quel délai ?
4. Expliquer pourquoi la pilule doit être prise régulièrement pour être efficace.`,
      solution: `**1.** Sofia a un nouveau partenaire : elle doit se protéger d'une grossesse **et** des IST. Le **préservatif** est indispensable, car c'est le seul moyen qui protège des IST ; elle peut lui associer une contraception régulière (pilule, implant) pour une meilleure efficacité contre la grossesse. Un dépistage des deux partenaires permettra ensuite d'envisager l'arrêt du préservatif.

**2.** La pilule bloque l'ovulation : elle évite une grossesse, mais elle **ne protège pas des IST**, qui se transmettent par contact avec les liquides sexuels ou les muqueuses. Tant que les deux partenaires n'ont pas été dépistés, le préservatif reste nécessaire.

**3.** Jeanne doit prendre une **contraception d'urgence** le plus tôt possible : son efficacité diminue avec le temps écoulé depuis le rapport. Elle peut l'obtenir en pharmacie, auprès de l'infirmière scolaire ou dans un centre de santé sexuelle. Elle doit aussi envisager un dépistage des IST.

**4.** La pilule apporte chaque jour des hormones de synthèse qui maintiennent le blocage de l'ovulation. En cas d'oubli, la quantité d'hormones dans le sang diminue : une ovulation peut se produire, et donc une fécondation.`
    },
    {
      title: "Objectif mention : comprendre un test de grossesse",
      level: 3,
      statement: `**Document 1.** Dès la nidation, l'embryon produit une hormone, appelée hCG, qui passe dans le sang de la mère puis dans ses urines. Les tests de grossesse détectent cette hormone dans l'urine.

**Document 2 — Concentration de hCG dans le sang d'une femme enceinte (ordres de grandeur, unités arbitraires).**

| Jours après la fécondation | 4 | 8 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|---|
| hCG | 0 | 5 | 10 | 20 | 40 | 80 |

Un test urinaire courant devient positif lorsque la concentration dépasse environ 25 unités.

**Document 3.** L'hormone hCG agit sur l'ovaire : elle maintient sa production de progestérone. Après une ablation des ovaires en tout début de grossesse chez un mammifère, la muqueuse utérine se détache et la grossesse s'interrompt.

1. Pourquoi ne détecte-t-on pas de hCG 4 jours après la fécondation ?
2. Décrire l'évolution de la concentration de hCG à partir du 8e jour. Par combien est-elle multipliée tous les deux jours ?
3. Dans un cycle de 28 jours, la fécondation a lieu vers le jour 14. Un test réalisé le jour 24 du cycle est négatif. Peut-on affirmer que la femme n'est pas enceinte ? À partir de quel jour du cycle le test peut-il être positif ?
4. À l'aide du document 3 et de tes connaissances sur le cycle, expliquer pourquoi les règles n'apparaissent pas lorsqu'une grossesse débute.
5. Identifier, dans cet ensemble, l'organe producteur de hCG, son mode de transport et son organe cible, puis justifier que hCG est bien une hormone.`,
      hints: ["Question 3 : le jour 24 du cycle correspond à 10 jours après la fécondation.", "Question 4 : que devient normalement la progestérone à la fin d'un cycle sans fécondation ?"],
      solution: `**1.** L'hormone hCG est produite par l'embryon **à partir de la nidation**, qui a lieu environ une semaine après la fécondation. À 4 jours, l'embryon n'est pas encore implanté dans la muqueuse utérine : il n'y a pas de hCG dans le sang de la mère.

**2.** La concentration augmente de plus en plus vite : 5, 10, 20, 40, 80 unités. Elle est **multipliée par 2 tous les deux jours**.

**3.** Le jour 24 du cycle correspond à $24 - 14 = 10$ jours après la fécondation : la concentration n'est que de 10 unités, inférieure au seuil de 25. Le test est négatif **même si la femme est enceinte** : on ne peut rien affirmer. Le seuil de 25 unités est franchi entre 12 jours (20 unités) et 14 jours (40 unités) après la fécondation, c'est-à-dire entre le jour 26 et le jour 28 du cycle. Le test devient donc fiable à partir de la date prévue des règles, d'où le conseil d'attendre un retard de règles.

**4.** Dans un cycle sans fécondation, la production d'hormones ovariennes chute en fin de cycle : la muqueuse utérine n'est plus entretenue et se détache, ce sont les règles. Lorsqu'un embryon s'est implanté, il produit hCG, qui maintient la production de **progestérone** par l'ovaire (document 3). La muqueuse utérine reste donc épaisse et l'embryon y demeure implanté : les règles n'apparaissent pas. L'expérience d'ablation le confirme : sans ovaires, donc sans progestérone, la muqueuse se détache.

**5.** Organe producteur : l'**embryon** (les cellules qui formeront le placenta). Transport : par le **sang** de la mère. Organe cible : l'**ovaire**, dont elle modifie le fonctionnement. Une substance produite par un organe, transportée par le sang et agissant sur un organe cible correspond exactement à la définition d'une **hormone**.`
    }
  ]
});
