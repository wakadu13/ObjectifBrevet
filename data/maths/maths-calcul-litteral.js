OB.add({
  id: "maths-calcul-litteral",
  subject: "maths",
  theme: "Nombres et calculs",
  title: "Calcul littéral : développer, factoriser, identités remarquables",
  order: 5,
  weight: 3,
  summary: `
## L'essentiel

Le calcul littéral consiste à calculer avec des lettres qui représentent des nombres quelconques. C'est l'outil qui permet de **prouver** qu'une propriété est vraie pour tous les nombres. Au brevet, il tombe presque chaque année, le plus souvent sous la forme de **programmes de calcul** à comparer.

## Réduire une expression

On regroupe les termes de même nature : les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble.

$5x - 2x^2 + 3x + x^2 = -x^2 + 8x$

On ne peut pas additionner des $x$ et des $x^2$, ni des $x$ et des nombres : $3x + 2$ ne vaut pas $5x$.

Supprimer des parenthèses précédées d'un signe moins : on change **tous** les signes. $-(2x - 7) = -2x + 7$.

## Développer : transformer un produit en somme

> **Distributivité simple :** $k(a + b) = ka + kb$
>
> **Double distributivité :** $(a + b)(c + d) = ac + ad + bc + bd$

Exemple : $(x + 4)(2x - 3) = 2x^2 - 3x + 8x - 12 = 2x^2 + 5x - 12$.

Chaque terme de la première parenthèse multiplie chaque terme de la seconde, en appliquant la règle des signes.

## L'identité remarquable

> $(a + b)(a - b) = a^2 - b^2$

Exemple : $(3x - 2)(3x + 2) = (3x)^2 - 2^2 = 9x^2 - 4$.

Les carrés $(a + b)^2$ et $(a - b)^2$ se développent par double distributivité : $(x + 3)^2 = (x + 3)(x + 3) = x^2 + 6x + 9$. En particulier, $(x + 3)^2$ n'est **pas** égal à $x^2 + 9$.

## Factoriser : transformer une somme en produit

- **Facteur commun** : $6x^2 - 9x = 3x \\times 2x - 3x \\times 3 = 3x(2x - 3)$.
- **Facteur commun « parenthèse »** : $(x + 1)(2x - 3) + (x + 1)(x + 5) = (x + 1)(3x + 2)$.
- **Différence de deux carrés** : $x^2 - 49 = x^2 - 7^2 = (x - 7)(x + 7)$ ; $4x^2 - 25 = (2x - 5)(2x + 5)$.

Pour vérifier une factorisation, on redéveloppe.

## Programmes de calcul

On note $x$ le nombre choisi et on traduit chaque étape, **avec des parenthèses** dès qu'une opération porte sur un résultat entier.

« Ajouter 3, puis multiplier le résultat par 2 » donne $(x + 3) \\times 2$, et non $x + 3 \\times 2$.

## Prouver ou réfuter

> - Des exemples, même nombreux, **ne prouvent pas** qu'une égalité est toujours vraie : ils permettent seulement de formuler une **conjecture**.
> - Pour prouver qu'elle est vraie **pour tout nombre**, on utilise le calcul littéral.
> - Pour prouver qu'elle est fausse, **un seul contre-exemple** suffit.

Écritures utiles : un entier pair s'écrit $2n$, un entier impair $2n + 1$, deux entiers consécutifs $n$ et $n + 1$, un multiple de 3 s'écrit $3n$.

## Pièges classiques

- $3 \\times x \\times x = 3x^2$, mais $(3x)^2 = 9x^2$.
- Oublier un des quatre produits de la double distributivité.
- Erreur de signe : $-3 \\times (-5) = +15$.
- Pour $x = -2$, écrire $x^2 = -4$ : on met des parenthèses, $(-2)^2 = 4$.
- Conclure « c'est toujours vrai » après deux essais numériques.
`,
  cards: [
    { q: "Que signifie développer ?", a: "Transformer un **produit** en **somme** (ou différence)." },
    { q: "Que signifie factoriser ?", a: "Transformer une **somme** (ou différence) en **produit**." },
    { q: "Formule de la distributivité simple ?", a: "$k(a + b) = ka + kb$." },
    { q: "Formule de la double distributivité ?", a: "$(a + b)(c + d) = ac + ad + bc + bd$." },
    { q: "Identité remarquable à connaître en 3e ?", a: "$(a + b)(a - b) = a^2 - b^2$." },
    { q: "Comment factoriser $a^2 - b^2$ ?", a: "$a^2 - b^2 = (a - b)(a + b)$. Exemple : $x^2 - 49 = (x - 7)(x + 7)$." },
    { q: "Développe $(x + 3)^2$.", a: "$(x + 3)(x + 3) = x^2 + 3x + 3x + 9 = x^2 + 6x + 9$. Ce n'est pas $x^2 + 9$." },
    { q: "Comment supprimer des parenthèses précédées d'un signe moins ?", a: "On change le signe de **chaque** terme : $-(2x - 7) = -2x + 7$." },
    { q: "Comment prouver qu'une égalité est vraie pour tous les nombres ?", a: "Par le calcul littéral : on transforme un membre (développement, factorisation) jusqu'à obtenir l'autre." },
    { q: "Comment prouver qu'une affirmation générale est fausse ?", a: "Il suffit d'**un contre-exemple** : une valeur pour laquelle l'affirmation est fausse." },
    { q: "Qu'est-ce qu'une conjecture ?", a: "Une propriété que l'on pense vraie après des essais, mais qui n'est pas encore démontrée." },
    { q: "Comment écrire un entier pair, un entier impair, deux entiers consécutifs ?", a: "Pair : $2n$ ; impair : $2n + 1$ ; consécutifs : $n$ et $n + 1$ (avec $n$ entier)." },
    { q: "Différence entre $3x^2$ et $(3x)^2$ ?", a: "$3x^2 = 3 \\times x \\times x$ ; $(3x)^2 = 3x \\times 3x = 9x^2$." },
    { q: "Factorise $6x^2 - 9x$.", a: "Facteur commun $3x$ : $6x^2 - 9x = 3x(2x - 3)$." }
  ],
  qcm: [
    { q: "La forme développée de $3(x - 4)$ est :", choices: ["$3x - 4$", "$x - 12$", "$3x - 12$", "$3x + 12$"], answer: 2, explain: "On distribue 3 sur chaque terme : $3 \\times x - 3 \\times 4 = 3x - 12$." },
    { q: "$(x + 2)(x + 5) =$", choices: ["$x^2 + 7x + 10$", "$x^2 + 10$", "$2x + 7$", "$x^2 + 10x + 7$"], answer: 0, explain: "$x \\times x + x \\times 5 + 2 \\times x + 2 \\times 5 = x^2 + 5x + 2x + 10 = x^2 + 7x + 10$." },
    { q: "$(x - 6)(x + 6) =$", choices: ["$x^2 - 12$", "$x^2 - 12x + 36$", "$x^2 + 36$", "$x^2 - 36$"], answer: 3, explain: "Identité remarquable $(a - b)(a + b) = a^2 - b^2$ avec $a = x$ et $b = 6$." },
    { q: "La forme factorisée de $5x + 15$ est :", choices: ["$5(x + 15)$", "$5(x + 3)$", "$15(x + 1)$", "$20x$"], answer: 1, explain: "$5x + 15 = 5 \\times x + 5 \\times 3 = 5(x + 3)$. On vérifie en redéveloppant." },
    { q: "La forme factorisée de $4x^2 - 25$ est :", choices: ["$(4x - 5)(4x + 5)$", "$(2x - 5)^2$", "$4(x^2 - 25)$", "$(2x - 5)(2x + 5)$"], answer: 3, explain: "$4x^2 = (2x)^2$ et $25 = 5^2$ : c'est une différence de deux carrés, $(2x - 5)(2x + 5)$." },
    { q: "Pour $x = -2$, l'expression $3x^2 - x$ vaut :", choices: ["$14$", "$10$", "$-10$", "$38$"], answer: 0, explain: "$3 \\times (-2)^2 - (-2) = 3 \\times 4 + 2 = 14$." },
    { q: "La forme réduite de $5x - 2x^2 + 3x + x^2$ est :", choices: ["$7x^2$", "$8x - 3x^2$", "$8x - x^2$", "$8x + x^2$"], answer: 2, explain: "$5x + 3x = 8x$ et $-2x^2 + x^2 = -x^2$. On ne mélange pas les $x$ et les $x^2$." },
    { q: "Pour montrer que l'égalité $(x + 3)^2 = x^2 + 9$ n'est pas vraie pour tout nombre $x$, il suffit :", choices: ["de la tester pour $x = 0$", "de trouver une valeur de $x$ pour laquelle elle est fausse", "de vérifier qu'elle est fausse pour au moins trois valeurs", "de factoriser les deux membres"], answer: 1, explain: "Un seul contre-exemple suffit, par exemple $x = 1$ : $16 \\neq 10$. Attention, pour $x = 0$ l'égalité est vraie ($9 = 9$), ce test ne prouve rien." },
    { q: "$-(2x - 7) =$", choices: ["$-2x + 7$", "$-2x - 7$", "$2x + 7$", "$2x - 7$"], answer: 0, explain: "Le signe moins devant la parenthèse change le signe de chaque terme." },
    { q: "$n$ est un entier. La somme de $n$ et des deux entiers qui le suivent est :", choices: ["$3n$", "$n + 3$", "$n^3 + 3$", "$3n + 3$"], answer: 3, explain: "$n + (n + 1) + (n + 2) = 3n + 3$." }
  ],
  exercises: [
    {
      title: "Développer, réduire, factoriser",
      level: 1,
      statement: `1. Développer et réduire : $A = 3(2x - 5)$ ; $B = (x + 4)(2x - 3)$ ; $C = (3x - 2)(3x + 2)$.
2. Factoriser : $D = 6x^2 - 9x$ ; $E = x^2 - 49$.`,
      solution: `**1.** $A = 3 \\times 2x - 3 \\times 5 = 6x - 15$.

$B = x \\times 2x + x \\times (-3) + 4 \\times 2x + 4 \\times (-3) = 2x^2 - 3x + 8x - 12 = 2x^2 + 5x - 12$.

$C = (3x)^2 - 2^2 = 9x^2 - 4$ (identité remarquable).

**2.** $D = 3x \\times 2x - 3x \\times 3 = 3x(2x - 3)$.

$E = x^2 - 7^2 = (x - 7)(x + 7)$.`
    },
    {
      title: "Deux programmes de calcul",
      level: 2,
      brevet: true,
      points: 7,
      statement: `On considère les deux programmes de calcul suivants.

**Programme A**
- Choisir un nombre.
- Lui ajouter 3.
- Multiplier le résultat par le nombre de départ diminué de 3.

**Programme B**
- Choisir un nombre.
- L'élever au carré.
- Soustraire 9.

1. Montrer que si l'on choisit 5, le programme A donne 16.
2. Quel résultat donne le programme B si l'on choisit 5 ?
3. Appliquer les deux programmes au nombre $-2$.
4. Quelle conjecture peut-on faire ? La démontrer.
5. Quels nombres faut-il choisir pour que le résultat du programme A soit 0 ?
6. Quels nombres faut-il choisir pour que le résultat du programme B soit 40 ?`,
      hints: ["Note $x$ le nombre choisi et écris le résultat de chaque programme en fonction de $x$.", "Question 5 : un produit est nul quand l'un de ses facteurs est nul."],
      solution: `**1.** $5 + 3 = 8$ ; le nombre de départ diminué de 3 vaut $5 - 3 = 2$ ; $8 \\times 2 = 16$. Le programme A donne bien 16.

**2.** $5^2 = 25$ ; $25 - 9 = 16$. Le programme B donne 16.

**3.** Programme A : $-2 + 3 = 1$ ; $-2 - 3 = -5$ ; $1 \\times (-5) = -5$.

Programme B : $(-2)^2 = 4$ ; $4 - 9 = -5$.

**4.** *Conjecture :* les deux programmes donnent le même résultat, quel que soit le nombre choisi.

*Démonstration :* soit $x$ le nombre choisi.

- Le programme A donne $(x + 3)(x - 3)$.
- Le programme B donne $x^2 - 9$.

Or, d'après l'identité remarquable $(a + b)(a - b) = a^2 - b^2$ :

$$(x + 3)(x - 3) = x^2 - 3^2 = x^2 - 9$$

Les deux programmes donnent donc le même résultat pour tout nombre $x$.

**5.** On résout $(x + 3)(x - 3) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul : $x + 3 = 0$ ou $x - 3 = 0$, soit $x = -3$ ou $x = 3$.

Il faut choisir **3 ou $-3$**.

**6.** On résout $x^2 - 9 = 40$, soit $x^2 = 49$. Les solutions sont $7$ et $-7$.

Il faut choisir **7 ou $-7$**.`
    },
    {
      title: "Un carré dans un carré",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Dans une plaque carrée de côté $2x + 3$ (en centimètres, avec $x > 0$), on découpe dans un coin un carré de côté 3 cm. On note $A$ l'aire, en cm², de la partie restante.

1. Calculer $A$ pour $x = 2$.
2. Justifier que $A = (2x + 3)^2 - 9$.
3. Développer et réduire $A$.
4. Factoriser $A$.
5. Pour quelle valeur de $x$ la partie restante a-t-elle la même aire qu'un rectangle de dimensions $4x$ et 8 (en cm) ?`,
      hints: ["Question 4 : $9 = 3^2$, pense à la différence de deux carrés, ou bien factorise la forme développée.", "Question 5 : utilise la forme factorisée et n'oublie pas que $x > 0$."],
      solution: `**1.** Pour $x = 2$, le grand carré a pour côté $2 \\times 2 + 3 = 7$ cm, donc pour aire $49$ cm². On enlève $3^2 = 9$ cm² : $A = 49 - 9 = 40$ cm².

**2.** L'aire du grand carré est $(2x + 3)^2$ et celle du carré découpé est $3^2 = 9$. L'aire restante est la différence : $A = (2x + 3)^2 - 9$.

**3.** $(2x + 3)^2 = (2x + 3)(2x + 3) = 4x^2 + 6x + 6x + 9 = 4x^2 + 12x + 9$.

Donc $A = 4x^2 + 12x + 9 - 9 = 4x^2 + 12x$.

**4.** *Avec la différence de deux carrés :*

$$A = (2x + 3)^2 - 3^2 = (2x + 3 - 3)(2x + 3 + 3) = 2x(2x + 6) = 4x(x + 3)$$

*Ou directement :* $A = 4x^2 + 12x = 4x \\times x + 4x \\times 3 = 4x(x + 3)$.

*Vérification pour $x = 2$ :* $4 \\times 2 \\times 5 = 40$.

**5.** L'aire du rectangle est $4x \\times 8 = 32x$. On cherche $x$ tel que :

$$4x(x + 3) = 32x$$

Comme $x > 0$, on peut diviser les deux membres par $4x$ (qui n'est pas nul) : $x + 3 = 8$, donc $x = 5$.

*Vérification :* pour $x = 5$, $A = 4 \\times 5 \\times 8 = 160$ et $32 \\times 5 = 160$.

Les deux aires sont égales pour **$x = 5$**.`
    },
    {
      title: "Objectif mention : différences de carrés",
      level: 3,
      statement: `1. Calculer $5^2 - 4^2$, puis $8^2 - 7^2$, puis $13^2 - 12^2$. Quelle conjecture peut-on formuler sur la différence des carrés de deux entiers consécutifs ?
2. Démontrer cette conjecture.
3. En déduire que tout nombre impair peut s'écrire comme la différence des carrés de deux entiers consécutifs, puis écrire 2 027 sous cette forme.
4. Calculer astucieusement, sans calculatrice, $1\\,001 \\times 999$.
5. Démontrer que le produit de deux nombres impairs consécutifs, augmenté de 1, est toujours un multiple de 4.`,
      hints: ["Deux entiers consécutifs s'écrivent $n$ et $n + 1$.", "Question 4 : $1\\,001 = 1\\,000 + 1$ et $999 = 1\\,000 - 1$.", "Question 5 : deux impairs consécutifs peuvent s'écrire $2n - 1$ et $2n + 1$."],
      solution: `**1.** $5^2 - 4^2 = 25 - 16 = 9$ ; $8^2 - 7^2 = 64 - 49 = 15$ ; $13^2 - 12^2 = 169 - 144 = 25$.

On remarque que $9 = 5 + 4$, $15 = 8 + 7$ et $25 = 13 + 12$.

*Conjecture :* la différence des carrés de deux entiers consécutifs est égale à la somme de ces deux entiers.

**2.** Soit $n$ un entier ; les deux entiers consécutifs sont $n$ et $n + 1$.

$$(n + 1)^2 - n^2 = (n + 1 - n)(n + 1 + n) = 1 \\times (2n + 1) = 2n + 1$$

Or la somme des deux entiers est $n + (n + 1) = 2n + 1$. La conjecture est donc vraie pour tout entier $n$.

**3.** Tout nombre impair s'écrit $2n + 1$ avec $n$ entier. D'après la question 2, $2n + 1 = (n + 1)^2 - n^2$ : c'est bien la différence des carrés de deux entiers consécutifs.

Pour 2 027 : $2n + 1 = 2\\,027$ donne $n = 1\\,013$. Donc :

$$2\\,027 = 1\\,014^2 - 1\\,013^2$$

**4.** $1\\,001 \\times 999 = (1\\,000 + 1)(1\\,000 - 1) = 1\\,000^2 - 1^2 = 1\\,000\\,000 - 1 = 999\\,999$.

**5.** Deux nombres impairs consécutifs s'écrivent $2n - 1$ et $2n + 1$, où $n$ est un entier.

$$(2n - 1)(2n + 1) + 1 = (2n)^2 - 1^2 + 1 = 4n^2 - 1 + 1 = 4n^2$$

Comme $n^2$ est un entier, $4n^2$ est un multiple de 4. *Exemple : $5 \\times 7 + 1 = 36 = 4 \\times 9$.*`
    }
  ]
});
