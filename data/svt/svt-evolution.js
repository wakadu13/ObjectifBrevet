OB.add({
  id: "svt-evolution",
  subject: "svt",
  theme: "Le vivant et son évolution",
  title: "Évolution et parenté des êtres vivants",
  order: 2,
  weight: 2,
  summary: `
## L'essentiel

Tous les êtres vivants, actuels ou fossiles, sont **apparentés** : ils descendent d'ancêtres communs. La **biodiversité** change au cours du temps : des espèces apparaissent, se transforment, disparaissent. C'est l'**évolution**. Au brevet, il faut savoir lire un tableau de caractères, un arbre de parenté, et expliquer un cas de sélection naturelle.

## La biodiversité et ses trois niveaux

- diversité des **écosystèmes** (forêt, mare, récif…) ;
- diversité des **espèces** dans un milieu ;
- diversité **génétique** des individus au sein d'une espèce (allèles différents).

> Une **espèce** regroupe des individus capables de se reproduire entre eux et d'avoir une descendance **fertile**.

## Classer pour établir des parentés

On classe les êtres vivants d'après ce qu'ils **possèdent** : les **caractères partagés** (squelette osseux, quatre membres, poils…). Les êtres vivants qui partagent un caractère nouveau l'ont hérité d'un **ancêtre commun** : ils forment un **groupe**. Les groupes s'emboîtent les uns dans les autres : ce sont les **groupes emboîtés**.

Exemple : le chat appartient au groupe des mammifères (poils), inclus dans celui des tétrapodes (quatre membres), inclus dans celui des vertébrés (squelette interne).

> Plus deux espèces partagent de caractères, plus leur ancêtre commun est récent, plus elles sont **proches parentes**.

Un **arbre de parenté** traduit ces relations. Chaque nœud représente un ancêtre commun (hypothétique, jamais un fossile précis) ; chaque caractère nouveau est placé sur la branche où il apparaît.

## Le mécanisme : la sélection naturelle

1. Dans une population, les individus sont **différents** (diversité génétique, due aux mutations et à la reproduction sexuée).
2. Dans un milieu donné, certains caractères donnent un **avantage** : les individus qui les portent survivent mieux et ont **plus de descendants**.
3. Ils transmettent leurs allèles : de génération en génération, la **fréquence** de ces allèles augmente dans la population.

La mutation se produit **au hasard** ; c'est le milieu qui trie. Si le milieu change, l'avantage peut changer de camp.

## Les fossiles et le temps

Les **fossiles** sont des restes ou des traces d'êtres vivants conservés dans les roches sédimentaires. Ils prouvent que des espèces ont disparu et que les peuplements ont changé.

| Repère | Âge approximatif |
|---|---|
| Formation de la Terre | 4,6 milliards d'années |
| Plus anciennes traces de vie | au moins 3,5 milliards d'années |
| Extinction des dinosaures non aviens | 66 millions d'années |
| Apparition d'*Homo sapiens* | environ 300 000 ans |

## Rédaction attendue

Pour une parenté : « L'espèce A et l'espèce B partagent le caractère …, absent chez C. Elles ont donc un ancêtre commun qui leur est propre : A est plus proche parent de B que de C. »

## Pièges classiques

- Écrire « l'Homme descend du singe » : l'Homme et le chimpanzé ont un **ancêtre commun**, aucun ne descend de l'autre.
- Dire qu'un individu « s'adapte » ou « se transforme pour survivre » : ce sont les **populations** qui évoluent, par tri des individus déjà différents.
- Classer d'après ce que l'animal n'a pas (« invertébrés ») ou d'après son milieu de vie : on classe d'après les caractères **possédés**.
`,
  cards: [
    { q: "Qu'est-ce que la biodiversité ?", a: "La diversité du vivant à trois niveaux : écosystèmes, espèces, individus (diversité génétique)." },
    { q: "Définis une espèce.", a: "Ensemble d'individus capables de se reproduire entre eux et d'avoir une descendance fertile." },
    { q: "Sur quoi se fonde la classification actuelle des êtres vivants ?", a: "Sur les caractères que les êtres vivants **possèdent** et partagent, hérités d'un ancêtre commun." },
    { q: "Que signifie « groupes emboîtés » ?", a: "Chaque groupe, défini par un caractère partagé, est inclus dans un groupe plus large (mammifères dans tétrapodes dans vertébrés)." },
    { q: "Que représente un nœud dans un arbre de parenté ?", a: "L'ancêtre commun hypothétique des espèces situées sur les branches qui en partent." },
    { q: "Comment reconnaît-on deux espèces proches parentes ?", a: "Elles partagent un grand nombre de caractères : leur ancêtre commun est récent." },
    { q: "Qu'est-ce que la sélection naturelle ?", a: "Dans un milieu donné, les individus porteurs de caractères avantageux survivent mieux et se reproduisent davantage ; leurs allèles deviennent plus fréquents." },
    { q: "Quelle est l'origine de la diversité génétique des individus ?", a: "Les mutations (nouveaux allèles), brassées par la reproduction sexuée (méiose et fécondation)." },
    { q: "Qu'est-ce qu'un fossile ?", a: "Un reste ou une trace d'être vivant conservé dans une roche sédimentaire." },
    { q: "Quel est l'âge de la Terre ?", a: "Environ 4,6 milliards d'années." },
    { q: "De quand datent les plus anciennes traces de vie ?", a: "D'au moins 3,5 milliards d'années." },
    { q: "Quand les dinosaures non aviens ont-ils disparu ?", a: "Il y a 66 millions d'années, lors d'une crise biologique." },
    { q: "Quand est apparu *Homo sapiens* ?", a: "Il y a environ 300 000 ans, en Afrique." },
    { q: "Pourquoi ne faut-il pas dire « l'Homme descend du chimpanzé » ?", a: "Ce sont deux espèces actuelles : elles partagent un ancêtre commun, aucune ne descend de l'autre." }
  ],
  qcm: [
    { q: "Dans la classification actuelle, on regroupe les êtres vivants d'après :", choices: ["leur milieu de vie", "leur régime alimentaire", "les caractères qu'ils partagent", "leur taille"], answer: 2, explain: "Un caractère partagé est hérité d'un ancêtre commun : il définit un groupe." },
    { q: "Deux espèces sont d'autant plus proches parentes que :", choices: ["elles partagent beaucoup de caractères", "elles vivent au même endroit", "elles mangent la même chose", "elles ont la même taille"], answer: 0, explain: "Beaucoup de caractères en commun signifie un ancêtre commun récent." },
    { q: "Dans un arbre de parenté, un nœud représente :", choices: ["un fossile précis", "une espèce actuelle", "un caractère", "un ancêtre commun hypothétique"], answer: 3, explain: "L'ancêtre commun n'est pas identifié à un fossile : on sait seulement quels caractères il possédait." },
    { q: "Dans une région polluée où les troncs sont noircis, les papillons sombres deviennent majoritaires car :", choices: ["la suie a coloré leurs ailes", "ils sont moins repérés par les oiseaux et se reproduisent davantage", "les papillons clairs ont décidé de changer de couleur", "ils vivent plus longtemps par nature"], answer: 1, explain: "C'est un tri par le milieu : les individus les mieux camouflés survivent et transmettent leurs allèles." },
    { q: "L'apparition d'un nouvel allèle dans une population est due :", choices: ["à un besoin de l'individu", "au changement de milieu", "à une mutation survenue au hasard", "à la sélection naturelle"], answer: 2, explain: "La mutation est aléatoire ; la sélection ne crée pas l'allèle, elle modifie sa fréquence." },
    { q: "L'âge de la Terre est d'environ :", choices: ["4,6 millions d'années", "4,6 milliards d'années", "66 millions d'années", "13,8 milliards d'années"], answer: 1, explain: "4,6 milliards d'années ; 13,8 milliards est l'âge de l'Univers, 66 millions celui de l'extinction des dinosaures non aviens." },
    { q: "Un âne et une jument donnent un mulet, qui est stérile. On en déduit que l'âne et le cheval :", choices: ["appartiennent à la même espèce", "n'ont aucun ancêtre commun", "ne peuvent pas se reproduire entre eux", "appartiennent à deux espèces différentes"], answer: 3, explain: "La descendance n'est pas fertile : le critère de l'espèce n'est pas rempli." },
    { q: "La truite, la grenouille et le chat possèdent tous un squelette osseux. Seuls la grenouille et le chat ont quatre membres. On en conclut que :", choices: ["la grenouille est plus proche parente du chat que de la truite", "la grenouille est plus proche de la truite car elle vit dans l'eau", "le chat descend de la grenouille", "les trois sont également apparentés"], answer: 0, explain: "Grenouille et chat partagent un caractère de plus : ils ont un ancêtre commun que la truite n'a pas." },
    { q: "Les fossiles montrent que :", choices: ["les espèces n'ont jamais changé", "tous les êtres vivants sont apparus en même temps", "des espèces ont disparu et d'autres sont apparues au cours du temps", "la Terre a 300 000 ans"], answer: 2, explain: "Les peuplements se renouvellent au cours des temps géologiques : c'est un argument en faveur de l'évolution." },
    { q: "Quelle phrase est correcte ?", choices: ["La girafe a allongé son cou pour atteindre les feuilles", "Dans la population, les individus au cou plus long ont eu plus de descendants", "Chaque girafe s'adapte au cours de sa vie puis transmet ce qu'elle a acquis", "Le milieu provoque les mutations utiles"], answer: 1, explain: "L'évolution agit sur les populations par tri d'individus différents, non par transformation voulue des individus." }
  ],
  exercises: [
    {
      title: "Construire des groupes emboîtés",
      level: 1,
      statement: `Le tableau indique la présence (+) ou l'absence (−) de quelques caractères chez cinq animaux.

| | Squelette osseux | Quatre membres | Poils | Plumes |
|---|---|---|---|---|
| Truite | + | − | − | − |
| Grenouille | + | + | − | − |
| Pigeon | + | + | − | + |
| Chat | + | + | + | − |
| Chauve-souris | + | + | + | − |

1. Quel caractère est partagé par les cinq animaux ?
2. Citer les animaux du groupe défini par « quatre membres ».
3. La chauve-souris vole, comme le pigeon. De quel animal du tableau est-elle la plus proche parente ? Justifier.`,
      solution: `**1.** Le **squelette osseux** est présent chez les cinq animaux : ils forment un même groupe.

**2.** Grenouille, pigeon, chat et chauve-souris possèdent quatre membres : ce sont des tétrapodes. Ce groupe est emboîté dans le précédent.

**3.** La chauve-souris partage avec le **chat** trois caractères (squelette osseux, quatre membres, poils), contre deux seulement avec le pigeon. Elle est donc plus proche parente du chat : ce sont deux mammifères. Le vol n'est pas un argument de classement : on classe d'après les caractères possédés (poils, plumes), pas d'après le mode de déplacement.`
    },
    {
      title: "Les phalènes du bouleau",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Un papillon, deux formes.** La phalène du bouleau est un papillon de nuit qui se repose le jour sur les troncs d'arbres. Il en existe une forme claire et une forme sombre. La couleur est un caractère héréditaire, déterminé par un gène : l'allèle responsable de la forme sombre est apparu par mutation. Les oiseaux se nourrissent de ces papillons, qu'ils repèrent à la vue.

**Document 2 — Deux milieux.** Dans les campagnes non polluées, les troncs des bouleaux sont clairs et couverts de lichens. Dans les régions industrielles anglaises du XIXe siècle, la suie des usines a noirci les troncs et fait disparaître les lichens.

**Document 3 — Une expérience de lâcher et de recapture (valeurs rédigées pour l'exercice).** On lâche des papillons marqués dans deux forêts, puis on recapture les survivants quelques jours plus tard.

| | Forêt non polluée | Forêt polluée |
|---|---|---|
| Papillons clairs lâchés | 500 | 500 |
| Papillons clairs recapturés | 65 | 30 |
| Papillons sombres lâchés | 500 | 500 |
| Papillons sombres recapturés | 25 | 140 |

1. Indiquer l'origine de la forme sombre de la phalène. (2 points)
2. Calculer, pour chaque forêt, le pourcentage de papillons recapturés de chaque forme. (4 points)
3. Proposer une explication aux résultats obtenus en forêt polluée. (3 points)
4. Expliquer pourquoi la forme sombre, rare avant l'industrialisation, est devenue très majoritaire dans les régions industrielles en quelques dizaines d'années. (4 points)`,
      hints: ["Pourcentage = nombre recapturé ÷ nombre lâché × 100.", "Question 4 : pense à la reproduction des survivants et à la transmission des allèles."],
      solution: `**1.** La forme sombre est due à un allèle apparu par **mutation** du gène de la couleur (document 1). Cette mutation s'est produite au hasard.

**2.**

| | Forêt non polluée | Forêt polluée |
|---|---|---|
| Clairs | $\\dfrac{65}{500} \\times 100 = 13\\,\\%$ | $\\dfrac{30}{500} \\times 100 = 6\\,\\%$ |
| Sombres | $\\dfrac{25}{500} \\times 100 = 5\\,\\%$ | $\\dfrac{140}{500} \\times 100 = 28\\,\\%$ |

**3.** En forêt polluée, les troncs sont noirs (document 2). Les papillons sombres y sont camouflés, alors que les clairs sont bien visibles et davantage mangés par les oiseaux, qui chassent à la vue (document 1). C'est pourquoi on recapture 28 % des sombres contre seulement 6 % des clairs : les sombres **survivent mieux**.

**4.** Dans les régions industrielles, les papillons sombres échappent mieux aux prédateurs : ils sont plus nombreux à atteindre l'âge de se reproduire et ont donc plus de descendants. La couleur étant héréditaire, ils transmettent l'allèle « sombre ». À chaque génération, la fréquence de cet allèle augmente dans la population, et la forme sombre devient majoritaire. C'est la **sélection naturelle** : le milieu n'a pas créé la forme sombre, il a trié des individus déjà différents.

Dans la forêt non polluée, c'est l'inverse (13 % contre 5 %) : l'avantage dépend du milieu.`
    },
    {
      title: "Des bactéries qui résistent",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Une culture de bactéries (expérience décrite pour l'exercice).** On cultive une population de bactéries issue d'une seule bactérie sensible à un antibiotique. Les bactéries se divisent environ toutes les 30 minutes ; à chaque division, de rares mutations peuvent se produire.

**Document 2 — Résultats.** On étale la culture sur deux boîtes contenant un milieu nutritif.

| Boîte | Contenu du milieu | Résultat après 24 h |
|---|---|---|
| A | Milieu nutritif seul | Tapis continu de bactéries (plusieurs millions) |
| B | Milieu nutritif + antibiotique | 4 colonies isolées |

On prélève une colonie de la boîte B et on l'étale sur une nouvelle boîte contenant l'antibiotique : on obtient un tapis continu de bactéries.

1. Que montre la boîte A ? (2 points)
2. Que peut-on dire des bactéries à l'origine des 4 colonies de la boîte B ? (3 points)
3. D'où vient cette différence, sachant que toutes les bactéries descendent d'une même bactérie sensible ? (3 points)
4. Expliquer, en utilisant la notion de sélection naturelle, pourquoi l'usage répété d'un antibiotique rend une population de bactéries résistante. (4 points)`,
      solution: `**1.** La boîte A est un témoin : sans antibiotique, les bactéries se multiplient normalement. Le milieu et les conditions de culture conviennent.

**2.** Presque toutes les bactéries sont tuées par l'antibiotique, mais 4 d'entre elles ont survécu et se sont multipliées pour former 4 colonies : ces bactéries sont **résistantes** à l'antibiotique. Leurs descendantes le sont aussi (tapis continu sur la nouvelle boîte) : ce caractère est héréditaire.

**3.** Au cours des très nombreuses divisions, des **mutations** se sont produites au hasard (document 1). L'une d'elles a modifié l'ADN de quelques bactéries et leur a donné la résistance. La mutation existait **avant** le contact avec l'antibiotique : ce n'est pas lui qui l'a provoquée.

**4.** Dans la population, les bactéries sont différentes : la plupart sont sensibles, de très rares sont résistantes. En présence de l'antibiotique, les sensibles meurent et seules les résistantes survivent et se reproduisent : elles transmettent leur résistance à toutes leurs descendantes. L'antibiotique joue le rôle d'agent de **sélection**. À chaque traitement, la proportion de bactéries résistantes augmente, jusqu'à ce que toute la population résiste : l'antibiotique devient inefficace. C'est pourquoi il ne faut utiliser les antibiotiques que lorsqu'ils sont nécessaires.`
    },
    {
      title: "Lire un arbre de parenté",
      level: 2,
      statement: `On a construit un arbre de parenté à partir des caractères suivants.

| | Vertèbres | Quatre membres | Amnios (poche protégeant l'embryon) | Poils | Pouce opposable |
|---|---|---|---|---|---|
| Sardine | + | − | − | − | − |
| Crapaud | + | + | − | − | − |
| Lézard | + | + | + | − | − |
| Chien | + | + | + | + | − |
| Chimpanzé | + | + | + | + | + |
| Être humain | + | + | + | + | + |

1. Quels caractères possédait l'ancêtre commun au lézard, au chien, au chimpanzé et à l'être humain ?
2. De quelle espèce l'être humain est-il le plus proche parent ? Justifier.
3. Un élève écrit : « Le crapaud est l'ancêtre du lézard. » Corriger cette affirmation.`,
      solution: `**1.** Ces quatre espèces partagent les vertèbres, les quatre membres et l'amnios : leur ancêtre commun possédait ces **trois caractères** (mais pas les poils, absents chez le lézard).

**2.** L'être humain partage avec le **chimpanzé** les cinq caractères du tableau, dont le pouce opposable, absent chez toutes les autres espèces. Ils possèdent donc un ancêtre commun qui leur est propre, plus récent que celui partagé avec le chien : le chimpanzé est le plus proche parent de l'être humain dans ce tableau.

**3.** Le crapaud et le lézard sont deux espèces **actuelles** : aucune n'est l'ancêtre de l'autre. Il faut écrire : « Le crapaud et le lézard ont un ancêtre commun, qui possédait des vertèbres et quatre membres. »`
    },
    {
      title: "Objectif mention : l'histoire de la Terre en une année",
      level: 3,
      statement: `Pour se représenter les durées géologiques, on ramène l'histoire de la Terre (4,6 milliards d'années) à une année de 365 jours : la Terre se forme le 1er janvier à 0 h, et nous sommes le 31 décembre à minuit.

1. Combien d'années réelles représente un jour de ce calendrier ? Arrondir au million d'années.
2. Les plus anciennes traces de vie datent de 3,5 milliards d'années. À quelle période de l'année les placer ?
3. Les dinosaures non aviens disparaissent il y a 66 millions d'années. Quel jour cela correspond-il ?
4. *Homo sapiens* apparaît il y a 300 000 ans. À quelle heure du 31 décembre ?
5. Un camarade affirme : « L'évolution, c'est surtout l'histoire des animaux et de l'Homme. » Discuter cette affirmation à l'aide des résultats précédents.`,
      hints: ["Calcule d'abord combien de jours avant la fin de l'année se situe chaque évènement (proportionnalité).", "Question 4 : convertis la fraction de jour en heures puis en minutes."],
      solution: `**1.** $\\dfrac{4{,}6 \\times 10^{9}}{365} \\approx 12{,}6 \\times 10^{6}$ : un jour représente environ **13 millions d'années**.

**2.** Durée avant la fin de l'année : $\\dfrac{3{,}5}{4{,}6} \\times 365 \\approx 278$ jours. Or $365 - 278 = 87$ : la vie est attestée dès le 87e jour de l'année, c'est-à-dire **fin mars** (31 + 28 + 28 = 87, soit le 28 mars).

**3.** $\\dfrac{66 \\times 10^{6}}{4{,}6 \\times 10^{9}} \\times 365 \\approx 5{,}2$ jours avant la fin de l'année : les dinosaures non aviens disparaissent le **26 décembre**.

**4.** $\\dfrac{3 \\times 10^{5}}{4{,}6 \\times 10^{9}} \\times 365 \\approx 0{,}0238$ jour, soit $0{,}0238 \\times 24 \\approx 0{,}57$ h, c'est-à-dire environ 34 minutes. *Homo sapiens* apparaît le 31 décembre vers **23 h 26**.

**5.** L'affirmation est fausse. Dans ce calendrier, la vie existe depuis fin mars, mais pendant la plus grande partie de l'année elle n'est représentée que par des êtres microscopiques. Les grands animaux n'occupent que les dernières semaines, et notre espèce la dernière demi-heure. L'évolution est donc avant tout une très longue histoire d'êtres unicellulaires ; l'espèce humaine n'en est qu'un rameau extrêmement récent, apparenté à tous les autres êtres vivants.`
    }
  ]
});
