OB.add({
  id: "maths-probabilites",
  subject: "maths",
  theme: "Organisation et gestion de données, fonctions",
  title: "Probabilités",
  order: 11,
  weight: 3,
  summary: `
## L'essentiel

Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles sans pouvoir prévoir lequel va se produire (lancer un dé, tirer une boule, tourner une roue). La **probabilité** d'un événement mesure ses chances de se réaliser : c'est un nombre compris entre 0 et 1.

## Vocabulaire

| Mot | Signification | Exemple (dé à 6 faces) |
|---|---|---|
| **Issue** | un résultat possible de l'expérience | « obtenir 4 » |
| **Événement** | ensemble d'issues | « obtenir un nombre pair » : 2, 4, 6 |
| Événement **certain** | il se réalise toujours, probabilité 1 | « obtenir moins de 7 » |
| Événement **impossible** | il ne se réalise jamais, probabilité 0 | « obtenir 8 » |
| Événement **contraire** de $A$ | il se réalise quand $A$ ne se réalise pas | contraire de « pair » : « impair » |
| Événements **incompatibles** | ils ne peuvent pas se réaliser en même temps | « obtenir 1 » et « obtenir un nombre pair » |

> Pour tout événement $A$ : $0 \\leq P(A) \\leq 1$.
> La somme des probabilités de toutes les issues est égale à **1**.

## Calculer une probabilité : l'équiprobabilité

Quand toutes les issues ont la même chance de se produire (dé équilibré, boules indiscernables au toucher, tirage « au hasard »), on dit qu'il y a **équiprobabilité**.

> $P(A) = \\dfrac{\\text{nombre d'issues favorables à } A}{\\text{nombre total d'issues}}$

Exemple : une urne contient 3 boules rouges et 5 boules vertes indiscernables au toucher. $P(\\text{rouge}) = \\dfrac{3}{8}$.

Une probabilité peut s'écrire sous forme de fraction, de nombre décimal ou de pourcentage : $\\dfrac{3}{8} = 0{,}375 = 37{,}5\\ \\%$.

## Événement contraire

> $P(\\text{non } A) = 1 - P(A)$

C'est très utile pour les questions « au moins un » ou « ne pas obtenir » : $P(\\text{ne pas tirer rouge}) = 1 - \\dfrac{3}{8} = \\dfrac{5}{8}$.

Si deux événements sont **incompatibles**, la probabilité que l'un **ou** l'autre se réalise est la somme de leurs probabilités.

## Expériences à deux épreuves

Quand on enchaîne deux épreuves (deux lancers, deux tirages), on **liste toutes les issues** avec un **tableau à double entrée** ou un **arbre**.

Exemple : on lance deux fois une pièce équilibrée. Les issues sont PP, PF, FP, FF : il y en a $2 \\times 2 = 4$, toutes équiprobables. Donc $P(\\text{deux fois pile}) = \\dfrac{1}{4}$ et $P(\\text{exactement un pile}) = \\dfrac{2}{4} = \\dfrac{1}{2}$.

Avec deux dés, il y a $6 \\times 6 = 36$ issues équiprobables : les couples (1 ; 2) et (2 ; 1) sont **deux issues différentes**.

## Tableau d'effectifs à double entrée

Quand on choisit au hasard une personne dans une population décrite par un tableau, on lit l'effectif favorable dans le tableau et on divise par l'effectif **total**. Attention à la formulation : « **parmi** les filles » change le total (on divise alors par le nombre de filles).

## Fréquences et probabilités

Quand on répète une expérience un **très grand nombre de fois**, la fréquence d'un événement se stabilise autour de sa probabilité. Sur 10 lancers d'une pièce, obtenir 7 piles n'a rien d'étonnant ; sur 10 000 lancers, la fréquence de pile est très proche de 0,5.

On peut ainsi **estimer** une probabilité inconnue (punaise qui retombe sur la pointe, dé truqué) à partir d'une fréquence observée.

## Rédaction attendue au brevet

1. Justifier l'équiprobabilité : « Les boules sont indiscernables au toucher, donc chaque boule a la même probabilité d'être tirée. »
2. Compter : « Il y a 3 issues favorables sur 8 issues possibles. »
3. Conclure : « $P(R) = \\dfrac{3}{8}$ », en simplifiant la fraction si c'est possible.

## Pièges classiques

- Trouver une probabilité supérieure à 1 ou négative : c'est forcément faux.
- Croire que deux issues sont équiprobables sans raison (« ça arrive ou ça n'arrive pas, donc une chance sur deux »).
- Oublier des issues dans une expérience à deux épreuves (compter (1 ; 2) et (2 ; 1) comme une seule).
- Penser que le hasard « se souvient » : après cinq piles de suite, la probabilité d'obtenir pile reste $\\dfrac{1}{2}$.
`,
  cards: [
    { q: "Qu'est-ce qu'une issue ?", a: "Un résultat possible d'une expérience aléatoire. Exemple : « obtenir 5 » quand on lance un dé." },
    { q: "Qu'est-ce qu'un événement ?", a: "Un ensemble d'issues. Exemple : « obtenir un nombre pair » regroupe les issues 2, 4 et 6." },
    { q: "Entre quels nombres est comprise une probabilité ?", a: "Entre 0 et 1 : $0 \\leq P(A) \\leq 1$ (ou entre 0 % et 100 %)." },
    { q: "Quelle est la probabilité d'un événement certain ? d'un événement impossible ?", a: "Événement certain : 1. Événement impossible : 0." },
    { q: "Que signifie « équiprobabilité » ?", a: "Toutes les issues ont la même probabilité de se réaliser (dé équilibré, boules indiscernables au toucher…)." },
    { q: "Formule de la probabilité d'un événement en situation d'équiprobabilité ?", a: "$P(A) = \\dfrac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$" },
    { q: "Comment calcule-t-on la probabilité de l'événement contraire de $A$ ?", a: "$P(\\text{non } A) = 1 - P(A)$." },
    { q: "Que vaut la somme des probabilités de toutes les issues d'une expérience ?", a: "Elle vaut 1." },
    { q: "Que sont deux événements incompatibles ?", a: "Deux événements qui ne peuvent pas se réaliser en même temps. La probabilité de « l'un ou l'autre » est alors la somme de leurs probabilités." },
    { q: "Combien y a-t-il d'issues quand on lance deux dés à 6 faces ?", a: "$6 \\times 6 = 36$ issues équiprobables (on distingue (1 ; 2) et (2 ; 1))." },
    { q: "Quels outils permettent de lister les issues d'une expérience à deux épreuves ?", a: "Un tableau à double entrée ou un arbre des issues." },
    { q: "Quel est le lien entre fréquence et probabilité ?", a: "Quand on répète l'expérience un très grand nombre de fois, la fréquence d'un événement se stabilise autour de sa probabilité." },
    { q: "On lance une pièce équilibrée : 4 piles de suite. Probabilité d'obtenir pile au 5e lancer ?", a: "Toujours $\\dfrac{1}{2}$ : les lancers sont indépendants, la pièce n'a pas de mémoire." },
    { q: "Dans un tableau à double entrée, que change l'expression « parmi les… » ?", a: "Elle change le total : on divise par l'effectif du groupe cité, et non par l'effectif total." }
  ],
  qcm: [
    { q: "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un multiple de 3 est :", choices: ["$\\dfrac{1}{6}$", "$\\dfrac{1}{2}$", "$\\dfrac{1}{3}$", "$\\dfrac{3}{6}$"], answer: 2, explain: "Les multiples de 3 sont 3 et 6 : 2 issues favorables sur 6, soit $\\dfrac{2}{6} = \\dfrac{1}{3}$." },
    { q: "Parmi ces nombres, lequel ne peut pas être une probabilité ?", choices: ["$\\dfrac{7}{5}$", "0", "0,02", "100 %"], answer: 0, explain: "$\\dfrac{7}{5} = 1{,}4 > 1$ : une probabilité est toujours comprise entre 0 et 1." },
    { q: "La probabilité qu'il pleuve demain est estimée à 0,35. La probabilité qu'il ne pleuve pas est :", choices: ["0,35", "0,75", "0,5", "0,65"], answer: 3, explain: "Événement contraire : $1 - 0{,}35 = 0{,}65$." },
    { q: "Une urne contient 4 boules rouges, 6 vertes et 10 bleues indiscernables au toucher. La probabilité de tirer une boule verte est :", choices: ["$\\dfrac{6}{14}$", "$\\dfrac{3}{10}$", "$\\dfrac{1}{6}$", "$\\dfrac{1}{3}$"], answer: 1, explain: "Il y a $4 + 6 + 10 = 20$ boules, dont 6 vertes : $\\dfrac{6}{20} = \\dfrac{3}{10}$." },
    { q: "On lance deux fois de suite une pièce équilibrée. La probabilité d'obtenir deux fois « face » est :", choices: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{2}$", "$\\dfrac{1}{3}$", "$1$"], answer: 0, explain: "Les 4 issues PP, PF, FP, FF sont équiprobables ; une seule est favorable : $\\dfrac{1}{4}$." },
    { q: "On lance deux dés équilibrés et on additionne les résultats. La probabilité d'obtenir une somme égale à 4 est :", choices: ["$\\dfrac{1}{11}$", "$\\dfrac{2}{36}$", "$\\dfrac{1}{12}$", "$\\dfrac{4}{36}$"], answer: 2, explain: "Issues favorables : (1 ; 3), (2 ; 2), (3 ; 1), soit 3 sur 36 : $\\dfrac{3}{36} = \\dfrac{1}{12}$." },
    { q: "Une roue a quatre secteurs : rouge (probabilité 0,2), bleu (0,3), vert (0,1) et jaune. La probabilité d'obtenir jaune est :", choices: ["0,25", "0,6", "0,5", "0,4"], answer: 3, explain: "La somme des probabilités vaut 1 : $1 - (0{,}2 + 0{,}3 + 0{,}1) = 0{,}4$." },
    { q: "On a lancé 2 000 fois une punaise : elle est retombée 1 240 fois sur la tête. On peut estimer la probabilité qu'elle retombe sur la tête à environ :", choices: ["0,5", "0,62", "0,124", "0,38"], answer: 1, explain: "La fréquence observée sur un grand nombre de lancers est $\\dfrac{1\\,240}{2\\,000} = 0{,}62$." },
    { q: "Dans une classe de 30 élèves, 18 sont des filles, dont 6 portent des lunettes. On choisit une fille au hasard. La probabilité qu'elle porte des lunettes est :", choices: ["$\\dfrac{1}{3}$", "$\\dfrac{1}{5}$", "$\\dfrac{3}{5}$", "$\\dfrac{6}{30}$"], answer: 0, explain: "On choisit **parmi les filles** : le total est 18, et $\\dfrac{6}{18} = \\dfrac{1}{3}$." },
    { q: "On tire une carte au hasard dans un jeu de 32 cartes (8 cartes par couleur : cœur, carreau, trèfle, pique). La probabilité de ne pas tirer un cœur est :", choices: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{8}$", "$\\dfrac{3}{4}$", "$\\dfrac{7}{8}$"], answer: 2, explain: "$P(\\text{cœur}) = \\dfrac{8}{32} = \\dfrac{1}{4}$, donc $P(\\text{non cœur}) = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$." }
  ],
  exercises: [
    {
      title: "Tirage dans une urne",
      level: 1,
      statement: `Une urne contient 5 boules rouges, 3 boules vertes et 2 boules bleues, indiscernables au toucher. On tire une boule au hasard.

1. Calculer la probabilité de tirer une boule rouge.
2. Calculer la probabilité de tirer une boule bleue.
3. Calculer de deux façons la probabilité de ne pas tirer une boule verte.`,
      hints: ["Commence par compter le nombre total de boules."],
      solution: `Les boules sont indiscernables au toucher : chacune des $5 + 3 + 2 = 10$ boules a la même probabilité d'être tirée (équiprobabilité).

**1.** Il y a 5 boules rouges sur 10 : $P(R) = \\dfrac{5}{10} = \\dfrac{1}{2}$.

**2.** Il y a 2 boules bleues sur 10 : $P(B) = \\dfrac{2}{10} = \\dfrac{1}{5}$.

**3.** *Première façon* : ne pas tirer une verte, c'est tirer une rouge ou une bleue, soit $5 + 2 = 7$ boules : $P = \\dfrac{7}{10}$.

*Seconde façon* : avec l'événement contraire, $P(\\text{non } V) = 1 - P(V) = 1 - \\dfrac{3}{10} = \\dfrac{7}{10}$.`
    },
    {
      title: "La roue de la kermesse",
      level: 2,
      brevet: true,
      points: 6,
      statement: `À la kermesse du collège, un stand propose une roue équilibrée partagée en 8 secteurs identiques : 3 rouges, 4 jaunes et 1 vert.

1. On fait tourner la roue une fois. Quelle est la probabilité d'obtenir le secteur vert ?
2. Quelle est la probabilité de ne pas obtenir un secteur jaune ?
3. Une partie consiste à faire tourner la roue **deux fois**. Le joueur gagne un lot s'il obtient deux fois la même couleur. Montrer que la probabilité de gagner un lot est $\\dfrac{13}{32}$.
4. Une partie coûte 2 € et chaque lot revient à 3 € aux organisateurs. Ils prévoient 200 parties. Quel bénéfice peuvent-ils espérer ?`,
      hints: ["Question 3 : numérote les 8 secteurs. Combien y a-t-il d'issues pour deux lancers ? Combien donnent rouge puis rouge ?"],
      solution: `La roue est équilibrée et les secteurs sont identiques : les 8 secteurs sont équiprobables.

**1.** Un seul secteur est vert : $P(V) = \\dfrac{1}{8}$.

**2.** Il y a 4 secteurs jaunes, donc $P(J) = \\dfrac{4}{8} = \\dfrac{1}{2}$ et $P(\\text{non } J) = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$.

**3.** Pour deux lancers, il y a $8 \\times 8 = 64$ issues équiprobables (couples de secteurs).

- Rouge puis rouge : $3 \\times 3 = 9$ issues.
- Jaune puis jaune : $4 \\times 4 = 16$ issues.
- Vert puis vert : $1 \\times 1 = 1$ issue.

Il y a donc $9 + 16 + 1 = 26$ issues favorables : $P(\\text{gagner}) = \\dfrac{26}{64} = \\dfrac{13}{32}$.

**4.** Sur 200 parties, on peut s'attendre à environ $200 \\times \\dfrac{13}{32} = 81{,}25$ parties gagnantes, soit une dépense moyenne de $81{,}25 \\times 3 = 243{,}75$ €.

Les recettes sont de $200 \\times 2 = 400$ €.

Bénéfice espéré : $400 - 243{,}75 = 156{,}25$ €, soit **environ 156 €**. (C'est une estimation : le nombre réel de gagnants peut s'écarter un peu de 81.)`
    },
    {
      title: "Langues vivantes en troisième",
      level: 2,
      brevet: true,
      points: 5,
      statement: `Dans un collège, les 120 élèves de troisième étudient soit l'espagnol, soit l'allemand comme seconde langue vivante.

| | Espagnol | Allemand | Total |
|---|---|---|---|
| Filles | 48 | … | 66 |
| Garçons | … | 18 | … |
| Total | … | … | 120 |

1. Recopier et compléter le tableau.
2. On choisit au hasard un élève de troisième. Calculer la probabilité des événements :
   - $F$ : « l'élève est une fille » ;
   - $A$ : « l'élève étudie l'allemand » ;
   - $G$ : « l'élève est un garçon qui étudie l'espagnol ».
3. On choisit au hasard un élève parmi ceux qui étudient l'allemand. Quelle est la probabilité que ce soit une fille ?
4. Mila affirme : « L'allemand est choisi plus souvent par les garçons que par les filles. » A-t-elle raison ?`,
      hints: ["Question 4 : compare des proportions, pas des effectifs."],
      solution: `**1.**

| | Espagnol | Allemand | Total |
|---|---|---|---|
| Filles | 48 | 18 | 66 |
| Garçons | 36 | 18 | 54 |
| Total | 84 | 36 | 120 |

($66 - 48 = 18$ ; $120 - 66 = 54$ ; $54 - 18 = 36$ ; $48 + 36 = 84$ ; $18 + 18 = 36$.)

**2.** L'élève est choisi au hasard : il y a équiprobabilité entre les 120 élèves.

- $P(F) = \\dfrac{66}{120} = \\dfrac{11}{20}$
- $P(A) = \\dfrac{36}{120} = \\dfrac{3}{10}$
- $P(G) = \\dfrac{36}{120} = \\dfrac{3}{10}$

**3.** On choisit parmi les 36 élèves qui étudient l'allemand, dont 18 filles : $P = \\dfrac{18}{36} = \\dfrac{1}{2}$.

**4.** Il y a autant de filles que de garçons germanistes (18), mais les effectifs des deux groupes sont différents. On compare les proportions :

- chez les filles : $\\dfrac{18}{66} \\approx 27{,}3\\ \\%$ ;
- chez les garçons : $\\dfrac{18}{54} \\approx 33{,}3\\ \\%$.

La proportion est plus grande chez les garçons : **Mila a raison**.`
    },
    {
      title: "Objectif mention : la somme de deux dés",
      level: 3,
      statement: `On lance deux dés équilibrés à 6 faces, un rouge et un bleu, et on s'intéresse à la somme des deux nombres obtenus.

1. Construire un tableau à double entrée donnant toutes les sommes possibles. Combien y a-t-il d'issues ?
2. Quelle est la somme la plus probable ? Donner sa probabilité.
3. Alice gagne si la somme est 7. Bilal gagne si la somme est 5 ou 9. Le jeu est-il équitable ?
4. Chloé affirme : « En lançant deux dés, j'ai deux chances sur six, donc une chance sur trois, d'obtenir au moins un 6. » A-t-elle raison ? Justifier par un calcul.`,
      hints: ["Question 4 : passe par l'événement contraire « n'obtenir aucun 6 ».", "Combien de couples ne contiennent aucun 6 ?"],
      solution: `**1.**

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

Il y a $6 \\times 6 = 36$ issues (couples), toutes équiprobables car les dés sont équilibrés.

**2.** La somme 7 apparaît 6 fois (sur la diagonale), plus que toute autre somme : c'est la plus probable, avec $P(7) = \\dfrac{6}{36} = \\dfrac{1}{6}$.

**3.** La somme 5 apparaît 4 fois et la somme 9 apparaît 4 fois. Ces deux événements sont incompatibles, donc :

$$P(\\text{Bilal gagne}) = \\dfrac{4}{36} + \\dfrac{4}{36} = \\dfrac{8}{36} = \\dfrac{2}{9} \\quad\\text{et}\\quad P(\\text{Alice gagne}) = \\dfrac{6}{36} = \\dfrac{1}{6}$$

Comme $\\dfrac{8}{36} > \\dfrac{6}{36}$, le jeu **n'est pas équitable** : il avantage Bilal.

**4.** L'événement contraire de « obtenir au moins un 6 » est « n'obtenir aucun 6 ». Chaque dé a alors 5 résultats possibles (de 1 à 5), soit $5 \\times 5 = 25$ couples sans 6.

$$P(\\text{au moins un 6}) = 1 - \\dfrac{25}{36} = \\dfrac{11}{36} \\approx 0{,}306$$

Or $\\dfrac{1}{3} = \\dfrac{12}{36}$. **Chloé a tort** : en additionnant $\\dfrac{1}{6} + \\dfrac{1}{6}$, elle compte deux fois l'issue (6 ; 6). Les événements « 6 sur le dé rouge » et « 6 sur le dé bleu » ne sont pas incompatibles.`
    }
  ]
});
