OB.add({
  id: "svt-reproduction-vivant",
  subject: "svt",
  theme: "Le vivant et son évolution",
  title: "Reproduction sexuée et asexuée des êtres vivants",
  order: 4,
  weight: 1,
  summary: `
## L'essentiel

Se reproduire, c'est donner naissance à de nouveaux individus de la même espèce. Il existe deux grands modes de reproduction. L'un fabrique des individus **tous différents**, l'autre des individus **identiques** au parent. Chacun présente des avantages selon les conditions du milieu.

## La reproduction sexuée

Elle fait intervenir **deux parents**, ou plus exactement deux cellules reproductrices : un **gamète mâle** et un **gamète femelle**.

> La **fécondation** est l'union d'un gamète mâle et d'un gamète femelle. Elle donne une **cellule-œuf**, première cellule du nouvel individu.

| | Fécondation externe | Fécondation interne |
|---|---|---|
| Lieu | dans l'eau | dans l'appareil reproducteur de la femelle |
| Exemples | truite, grenouille, oursin | mammifères, oiseaux, insectes |
| Gamètes | très nombreux, beaucoup de pertes | ovules peu nombreux, mieux protégés |

**Chez les plantes à fleurs** : le **pollen**, produit par les étamines, contient les gamètes mâles ; le **pistil** contient les ovules. La **pollinisation** est le transport du pollen jusqu'au pistil (vent, insectes). Après la fécondation, l'ovule devient une **graine** et le pistil un **fruit**.

Les gamètes sont produits par **méiose** : chacun ne contient que la moitié des chromosomes, répartis au hasard. La fécondation rétablit le nombre de chromosomes de l'espèce : celui-ci reste **stable** de génération en génération, mais chaque descendant reçoit une combinaison d'allèles **unique**.

## La reproduction asexuée

**Un seul parent**, pas de gamètes, pas de fécondation : le nouvel individu se forme à partir d'un fragment du parent, par des **mitoses**.

> Les individus issus de la reproduction asexuée possèdent la même information génétique que leur parent : ce sont des **clones**.

Exemples : stolons du fraisier, tubercules de pomme de terre, bulbes, boutures ; division des bactéries ; bourgeonnement de l'hydre ; femelles de pucerons donnant des femelles sans fécondation.

## Comparer les deux modes

| | Reproduction sexuée | Reproduction asexuée |
|---|---|---|
| Nombre de parents | deux | un seul |
| Descendants | génétiquement différents | génétiquement identiques |
| Vitesse | plus lente, rencontre des gamètes nécessaire | rapide, colonisation efficace |
| Intérêt | **diversité** : certains individus pourront survivre si le milieu change | très efficace dans un milieu **stable** et favorable |
| Limite | coûteuse en énergie, pertes de gamètes | population uniforme, fragile face à une maladie ou à un changement |

## Reproduction et milieu de vie

Les conditions du milieu (température, nourriture, durée du jour, présence d'eau) influencent la reproduction : périodes de ponte, floraison, nombre de descendants. De nombreuses espèces combinent les deux modes : le fraisier produit des stolons **et** des graines ; les pucerons se multiplient sans fécondation à la belle saison, puis par reproduction sexuée à l'automne, donnant des œufs résistants à l'hiver.

## Rédaction attendue

Pour justifier le mode de reproduction, cite les indices : « Il y a rencontre d'un gamète mâle et d'un gamète femelle, donc fécondation : la reproduction est sexuée. » ou « Un seul individu donne des descendants identiques, sans gamètes : la reproduction est asexuée. »

## Pièges classiques

- Confondre **pollinisation** (transport du pollen) et **fécondation** (union des gamètes).
- Croire que seuls les animaux ont une reproduction sexuée : les plantes à fleurs aussi.
- Dire que la reproduction asexuée est « moins bonne » : elle est très efficace tant que le milieu ne change pas.
`,
  cards: [
    { q: "Qu'est-ce qu'un gamète ?", a: "Une cellule reproductrice, mâle (spermatozoïde) ou femelle (ovule), qui ne contient que la moitié des chromosomes de l'espèce." },
    { q: "Définis la fécondation.", a: "L'union d'un gamète mâle et d'un gamète femelle, qui donne une cellule-œuf." },
    { q: "Quelle différence entre fécondation externe et fécondation interne ?", a: "Externe : dans l'eau, hors du corps. Interne : dans l'appareil reproducteur de la femelle." },
    { q: "Chez une plante à fleurs, où se trouvent les gamètes mâles ? les ovules ?", a: "Les gamètes mâles sont dans les grains de pollen (étamines), les ovules dans le pistil." },
    { q: "Qu'est-ce que la pollinisation ?", a: "Le transport du pollen des étamines jusqu'au pistil, par le vent ou les animaux. Elle précède la fécondation." },
    { q: "Que deviennent l'ovule et le pistil après la fécondation ?", a: "L'ovule fécondé devient une graine, le pistil devient un fruit." },
    { q: "Qu'est-ce que la reproduction asexuée ?", a: "Une reproduction à partir d'un seul parent, sans gamètes ni fécondation." },
    { q: "Qu'est-ce qu'un clone ?", a: "Un ensemble d'individus génétiquement identiques, issus d'un même parent par reproduction asexuée." },
    { q: "Cite trois exemples de reproduction asexuée chez les végétaux.", a: "Stolons du fraisier, tubercules de la pomme de terre, bouturage (ou bulbes)." },
    { q: "Quel est l'avantage principal de la reproduction sexuée ?", a: "Elle produit des individus génétiquement différents : cette diversité augmente les chances que certains survivent si le milieu change." },
    { q: "Quel est l'avantage principal de la reproduction asexuée ?", a: "Elle est rapide et ne nécessite pas de partenaire : elle permet de coloniser vite un milieu favorable." },
    { q: "Pourquoi le nombre de chromosomes reste-t-il stable d'une génération à l'autre ?", a: "La méiose le divise par deux dans les gamètes, la fécondation le rétablit dans la cellule-œuf." },
    { q: "Quelle division cellulaire assure la reproduction asexuée ?", a: "La mitose, qui conserve l'information génétique." }
  ],
  qcm: [
    { q: "La fécondation est :", choices: ["le transport du pollen", "l'union d'un gamète mâle et d'un gamète femelle", "la division d'une cellule en deux", "la naissance d'un individu"], answer: 1, explain: "Elle aboutit à une cellule-œuf, point de départ du nouvel individu." },
    { q: "Un fraisier émet des stolons qui s'enracinent et donnent de nouveaux pieds. Ces nouveaux pieds sont :", choices: ["génétiquement identiques au pied d'origine", "tous différents entre eux", "d'une autre espèce", "issus d'une fécondation"], answer: 0, explain: "C'est une reproduction asexuée, par mitoses : on obtient des clones." },
    { q: "Une truite femelle pond plusieurs milliers d'ovules dans l'eau, où le mâle libère ses spermatozoïdes. Il s'agit d'une :", choices: ["reproduction asexuée", "fécondation interne", "pollinisation", "fécondation externe"], answer: 3, explain: "Les gamètes se rencontrent dans l'eau, hors du corps de la femelle." },
    { q: "Dans une fleur, le pollen est produit par :", choices: ["le pistil", "les pétales", "les étamines", "les sépales"], answer: 2, explain: "Les étamines sont les organes mâles de la fleur ; le pistil est l'organe femelle." },
    { q: "Une maladie nouvelle touche un champ de bananiers tous issus de boutures d'un même plant. Le risque est grand car :", choices: ["les bananiers ne font pas de photosynthèse", "ils sont génétiquement identiques, donc tous également sensibles", "les boutures sont plus petites", "la maladie vient des graines"], answer: 1, explain: "Sans diversité génétique, aucun individu n'a plus de chances qu'un autre de résister." },
    { q: "Les espèces à fécondation externe produisent en général beaucoup de gamètes car :", choices: ["elles sont plus grandes", "elles vivent plus longtemps", "elles n'ont pas d'ovaires", "beaucoup de gamètes sont perdus dans l'eau sans se rencontrer"], answer: 3, explain: "Le grand nombre compense la faible probabilité de rencontre et la forte mortalité des œufs." },
    { q: "Après la fécondation chez une plante à fleurs, la graine provient :", choices: ["de l'ovule", "du grain de pollen", "du pétale", "de l'étamine"], answer: 0, explain: "L'ovule fécondé se transforme en graine, qui contient l'embryon de la future plante." },
    { q: "Au printemps, les pucerons femelles donnent naissance à des femelles sans fécondation. L'intérêt est :", choices: ["d'augmenter la diversité génétique", "de résister au froid", "de coloniser rapidement les plantes quand la nourriture abonde", "de produire des œufs résistants"], answer: 2, explain: "La reproduction asexuée permet une multiplication très rapide dans un milieu favorable." },
    { q: "Quel mode de reproduction fait intervenir la méiose ?", choices: ["la reproduction sexuée", "le bouturage", "la division des bactéries", "la multiplication par stolons"], answer: 0, explain: "La méiose produit les gamètes ; la reproduction asexuée ne repose que sur des mitoses." }
  ],
  exercises: [
    {
      title: "Reconnaître le mode de reproduction",
      level: 1,
      statement: `Pour chaque situation, indiquer s'il s'agit d'une reproduction sexuée ou asexuée, en justifiant par un indice du texte.

1. Une bactérie se divise en deux bactéries identiques toutes les 20 minutes.
2. Un grain de pollen de cerisier, transporté par une abeille, se dépose sur le pistil d'une autre fleur ; quelques semaines plus tard, une cerise contenant un noyau s'est formée.
3. Un jardinier coupe une tige de géranium et la plante dans du terreau : elle s'enracine et donne un nouveau géranium.
4. Des oursins mâles et femelles libèrent leurs gamètes dans l'eau de mer.`,
      solution: `**1.** Reproduction **asexuée** : un seul individu se divise et donne deux individus identiques, sans gamètes.

**2.** Reproduction **sexuée** : le pollen (qui contient les gamètes mâles) rejoint le pistil (qui contient les ovules) ; la formation d'un fruit et d'une graine prouve qu'il y a eu fécondation.

**3.** Reproduction **asexuée** : un fragment d'un seul parent donne un nouvel individu (bouturage), sans gamètes ni fécondation.

**4.** Reproduction **sexuée** : il y a des gamètes mâles et femelles ; leur rencontre dans l'eau est une fécondation externe.`
    },
    {
      title: "Deux stratégies pour une même réussite",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Deux animaux (données simplifiées, ordres de grandeur).**

| | Espèce A, poisson de rivière | Espèce B, mammifère de la forêt |
|---|---|---|
| Lieu de la fécondation | dans l'eau | dans le corps de la femelle |
| Nombre d'ovules émis par femelle et par an | 2 000 | 2 |
| Proportion d'ovules fécondés | 60 % | proche de 100 % |
| Protection des œufs et des jeunes | aucune | développement dans l'utérus, allaitement |
| Proportion de jeunes atteignant l'âge adulte | 0,2 % des œufs fécondés | 50 % |

**Document 2 — Une observation.** Dans les deux populations, le nombre d'adultes reste à peu près constant d'une année à l'autre.

1. Nommer le type de fécondation de chaque espèce. (2 points)
2. Calculer, pour chaque espèce, le nombre de descendants d'une femelle qui atteignent l'âge adulte en un an. (4 points)
3. Expliquer la très faible survie des œufs de l'espèce A. (2 points)
4. Montrer que ces deux manières de se reproduire aboutissent au même résultat et expliquer en quoi cela est cohérent avec le document 2. (4 points)`,
      hints: ["Espèce A : calcule d'abord le nombre d'œufs fécondés."],
      solution: `**1.** Espèce A : fécondation **externe** (dans l'eau). Espèce B : fécondation **interne**.

**2.** Espèce A : $2\\,000 \\times \\dfrac{60}{100} = 1\\,200$ œufs fécondés, puis $1\\,200 \\times \\dfrac{0{,}2}{100} = 2{,}4$, soit **environ 2 adultes**.

Espèce B : $2 \\times \\dfrac{50}{100} = 1$ adulte par an.

**3.** Les œufs et les jeunes de l'espèce A ne sont pas protégés : ils sont mangés par des prédateurs, emportés par le courant ou détruits par de mauvaises conditions (température, manque de dioxygène).

**4.** L'espèce A produit énormément de gamètes mais subit des pertes considérables ; l'espèce B produit très peu d'ovules mais protège ses jeunes. Dans les deux cas, une femelle ne laisse qu'un ou deux descendants adultes par an : juste de quoi **remplacer les adultes qui meurent**. C'est cohérent avec la stabilité des effectifs observée dans les deux populations. Un grand nombre de gamètes compense l'absence de protection, et inversement.`
    },
    {
      title: "Les pucerons du rosier",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Le cycle de vie d'un puceron.** Au printemps, des œufs éclosent et donnent des femelles. Sans fécondation, chacune donne naissance à des femelles, qui font de même une dizaine de jours plus tard. À l'automne, quand les jours raccourcissent et que la température baisse, apparaissent des mâles et des femelles capables de s'accoupler. Les femelles fécondées pondent des œufs, seuls capables de résister au gel. Les adultes meurent en hiver.

**Document 2 — Un élevage (résultats rédigés pour l'exercice).** On place une femelle de puceron sur un rosier, dans une cage, au printemps. On compte les pucerons.

| Jour | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Nombre de pucerons | 1 | 40 | 1 600 | 64 000 |

**Document 3 — Une analyse génétique.** Les pucerons comptés au jour 30 ont tous la même information génétique que la femelle de départ. Les pucerons issus des œufs d'hiver sont génétiquement différents les uns des autres.

1. Quel mode de reproduction les pucerons utilisent-ils au printemps ? Donner deux arguments tirés des documents. (3 points)
2. Par combien la population est-elle multipliée tous les dix jours ? Quel avantage ce mode de reproduction présente-t-il au printemps ? (3 points)
3. Quel mode de reproduction intervient à l'automne ? Justifier. (2 points)
4. Expliquer l'intérêt, pour l'espèce, d'alterner les deux modes de reproduction au cours de l'année. (5 points)`,
      solution: `**1.** Au printemps, la reproduction est **asexuée** : les femelles donnent des descendants sans fécondation (document 1), et tous les descendants ont la même information génétique que la femelle de départ (document 3) : ce sont des clones.

**2.** $40 \\div 1 = 40$, $1\\,600 \\div 40 = 40$ et $64\\,000 \\div 1\\,600 = 40$ : la population est multipliée par **40 tous les dix jours**. Ce mode de reproduction permet de coloniser très rapidement les plantes au moment où la nourriture (sève des jeunes pousses) est abondante, sans perdre de temps à chercher un partenaire.

**3.** À l'automne, des mâles et des femelles s'accouplent et les femelles sont fécondées : la reproduction est **sexuée**. Les descendants sont d'ailleurs génétiquement différents (document 3).

**4.** Au printemps et en été, le milieu est favorable et stable : la reproduction asexuée permet une multiplication très rapide d'individus bien adaptés à ces conditions. Mais tous sont identiques, donc également vulnérables.

À l'automne, les conditions se dégradent. La reproduction sexuée produit des œufs **résistants au gel**, qui assurent la survie de l'espèce pendant l'hiver, et des individus **génétiquement variés** : si le milieu change l'année suivante (nouveau prédateur, maladie, climat), certains auront plus de chances de survivre. L'alternance cumule donc les avantages des deux modes : rapidité d'une part, diversité et résistance d'autre part.`
    },
    {
      title: "De la fleur au fruit",
      level: 2,
      statement: `Un élève réalise trois expériences sur des fleurs de courgette d'un même pied. Cette plante porte des fleurs mâles (avec étamines, sans pistil) et des fleurs femelles (avec pistil, sans étamines).

| Fleur femelle | Traitement | Résultat après deux semaines |
|---|---|---|
| 1 | Laissée à l'air libre, visitée par des abeilles | Une courgette se développe |
| 2 | Enfermée dans un sachet de gaze fine avant son ouverture | La fleur fane, pas de courgette |
| 3 | Enfermée dans un sachet, mais on dépose au pinceau du pollen d'une fleur mâle sur son pistil | Une courgette se développe |

1. Quel est le rôle de la fleur 1 dans cette série d'expériences ?
2. Que montre la comparaison des fleurs 1 et 2 ?
3. Que montre la fleur 3 ?
4. Rédiger une conclusion expliquant comment se forme une courgette, en utilisant les mots pollinisation, fécondation, ovule, graine et fruit.`,
      solution: `**1.** La fleur 1 est le **témoin** : elle montre ce qui se passe dans les conditions naturelles.

**2.** La fleur 2, protégée des insectes, ne donne pas de fruit. Les abeilles sont donc nécessaires à la formation de la courgette : sans leur visite, le pistil ne reçoit rien.

**3.** La fleur 3 est protégée des insectes, mais reçoit du pollen : elle donne un fruit. Ce n'est donc pas l'abeille elle-même qui est indispensable, mais le **pollen** qu'elle transporte.

**4.** Les abeilles transportent le pollen des fleurs mâles jusqu'au pistil des fleurs femelles : c'est la **pollinisation**. Le pollen apporte les gamètes mâles jusqu'aux **ovules** contenus dans le pistil : la **fécondation** a lieu. Chaque ovule fécondé se transforme en **graine**, tandis que le pistil grossit et devient le **fruit**, la courgette. Il s'agit d'une reproduction sexuée.`
    },
    {
      title: "Objectif mention : faut-il cloner les meilleures plantes ?",
      level: 3,
      statement: `Un agriculteur a sélectionné un plant de pomme de terre au rendement exceptionnel. Il hésite entre deux méthodes pour couvrir ses 10 hectares l'an prochain :

- méthode 1 : replanter des tubercules issus de ce plant, puis ceux de leurs descendants ;
- méthode 2 : récolter les graines contenues dans les fruits de ce plant et les semer.

**Donnée historique.** Au milieu du XIXe siècle, en Irlande, la quasi-totalité des pommes de terre cultivées appartenait à une même variété, multipliée par tubercules. Entre 1845 et 1849, un micro-organisme, le mildiou, a détruit les récoltes plusieurs années de suite, provoquant une grande famine.

1. Nommer le mode de reproduction correspondant à chaque méthode.
2. Avec quelle méthode l'agriculteur est-il certain de conserver le rendement exceptionnel ? Expliquer en utilisant tes connaissances sur la division cellulaire.
3. Expliquer, à l'aide de la donnée historique, le risque que fait courir cette méthode.
4. Pourquoi les plants issus des graines n'auront-ils pas tous les qualités du plant d'origine ? En quoi cela peut-il pourtant être un atout ?
5. Rédiger un conseil argumenté à l'agriculteur.`,
      hints: ["Le tubercule est un fragment de la plante mère ; la graine provient d'une fécondation."],
      solution: `**1.** Méthode 1 : reproduction **asexuée** (multiplication par tubercules). Méthode 2 : reproduction **sexuée** (les graines résultent d'une fécondation).

**2.** Avec la méthode 1. Un tubercule est un organe de la plante mère ; la nouvelle plante se développe à partir de ses cellules par **mitoses**, qui conservent l'information génétique à l'identique. Tous les plants seront des clones du plant sélectionné : ils posséderont les mêmes allèles, donc les mêmes qualités (dans les mêmes conditions de culture).

**3.** Tous les plants étant génétiquement identiques, ils sont tous sensibles aux mêmes maladies. En Irlande, la variété unique cultivée était sensible au mildiou : aucune plante n'a résisté, et toute la récolte a été détruite. Une culture de clones est **uniforme, donc fragile** face à un parasite ou à un changement du milieu.

**4.** Les graines proviennent de la fécondation d'ovules par des gamètes mâles du pollen. Les gamètes sont produits par méiose : chacun reçoit au hasard un allèle de chaque gène, et la fécondation réunit deux gamètes au hasard. Chaque graine porte donc une combinaison d'allèles différente : certains plants auront un rendement moindre. Mais cette **diversité** est un atout : parmi eux, certains pourraient résister à une maladie ou à la sécheresse, et servir à créer de nouvelles variétés.

**5.** Pour sa récolte de l'an prochain, l'agriculteur a intérêt à utiliser les tubercules, seule façon de conserver le rendement. Mais il serait imprudent de ne cultiver que ce clone : il devrait cultiver **plusieurs variétés** sur ses parcelles et conserver des plants issus de graines, afin de garder une diversité génétique qui limite le risque de tout perdre en cas de maladie.`
    }
  ]
});
