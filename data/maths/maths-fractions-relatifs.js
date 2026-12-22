OB.add({
  id: "maths-fractions-relatifs",
  subject: "maths",
  theme: "Nombres et calculs",
  title: "Nombres relatifs et fractions",
  order: 1,
  weight: 2,
  summary: `
## L'essentiel

Les calculs avec des nombres relatifs et des fractions sont la base de tout le reste : équations, fonctions, probabilités. Au brevet, ils apparaissent surtout dans la partie « automatismes » (sans calculatrice) et à l'intérieur des autres exercices. Une erreur de signe ou de priorité coûte des points partout.

## Nombres relatifs

- **Addition** : mêmes signes → on additionne les distances à zéro et on garde le signe ; signes contraires → on soustrait les distances à zéro et on garde le signe du nombre le plus éloigné de zéro. Exemple : $-7 + 3 = -4$.
- **Soustraction** : soustraire un nombre, c'est ajouter son opposé. Exemple : $-5 - (-8) = -5 + 8 = 3$.

> **Règle des signes** (produit et quotient) : deux nombres de même signe donnent un résultat **positif**, deux nombres de signes contraires un résultat **négatif**.

Un produit de plusieurs facteurs est positif si le nombre de facteurs négatifs est **pair**, négatif s'il est **impair**.

## Fractions

| Opération | Règle | Exemple |
|---|---|---|
| Addition, soustraction | on réduit au **même dénominateur** | $\\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$ |
| Multiplication | numérateurs entre eux, dénominateurs entre eux | $\\frac{2}{3} \\times \\frac{5}{7} = \\frac{10}{21}$ |
| Division | on multiplie par l'**inverse** | $\\frac{5}{6} \\div \\frac{2}{3} = \\frac{5}{6} \\times \\frac{3}{2} = \\frac{5}{4}$ |

> L'**inverse** d'un nombre $a$ non nul est $\\frac{1}{a}$ ; l'inverse de $\\frac{a}{b}$ est $\\frac{b}{a}$. Un nombre et son inverse ont le **même signe** et leur produit vaut 1.

Ne pas confondre : l'**opposé** de 4 est $-4$ (somme nulle), l'**inverse** de 4 est $\\frac{1}{4}$ (produit égal à 1).

Prendre une fraction d'une quantité, c'est **multiplier** : les $\\frac{3}{5}$ de 45 valent $\\frac{3}{5} \\times 45 = 27$.

## Comparer deux fractions

On les écrit avec le même dénominateur positif, puis on compare les numérateurs. Exemple : $\\frac{3}{4} = \\frac{15}{20}$ et $\\frac{4}{5} = \\frac{16}{20}$, donc $\\frac{3}{4} < \\frac{4}{5}$.

## Priorités opératoires

> 1. Les **parenthèses** ; 2. les **puissances** ; 3. les **multiplications et divisions** ; 4. les **additions et soustractions**, de gauche à droite.

Exemple : $\\frac{3}{4} - \\frac{5}{4} \\times \\frac{2}{3} = \\frac{3}{4} - \\frac{10}{12} = \\frac{9}{12} - \\frac{10}{12} = -\\frac{1}{12}$. La multiplication passe avant la soustraction.

## Rédaction attendue au brevet

- On écrit les **étapes** : une ligne par transformation, avec le signe $=$ aligné.
- Le résultat final est donné sous forme de **fraction irréductible** (ou d'entier), sauf consigne contraire.
- On simplifie **avant** de multiplier quand c'est possible : $\\frac{15}{8} \\times \\frac{4}{5} = \\frac{3 \\times 5 \\times 4}{2 \\times 4 \\times 5} = \\frac{3}{2}$.

## Pièges classiques

- Additionner numérateurs et dénominateurs : $\\frac{2}{3} + \\frac{1}{4}$ ne vaut **pas** $\\frac{3}{7}$.
- Oublier la priorité de la multiplication dans $a - b \\times c$.
- Confondre $-3^2 = -9$ et $(-3)^2 = 9$.
- Écrire que « moins par moins donne plus » pour une addition : $-3 + (-5) = -8$.
- « Le tiers du reste » : on calcule d'abord le reste, puis on en prend le tiers.
`,
  cards: [
    { q: "Comment additionner deux fractions de dénominateurs différents ?", a: "On les réduit au **même dénominateur**, puis on additionne les numérateurs en gardant le dénominateur commun." },
    { q: "Comment multiplier deux fractions ?", a: "On multiplie les numérateurs entre eux et les dénominateurs entre eux : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$." },
    { q: "Comment diviser par une fraction ?", a: "On **multiplie par son inverse** : $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$." },
    { q: "Quelle est la différence entre l'opposé et l'inverse d'un nombre ?", a: "L'opposé de $a$ est $-a$ (leur somme vaut 0). L'inverse de $a$ est $\\frac{1}{a}$ (leur produit vaut 1)." },
    { q: "Quel est l'inverse de $-\\frac{3}{7}$ ?", a: "$-\\frac{7}{3}$ : on échange numérateur et dénominateur, le signe ne change pas." },
    { q: "Énonce la règle des signes pour un produit de deux nombres relatifs.", a: "Même signe → produit **positif**. Signes contraires → produit **négatif**." },
    { q: "Comment connaître le signe d'un produit de plusieurs facteurs non nuls ?", a: "On compte les facteurs négatifs : nombre **pair** → produit positif ; nombre **impair** → produit négatif." },
    { q: "Comment soustraire un nombre relatif ?", a: "On ajoute son opposé : $a - b = a + (-b)$. Exemple : $4 - (-6) = 4 + 6 = 10$." },
    { q: "Dans quel ordre effectue-t-on les opérations ?", a: "Parenthèses, puis puissances, puis multiplications et divisions, puis additions et soustractions (de gauche à droite)." },
    { q: "Comment calculer les $\\frac{2}{5}$ d'une quantité ?", a: "On **multiplie** la quantité par $\\frac{2}{5}$. Exemple : les $\\frac{2}{5}$ de 30 valent $\\frac{2 \\times 30}{5} = 12$." },
    { q: "Comment comparer deux fractions ?", a: "On les écrit avec le même dénominateur positif : la plus grande est celle qui a le plus grand numérateur." },
    { q: "Quelle est la différence entre $-5^2$ et $(-5)^2$ ?", a: "$-5^2 = -25$ (le carré ne porte que sur 5) ; $(-5)^2 = 25$ (le carré porte sur $-5$)." },
    { q: "Calcule $\\frac{1}{2} + \\frac{1}{3}$.", a: "$\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$." }
  ],
  qcm: [
    { q: "$(-3) \\times (-4) + 2 \\times (-5) =$", choices: ["$-22$", "$22$", "$2$", "$-2$"], answer: 2, explain: "$(-3) \\times (-4) = 12$ et $2 \\times (-5) = -10$ ; $12 - 10 = 2$." },
    { q: "$\\frac{2}{3} + \\frac{1}{4} =$", choices: ["$\\frac{11}{12}$", "$\\frac{3}{7}$", "$\\frac{3}{12}$", "$\\frac{2}{12}$"], answer: 0, explain: "Dénominateur commun 12 : $\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$. On n'additionne jamais les dénominateurs." },
    { q: "L'inverse de $-4$ est :", choices: ["$4$", "$\\frac{1}{4}$", "$-0{,}4$", "$-\\frac{1}{4}$"], answer: 3, explain: "L'inverse de $a$ est $\\frac{1}{a}$ : ici $\\frac{1}{-4} = -\\frac{1}{4}$. Vérification : $-4 \\times \\left(-\\frac{1}{4}\\right) = 1$." },
    { q: "$\\frac{5}{6} \\div \\frac{2}{3} =$", choices: ["$\\frac{5}{9}$", "$\\frac{5}{4}$", "$\\frac{4}{5}$", "$\\frac{7}{9}$"], answer: 1, explain: "Diviser, c'est multiplier par l'inverse : $\\frac{5}{6} \\times \\frac{3}{2} = \\frac{15}{12} = \\frac{5}{4}$." },
    { q: "$1 + 2 \\times 3^2 - 4 =$", choices: ["$23$", "$33$", "$77$", "$15$"], answer: 3, explain: "Puissance d'abord : $3^2 = 9$ ; puis multiplication : $2 \\times 9 = 18$ ; enfin $1 + 18 - 4 = 15$." },
    { q: "Quelle est la plus grande de ces fractions ?", choices: ["$\\frac{4}{5}$", "$\\frac{3}{4}$", "$\\frac{7}{10}$", "$\\frac{13}{20}$"], answer: 0, explain: "Sur 20 : $\\frac{16}{20}$, $\\frac{15}{20}$, $\\frac{14}{20}$ et $\\frac{13}{20}$. La plus grande est $\\frac{16}{20} = \\frac{4}{5}$." },
    { q: "Les $\\frac{3}{5}$ de 45 valent :", choices: ["$75$", "$9$", "$27$", "$15$"], answer: 2, explain: "$\\frac{3}{5} \\times 45 = 3 \\times 9 = 27$. (75 serait le résultat d'une division par $\\frac{3}{5}$.)" },
    { q: "$-5 - (-8) =$", choices: ["$-13$", "$3$", "$-3$", "$13$"], answer: 1, explain: "Soustraire $-8$, c'est ajouter 8 : $-5 + 8 = 3$." },
    { q: "$\\frac{1}{2} - \\frac{1}{3} \\times \\frac{3}{4} =$", choices: ["$\\frac{1}{4}$", "$\\frac{1}{8}$", "$0$", "$-\\frac{1}{4}$"], answer: 0, explain: "La multiplication est prioritaire : $\\frac{1}{3} \\times \\frac{3}{4} = \\frac{1}{4}$, puis $\\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$. Faire la soustraction d'abord donnerait $\\frac{1}{8}$, ce qui est faux." },
    { q: "L'opposé de l'inverse de $\\frac{3}{7}$ est :", choices: ["$\\frac{3}{7}$", "$\\frac{7}{3}$", "$-\\frac{3}{7}$", "$-\\frac{7}{3}$"], answer: 3, explain: "L'inverse de $\\frac{3}{7}$ est $\\frac{7}{3}$ ; son opposé est $-\\frac{7}{3}$." }
  ],
  exercises: [
    {
      title: "Calculs enchaînés",
      level: 1,
      statement: `Calculer en détaillant les étapes et donner le résultat sous forme d'un entier ou d'une fraction irréductible.

$$A = \\frac{3}{4} - \\frac{5}{4} \\times \\frac{2}{3} \\qquad B = \\left(\\frac{2}{3} - \\frac{1}{2}\\right) \\div \\frac{5}{6} \\qquad C = -7 + 3 \\times (-4) - (-5)$$`,
      hints: ["Dans $A$, quelle opération est prioritaire ?", "Dans $B$, commence par la parenthèse, puis multiplie par l'inverse de $\\frac{5}{6}$."],
      solution: `**Calcul de $A$.** La multiplication est prioritaire :

$$A = \\frac{3}{4} - \\frac{10}{12} = \\frac{9}{12} - \\frac{10}{12} = -\\frac{1}{12}$$

**Calcul de $B$.** On commence par la parenthèse :

$$\\frac{2}{3} - \\frac{1}{2} = \\frac{4}{6} - \\frac{3}{6} = \\frac{1}{6} \\quad\\text{puis}\\quad B = \\frac{1}{6} \\times \\frac{6}{5} = \\frac{6}{30} = \\frac{1}{5}$$

**Calcul de $C$.** La multiplication d'abord :

$$C = -7 + (-12) + 5 = -19 + 5 = -14$$`
    },
    {
      title: "L'argent de poche",
      level: 2,
      brevet: true,
      points: 5,
      statement: `Lina a reçu de l'argent pour son anniversaire. Elle en dépense les $\\frac{2}{5}$ pour acheter un livre, puis le tiers **du reste** pour une place de cinéma.

1. Montrer que la place de cinéma représente $\\frac{1}{5}$ de la somme reçue.
2. Quelle fraction de la somme reçue lui reste-t-il après ces deux achats ?
3. Il lui reste 18 €. Quelle somme avait-elle reçue ?`,
      hints: ["Après l'achat du livre, il reste $1 - \\frac{2}{5}$ de la somme.", "« Le tiers du reste » se traduit par une multiplication."],
      solution: `**1.** Après l'achat du livre, il reste $1 - \\frac{2}{5} = \\frac{3}{5}$ de la somme.

La place de cinéma représente le tiers de ce reste :

$$\\frac{1}{3} \\times \\frac{3}{5} = \\frac{3}{15} = \\frac{1}{5}$$

La place de cinéma représente bien $\\frac{1}{5}$ de la somme reçue.

**2.** Fraction dépensée : $\\frac{2}{5} + \\frac{1}{5} = \\frac{3}{5}$. Il lui reste donc $1 - \\frac{3}{5} = \\frac{2}{5}$ de la somme.

**3.** Les $\\frac{2}{5}$ de la somme valent 18 €, donc la somme vaut :

$$18 \\div \\frac{2}{5} = 18 \\times \\frac{5}{2} = 45$$

Lina avait reçu **45 €**.

*Vérification :* livre $\\frac{2}{5} \\times 45 = 18$ € ; reste 27 € ; cinéma $27 \\div 3 = 9$ € ; il reste bien $27 - 9 = 18$ €.`
    },
    {
      title: "Vrai ou faux ? Justifier",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Pour chacune des affirmations suivantes, dire si elle est vraie ou fausse. Chaque réponse doit être justifiée.

**Affirmation 1 :** « L'inverse de $\\frac{2}{3} + \\frac{1}{6}$ est $\\frac{6}{5}$. »

**Affirmation 2 :** « Le produit de 25 nombres relatifs non nuls, dont 12 sont positifs et 13 sont négatifs, est positif. »

**Affirmation 3 :** « $\\frac{7}{9} < \\frac{11}{14}$. »`,
      hints: ["Affirmation 3 : un dénominateur commun possible est $9 \\times 14 = 126$."],
      solution: `**Affirmation 1 : vraie.**

$$\\frac{2}{3} + \\frac{1}{6} = \\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$$

L'inverse de $\\frac{5}{6}$ est $\\frac{6}{5}$.

**Affirmation 2 : fausse.** Le signe d'un produit dépend du nombre de facteurs négatifs. Il y en a 13, qui est un nombre impair : le produit est donc **négatif**.

**Affirmation 3 : vraie.** On réduit au même dénominateur $126$ :

$$\\frac{7}{9} = \\frac{7 \\times 14}{9 \\times 14} = \\frac{98}{126} \\qquad \\frac{11}{14} = \\frac{11 \\times 9}{14 \\times 9} = \\frac{99}{126}$$

Comme $98 < 99$, on a bien $\\frac{7}{9} < \\frac{11}{14}$.`
    },
    {
      title: "Objectif mention : une somme qui se simplifie toute seule",
      level: 3,
      statement: `1. Calculer $\\frac{1}{2} - \\frac{1}{3}$ puis $\\frac{1}{3} - \\frac{1}{4}$. Que remarque-t-on sur les dénominateurs des résultats ?
2. Démontrer que, pour tout nombre entier $n \\geq 1$, on a $\\frac{1}{n} - \\frac{1}{n+1} = \\frac{1}{n(n+1)}$.
3. En déduire, sans calculatrice, la valeur exacte de la somme $S = \\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\frac{1}{3 \\times 4} + \\dots + \\frac{1}{9 \\times 10}$.`,
      hints: ["Question 2 : le dénominateur commun est $n(n+1)$.", "Question 3 : remplace chaque terme par une différence grâce à la question 2, puis observe ce qui se simplifie."],
      solution: `**1.** $\\frac{1}{2} - \\frac{1}{3} = \\frac{3}{6} - \\frac{2}{6} = \\frac{1}{6}$ et $\\frac{1}{3} - \\frac{1}{4} = \\frac{4}{12} - \\frac{3}{12} = \\frac{1}{12}$.

On remarque que $6 = 2 \\times 3$ et $12 = 3 \\times 4$ : le dénominateur du résultat est le produit des deux dénominateurs, et le numérateur vaut 1.

**2.** On réduit au même dénominateur $n(n+1)$ :

$$\\frac{1}{n} - \\frac{1}{n+1} = \\frac{n+1}{n(n+1)} - \\frac{n}{n(n+1)} = \\frac{n + 1 - n}{n(n+1)} = \\frac{1}{n(n+1)}$$

L'égalité est donc vraie pour tout entier $n \\geq 1$.

**3.** On applique cette égalité à chaque terme (pour $n = 1$, $n = 2$, …, $n = 9$) :

$$S = \\left(\\frac{1}{1} - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right) + \\dots + \\left(\\frac{1}{9} - \\frac{1}{10}\\right)$$

Les termes intermédiaires s'éliminent deux à deux ($-\\frac{1}{2}$ avec $+\\frac{1}{2}$, etc.). Il ne reste que le premier et le dernier :

$$S = 1 - \\frac{1}{10} = \\frac{9}{10}$$`
    }
  ]
});
