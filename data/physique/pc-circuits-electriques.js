OB.add({
  id: "pc-circuits-electriques",
  subject: "physique",
  theme: "L'énergie et ses conversions",
  title: "Circuits électriques : lois de l'intensité et de la tension, loi d'Ohm",
  order: 9,
  weight: 2,
  summary: `
## L'essentiel

Dans un circuit électrique, deux grandeurs se mesurent : l'**intensité** du courant et la **tension** entre deux points. Elles obéissent à des lois différentes selon que les dipôles sont **en série** ou **en dérivation**. Pour un dipôle ohmique (une « résistance »), elles sont liées par la **loi d'Ohm**.

## Intensité et tension

| Grandeur | Symbole | Unité | Appareil | Branchement |
|---|---|---|---|---|
| Intensité | $I$ | ampère (A) | ampèremètre | **en série** |
| Tension | $U$ | volt (V) | voltmètre | **en dérivation** aux bornes du dipôle |
| Résistance | $R$ | ohm (Ω) | ohmmètre | sur le dipôle seul, hors circuit |

Conversions : 1 A = 1 000 mA ; 1 kΩ = 1 000 Ω. Par convention, le courant sort du générateur par la borne **+** et y rentre par la borne **−**.

## Circuit en série (une seule boucle)

> **Unicité de l'intensité** : l'intensité du courant est la même en tout point d'un circuit en série.

> **Additivité des tensions** : la tension aux bornes du générateur est égale à la somme des tensions aux bornes des autres dipôles : $U_G = U_1 + U_2$.

## Circuit avec dérivations (plusieurs boucles)

Un **nœud** est un point où se rejoignent au moins trois fils. Une **branche** est une portion de circuit entre deux nœuds.

> **Additivité des intensités (loi des nœuds)** : l'intensité dans la branche principale est égale à la somme des intensités dans les branches dérivées : $I = I_1 + I_2$.

> **Unicité de la tension** : la tension est la même aux bornes de dipôles branchés en dérivation : $U_G = U_1 = U_2$.

À la maison, tous les appareils sont branchés en dérivation : chacun reçoit la tension du secteur (230 V) et fonctionne indépendamment des autres.

## La loi d'Ohm

Une **résistance** (dipôle ohmique) s'oppose au passage du courant : plus $R$ est grande, plus l'intensité est faible pour une tension donnée.

> $U = R \\times I$ avec $U$ en volt (V), $R$ en ohm (Ω) et $I$ en **ampère** (A). On en déduit $I = \\dfrac{U}{R}$ et $R = \\dfrac{U}{I}$.

La **caractéristique** d'un dipôle est le graphique de $U$ en fonction de $I$. Pour un dipôle ohmique, c'est une **droite passant par l'origine** : $U$ et $I$ sont proportionnelles, et le coefficient de proportionnalité est $R$.

Exemple : une résistance de 220 Ω est traversée par un courant de 50 mA $= 0{,}050$ A. La tension à ses bornes vaut $U = R \\times I = 220 \\times 0{,}050 = 11$ V.

Une résistance convertit toute l'énergie électrique qu'elle reçoit en énergie thermique : c'est l'**effet Joule**.

## Rédaction attendue au brevet

- Nommer la loi utilisée : « D'après la loi d'additivité des tensions dans un circuit en série… »
- Écrire la relation littérale, puis remplacer.
- Convertir les mA en A **avant** d'appliquer la loi d'Ohm.
- Pour exploiter une caractéristique : choisir un point de la droite, lire $U$ et $I$, calculer $R = \\dfrac{U}{I}$.

## Pièges classiques

- Brancher (ou dessiner) un ampèremètre en dérivation ou un voltmètre en série.
- Appliquer la loi d'Ohm avec l'intensité en mA : le résultat est mille fois trop grand.
- Croire que le courant « s'use » en traversant une lampe : dans un circuit en série, l'intensité est la même avant et après.
- Additionner les tensions dans un circuit en dérivation, ou les intensités dans un circuit en série.
- Confondre tension et intensité : une tension peut exister sans courant (aux bornes d'une pile non branchée, ou d'un interrupteur ouvert).
`,
  cards: [
    { q: "Avec quel appareil mesure-t-on une intensité ? Comment le branche-t-on ?", a: "Avec un ampèremètre, branché en série dans le circuit. L'unité est l'ampère (A)." },
    { q: "Avec quel appareil mesure-t-on une tension ? Comment le branche-t-on ?", a: "Avec un voltmètre, branché en dérivation aux bornes du dipôle. L'unité est le volt (V)." },
    { q: "Énonce la loi de l'intensité dans un circuit en série.", a: "Unicité de l'intensité : l'intensité est la même en tout point du circuit." },
    { q: "Énonce la loi des tensions dans un circuit en série.", a: "Additivité : la tension aux bornes du générateur est la somme des tensions aux bornes des autres dipôles." },
    { q: "Énonce la loi des intensités dans un circuit avec dérivations.", a: "Loi des nœuds : l'intensité dans la branche principale est la somme des intensités dans les branches dérivées." },
    { q: "Énonce la loi des tensions pour des dipôles en dérivation.", a: "Unicité de la tension : la tension est la même aux bornes de dipôles branchés en dérivation." },
    { q: "Énonce la loi d'Ohm.", a: "$U = R \\times I$, avec $U$ en volt, $R$ en ohm et $I$ en ampère." },
    { q: "Quelle est l'unité de la résistance ? Son symbole ?", a: "L'ohm, de symbole Ω." },
    { q: "Quelle est l'allure de la caractéristique d'un dipôle ohmique ?", a: "Une droite passant par l'origine : la tension est proportionnelle à l'intensité." },
    { q: "Convertis 250 mA en ampères.", a: "250 mA = 0,250 A (on divise par 1 000)." },
    { q: "Qu'est-ce qu'un nœud dans un circuit ?", a: "Un point du circuit où se rejoignent au moins trois fils de connexion." },
    { q: "Quel est l'effet d'une résistance placée en série dans un circuit ?", a: "Elle diminue l'intensité du courant : plus la résistance est grande, plus l'intensité est faible." },
    { q: "Qu'est-ce que l'effet Joule ?", a: "La conversion d'énergie électrique en énergie thermique dans un conducteur traversé par un courant." },
    { q: "Comment sont branchés les appareils électriques d'une maison ? Pourquoi ?", a: "En dérivation : chacun reçoit la tension du secteur (230 V) et fonctionne indépendamment des autres." }
  ],
  qcm: [
    { q: "Dans un circuit en série comportant une pile et deux lampes, l'intensité vaut 0,20 A à la sortie de la pile. Entre les deux lampes, elle vaut :", choices: ["0,10 A", "0,20 A", "0,40 A", "0 A"], answer: 1, explain: "Unicité de l'intensité dans un circuit en série : le courant ne « s'use » pas en traversant une lampe." },
    { q: "Un générateur de 12 V alimente deux dipôles en série. La tension aux bornes du premier est 7,5 V. Aux bornes du second, elle vaut :", choices: ["12 V", "19,5 V", "7,5 V", "4,5 V"], answer: 3, explain: "Additivité des tensions : $U_2 = U_G - U_1 = 12 - 7{,}5 = 4{,}5$ V." },
    { q: "Deux lampes sont branchées en dérivation aux bornes d'une pile de 4,5 V. La tension aux bornes de chaque lampe est :", choices: ["4,5 V", "2,25 V", "9 V", "0 V"], answer: 0, explain: "Unicité de la tension pour des dipôles en dérivation." },
    { q: "Dans un circuit en dérivation, les branches dérivées sont parcourues par 0,30 A et 0,15 A. L'intensité dans la branche principale est :", choices: ["0,15 A", "0,30 A", "0,45 A", "0,225 A"], answer: 2, explain: "Loi des nœuds : $I = I_1 + I_2 = 0{,}30 + 0{,}15 = 0{,}45$ A." },
    { q: "Une résistance de 100 Ω est traversée par un courant de 20 mA. La tension à ses bornes est :", choices: ["2 000 V", "5 V", "0,2 V", "2 V"], answer: 3, explain: "$I = 20$ mA $= 0{,}020$ A, donc $U = R \\times I = 100 \\times 0{,}020 = 2$ V. Oublier la conversion donne 2 000 V." },
    { q: "Une résistance soumise à une tension de 6 V est traversée par un courant de 0,5 A. Sa valeur est :", choices: ["3 Ω", "12 Ω", "6,5 Ω", "0,083 Ω"], answer: 1, explain: "$R = \\dfrac{U}{I} = \\dfrac{6}{0{,}5} = 12$ Ω." },
    { q: "Pour mesurer l'intensité du courant qui traverse une lampe, on branche :", choices: ["un ampèremètre en série avec la lampe", "un ampèremètre en dérivation aux bornes de la lampe", "un voltmètre en série avec la lampe", "un voltmètre en dérivation aux bornes de la lampe"], answer: 0, explain: "L'ampèremètre doit être traversé par le courant à mesurer : il se branche en série." },
    { q: "Dans un circuit en série, on remplace une résistance de 100 Ω par une résistance de 470 Ω. L'intensité du courant :", choices: ["augmente", "ne change pas", "diminue", "s'annule"], answer: 2, explain: "Plus la résistance est grande, plus elle s'oppose au passage du courant : l'intensité diminue." },
    { q: "La caractéristique d'un dipôle ohmique passe par le point (0,04 A ; 8 V). Sa résistance vaut :", choices: ["0,32 Ω", "0,005 Ω", "32 Ω", "200 Ω"], answer: 3, explain: "$R = \\dfrac{U}{I} = \\dfrac{8}{0{,}04} = 200$ Ω." },
    { q: "Dans une guirlande où toutes les lampes sont en série, une lampe grille. Alors :", choices: ["les autres brillent davantage", "toutes les autres s'éteignent", "seule la lampe voisine s'éteint", "rien ne change pour les autres"], answer: 1, explain: "Le circuit en série ne comporte qu'une boucle : si elle est ouverte en un point, le courant ne circule plus nulle part." }
  ],
  exercises: [
    {
      title: "Appliquer la loi d'Ohm",
      level: 1,
      statement: `1. Une résistance de 220 Ω est traversée par un courant d'intensité 50 mA. Calculer la tension à ses bornes.
2. Une résistance de 1,5 kΩ est soumise à une tension de 9,0 V. Calculer l'intensité du courant qui la traverse, en ampère puis en milliampère.
3. Une résistance soumise à une tension de 4,5 V est traversée par un courant de 150 mA. Calculer sa valeur.`,
      hints: ["Convertis les mA en A et les kΩ en Ω avant de calculer."],
      solution: `**1.** $I = 50$ mA $= 0{,}050$ A. D'après la loi d'Ohm : $U = R \\times I = 220 \\times 0{,}050 = 11$ V.

**2.** $R = 1{,}5$ kΩ $= 1\\,500$ Ω. $I = \\dfrac{U}{R} = \\dfrac{9{,}0}{1\\,500} = 0{,}0060$ A, soit 6,0 mA.

**3.** $I = 150$ mA $= 0{,}150$ A. $R = \\dfrac{U}{I} = \\dfrac{4{,}5}{0{,}150} = 30$ Ω.`
    },
    {
      title: "Caractéristique d'un dipôle",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Pour identifier un dipôle D, on réalise le montage suivant : un générateur de tension réglable, le dipôle D et un ampèremètre sont branchés en série ; un voltmètre est branché aux bornes du dipôle D. On fait varier la tension du générateur et on relève les mesures.

**Document 1 — Mesures**

| $U$ (V) | 0 | 1,5 | 3,0 | 4,5 | 6,0 |
|---|---|---|---|---|---|
| $I$ (mA) | 0 | 30 | 60 | 90 | 120 |

**Document 2 — Dipôles disponibles dans la salle**

Résistances de 33 Ω, 50 Ω, 100 Ω et 220 Ω.

1. Quel appareil mesure la tension aux bornes du dipôle ? Comment est-il branché ?
2. Décrire l'allure du graphique représentant $U$ en fonction de $I$ (la caractéristique du dipôle). Justifier à partir du tableau.
3. Le dipôle D est-il un dipôle ohmique ? Justifier.
4. Calculer la résistance du dipôle D et l'identifier parmi ceux du document 2.
5. Quelle serait l'intensité du courant traversant D pour une tension de 9,0 V ?
6. Le fabricant indique que ce dipôle ne doit pas être traversé par un courant supérieur à 200 mA. Quelle tension maximale peut-on appliquer à ses bornes ?`,
      hints: ["Compare les quotients $\\dfrac{U}{I}$ après avoir converti $I$ en ampères."],
      solution: `**1.** Le **voltmètre**, branché **en dérivation** aux bornes du dipôle D.

**2.** Quand $I$ double (de 30 à 60 mA), $U$ double (de 1,5 à 3,0 V) ; quand $I$ triple, $U$ triple : $U$ et $I$ sont proportionnelles et le point (0 ; 0) fait partie des mesures. La caractéristique est donc une **droite passant par l'origine**.

**3.** Oui : la caractéristique d'un **dipôle ohmique** est une droite passant par l'origine, ce qui traduit la loi d'Ohm $U = R \\times I$.

**4.** On choisit un couple de mesures : $U = 6{,}0$ V et $I = 120$ mA $= 0{,}120$ A.

$$R = \\dfrac{U}{I} = \\dfrac{6{,}0}{0{,}120} = 50 \\ \\Omega$$

Le dipôle D est la résistance de **50 Ω**.

**5.** $I = \\dfrac{U}{R} = \\dfrac{9{,}0}{50} = 0{,}18$ A, soit 180 mA.

**6.** $I_{\\max} = 200$ mA $= 0{,}200$ A. $U_{\\max} = R \\times I_{\\max} = 50 \\times 0{,}200 = 10$ V. Il ne faut pas dépasser **10 V**.`
    },
    {
      title: "Lampe et résistance en dérivation",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On réalise un circuit comportant un générateur de tension 12 V et deux branches dérivées, chacune branchée directement aux bornes du générateur :

- la première branche contient une lampe L ;
- la seconde branche contient une résistance $R = 60$ Ω.

Un ampèremètre placé dans la branche de la lampe indique $I_1 = 0{,}25$ A.

1. Quelle est la tension aux bornes de la lampe ? Aux bornes de la résistance ? Citer la loi utilisée.
2. Calculer l'intensité $I_2$ du courant qui traverse la résistance.
3. Calculer l'intensité $I$ du courant délivré par le générateur. Citer la loi utilisée.
4. On dévisse la lampe. La résistance est-elle toujours traversée par un courant ? Que devient l'intensité délivrée par le générateur ?
5. Expliquer pourquoi les appareils d'une habitation sont branchés en dérivation plutôt qu'en série.`,
      solution: `**1.** La lampe et la résistance sont en dérivation aux bornes du générateur. D'après la loi d'**unicité de la tension** en dérivation : $U_L = U_R = U_G = 12$ V.

**2.** D'après la loi d'Ohm : $I_2 = \\dfrac{U_R}{R} = \\dfrac{12}{60} = 0{,}20$ A.

**3.** D'après la **loi des nœuds** (additivité des intensités) : $I = I_1 + I_2 = 0{,}25 + 0{,}20 = 0{,}45$ A.

**4.** Oui : la boucle formée par le générateur et la résistance reste fermée, et la tension aux bornes de la résistance vaut toujours 12 V. Elle est donc toujours traversée par 0,20 A. La branche de la lampe n'est plus parcourue par aucun courant : le générateur ne délivre plus que $I = 0{,}20$ A.

**5.** En dérivation, chaque appareil reçoit la même tension (230 V) et fonctionne **indépendamment** des autres : on peut en éteindre un, ou l'un peut tomber en panne, sans arrêter les autres. En série, il faudrait que tous fonctionnent en même temps et ils se partageraient la tension.`
    },
    {
      title: "Objectif mention : protéger une DEL",
      level: 3,
      statement: `On veut alimenter une diode électroluminescente (DEL) avec une pile de 9,0 V. La DEL fonctionne normalement lorsque la tension à ses bornes vaut 2,0 V ; elle est alors traversée par un courant de 20 mA. Au-delà de 20 mA, elle risque d'être détruite. On la protège en branchant une résistance $R$ en série avec elle.

1. Décrire (ou schématiser) le circuit et expliquer le rôle de la résistance.
2. Calculer la tension aux bornes de la résistance lorsque la DEL fonctionne normalement.
3. En déduire la valeur de $R$ nécessaire.
4. On ne dispose que de résistances de 330 Ω et de 390 Ω. En supposant que la tension aux bornes de la DEL reste égale à 2,0 V, calculer l'intensité dans chaque cas et choisir la résistance qui convient.
5. Démontrer, à l'aide des lois du circuit en série et de la loi d'Ohm, que deux résistances $R_1$ et $R_2$ en série sont équivalentes à une seule résistance $R_1 + R_2$. Proposer alors une association de résistances de 330 Ω, 10 Ω et 10 Ω donnant exactement la valeur trouvée à la question 3.`,
      hints: ["Question 2 : additivité des tensions dans le circuit en série.", "Question 5 : écris la tension aux bornes de l'ensemble des deux résistances, traversées par la même intensité."],
      solution: `**1.** Le circuit est une seule boucle : la pile, la résistance $R$ et la DEL sont **en série**. La résistance limite l'intensité du courant pour qu'elle ne dépasse pas 20 mA dans la DEL.

**2.** D'après la loi d'additivité des tensions dans un circuit en série : $U_{\\text{pile}} = U_R + U_{\\text{DEL}}$, donc

$$U_R = 9{,}0 - 2{,}0 = 7{,}0 \\text{ V}$$

**3.** Le circuit est en série : la résistance est traversée par la même intensité que la DEL, $I = 20$ mA $= 0{,}020$ A. D'après la loi d'Ohm :

$$R = \\dfrac{U_R}{I} = \\dfrac{7{,}0}{0{,}020} = 350 \\ \\Omega$$

**4.** Avec 330 Ω : $I = \\dfrac{7{,}0}{330} \\approx 0{,}0212$ A, soit 21,2 mA : c'est supérieur à 20 mA, la DEL risque d'être endommagée.

Avec 390 Ω : $I = \\dfrac{7{,}0}{390} \\approx 0{,}0179$ A, soit 17,9 mA : c'est inférieur à 20 mA.

On choisit la résistance de **390 Ω** : la DEL brillera un peu moins, mais elle sera protégée.

**5.** Les deux résistances en série sont traversées par la même intensité $I$ (unicité de l'intensité). D'après la loi d'Ohm, $U_1 = R_1 \\times I$ et $U_2 = R_2 \\times I$. D'après l'additivité des tensions, la tension aux bornes de l'ensemble vaut :

$$U = U_1 + U_2 = R_1 \\times I + R_2 \\times I = (R_1 + R_2) \\times I$$

L'ensemble se comporte donc comme une seule résistance de valeur $R_1 + R_2$.

En branchant en série les résistances de 330 Ω, 10 Ω et 10 Ω, on obtient $330 + 10 + 10 = 350$ Ω : exactement la valeur souhaitée.`
    }
  ]
});
