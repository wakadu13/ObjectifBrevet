OB.add({
  id: "maths-equations",
  subject: "maths",
  theme: "Nombres et calculs",
  title: "Équations et problèmes",
  order: 6,
  weight: 3,
  summary: `
## L'essentiel

Une **équation** est une égalité qui contient un nombre inconnu, souvent noté $x$. **Résoudre** l'équation, c'est trouver **toutes** les valeurs de $x$ pour lesquelles l'égalité est vraie : ce sont les **solutions**. Au brevet, les équations servent à résoudre des problèmes concrets (tarifs, géométrie, programmes de calcul) : il faut savoir les **poser** autant que les résoudre.

## Tester une égalité

Pour savoir si un nombre est solution, on calcule **séparément** chaque membre en remplaçant $x$ par ce nombre.

Exemple : 2 est-il solution de $x^2 + 3x = 10$ ? Membre de gauche : $2^2 + 3 \\times 2 = 10$. Membre de droite : $10$. Les deux membres sont égaux : 2 est solution.

## Équation du premier degré

> On ne change pas les solutions d'une équation :
> - en **ajoutant ou soustrayant** le même nombre aux deux membres ;
> - en **multipliant ou divisant** les deux membres par un même nombre **non nul**.

Méthode : développer si nécessaire, regrouper les termes en $x$ dans un membre et les nombres dans l'autre, réduire, puis diviser par le coefficient de $x$.

$$5x - 7 = 2x + 11 \\qquad 5x - 2x = 11 + 7 \\qquad 3x = 18 \\qquad x = 6$$

On **vérifie** : $5 \\times 6 - 7 = 23$ et $2 \\times 6 + 11 = 23$.

Cas particuliers : $4x - 3 = 4x + 5$ conduit à $-3 = 5$, ce qui est impossible : **aucune solution**. À l'inverse, $2(x + 1) = 2x + 2$ est vraie pour **tous** les nombres.

## Équation produit nul

> Un produit de facteurs est nul **si et seulement si** l'un au moins de ses facteurs est nul.

$(2x - 8)(x + 3) = 0$ équivaut à $2x - 8 = 0$ ou $x + 3 = 0$, soit $x = 4$ ou $x = -3$. L'équation a **deux** solutions : $4$ et $-3$.

Si l'équation n'est pas sous cette forme, on fait apparaître un zéro dans un membre puis on **factorise**. Exemples :

- $x^2 = 5x$ s'écrit $x^2 - 5x = 0$, soit $x(x - 5) = 0$ : solutions $0$ et $5$.
- $x^2 = 16$ s'écrit $(x - 4)(x + 4) = 0$ : solutions $4$ et $-4$.

## Mettre un problème en équation

1. **Choix de l'inconnue** : « Soit $x$ le nombre de… » (avec l'unité).
2. **Mise en équation** : on traduit l'énoncé.
3. **Résolution**.
4. **Vérification et conclusion** par une phrase qui répond à la question posée, en contrôlant que la solution a un sens (un nombre de personnes est un entier positif, une longueur est positive).

| Énoncé | Traduction |
|---|---|
| le double de $x$, augmenté de 5 | $2x + 5$ |
| le double de la somme de $x$ et de 5 | $2(x + 5)$ |
| $x$ diminué de 20 % | $0{,}8x$ |
| deux quantités dont la somme est 350 | $x$ et $350 - x$ |

## Pièges classiques

- Changer de membre sans changer l'opération : $3x = 18$ donne $x = 18 \\div 3$, et non $18 - 3$.
- Diviser par un nombre négatif en oubliant le signe : $-2x = 8$ donne $x = -4$.
- Oublier de distribuer : $3(x - 2) = 3x - 6$.
- Développer une équation produit nul au lieu d'utiliser la propriété.
- Diviser les deux membres par $x$ : on perd la solution $x = 0$.
- Répondre « $x = 6$ » à un problème sans phrase de conclusion.
`,
  cards: [
    { q: "Que signifie « résoudre une équation » ?", a: "Trouver **toutes** les valeurs de l'inconnue pour lesquelles l'égalité est vraie." },
    { q: "Comment vérifier qu'un nombre est solution d'une équation ?", a: "On remplace l'inconnue par ce nombre et on calcule **séparément** chaque membre : il est solution si les deux résultats sont égaux." },
    { q: "Quelles opérations peut-on faire sur les deux membres d'une équation ?", a: "Ajouter ou soustraire un même nombre ; multiplier ou diviser par un même nombre **non nul**." },
    { q: "Énonce la propriété du produit nul.", a: "Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul." },
    { q: "Quelles sont les solutions de $(x - 4)(2x + 6) = 0$ ?", a: "$x - 4 = 0$ ou $2x + 6 = 0$, soit $x = 4$ ou $x = -3$." },
    { q: "Quelles sont les quatre étapes de la résolution d'un problème par une équation ?", a: "1. Choix de l'inconnue. 2. Mise en équation. 3. Résolution. 4. Vérification et phrase de conclusion." },
    { q: "Comment résoudre $ax = b$ (avec $a \\neq 0$) ?", a: "On divise les deux membres par $a$ : $x = \\frac{b}{a}$." },
    { q: "Que conclure si une équation conduit à une égalité fausse comme $-3 = 5$ ?", a: "L'équation n'a **aucune solution**." },
    { q: "Comment résoudre $x^2 = 5x$ ?", a: "On écrit $x^2 - 5x = 0$, on factorise : $x(x - 5) = 0$. Solutions : $0$ et $5$. (On ne divise pas par $x$.)" },
    { q: "Deux quantités ont pour somme 350. Si l'une vaut $x$, que vaut l'autre ?", a: "$350 - x$." },
    { q: "Comment traduire « le double de la somme de $x$ et de 5 » ?", a: "$2(x + 5)$, avec des parenthèses. Sans parenthèses, $2x + 5$ est « le double de $x$, augmenté de 5 »." },
    { q: "Résous $-2x = 8$.", a: "$x = \\frac{8}{-2} = -4$." },
    { q: "Pourquoi faut-il contrôler la solution d'un problème ?", a: "Elle doit avoir un sens dans le contexte : entier pour un nombre d'objets, positive pour une longueur ou un prix." }
  ],
  qcm: [
    { q: "La solution de l'équation $3x + 5 = 20$ est :", choices: ["$\\frac{25}{3}$", "$15$", "$5$", "$-5$"], answer: 2, explain: "$3x = 20 - 5 = 15$, donc $x = 15 \\div 3 = 5$." },
    { q: "Les solutions de $(x - 4)(2x + 6) = 0$ sont :", choices: ["$4$ et $-3$", "$-4$ et $3$", "$4$ et $-6$", "$4$ et $3$"], answer: 0, explain: "$x - 4 = 0$ donne $x = 4$ ; $2x + 6 = 0$ donne $2x = -6$, soit $x = -3$." },
    { q: "La solution de $7 - 2x = 15$ est :", choices: ["$4$", "$11$", "$-11$", "$-4$"], answer: 3, explain: "$-2x = 15 - 7 = 8$, donc $x = 8 \\div (-2) = -4$. Vérification : $7 - 2 \\times (-4) = 15$." },
    { q: "Parmi ces nombres, lequel est solution de l'équation $x^2 - 2x = 8$ ?", choices: ["$2$", "$4$", "$-4$", "$8$"], answer: 1, explain: "Pour $x = 4$ : $16 - 8 = 8$. Pour $x = 2$ on trouve 0, pour $x = -4$ on trouve 24, pour $x = 8$ on trouve 48." },
    { q: "L'équation $4x - 3 = 4x + 5$ a pour solution :", choices: ["$x = 2$", "$x = 0$", "$x = 1$", "aucune solution"], answer: 3, explain: "En soustrayant $4x$ aux deux membres, on obtient $-3 = 5$, ce qui est faux quel que soit $x$." },
    { q: "On multiplie un nombre $x$ par 3, puis on retranche 4 au résultat : on obtient 11. Quelle équation traduit cette situation ?", choices: ["$3x - 4 = 11$", "$3(x - 4) = 11$", "$x - 4 = 3 \\times 11$", "$3x = 11 - 4$"], answer: 0, explain: "On multiplie d'abord ($3x$), puis on retranche 4 : $3x - 4 = 11$. La deuxième réponse correspondrait à « retrancher 4, puis multiplier par 3 »." },
    { q: "La solution de $2(x + 3) = 5x - 9$ est :", choices: ["$-1$", "$4$", "$5$", "$-5$"], answer: 2, explain: "$2x + 6 = 5x - 9$ donne $6 + 9 = 5x - 2x$, soit $15 = 3x$, donc $x = 5$. Vérification : $2 \\times 8 = 16$ et $25 - 9 = 16$." },
    { q: "La solution de $\\frac{x}{3} = 12$ est :", choices: ["$4$", "$36$", "$9$", "$15$"], answer: 1, explain: "On multiplie les deux membres par 3 : $x = 12 \\times 3 = 36$." },
    { q: "Un produit de deux facteurs est nul :", choices: ["si et seulement si l'un au moins des facteurs est nul", "seulement si les deux facteurs sont nuls", "si les deux facteurs sont opposés", "si les deux facteurs sont égaux"], answer: 0, explain: "C'est la propriété du produit nul : il suffit qu'un seul facteur soit nul." },
    { q: "Un rectangle a pour largeur $x$ et pour longueur $x + 5$ (en cm). Son périmètre vaut 38 cm. Alors $x$ vaut :", choices: ["$16{,}5$", "$9{,}5$", "$8{,}25$", "$7$"], answer: 3, explain: "Périmètre : $2(x + x + 5) = 4x + 10 = 38$, donc $4x = 28$ et $x = 7$. Vérification : $2 \\times (7 + 12) = 38$." }
  ],
  exercises: [
    {
      title: "Résoudre et tester",
      level: 1,
      statement: `1. Résoudre les équations suivantes :
   - (a) $5x - 7 = 2x + 11$
   - (b) $3(x - 2) = 4x + 1$
   - (c) $(2x - 8)(x + 3) = 0$
2. Le nombre 2 est-il solution de l'équation $x^2 + 3x = 10$ ? Et le nombre $-5$ ?`,
      solution: `**1. (a)** $5x - 2x = 11 + 7$, soit $3x = 18$, donc $x = 6$.

*Vérification :* $5 \\times 6 - 7 = 23$ et $2 \\times 6 + 11 = 23$. La solution est **6**.

**(b)** On développe : $3x - 6 = 4x + 1$. Puis $-6 - 1 = 4x - 3x$, soit $x = -7$.

*Vérification :* $3 \\times (-7 - 2) = -27$ et $4 \\times (-7) + 1 = -27$. La solution est **$-7$**.

**(c)** Un produit est nul si et seulement si l'un de ses facteurs est nul :

$2x - 8 = 0$ ou $x + 3 = 0$, soit $x = 4$ ou $x = -3$.

Les solutions sont **4 et $-3$**.

**2.** Pour $x = 2$ : $2^2 + 3 \\times 2 = 4 + 6 = 10$. L'égalité est vraie : 2 **est** solution.

Pour $x = -5$ : $(-5)^2 + 3 \\times (-5) = 25 - 15 = 10$. L'égalité est vraie : $-5$ **est aussi** solution.`
    },
    {
      title: "La recette du concert",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Pour un concert, deux tarifs sont proposés : 28 € en tarif plein et 17 € en tarif réduit. Ce soir-là, 350 places ont été vendues, pour une recette totale de 8 194 €.

1. Si 100 places avaient été vendues au tarif plein, quelle aurait été la recette ? Est-ce le cas ?
2. On note $x$ le nombre de places vendues au tarif plein.
   - (a) Exprimer en fonction de $x$ le nombre de places vendues au tarif réduit.
   - (b) Montrer que la recette, en euros, est égale à $11x + 5\\,950$.
3. Déterminer le nombre de places vendues à chaque tarif.`,
      hints: ["Le nombre total de places est 350.", "Recette = 28 × (nombre de places plein tarif) + 17 × (nombre de places tarif réduit)."],
      solution: `**1.** Avec 100 places au tarif plein, il y aurait $350 - 100 = 250$ places au tarif réduit.

Recette : $100 \\times 28 + 250 \\times 17 = 2\\,800 + 4\\,250 = 7\\,050$ €.

Ce n'est pas le cas, puisque la recette est de 8 194 €.

**2. (a)** Il y a 350 places en tout, donc $350 - x$ places au tarif réduit.

**(b)** Recette : $28x + 17(350 - x) = 28x + 5\\,950 - 17x = 11x + 5\\,950$.

**3.** On résout l'équation :

$$11x + 5\\,950 = 8\\,194 \\qquad 11x = 8\\,194 - 5\\,950 = 2\\,244 \\qquad x = \\frac{2\\,244}{11} = 204$$

Nombre de places au tarif réduit : $350 - 204 = 146$.

*Vérification :* $204 \\times 28 + 146 \\times 17 = 5\\,712 + 2\\,482 = 8\\,194$ €.

**204 places** ont été vendues au tarif plein et **146 places** au tarif réduit.`
    },
    {
      title: "Trois formes pour une expression",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On considère l'expression $E = (3x - 5)(x + 2) - (3x - 5)(2x - 1)$.

1. Développer et réduire $E$.
2. Factoriser $E$.
3. Calculer $E$ pour $x = 0$.
4. Résoudre l'équation $E = 0$.
5. En utilisant la forme développée, résoudre l'équation $E = -15$.`,
      hints: ["Question 2 : le facteur commun est $(3x - 5)$. Attention au signe moins devant la seconde parenthèse.", "Question 5 : fais apparaître 0 dans un membre, puis factorise par $x$."],
      solution: `**1.** $(3x - 5)(x + 2) = 3x^2 + 6x - 5x - 10 = 3x^2 + x - 10$.

$(3x - 5)(2x - 1) = 6x^2 - 3x - 10x + 5 = 6x^2 - 13x + 5$.

$$E = (3x^2 + x - 10) - (6x^2 - 13x + 5) = 3x^2 + x - 10 - 6x^2 + 13x - 5 = -3x^2 + 14x - 15$$

**2.** Le facteur commun est $(3x - 5)$ :

$$E = (3x - 5)\\big[(x + 2) - (2x - 1)\\big] = (3x - 5)(x + 2 - 2x + 1) = (3x - 5)(-x + 3)$$

*Contrôle :* $(3x - 5)(-x + 3) = -3x^2 + 9x + 5x - 15 = -3x^2 + 14x - 15$.

**3.** Avec la forme développée : pour $x = 0$, $E = -15$.

**4.** On utilise la forme factorisée : $(3x - 5)(-x + 3) = 0$.

Un produit est nul si et seulement si l'un de ses facteurs est nul : $3x - 5 = 0$ ou $-x + 3 = 0$, soit $x = \\frac{5}{3}$ ou $x = 3$.

Les solutions sont **$\\frac{5}{3}$ et 3**.

**5.** $-3x^2 + 14x - 15 = -15$ équivaut à $-3x^2 + 14x = 0$, soit en factorisant par $x$ :

$$x(-3x + 14) = 0$$

Donc $x = 0$ ou $-3x + 14 = 0$, c'est-à-dire $x = 0$ ou $x = \\frac{14}{3}$.

Les solutions sont **0 et $\\frac{14}{3}$**. (On retrouve la valeur $x = 0$ de la question 3.)`
    },
    {
      title: "Objectif mention : transformer un carré",
      level: 3,
      statement: `Les trois parties sont indépendantes. Dans chacune, on part d'un carré de côté $x$ (en centimètres).

**Partie A.** On augmente un côté du carré de 6 cm et on diminue l'autre de 4 cm. On obtient un rectangle qui a **la même aire** que le carré. Déterminer $x$.

**Partie B.** On augmente le côté du carré de 5 cm : son aire augmente de 95 cm². Déterminer $x$.

**Partie C.** On augmente un côté du carré de $a$ cm et on diminue l'autre de $a$ cm (avec $0 < a < x$), de sorte que le périmètre ne change pas. Démontrer que l'aire du rectangle obtenu est toujours strictement inférieure à celle du carré. Que peut-on en conclure sur les rectangles de même périmètre ?`,
      hints: ["Partie A : l'équation contient des $x^2$ dans les deux membres, mais ils s'éliminent.", "Partie B : écris la différence entre la nouvelle aire et l'ancienne.", "Partie C : pense à l'identité remarquable."],
      solution: `**Partie A.** Le rectangle a pour dimensions $x + 6$ et $x - 4$ (il faut $x > 4$). On résout :

$$(x + 6)(x - 4) = x^2$$

$$x^2 - 4x + 6x - 24 = x^2 \\qquad 2x - 24 = 0 \\qquad x = 12$$

*Vérification :* le carré a pour aire $12^2 = 144$ cm² ; le rectangle mesure 18 cm sur 8 cm, soit $18 \\times 8 = 144$ cm².

Le carré a pour côté **12 cm**.

**Partie B.** Le nouveau carré a pour côté $x + 5$. L'augmentation d'aire est :

$$(x + 5)^2 - x^2 = (x + 5 - x)(x + 5 + x) = 5(2x + 5) = 10x + 25$$

On résout $10x + 25 = 95$ : $10x = 70$, donc $x = 7$.

*Vérification :* $12^2 - 7^2 = 144 - 49 = 95$.

Le carré a pour côté **7 cm**.

**Partie C.** Le rectangle a pour dimensions $x + a$ et $x - a$. Son périmètre est $2(x + a + x - a) = 4x$, comme celui du carré. Son aire est :

$$(x + a)(x - a) = x^2 - a^2$$

Comme $a > 0$, on a $a^2 > 0$, donc $x^2 - a^2 < x^2$ : l'aire du rectangle est strictement inférieure à celle du carré.

*Conclusion :* tout rectangle non carré de périmètre $4x$ peut s'obtenir de cette façon à partir du carré de côté $x$. Donc, parmi tous les rectangles de même périmètre, **c'est le carré qui a la plus grande aire**.`
    }
  ]
});
