OB.add({
  id: "maths-arithmetique",
  subject: "maths",
  theme: "Nombres et calculs",
  title: "Arithmétique : diviseurs, nombres premiers, fractions irréductibles",
  order: 2,
  weight: 2,
  summary: `
## L'essentiel

L'arithmétique étudie les **nombres entiers** : divisibilité, nombres premiers, décomposition en facteurs premiers. Au brevet, elle sert surtout à **simplifier des fractions** et à résoudre des problèmes de **partage en lots identiques** ou de **coïncidences** (engrenages, feux qui clignotent).

## Diviseurs et multiples

> Soient $a$ et $b$ deux entiers, $b \\neq 0$. On dit que $b$ est un **diviseur** de $a$ (ou que $a$ est un **multiple** de $b$) s'il existe un entier $k$ tel que $a = b \\times k$.

Exemple : $84 = 7 \\times 12$, donc 7 et 12 sont des diviseurs de 84. Autrement dit, le reste de la division euclidienne de 84 par 7 est nul.

| Un nombre est divisible par… | lorsque… |
|---|---|
| 2 | son chiffre des unités est 0, 2, 4, 6 ou 8 |
| 5 | son chiffre des unités est 0 ou 5 |
| 10 | son chiffre des unités est 0 |
| 3 | la somme de ses chiffres est divisible par 3 |
| 9 | la somme de ses chiffres est divisible par 9 |

## Nombres premiers

> Un **nombre premier** est un entier qui possède **exactement deux diviseurs** : 1 et lui-même.

Les nombres 0 et 1 ne sont pas premiers. Le seul nombre premier pair est 2.

À connaître : **2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37**.

Pour savoir si un nombre est premier, on teste les divisions par les nombres premiers successifs, et on s'arrête dès que le carré du diviseur dépasse le nombre. Exemple : 97 n'est divisible ni par 2, ni par 3, ni par 5, ni par 7, et $11^2 = 121 > 97$ : 97 est premier.

## Décomposition en produit de facteurs premiers

> Tout entier supérieur ou égal à 2 s'écrit, de manière unique (à l'ordre près), comme un produit de nombres premiers.

Méthode : on divise par 2 tant que c'est possible, puis par 3, par 5, etc.

$180 = 2 \\times 90 = 2 \\times 2 \\times 45 = 2 \\times 2 \\times 3 \\times 15 = 2^2 \\times 3^2 \\times 5$

## Fraction irréductible

Une fraction est **irréductible** quand son numérateur et son dénominateur n'ont aucun diviseur commun autre que 1. Pour la simplifier, on décompose les deux nombres et on barre les facteurs communs :

$$\\frac{84}{126} = \\frac{2 \\times 2 \\times 3 \\times 7}{2 \\times 3 \\times 3 \\times 7} = \\frac{2}{3}$$

## Problèmes de lots identiques

Pour répartir **sans reste** 180 roses et 252 tulipes dans des bouquets identiques, le nombre de bouquets doit diviser à la fois 180 et 252. Le plus grand nombre possible est leur **plus grand diviseur commun**, obtenu en multipliant les facteurs premiers communs :

$180 = 2^2 \\times 3^2 \\times 5$ et $252 = 2^2 \\times 3^2 \\times 7$, donc le plus grand diviseur commun est $2^2 \\times 3^2 = 36$.

Mots-clés de l'énoncé : « le plus grand nombre de lots », « tous identiques », « en utilisant tout ».

À l'inverse, les problèmes de coïncidence (« au bout de combien de temps… de nouveau ensemble ? ») font appel aux **multiples communs**.

## Rédaction et pièges

- Justifier une divisibilité par une égalité ($252 = 36 \\times 7$) ou par un critère.
- Une décomposition ne contient que des facteurs **premiers** : $60 = 4 \\times 15$ n'est pas terminé.
- Dire « 1 est premier » est faux : il n'a qu'un seul diviseur.
- Après avoir trouvé le nombre de lots, ne pas oublier de donner la **composition** de chaque lot.
`,
  cards: [
    { q: "Que signifie « $b$ est un diviseur de $a$ » ?", a: "Il existe un entier $k$ tel que $a = b \\times k$ : la division de $a$ par $b$ tombe juste (reste nul)." },
    { q: "Qu'est-ce qu'un nombre premier ?", a: "Un entier qui a **exactement deux diviseurs** : 1 et lui-même." },
    { q: "Le nombre 1 est-il premier ?", a: "Non : il n'a qu'un seul diviseur (lui-même). Le plus petit nombre premier est 2." },
    { q: "Cite les nombres premiers inférieurs à 30.", a: "2, 3, 5, 7, 11, 13, 17, 19, 23, 29." },
    { q: "Critère de divisibilité par 3 ?", a: "La somme des chiffres du nombre est divisible par 3." },
    { q: "Critère de divisibilité par 9 ?", a: "La somme des chiffres du nombre est divisible par 9." },
    { q: "Qu'est-ce que décomposer un entier en produit de facteurs premiers ?", a: "L'écrire comme un produit dont tous les facteurs sont des nombres premiers. Exemple : $60 = 2^2 \\times 3 \\times 5$." },
    { q: "Qu'est-ce qu'une fraction irréductible ?", a: "Une fraction dont le numérateur et le dénominateur n'ont pas d'autre diviseur commun que 1 : on ne peut plus la simplifier." },
    { q: "Comment rendre une fraction irréductible ?", a: "On décompose numérateur et dénominateur en facteurs premiers, puis on simplifie par tous les facteurs communs." },
    { q: "Comment trouver le plus grand diviseur commun à deux nombres avec leurs décompositions ?", a: "On multiplie les facteurs premiers **communs** aux deux décompositions, chacun avec le plus petit exposant." },
    { q: "Problème : « le plus grand nombre de lots identiques en utilisant tout ». Que cherche-t-on ?", a: "Le **plus grand diviseur commun** des deux quantités à répartir." },
    { q: "Comment vérifier rapidement si un nombre est premier ?", a: "On teste la division par 2, 3, 5, 7, 11… et on s'arrête quand le carré du diviseur dépasse le nombre." },
    { q: "Décompose 84 en produit de facteurs premiers.", a: "$84 = 2 \\times 42 = 2 \\times 2 \\times 21 = 2^2 \\times 3 \\times 7$." },
    { q: "Comment écrit-on un nombre pair ? un nombre impair ?", a: "Pair : $2n$. Impair : $2n + 1$, où $n$ est un entier." }
  ],
  qcm: [
    { q: "Lequel de ces nombres est premier ?", choices: ["51", "57", "59", "91"], answer: 2, explain: "$51 = 3 \\times 17$, $57 = 3 \\times 19$ et $91 = 7 \\times 13$. Le nombre 59 n'est divisible ni par 2, ni par 3, ni par 5, ni par 7, et $11^2 > 59$ : il est premier." },
    { q: "La décomposition en produit de facteurs premiers de 60 est :", choices: ["$2^2 \\times 3 \\times 5$", "$4 \\times 15$", "$2 \\times 3 \\times 10$", "$2 \\times 5 \\times 6$"], answer: 0, explain: "Tous les facteurs doivent être premiers : 4, 15, 10 et 6 ne le sont pas. $60 = 2 \\times 2 \\times 3 \\times 5$." },
    { q: "Le nombre 1 est-il premier ?", choices: ["Oui, car il n'est divisible que par 1 et par lui-même", "Oui, c'est le plus petit nombre premier", "Non, car il est impair", "Non, car il n'a qu'un seul diviseur"], answer: 3, explain: "Un nombre premier a exactement deux diviseurs distincts. Le nombre 1 n'en a qu'un." },
    { q: "La forme irréductible de $\\frac{45}{60}$ est :", choices: ["$\\frac{9}{12}$", "$\\frac{3}{4}$", "$\\frac{15}{20}$", "$\\frac{4}{3}$"], answer: 1, explain: "$45 = 3^2 \\times 5$ et $60 = 2^2 \\times 3 \\times 5$ : on simplifie par $3 \\times 5 = 15$, d'où $\\frac{3}{4}$." },
    { q: "Le nombre 4 572 est divisible par :", choices: ["2 et 3, mais pas par 9", "5", "9, mais pas par 2", "2, 3 et 9"], answer: 3, explain: "Il se termine par 2 (divisible par 2) et la somme de ses chiffres vaut $4 + 5 + 7 + 2 = 18$, divisible par 3 et par 9." },
    { q: "Le plus grand diviseur commun à 48 et 72 est :", choices: ["24", "12", "6", "144"], answer: 0, explain: "$48 = 2^4 \\times 3$ et $72 = 2^3 \\times 3^2$. Facteurs communs : $2^3 \\times 3 = 24$. (144 est un multiple commun, pas un diviseur.)" },
    { q: "Combien le nombre 12 a-t-il de diviseurs ?", choices: ["4", "5", "6", "12"], answer: 2, explain: "Les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12 : il y en a 6." },
    { q: "Un boulanger répartit 90 croissants et 126 pains au chocolat en lots identiques, sans reste. Le nombre maximal de lots est :", choices: ["6", "18", "9", "36"], answer: 1, explain: "$90 = 2 \\times 3^2 \\times 5$ et $126 = 2 \\times 3^2 \\times 7$. Le plus grand diviseur commun est $2 \\times 3^2 = 18$ : 18 lots de 5 croissants et 7 pains au chocolat." },
    { q: "Pour prouver que 97 est premier, il suffit de vérifier qu'il n'est pas divisible par :", choices: ["2, 3, 5 et 7", "tous les entiers de 2 à 96", "2, 3 et 5 seulement", "les nombres pairs"], answer: 0, explain: "On teste les nombres premiers dont le carré ne dépasse pas 97 : $7^2 = 49 \\leq 97$ mais $11^2 = 121 > 97$. S'arrêter à 5 ne suffit pas (exemple : $91 = 7 \\times 13$)." },
    { q: "Si un entier est divisible par 6, alors il est forcément :", choices: ["divisible par 12", "divisible par 4", "un multiple de 18", "divisible par 2 et par 3"], answer: 3, explain: "Si $a = 6k$, alors $a = 2 \\times 3k = 3 \\times 2k$. Contre-exemple pour les autres réponses : 6 lui-même." }
  ],
  exercises: [
    {
      title: "Décomposer pour simplifier",
      level: 1,
      statement: `1. Décomposer 84 et 126 en produits de facteurs premiers.
2. Rendre irréductible la fraction $\\frac{84}{126}$.
3. Le nombre 143 est-il premier ? Justifier.`,
      hints: ["Question 3 : teste 2, 3, 5, 7, 11…"],
      solution: `**1.** $84 = 2 \\times 42 = 2 \\times 2 \\times 21 = 2^2 \\times 3 \\times 7$.

$126 = 2 \\times 63 = 2 \\times 3 \\times 21 = 2 \\times 3^2 \\times 7$.

**2.** Les facteurs communs sont 2, 3 et 7, de produit 42 :

$$\\frac{84}{126} = \\frac{2 \\times 42}{3 \\times 42} = \\frac{2}{3}$$

**3.** 143 n'est divisible ni par 2 (impair), ni par 3 ($1 + 4 + 3 = 8$), ni par 5, ni par 7 ($143 = 7 \\times 20 + 3$). Mais $143 = 11 \\times 13$ : il a d'autres diviseurs que 1 et lui-même, donc **143 n'est pas premier**.`
    },
    {
      title: "Les bouquets du fleuriste",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Un fleuriste a reçu 180 roses et 252 tulipes. Il veut composer des bouquets **tous identiques** (même nombre de roses et même nombre de tulipes dans chaque bouquet) en utilisant **toutes** les fleurs.

1. Peut-il composer 15 bouquets ? Justifier.
2. Décomposer 180 et 252 en produits de facteurs premiers.
3. En déduire le plus grand nombre de bouquets qu'il peut composer, puis la composition de chaque bouquet.
4. Une rose est vendue 1,20 € et une tulipe 0,80 €. Quel est le prix d'un bouquet ?`,
      hints: ["Le nombre de bouquets doit diviser à la fois 180 et 252.", "Multiplie les facteurs premiers communs aux deux décompositions."],
      solution: `**1.** $180 = 15 \\times 12$, mais $252 \\div 15 = 16{,}8$ n'est pas un entier : 15 ne divise pas 252. Il **ne peut pas** composer 15 bouquets identiques en utilisant toutes les tulipes.

**2.** $180 = 2 \\times 90 = 2 \\times 2 \\times 45 = 2^2 \\times 3^2 \\times 5$.

$252 = 2 \\times 126 = 2 \\times 2 \\times 63 = 2^2 \\times 3^2 \\times 7$.

**3.** Le nombre de bouquets doit être un diviseur commun à 180 et 252. Le plus grand est le produit des facteurs premiers communs :

$$2^2 \\times 3^2 = 4 \\times 9 = 36$$

Il peut composer au maximum **36 bouquets**.

Composition : $180 \\div 36 = 5$ roses et $252 \\div 36 = 7$ tulipes par bouquet.

**4.** Prix d'un bouquet : $5 \\times 1{,}20 + 7 \\times 0{,}80 = 6 + 5{,}60 = 11{,}60$ €.`
    },
    {
      title: "Les deux roues dentées",
      level: 2,
      brevet: true,
      points: 5,
      statement: `Dans un mécanisme, une roue A de 42 dents entraîne une roue B de 60 dents. Quand une roue avance d'une dent, l'autre avance aussi d'une dent. Au départ, un repère rouge est peint sur chacune des deux roues, au point de contact.

1. Décomposer 42 et 60 en produits de facteurs premiers.
2. La roue A effectue 5 tours complets. La roue B est-elle alors revenue dans sa position de départ ? Justifier.
3. Après combien de tours de la roue A les deux repères rouges seront-ils de nouveau en contact pour la première fois ? Combien de tours la roue B aura-t-elle alors effectués ?`,
      hints: ["Le nombre de dents qui ont défilé doit être un multiple de 42 et de 60.", "Le plus petit multiple commun contient tous les facteurs premiers des deux nombres, avec le plus grand exposant."],
      solution: `**1.** $42 = 2 \\times 3 \\times 7$ et $60 = 2^2 \\times 3 \\times 5$.

**2.** En 5 tours de la roue A, il défile $5 \\times 42 = 210$ dents. Or $210 \\div 60 = 3{,}5$ : la roue B a fait trois tours et demi. Elle **n'est pas** revenue dans sa position de départ.

**3.** Les deux repères sont de nouveau en contact quand le nombre de dents qui ont défilé est à la fois un multiple de 42 et un multiple de 60. On cherche le plus petit multiple commun non nul : il doit contenir $2^2$, $3$, $5$ et $7$.

$$2^2 \\times 3 \\times 5 \\times 7 = 420$$

- Roue A : $420 \\div 42 = 10$ tours.
- Roue B : $420 \\div 60 = 7$ tours.

Les repères se retrouvent en contact pour la première fois après **10 tours de la roue A**, soit **7 tours de la roue B**.`
    },
    {
      title: "Objectif mention : démontrer des propriétés sur les entiers",
      level: 3,
      statement: `Dans cet exercice, des exemples ne suffisent pas : il faut des démonstrations valables pour **tous** les entiers.

1. Démontrer que la somme de trois entiers consécutifs est toujours un multiple de 3.
2. Démontrer que la somme de deux nombres impairs est toujours un nombre pair.
3. Dans cette question, on s'intéresse aux carrés des nombres impairs.
   - (a) Expliquer pourquoi le produit de deux entiers consécutifs est toujours pair.
   - (b) Soit $n$ un nombre impair. Démontrer que $n^2 - 1$ est un multiple de 8.`,
      hints: ["Trois entiers consécutifs s'écrivent $n$, $n+1$, $n+2$.", "Un nombre impair s'écrit $2k + 1$ avec $k$ entier.", "Question 3 (b) : développe $(2k+1)^2 - 1$, factorise, puis utilise la question 3 (a)."],
      solution: `**1.** Soit $n$ le plus petit des trois entiers. Les trois entiers sont $n$, $n + 1$ et $n + 2$.

$$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$$

Comme $n + 1$ est un entier, la somme est un multiple de 3.

**2.** Deux nombres impairs s'écrivent $2a + 1$ et $2b + 1$, où $a$ et $b$ sont des entiers.

$$(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1)$$

Comme $a + b + 1$ est un entier, la somme est un nombre pair.

**3. (a)** Parmi deux entiers consécutifs, l'un des deux est pair. Leur produit contient donc un facteur pair : il est pair.

**(b)** $n$ est impair, donc $n = 2k + 1$ avec $k$ entier.

$$n^2 - 1 = (2k + 1)^2 - 1 = (2k+1)(2k+1) - 1 = 4k^2 + 4k + 1 - 1 = 4k^2 + 4k = 4k(k + 1)$$

D'après la question (a), le produit $k(k+1)$ de deux entiers consécutifs est pair : $k(k + 1) = 2m$ avec $m$ entier. Donc :

$$n^2 - 1 = 4 \\times 2m = 8m$$

$n^2 - 1$ est bien un multiple de 8. *Exemple : $7^2 - 1 = 48 = 8 \\times 6$.*`
    }
  ]
});
