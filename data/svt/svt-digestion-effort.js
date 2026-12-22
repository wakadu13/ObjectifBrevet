OB.add({
  id: "svt-digestion-effort",
  subject: "svt",
  theme: "Le corps humain et la santé",
  title: "Alimentation, digestion et effort physique",
  order: 7,
  weight: 3,
  summary: `
## L'essentiel

Nos organes ont besoin en permanence de **nutriments** et de **dioxygène** pour produire de l'énergie. Les nutriments proviennent de la digestion des aliments ; le sang les distribue. Lors d'un effort, les besoins des muscles augmentent et l'organisme s'adapte. Ce chapitre est très souvent l'objet d'exercices avec expériences et données chiffrées.

## La digestion : des aliments aux nutriments

Les aliments contiennent de grosses molécules (amidon, protéines, lipides) qui ne peuvent pas traverser la paroi de l'intestin. Le long du tube digestif, elles subissent :

- une action **mécanique** : mastication, brassage par l'estomac ;
- une action **chimique** : les **enzymes digestives**, contenues dans les sucs digestifs (salive, suc gastrique, suc pancréatique, suc intestinal), découpent les grosses molécules en petites molécules solubles, les **nutriments**.

| Grosse molécule | Nutriments obtenus |
|---|---|
| Amidon (glucide) | glucose |
| Protéines | acides aminés |
| Lipides | acides gras et glycérol |

> Une **enzyme** est une substance qui accélère une transformation chimique. Elle est **spécifique** (l'amylase n'agit que sur l'amidon) et agit dans des conditions précises (37 °C dans le corps humain).

L'eau, les sels minéraux et les vitamines sont absorbés sans transformation.

## L'absorption intestinale

Les nutriments passent dans le **sang** au niveau de l'**intestin grêle** : c'est l'absorption. Elle est efficace car la paroi est très fine, très plissée (replis, **villosités**), ce qui donne une très grande surface d'échange, et richement irriguée par des capillaires sanguins.

Le **microbiote** intestinal, ensemble des micro-organismes qui vivent dans le tube digestif, participe à la digestion (notamment des fibres) et protège contre des microbes pathogènes. Ce qui n'est ni digéré ni absorbé forme les excréments.

## Besoins et équilibre alimentaire

Les apports en énergie doivent compenser les dépenses, qui varient selon l'âge, le sexe et surtout l'**activité physique**. L'énergie se mesure en **kilojoules (kJ)**.

> 1 g de glucides apporte 17 kJ ; 1 g de protides 17 kJ ; 1 g de lipides **38 kJ**.

Des apports durablement supérieurs aux dépenses sont stockés sous forme de graisses (risque d'obésité, de maladies cardiovasculaires, de diabète). Une alimentation équilibrée est **variée**, riche en fruits, légumes et fibres, limitée en produits gras, sucrés et salés.

## L'organisme à l'effort

Un muscle qui travaille consomme davantage de **glucose** et de **dioxygène** et rejette plus de CO₂. L'organisme s'adapte :

- la **fréquence respiratoire** et le volume d'air échangé augmentent ;
- la **fréquence cardiaque** et le volume de sang éjecté à chaque battement augmentent : le **débit sanguin** vers les muscles s'accroît.

Ces adaptations ont des **limites** : la consommation de dioxygène plafonne (consommation maximale) et la fréquence cardiaque ne dépasse pas un maximum. L'entraînement recule ces limites ; le dopage met la santé en danger.

## Méthode : interpréter une digestion in vitro

Comparer chaque tube au **témoin**, en ne faisant varier qu'un facteur. Tests : l'**eau iodée** devient bleu-noir avec l'amidon ; la **liqueur de Fehling**, chauffée, donne un précipité rouge brique avec certains sucres comme le glucose ou le maltose.

## Pièges classiques

- Confondre aliment et nutriment, digestion et absorption.
- Écrire que l'enzyme « mange » ou « détruit » l'amidon : elle le **transforme** en molécules plus petites.
- Oublier les unités (battements/min, L/min, kJ).
`,
  cards: [
    { q: "Qu'est-ce qu'un nutriment ?", a: "Une petite molécule soluble issue de la digestion des aliments, capable de passer dans le sang et utilisable par les cellules." },
    { q: "Que deviennent l'amidon, les protéines et les lipides au cours de la digestion ?", a: "Amidon → glucose ; protéines → acides aminés ; lipides → acides gras et glycérol." },
    { q: "Qu'est-ce qu'une enzyme digestive ?", a: "Une substance des sucs digestifs qui accélère la transformation d'une grosse molécule en nutriments. Elle est spécifique." },
    { q: "Cite les deux actions subies par les aliments dans le tube digestif.", a: "Une action mécanique (mastication, brassage) et une action chimique (enzymes des sucs digestifs)." },
    { q: "Qu'est-ce que l'absorption intestinale ?", a: "Le passage des nutriments de l'intestin grêle vers le sang." },
    { q: "Pourquoi l'intestin grêle est-il une surface d'échange efficace ?", a: "Paroi très fine, très grande surface (replis et villosités), nombreux capillaires sanguins." },
    { q: "Qu'est-ce que le microbiote intestinal ?", a: "L'ensemble des micro-organismes vivant dans le tube digestif ; il aide à la digestion et protège contre des microbes pathogènes." },
    { q: "Quelle énergie apporte 1 g de glucides ? de protides ? de lipides ?", a: "Glucides : 17 kJ. Protides : 17 kJ. Lipides : 38 kJ." },
    { q: "De quoi un muscle a-t-il besoin pour se contracter ?", a: "De glucose et de dioxygène, apportés par le sang, pour produire de l'énergie." },
    { q: "Comment l'organisme s'adapte-t-il à l'effort ?", a: "Augmentation des fréquences cardiaque et respiratoire, du volume de sang éjecté par le cœur et du débit sanguin vers les muscles." },
    { q: "Comment calcule-t-on le débit cardiaque ?", a: "Débit cardiaque = fréquence cardiaque × volume de sang éjecté à chaque battement (en L/min)." },
    { q: "Quel test met en évidence l'amidon ? les sucres comme le glucose ?", a: "Amidon : eau iodée, coloration bleu-noir. Glucose : liqueur de Fehling à chaud, précipité rouge brique." },
    { q: "Que se passe-t-il si les apports énergétiques dépassent durablement les dépenses ?", a: "L'excédent est stocké sous forme de graisses : prise de poids, risque d'obésité et de maladies associées." },
    { q: "Qu'est-ce que la consommation maximale de dioxygène ?", a: "La limite au-delà de laquelle la consommation de dioxygène n'augmente plus, même si l'effort s'intensifie. L'entraînement peut l'élever." }
  ],
  qcm: [
    { q: "La digestion de l'amidon produit :", choices: ["des acides aminés", "du glucose", "des acides gras", "des vitamines"], answer: 1, explain: "L'amidon est un glucide formé de très nombreuses molécules de glucose assemblées." },
    { q: "L'absorption des nutriments a lieu principalement dans :", choices: ["l'estomac", "l'œsophage", "le gros intestin", "l'intestin grêle"], answer: 3, explain: "Sa paroi fine, très plissée et très irriguée, offre une immense surface d'échange avec le sang." },
    { q: "Une enzyme digestive :", choices: ["transforme une grosse molécule précise en molécules plus petites", "broie les aliments", "transporte les nutriments dans le sang", "agit sur toutes les molécules alimentaires"], answer: 0, explain: "Son action est chimique et spécifique : une enzyme donnée n'agit que sur un type de molécule." },
    { q: "On mélange de l'amidon cuit et de la salive bouillie puis refroidie, à 37 °C. Après 20 min, le test à l'eau iodée est :", choices: ["négatif, l'amidon a disparu", "impossible à réaliser", "positif, l'amidon est toujours présent", "rouge brique"], answer: 2, explain: "L'ébullition détruit l'enzyme (amylase) de façon définitive : l'amidon n'est pas digéré." },
    { q: "Une barre contient 20 g de glucides, 10 g de lipides et 5 g de protides. Elle apporte :", choices: ["595 kJ", "805 kJ", "1 330 kJ", "35 kJ"], answer: 1, explain: "$20 \\times 17 + 10 \\times 38 + 5 \\times 17 = 340 + 380 + 85 = 805$ kJ." },
    { q: "Pendant un effort, le sang qui sort d'un muscle contient, par rapport au repos :", choices: ["plus de dioxygène et plus de glucose", "autant de dioxygène", "plus de glucose et moins de dioxyde de carbone", "moins de dioxygène et plus de dioxyde de carbone"], answer: 3, explain: "Le muscle prélève davantage de dioxygène et de glucose et rejette plus de CO₂." },
    { q: "Fréquence cardiaque 150 battements/min, volume éjecté 0,1 L par battement. Le débit cardiaque est de :", choices: ["15 L/min", "1 500 L/min", "150 L/min", "1,5 L/min"], answer: 0, explain: "$150 \\times 0{,}1 = 15$ L/min." },
    { q: "Le microbiote intestinal est :", choices: ["une enzyme de l'estomac", "un ensemble de micro-organismes utiles vivant dans le tube digestif", "une maladie de l'intestin", "une couche de la paroi intestinale"], answer: 1, explain: "Ces micro-organismes aident à digérer certains aliments et font barrière aux microbes pathogènes." },
    { q: "Lors d'un effort de plus en plus intense, la consommation de dioxygène :", choices: ["augmente sans limite", "reste constante", "augmente puis atteint un maximum", "diminue"], answer: 2, explain: "Les capacités respiratoires et cardiaques sont limitées : la consommation plafonne à une valeur maximale." },
    { q: "Quel nutriment apporte le plus d'énergie par gramme ?", choices: ["les glucides", "les protides", "l'eau", "les lipides"], answer: 3, explain: "38 kJ par gramme pour les lipides, contre 17 kJ pour les glucides et les protides." }
  ],
  exercises: [
    {
      title: "Le goûter de Samia",
      level: 1,
      statement: `Samia mange au goûter une part de gâteau dont l'étiquette indique, pour une part : glucides 30 g, lipides 10 g, protides 5 g.

1. Calculer l'énergie apportée par cette part.
2. Une heure de natation lui fait dépenser environ 1 600 kJ. La part de gâteau suffit-elle à compenser cette dépense ?
3. Quelle fraction de l'énergie du gâteau provient des lipides ? Donner le résultat en pourcentage arrondi à l'unité.`,
      solution: `**1.** $30 \\times 17 + 10 \\times 38 + 5 \\times 17 = 510 + 380 + 85 = 975$ kJ.

**2.** $975 < 1\\,600$ : la part ne compense pas la dépense d'une heure de natation ; elle en couvre environ 61 % ($975 \\div 1\\,600 \\approx 0{,}61$).

**3.** $\\dfrac{380}{975} \\times 100 \\approx 39$ : environ **39 %** de l'énergie provient des lipides, alors qu'ils ne représentent que 10 g sur 45 g de nutriments énergétiques.`
    },
    {
      title: "Une digestion in vitro",
      level: 2,
      brevet: true,
      points: 13,
      statement: `On cherche à comprendre l'action de la salive sur l'amidon contenu dans le pain.

**Document 1 — Deux tests.** L'eau iodée, jaune orangé, devient bleu-noir en présence d'amidon. La liqueur de Fehling, bleue, forme à chaud un précipité rouge brique en présence de sucres comme le maltose ou le glucose, mais pas en présence d'amidon.

**Document 2 — Protocole et résultats.** Quatre tubes sont préparés puis laissés 20 minutes. La salive contient une substance appelée amylase.

| Tube | Contenu | Température | Test à l'eau iodée | Test à la liqueur de Fehling |
|---|---|---|---|---|
| 1 | amidon cuit + eau | 37 °C | bleu-noir | pas de précipité |
| 2 | amidon cuit + salive | 37 °C | jaune orangé | précipité rouge brique |
| 3 | amidon cuit + salive | 0 °C | bleu-noir | pas de précipité |
| 4 | amidon cuit + salive bouillie | 37 °C | bleu-noir | pas de précipité |

À la fin de l'expérience, on replace le tube 3 à 37 °C pendant 20 minutes : le test à l'eau iodée donne alors une couleur jaune orangé.

1. Quel est le rôle du tube 1 ? (2 points)
2. Comparer les tubes 1 et 2 et conclure sur l'action de la salive. (4 points)
3. À l'aide des tubes 3 et 4, indiquer l'effet de la température sur l'amylase. Distinguer l'effet du froid et celui de l'ébullition. (4 points)
4. Expliquer pourquoi la transformation de l'amidon est indispensable à l'organisme. (3 points)`,
      hints: ["Tube 3 remis à 37 °C : l'enzyme a-t-elle été détruite par le froid ?"],
      solution: `**1.** Le tube 1 est le **témoin** : sans salive, l'amidon est toujours présent (bleu-noir) et aucun sucre n'apparaît. L'amidon ne se transforme donc pas spontanément à 37 °C en 20 minutes.

**2.** Dans le tube 2, qui ne diffère du tube 1 que par la présence de salive, l'eau iodée reste jaune orangé : l'**amidon a disparu**. La liqueur de Fehling donne un précipité rouge brique : des **sucres** sont apparus. La salive a donc transformé l'amidon en sucres plus petits. Cette transformation est due à l'amylase, une **enzyme digestive**.

**3.** Dans les tubes 3 et 4, l'amidon est toujours présent et aucun sucre n'apparaît : l'amylase n'a pas agi.

- À 0 °C, l'enzyme est **inactive**, mais elle n'est pas détruite : replacée à 37 °C, elle digère l'amidon (l'eau iodée reste jaune orangé). L'effet du froid est réversible.
- Après ébullition, l'enzyme reste inefficace même à 37 °C : la chaleur l'a **détruite** de façon définitive.

L'amylase agit donc à la température du corps, 37 °C.

**4.** L'amidon est une grosse molécule, incapable de traverser la paroi de l'intestin grêle. Sa transformation en petites molécules solubles (finalement du glucose) permet leur **absorption** : elles passent dans le sang, qui les distribue aux organes. Les cellules utilisent ce glucose pour produire de l'énergie.`
    },
    {
      title: "Le cœur à l'effort",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Mesures chez une élève de 15 ans (valeurs rédigées pour l'exercice).**

| | Repos | Course lente | Course rapide |
|---|---|---|---|
| Fréquence cardiaque (battements/min) | 70 | 120 | 170 |
| Volume de sang éjecté par battement (L) | 0,07 | 0,10 | 0,11 |
| Fréquence respiratoire (mouvements/min) | 16 | 28 | 40 |
| Dioxygène consommé (L/min) | 0,3 | 1,4 | 2,4 |

**Document 2 — Répartition du débit sanguin.** Au repos, les muscles reçoivent environ 20 % du débit sanguin ; lors d'un effort intense, ils en reçoivent environ 80 %.

1. Calculer le débit cardiaque (volume de sang éjecté par le cœur en une minute) dans les trois situations. (3 points)
2. Calculer par combien sont multipliés le débit cardiaque et la consommation de dioxygène entre le repos et la course rapide. (2 points)
3. À l'aide des documents 1 et 2, calculer le volume de sang reçu chaque minute par les muscles au repos, puis lors de la course rapide. (3 points)
4. Rédiger un texte expliquant comment l'organisme répond aux besoins des muscles pendant l'effort. (4 points)`,
      hints: ["Débit cardiaque = fréquence cardiaque × volume éjecté par battement."],
      solution: `**1.** Débit cardiaque = fréquence cardiaque × volume éjecté.

- Repos : $70 \\times 0{,}07 = 4{,}9$ L/min.
- Course lente : $120 \\times 0{,}10 = 12$ L/min.
- Course rapide : $170 \\times 0{,}11 = 18{,}7$ L/min.

**2.** Débit cardiaque : $18{,}7 \\div 4{,}9 \\approx 3{,}8$ : il est multiplié par environ 3,8. Consommation de dioxygène : $2{,}4 \\div 0{,}3 = 8$ : elle est multipliée par 8.

**3.** Au repos : $4{,}9 \\times \\dfrac{20}{100} = 0{,}98$ L/min, soit environ 1 L/min. Course rapide : $18{,}7 \\times \\dfrac{80}{100} = 14{,}96$ L/min, soit environ 15 L/min. Les muscles reçoivent donc environ 15 fois plus de sang.

**4.** Pendant l'effort, les muscles se contractent davantage : leurs cellules ont besoin de plus d'énergie, donc de plus de glucose et de dioxygène (la consommation de dioxygène est multipliée par 8). L'organisme s'adapte de plusieurs façons :

- la fréquence respiratoire augmente (de 16 à 40 mouvements/min) : davantage de dioxygène entre dans le sang au niveau des poumons, et davantage de CO₂ est rejeté ;
- la fréquence cardiaque (de 70 à 170 battements/min) et le volume éjecté augmentent : le débit cardiaque passe de 4,9 à 18,7 L/min ;
- le sang est redistribué en priorité vers les muscles (80 % du débit au lieu de 20 %).

Ainsi, les muscles reçoivent chaque minute beaucoup plus de sang, donc plus de dioxygène et de glucose, et leurs déchets sont évacués plus vite.`
    },
    {
      title: "Une surface d'échange remarquable",
      level: 2,
      statement: `**Document — Mesures après un repas riche en amidon (valeurs rédigées pour l'exercice).**

| | Sang arrivant à l'intestin grêle | Sang quittant l'intestin grêle |
|---|---|---|
| Glucose (g/L) | 0,9 | 1,8 |
| Dioxygène (mL pour 100 mL) | 20 | 16 |

1. Comment évolue la concentration en glucose du sang lors de la traversée de l'intestin grêle ? Nommer le phénomène responsable.
2. D'où provient ce glucose ?
3. Comment expliquer la diminution de la quantité de dioxygène ?
4. Citer trois caractéristiques de la paroi de l'intestin grêle qui favorisent ces échanges.`,
      solution: `**1.** La concentration en glucose **double** : elle passe de 0,9 à 1,8 g/L. Du glucose est passé de l'intérieur de l'intestin vers le sang : c'est l'**absorption intestinale**.

**2.** Ce glucose provient de la **digestion de l'amidon** du repas, transformé en glucose par les enzymes digestives.

**3.** Les cellules de la paroi intestinale sont vivantes : elles **respirent** et prélèvent du dioxygène dans le sang (4 mL pour 100 mL de sang) pour produire l'énergie nécessaire à leur fonctionnement.

**4.** La paroi est **très fine**, elle présente une **très grande surface** grâce à ses replis et à ses villosités, et elle est **richement irriguée** par des capillaires sanguins.`
    },
    {
      title: "Objectif mention : entraînement et performance",
      level: 3,
      statement: `On compare deux élèves de même âge et de même masse (60 kg) lors d'un test d'effort sur vélo, de puissance croissante (valeurs rédigées pour l'exercice).

| Puissance de l'effort (W) | 0 | 50 | 100 | 150 | 200 | 250 |
|---|---|---|---|---|---|---|
| Dioxygène consommé par Noé, non entraîné (L/min) | 0,3 | 0,9 | 1,5 | 2,1 | 2,4 | 2,4 |
| Dioxygène consommé par Inès, nageuse entraînée (L/min) | 0,3 | 0,9 | 1,5 | 2,1 | 2,7 | 3,3 |

Au repos, la fréquence cardiaque de Noé est de 75 battements/min, celle d'Inès de 55 battements/min. Leur débit cardiaque de repos est le même : 4,95 L/min.

1. Décrire l'évolution de la consommation de dioxygène de Noé. Quelle est sa consommation maximale ?
2. Montrer que, jusqu'à 150 W, la consommation de dioxygène est proportionnelle à l'augmentation de puissance : calculer le supplément de dioxygène consommé pour 50 W supplémentaires.
3. On exprime souvent la consommation maximale en mL de dioxygène par minute et par kg. Calculer cette valeur pour Noé. Que peut-on dire de celle d'Inès ?
4. Calculer le volume de sang éjecté à chaque battement au repos pour chacun. Formuler une hypothèse sur l'effet de l'entraînement sur le cœur.
5. Expliquer pourquoi Noé peut pédaler quelques instants à 250 W mais ne peut pas maintenir cet effort, alors qu'Inès le peut.`,
      hints: ["Volume éjecté = débit cardiaque ÷ fréquence cardiaque.", "Au-delà de la consommation maximale, l'énergie supplémentaire n'est plus fournie grâce au dioxygène."],
      solution: `**1.** La consommation de Noé augmente régulièrement de 0,3 L/min au repos à 2,4 L/min pour 200 W, puis elle **n'augmente plus** : à 250 W, elle reste à 2,4 L/min. Sa consommation maximale de dioxygène est de **2,4 L/min**.

**2.** De 0 à 50 W : $0{,}9 - 0{,}3 = 0{,}6$ ; de 50 à 100 W : $1{,}5 - 0{,}9 = 0{,}6$ ; de 100 à 150 W : $2{,}1 - 1{,}5 = 0{,}6$. Chaque palier de 50 W demande **0,6 L/min** de dioxygène supplémentaire : l'augmentation est proportionnelle à la puissance fournie.

**3.** Noé : $2{,}4$ L/min $= 2\\,400$ mL/min, soit $\\dfrac{2\\,400}{60} = 40$ mL par minute et par kg. Pour Inès, la consommation augmente encore à 250 W (3,3 L/min) : sa consommation maximale est **au moins** égale à $\\dfrac{3\\,300}{60} = 55$ mL par minute et par kg. Le test ne permet pas de connaître sa valeur exacte, puisque le plateau n'est pas atteint.

**4.** Volume éjecté = débit ÷ fréquence.

- Noé : $4{,}95 \\div 75 = 0{,}066$ L, soit 66 mL par battement.
- Inès : $4{,}95 \\div 55 = 0{,}09$ L, soit 90 mL par battement.

Hypothèse : l'entraînement développe le muscle cardiaque, qui éjecte plus de sang à chaque battement. Le cœur d'Inès assure le même débit en battant moins souvent au repos, et pourra atteindre un débit maximal plus élevé à l'effort.

**5.** À 250 W, il faudrait à Noé $2{,}1 + 2 \\times 0{,}6 = 3{,}3$ L/min de dioxygène, or il ne peut en consommer que 2,4 L/min : ses poumons, son cœur et ses muscles ont atteint leurs limites. Ses muscles ne reçoivent pas assez de dioxygène pour produire toute l'énergie nécessaire par la respiration cellulaire ; ils utilisent alors d'autres réactions, sans dioxygène, qui ne peuvent durer que très peu de temps et s'accompagnent d'une fatigue rapide. Inès, dont la consommation maximale est plus élevée grâce à l'entraînement, couvre encore ses besoins à 250 W : elle peut prolonger l'effort.`
    }
  ]
});
