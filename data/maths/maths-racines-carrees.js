OB.add({
  id: "maths-racines-carrees",
  subject: "maths",
  theme: "Nombres et calculs",
  title: "Racines carrées",
  order: 4,
  weight: 1,
  summary: `
## L'essentiel

La racine carrée est l'opération qui « défait » le carré pour les nombres positifs. Elle fait rarement l'objet d'un exercice entier au brevet, mais elle est indispensable pour **Pythagore**, pour retrouver le **côté d'un carré** à partir de son aire et pour résoudre les équations du type $x^2 = a$.

## Définition

> Pour un nombre $a$ **positif**, la racine carrée de $a$, notée $\\sqrt{a}$, est le nombre **positif** dont le carré est égal à $a$.
>
> Autrement dit : $\\sqrt{a} \\geq 0$ et $(\\sqrt{a})^2 = a$.

- $\\sqrt{49} = 7$ car $7^2 = 49$ et $7$ est positif.
- $\\sqrt{0} = 0$ et $\\sqrt{1} = 1$.
- $\\sqrt{-9}$ **n'existe pas** : un carré n'est jamais négatif.
- Pour un nombre $a$ positif, $\\sqrt{a^2} = a$. Attention : $\\sqrt{(-4)^2} = \\sqrt{16} = 4$, et non $-4$.

## Carrés parfaits à connaître par cœur

Un **carré parfait** est le carré d'un nombre entier.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $n^2$ | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 | 121 | 144 | 169 | 196 | 225 |

Si $a$ n'est pas un carré parfait, $\\sqrt{a}$ n'est pas un nombre entier (ni même décimal) : $\\sqrt{2} \\approx 1{,}414$ n'a pas d'écriture décimale exacte. On distingue donc :

- la **valeur exacte** : $\\sqrt{52}$ ;
- une **valeur approchée**, donnée par la calculatrice : $\\sqrt{52} \\approx 7{,}21$.

## Encadrer une racine carrée sans calculatrice

On encadre le nombre entre deux carrés parfaits consécutifs.

Exemple : $36 < 40 < 49$, c'est-à-dire $6^2 < 40 < 7^2$, donc $6 < \\sqrt{40} < 7$.

Cette méthode sert aussi à **contrôler** un résultat de calculatrice.

## L'équation $x^2 = a$

> - Si $a > 0$ : **deux** solutions, $\\sqrt{a}$ et $-\\sqrt{a}$.
> - Si $a = 0$ : **une** solution, $0$.
> - Si $a < 0$ : **aucune** solution.

Exemples : $x^2 = 25$ a pour solutions $5$ et $-5$ ; $x^2 = 7$ a pour solutions $\\sqrt{7}$ et $-\\sqrt{7}$ ; $x^2 = -4$ n'a pas de solution.

Dans un problème de géométrie, une longueur est positive : on ne garde que la solution positive, **en le disant** (« $AB$ est une longueur, donc $AB > 0$ »).

## Rédaction attendue au brevet

1. Écrire l'égalité avec le carré : $BC^2 = 52$.
2. Conclure avec la valeur exacte : $BC = \\sqrt{52}$ cm.
3. Donner la valeur approchée demandée avec le symbole $\\approx$ et l'unité : $BC \\approx 7{,}2$ cm.

On ne remplace jamais une valeur exacte par une valeur arrondie au milieu d'un calcul : on arrondit seulement à la fin.

## Pièges classiques

- Confondre racine carrée et moitié : $\\sqrt{16} = 4$, pas 8.
- Écrire $\\sqrt{16 + 9} = \\sqrt{16} + \\sqrt{9}$ : c'est **faux** ($\\sqrt{25} = 5$, alors que $4 + 3 = 7$). La racine d'une somme n'est pas la somme des racines.
- Oublier la solution négative de $x^2 = a$.
- Écrire $\\sqrt{52} = 7{,}2$ avec le signe $=$ au lieu de $\\approx$.
`,
  cards: [
    { q: "Définition de $\\sqrt{a}$ pour $a$ positif ?", a: "C'est le nombre **positif** dont le carré est égal à $a$." },
    { q: "Que vaut $(\\sqrt{a})^2$ pour $a$ positif ?", a: "$(\\sqrt{a})^2 = a$." },
    { q: "La racine carrée d'un nombre négatif existe-t-elle ?", a: "Non : aucun nombre n'a un carré négatif. $\\sqrt{-9}$ n'existe pas." },
    { q: "Récite les carrés parfaits de $1^2$ à $12^2$.", a: "1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144." },
    { q: "Que valent $13^2$, $14^2$ et $15^2$ ?", a: "$169$, $196$ et $225$." },
    { q: "Quelles sont les solutions de $x^2 = a$ lorsque $a > 0$ ?", a: "Deux solutions : $\\sqrt{a}$ et $-\\sqrt{a}$." },
    { q: "Combien de solutions a l'équation $x^2 = a$ lorsque $a < 0$ ?", a: "Aucune : un carré est toujours positif ou nul." },
    { q: "Comment encadrer $\\sqrt{40}$ entre deux entiers consécutifs ?", a: "On encadre 40 par deux carrés parfaits : $36 < 40 < 49$, donc $6 < \\sqrt{40} < 7$." },
    { q: "A-t-on $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ ?", a: "Non. Contre-exemple : $\\sqrt{16 + 9} = 5$ mais $\\sqrt{16} + \\sqrt{9} = 7$." },
    { q: "Un carré a pour aire $A$. Quelle est la longueur de son côté ?", a: "$c = \\sqrt{A}$, car $c^2 = A$ et $c$ est positif." },
    { q: "Différence entre valeur exacte et valeur approchée ?", a: "Valeur exacte : $\\sqrt{52}$ (signe $=$). Valeur approchée : $7{,}2$ (signe $\\approx$, avec la précision demandée)." },
    { q: "Que vaut $\\sqrt{(-4)^2}$ ?", a: "$\\sqrt{16} = 4$ : une racine carrée est toujours positive." }
  ],
  qcm: [
    { q: "$\\sqrt{49} =$", choices: ["$24{,}5$", "$-7$", "$7$", "$7$ ou $-7$"], answer: 2, explain: "$\\sqrt{49}$ désigne le nombre **positif** dont le carré est 49 : c'est 7. (C'est l'équation $x^2 = 49$ qui a deux solutions.)" },
    { q: "Les solutions de l'équation $x^2 = 25$ sont :", choices: ["$5$ et $-5$", "$5$ seulement", "$12{,}5$", "$625$"], answer: 0, explain: "$5^2 = 25$ et $(-5)^2 = 25$ : il y a deux solutions opposées." },
    { q: "$\\sqrt{16 + 9} =$", choices: ["$7$", "$12{,}5$", "$25$", "$5$"], answer: 3, explain: "On calcule d'abord la somme : $\\sqrt{25} = 5$. La racine d'une somme n'est pas la somme des racines." },
    { q: "$\\sqrt{70}$ est compris entre :", choices: ["7 et 8", "8 et 9", "9 et 10", "34 et 36"], answer: 1, explain: "$8^2 = 64$ et $9^2 = 81$ ; comme $64 < 70 < 81$, on a $8 < \\sqrt{70} < 9$." },
    { q: "L'équation $x^2 = -9$ a pour solution(s) :", choices: ["$3$", "$-3$", "$3$ et $-3$", "aucune solution"], answer: 3, explain: "Un carré est toujours positif ou nul : il ne peut pas être égal à $-9$." },
    { q: "$(\\sqrt{11})^2 =$", choices: ["$11$", "$121$", "$\\sqrt{22}$", "$5{,}5$"], answer: 0, explain: "Par définition, $\\sqrt{11}$ est le nombre positif dont le carré vaut 11." },
    { q: "Un carré a une aire de 30 cm². La valeur exacte de son côté est :", choices: ["$7{,}5$ cm", "$15$ cm", "$\\sqrt{30}$ cm", "$900$ cm"], answer: 2, explain: "$c^2 = 30$ et $c > 0$, donc $c = \\sqrt{30}$ cm (environ 5,5 cm). Diviser par 4 ou par 2 est une confusion avec le périmètre ou la moitié." },
    { q: "$\\sqrt{(-4)^2} =$", choices: ["$-4$", "$4$", "$16$", "Ce nombre n'existe pas"], answer: 1, explain: "$(-4)^2 = 16$ et $\\sqrt{16} = 4$. Une racine carrée n'est jamais négative." },
    { q: "Les solutions de $x^2 = 7$ sont :", choices: ["$\\sqrt{7}$ et $-\\sqrt{7}$", "$3{,}5$ et $-3{,}5$", "$49$", "$\\sqrt{7}$ seulement"], answer: 0, explain: "7 est positif : l'équation a deux solutions, $\\sqrt{7}$ et son opposé $-\\sqrt{7}$." },
    { q: "Lequel de ces nombres n'est **pas** un carré parfait ?", choices: ["121", "169", "196", "200"], answer: 3, explain: "$121 = 11^2$, $169 = 13^2$, $196 = 14^2$. En revanche $14^2 = 196 < 200 < 225 = 15^2$ : 200 n'est pas le carré d'un entier." }
  ],
  exercises: [
    {
      title: "Calculer et encadrer",
      level: 1,
      statement: `**Sans calculatrice.**

1. Calculer : $A = \\sqrt{81}$ ; $B = \\sqrt{0{,}49}$ ; $C = (\\sqrt{7})^2$ ; $D = \\sqrt{3^2 + 4^2}$.
2. Encadrer $\\sqrt{40}$ puis $\\sqrt{110}$ entre deux entiers consécutifs.`,
      solution: `**1.** $A = 9$ car $9^2 = 81$.

$B = 0{,}7$ car $0{,}7^2 = 0{,}49$.

$C = 7$ (définition de la racine carrée).

$D = \\sqrt{9 + 16} = \\sqrt{25} = 5$.

**2.** $36 < 40 < 49$, soit $6^2 < 40 < 7^2$, donc $6 < \\sqrt{40} < 7$.

$100 < 110 < 121$, soit $10^2 < 110 < 11^2$, donc $10 < \\sqrt{110} < 11$.`
    },
    {
      title: "Clôturer un jardin carré",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Un jardin a la forme d'un carré d'aire 200 m².

1. Donner la valeur exacte de la longueur du côté de ce jardin.
2. **Sans calculatrice**, encadrer cette longueur entre deux nombres entiers consécutifs de mètres.
3. Donner l'arrondi au centimètre de la longueur du côté.
4. On veut clôturer entièrement le jardin, en laissant une ouverture de 3 m pour un portail. Le grillage est vendu par rouleaux de 10 m, au prix de 34,90 € le rouleau. Quel est le coût du grillage ?`,
      hints: ["Question 2 : cherche deux carrés parfaits consécutifs qui encadrent 200.", "Question 4 : calcule le périmètre avec la valeur exacte du côté, et arrondis seulement à la fin."],
      solution: `**1.** Notons $c$ la longueur du côté, en mètres. On a $c^2 = 200$ et $c > 0$ (c'est une longueur), donc $c = \\sqrt{200}$ m.

**2.** $14^2 = 196$ et $15^2 = 225$. Comme $196 < 200 < 225$, on a $14 < \\sqrt{200} < 15$ : le côté mesure entre 14 m et 15 m.

**3.** À la calculatrice : $\\sqrt{200} \\approx 14{,}142\\,1$. L'arrondi au centimètre est $c \\approx 14{,}14$ m.

**4.** Périmètre du jardin : $4 \\times \\sqrt{200} \\approx 56{,}57$ m.

Longueur de grillage nécessaire : $56{,}57 - 3 = 53{,}57$ m environ.

Avec 5 rouleaux, on dispose de 50 m, ce qui est insuffisant ; il faut donc **6 rouleaux** (60 m).

Coût : $6 \\times 34{,}90 = 209{,}40$ €.`
    },
    {
      title: "Programme de calcul et équation x² = a",
      level: 2,
      brevet: true,
      points: 5,
      statement: `On considère le programme de calcul suivant :

- Choisir un nombre.
- L'élever au carré.
- Soustraire 5.
- Multiplier le résultat par 2.

1. Vérifier que si l'on choisit 3, on obtient 8.
2. Quel résultat obtient-on en choisissant $-3$ ? Expliquer pourquoi ce n'est pas surprenant.
3. Quels nombres faut-il choisir pour obtenir 22 ?
4. Quels nombres faut-il choisir pour obtenir 0 ? Donner les valeurs exactes.
5. Peut-on obtenir $-12$ ? Justifier.`,
      hints: ["En notant $x$ le nombre choisi, le résultat est $2(x^2 - 5)$."],
      solution: `**1.** $3^2 = 9$ ; $9 - 5 = 4$ ; $4 \\times 2 = 8$. On obtient bien 8.

**2.** $(-3)^2 = 9$ ; $9 - 5 = 4$ ; $4 \\times 2 = 8$. On obtient encore 8 : deux nombres opposés ont le même carré, donc la suite du programme donne le même résultat.

**3.** Soit $x$ le nombre choisi. Le programme donne $2(x^2 - 5)$. On résout :

$$2(x^2 - 5) = 22 \\quad\\text{donc}\\quad x^2 - 5 = 11 \\quad\\text{donc}\\quad x^2 = 16$$

Les solutions sont $4$ et $-4$. Il faut choisir **4 ou $-4$**.

**4.** $2(x^2 - 5) = 0$ équivaut à $x^2 - 5 = 0$, soit $x^2 = 5$.

Comme $5 > 0$, il y a deux solutions : **$\\sqrt{5}$ et $-\\sqrt{5}$**.

**5.** $2(x^2 - 5) = -12$ équivaut à $x^2 - 5 = -6$, soit $x^2 = -1$.

Un carré n'est jamais négatif : cette équation n'a pas de solution. On **ne peut pas** obtenir $-12$.`
    },
    {
      title: "Objectif mention : l'escargot de Pythagore",
      level: 3,
      statement: `On construit une suite de triangles rectangles de la façon suivante.

- On part d'un segment $[OA_1]$ de longueur 1.
- Le triangle $OA_1A_2$ est rectangle en $A_1$ avec $A_1A_2 = 1$.
- Le triangle $OA_2A_3$ est rectangle en $A_2$ avec $A_2A_3 = 1$.
- On continue ainsi : chaque nouveau triangle $OA_nA_{n+1}$ est rectangle en $A_n$ avec $A_nA_{n+1} = 1$.

1. Calculer la valeur exacte de $OA_2$, puis celle de $OA_3$.
2. Montrer que $OA_4$ est un nombre entier.
3. Conjecturer la valeur de $OA_n$ en fonction de $n$, puis expliquer pourquoi, si $OA_n = \\sqrt{n}$, alors $OA_{n+1} = \\sqrt{n+1}$.
4. Combien de triangles faut-il construire pour obtenir un segment $[OA_n]$ de longueur 5 ?
5. Sans calculatrice, encadrer $OA_{90}$ entre deux entiers consécutifs.`,
      hints: ["Applique le théorème de Pythagore dans chaque triangle, en gardant les valeurs exactes.", "Question 4 : $5 = \\sqrt{25}$. Attention, le premier triangle construit donne $OA_2$."],
      solution: `**1.** Le triangle $OA_1A_2$ est rectangle en $A_1$. D'après le théorème de Pythagore :

$$OA_2^2 = OA_1^2 + A_1A_2^2 = 1^2 + 1^2 = 2 \\quad\\text{donc}\\quad OA_2 = \\sqrt{2}$$

Le triangle $OA_2A_3$ est rectangle en $A_2$. D'après le théorème de Pythagore :

$$OA_3^2 = OA_2^2 + A_2A_3^2 = (\\sqrt{2})^2 + 1^2 = 2 + 1 = 3 \\quad\\text{donc}\\quad OA_3 = \\sqrt{3}$$

**2.** De même, dans le triangle $OA_3A_4$ rectangle en $A_3$ :

$$OA_4^2 = (\\sqrt{3})^2 + 1^2 = 4 \\quad\\text{donc}\\quad OA_4 = \\sqrt{4} = 2$$

$OA_4$ est bien un nombre entier.

**3.** On a $OA_1 = 1 = \\sqrt{1}$, $OA_2 = \\sqrt{2}$, $OA_3 = \\sqrt{3}$, $OA_4 = \\sqrt{4}$. On conjecture que $OA_n = \\sqrt{n}$.

Si $OA_n = \\sqrt{n}$, alors dans le triangle $OA_nA_{n+1}$ rectangle en $A_n$, le théorème de Pythagore donne :

$$OA_{n+1}^2 = (\\sqrt{n})^2 + 1^2 = n + 1 \\quad\\text{donc}\\quad OA_{n+1} = \\sqrt{n+1}$$

La propriété se transmet donc d'un triangle au suivant : comme elle est vraie au départ, elle est vraie pour tous les triangles.

**4.** $5 = \\sqrt{25}$ : il faut atteindre le point $A_{25}$. Le premier triangle donne $A_2$, le deuxième $A_3$, … : le triangle numéro $k$ donne le point $A_{k+1}$. Il faut donc construire **24 triangles**.

**5.** $OA_{90} = \\sqrt{90}$. Or $81 < 90 < 100$, soit $9^2 < 90 < 10^2$, donc $9 < OA_{90} < 10$.`
    }
  ]
});
