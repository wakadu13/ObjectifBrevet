OB.add({
  id: "maths-puissances",
  subject: "maths",
  theme: "Nombres et calculs",
  title: "Puissances et écriture scientifique",
  order: 3,
  weight: 2,
  summary: `
## L'essentiel

Les puissances permettent d'écrire et de comparer des nombres **très grands** ou **très petits**. Au brevet, on les retrouve dans les automatismes, dans les exercices à contexte scientifique (distances en astronomie, taille des cellules, capacité de stockage) et en physique-chimie.

## Définitions

> Pour un nombre $a$ et un entier $n \\geq 1$ : $a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n \\text{ facteurs}}$.
>
> Pour $a \\neq 0$ : $a^0 = 1$ et $a^{-n} = \\frac{1}{a^n}$ (l'**inverse** de $a^n$).

Exemples : $2^5 = 32$ ; $(-3)^2 = 9$ ; $2^{-3} = \\frac{1}{2^3} = \\frac{1}{8} = 0{,}125$.

Un exposant négatif ne donne **pas** un nombre négatif : il donne un inverse.

## Puissances de 10

> $10^n = 1\\underbrace{0\\dots0}_{n \\text{ zéros}}$ et $10^{-n} = 0{,}\\underbrace{0\\dots0}_{n-1 \\text{ zéros}}1$ (le 1 est le $n$-ième chiffre après la virgule).

Exemples : $10^6 = 1\\,000\\,000$ ; $10^{-3} = 0{,}001$.

Multiplier par $10^n$ décale la virgule de $n$ rangs vers la droite ; multiplier par $10^{-n}$ la décale de $n$ rangs vers la gauche.

## Règles de calcul

| Règle | Exemple |
|---|---|
| $a^n \\times a^m = a^{n+m}$ | $10^5 \\times 10^{-2} = 10^3$ |
| $\\frac{a^n}{a^m} = a^{n-m}$ | $\\frac{2^7}{2^4} = 2^3$ |
| $(a^n)^m = a^{n \\times m}$ | $(10^3)^2 = 10^6$ |

Ces règles ne s'appliquent qu'à des produits et quotients de puissances d'un **même nombre**. Il n'existe **aucune règle** pour une somme : $10^2 + 10^3 = 100 + 1\\,000 = 1\\,100$, et non $10^5$.

## Écriture scientifique

> L'écriture scientifique d'un nombre positif est $a \\times 10^n$, où $1 \\leq a < 10$ et $n$ est un entier relatif.

- $345\\,000 = 3{,}45 \\times 10^5$ (grand nombre : exposant positif).
- $0{,}000\\,72 = 7{,}2 \\times 10^{-4}$ (nombre inférieur à 1 : exposant négatif).
- $58 \\times 10^6$ n'est pas une écriture scientifique : $58 \\times 10^6 = 5{,}8 \\times 10^7$.

L'exposant donne l'**ordre de grandeur** du nombre, ce qui permet de comparer rapidement et de contrôler un résultat.

Pour calculer : on regroupe les nombres décimaux d'un côté, les puissances de 10 de l'autre.

$$(3 \\times 10^4) \\times (2 \\times 10^{-7}) = 6 \\times 10^{-3} \\qquad \\frac{1{,}5 \\times 10^8}{3 \\times 10^5} = 0{,}5 \\times 10^3 = 5 \\times 10^2$$

## Préfixes à connaître

| Préfixe | giga (G) | méga (M) | kilo (k) | milli (m) | micro (µ) | nano (n) |
|---|---|---|---|---|---|---|
| Facteur | $10^9$ | $10^6$ | $10^3$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ |

## Pièges classiques

- Confondre $2^3 = 8$ avec $2 \\times 3 = 6$.
- Confondre $-2^4 = -16$ et $(-2)^4 = 16$.
- Laisser $0{,}5 \\times 10^3$ comme écriture scientifique : il faut $1 \\leq a < 10$.
- Oublier les priorités : dans $3 \\times 10^2$, la puissance se calcule **avant** la multiplication.
- Sur la calculatrice, utiliser la touche $\\times 10^x$ (ou EXP) et mettre des parenthèses autour du dénominateur.
`,
  cards: [
    { q: "Que vaut $a^0$ pour $a \\neq 0$ ?", a: "$a^0 = 1$." },
    { q: "Que signifie $a^{-n}$ (avec $a \\neq 0$) ?", a: "C'est l'inverse de $a^n$ : $a^{-n} = \\frac{1}{a^n}$. Exemple : $2^{-3} = \\frac{1}{8}$." },
    { q: "Règle : $a^n \\times a^m = $ ?", a: "$a^{n+m}$ : on **additionne** les exposants." },
    { q: "Règle : $\\frac{a^n}{a^m} = $ ?", a: "$a^{n-m}$ : on **soustrait** les exposants." },
    { q: "Règle : $(a^n)^m = $ ?", a: "$a^{n \\times m}$ : on **multiplie** les exposants." },
    { q: "Écris $10^{-4}$ sous forme décimale.", a: "$0{,}000\\,1$ : le 1 est le quatrième chiffre après la virgule." },
    { q: "Définition de l'écriture scientifique ?", a: "$a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif : un seul chiffre non nul avant la virgule." },
    { q: "Écriture scientifique de $0{,}000\\,56$ ?", a: "$5{,}6 \\times 10^{-4}$." },
    { q: "Écriture scientifique de $58 \\times 10^6$ ?", a: "$5{,}8 \\times 10^7$, car $58 = 5{,}8 \\times 10$." },
    { q: "Que valent les préfixes kilo, méga et giga ?", a: "kilo : $10^3$ ; méga : $10^6$ ; giga : $10^9$." },
    { q: "Que valent les préfixes milli, micro et nano ?", a: "milli : $10^{-3}$ ; micro : $10^{-6}$ ; nano : $10^{-9}$." },
    { q: "Différence entre $-3^2$ et $(-3)^2$ ?", a: "$-3^2 = -9$ (opposé du carré de 3) ; $(-3)^2 = 9$ (carré de $-3$)." },
    { q: "Existe-t-il une règle pour $10^2 + 10^3$ ?", a: "Non. Les règles concernent les produits et les quotients. Ici : $100 + 1\\,000 = 1\\,100$." },
    { q: "Quel est le signe de $(-2)^n$ ?", a: "Positif si $n$ est pair, négatif si $n$ est impair." }
  ],
  qcm: [
    { q: "$10^{-3}$ est égal à :", choices: ["$-1\\,000$", "$-30$", "$0{,}001$", "$0{,}000\\,1$"], answer: 2, explain: "$10^{-3} = \\frac{1}{10^3} = \\frac{1}{1\\,000} = 0{,}001$. Un exposant négatif ne rend pas le nombre négatif." },
    { q: "$2^3 \\times 2^4 =$", choices: ["$2^7$", "$2^{12}$", "$4^7$", "$4^{12}$"], answer: 0, explain: "Même nombre : on additionne les exposants, $2^{3+4} = 2^7$." },
    { q: "L'écriture scientifique de $0{,}000\\,56$ est :", choices: ["$56 \\times 10^{-5}$", "$0{,}56 \\times 10^{-3}$", "$5{,}6 \\times 10^{4}$", "$5{,}6 \\times 10^{-4}$"], answer: 3, explain: "Il faut un nombre entre 1 et 10 (10 exclu) : $5{,}6$. La virgule a été décalée de 4 rangs, et le nombre est inférieur à 1 : exposant $-4$." },
    { q: "$(10^3)^2 =$", choices: ["$10^5$", "$10^6$", "$10^9$", "$100^6$"], answer: 1, explain: "Puissance de puissance : on multiplie les exposants, $10^{3 \\times 2} = 10^6$." },
    { q: "$(-2)^4 =$", choices: ["$-16$", "$-8$", "$8$", "$16$"], answer: 3, explain: "$(-2) \\times (-2) \\times (-2) \\times (-2) = 16$ : quatre facteurs négatifs, le produit est positif." },
    { q: "$5^0 =$", choices: ["$1$", "$0$", "$5$", "Ce n'est pas défini"], answer: 0, explain: "Par convention, $a^0 = 1$ pour tout nombre $a$ non nul." },
    { q: "$(3 \\times 10^4) \\times (2 \\times 10^{-7}) =$", choices: ["$6 \\times 10^{-28}$", "$6 \\times 10^{11}$", "$6 \\times 10^{-3}$", "$5 \\times 10^{-3}$"], answer: 2, explain: "$3 \\times 2 = 6$ et $10^4 \\times 10^{-7} = 10^{4 + (-7)} = 10^{-3}$." },
    { q: "Un gigaoctet (Go) correspond à :", choices: ["$10^6$ octets", "$10^9$ octets", "$10^{12}$ octets", "$10^3$ octets"], answer: 1, explain: "Le préfixe giga signifie $10^9$ (un milliard). Méga : $10^6$ ; kilo : $10^3$." },
    { q: "$2^{-3} =$", choices: ["$\\frac{1}{8}$", "$-8$", "$-6$", "$0{,}002$"], answer: 0, explain: "$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$." },
    { q: "Un ordre de grandeur de $4\\,980 \\times 0{,}021$ est :", choices: ["$1$", "$10$", "$1\\,000$", "$100$"], answer: 3, explain: "$4\\,980 \\approx 5 \\times 10^3$ et $0{,}021 \\approx 2 \\times 10^{-2}$ : le produit vaut environ $10 \\times 10^1 = 100$." }
  ],
  exercises: [
    {
      title: "Écritures scientifiques et règles de calcul",
      level: 1,
      statement: `1. Donner l'écriture scientifique des nombres suivants : $A = 345\\,000$ ; $B = 0{,}000\\,72$ ; $C = 58 \\times 10^6$ ; $D = 0{,}04 \\times 10^{-3}$.
2. Écrire sous la forme d'une seule puissance, puis calculer : $E = \\frac{2^3 \\times 2^4}{2^5}$.`,
      solution: `**1.** $A = 3{,}45 \\times 10^5$.

$B = 7{,}2 \\times 10^{-4}$.

$C = 5{,}8 \\times 10^1 \\times 10^6 = 5{,}8 \\times 10^7$.

$D = 4 \\times 10^{-2} \\times 10^{-3} = 4 \\times 10^{-5}$.

**2.** $E = \\frac{2^{3+4}}{2^5} = \\frac{2^7}{2^5} = 2^{7-5} = 2^2 = 4$.`
    },
    {
      title: "La lumière du Soleil",
      level: 2,
      brevet: true,
      points: 6,
      statement: `La lumière se propage dans le vide à la vitesse d'environ $3 \\times 10^5$ km/s. La distance moyenne entre la Terre et le Soleil est d'environ $1{,}5 \\times 10^8$ km.

1. Combien de temps la lumière du Soleil met-elle pour nous parvenir ? Donner la réponse en secondes, puis en minutes et secondes.
2. Une **année-lumière** est la distance parcourue par la lumière en une année de 365 jours. Montrer qu'une année-lumière vaut environ $9{,}46 \\times 10^{12}$ km.
3. Proxima du Centaure, l'étoile la plus proche du Soleil, est située à environ 4,2 années-lumière. Exprimer cette distance en kilomètres, en écriture scientifique (arrondir le nombre décimal au centième).`,
      hints: ["Temps = distance ÷ vitesse.", "Combien y a-t-il de secondes dans une année de 365 jours ?"],
      solution: `**1.** $t = \\frac{d}{v} = \\frac{1{,}5 \\times 10^8}{3 \\times 10^5} = 0{,}5 \\times 10^{8-5} = 0{,}5 \\times 10^3 = 500$ s.

$500 = 8 \\times 60 + 20$ : la lumière met **500 s**, soit **8 min 20 s**.

**2.** Nombre de secondes dans une année : $365 \\times 24 \\times 3\\,600 = 31\\,536\\,000$ s.

Distance parcourue : $3 \\times 10^5 \\times 31\\,536\\,000 = 94\\,608\\,000 \\times 10^5 = 9{,}460\\,8 \\times 10^7 \\times 10^5 = 9{,}460\\,8 \\times 10^{12}$ km.

Une année-lumière vaut donc environ $9{,}46 \\times 10^{12}$ km.

**3.** $4{,}2 \\times 9{,}46 \\times 10^{12} = 39{,}732 \\times 10^{12} = 3{,}973\\,2 \\times 10^{13}$ km.

Proxima du Centaure est à environ $3{,}97 \\times 10^{13}$ km, soit près de 40 000 milliards de kilomètres.`
    },
    {
      title: "Une culture de bactéries",
      level: 2,
      brevet: true,
      points: 5,
      statement: `Dans des conditions favorables, une bactérie se divise en deux toutes les 20 minutes. À l'instant initial, on place **une seule** bactérie dans un milieu de culture.

1. Combien y a-t-il de bactéries au bout d'une heure ?
2. Justifier qu'au bout de 4 heures, il y a $2^{12}$ bactéries, puis calculer ce nombre.
3. On donne $2^{19} = 524\\,288$. Au bout de combien de temps le nombre de bactéries dépasse-t-il pour la première fois un million ? Donner la réponse en heures et minutes.`,
      hints: ["Combien de divisions en une heure ?", "Question 3 : calcule $2^{20}$ à partir de $2^{19}$."],
      solution: `**1.** Une heure correspond à $60 \\div 20 = 3$ divisions. Le nombre de bactéries est multiplié par 2 trois fois de suite : $2^3 = 8$ bactéries.

**2.** En 4 heures, il y a $4 \\times 3 = 12$ divisions. Le nombre de bactéries est multiplié 12 fois par 2 : il y en a $2^{12} = 4\\,096$.

**3.** Après 19 divisions : $2^{19} = 524\\,288$, ce qui est inférieur à $1\\,000\\,000$.

Après 20 divisions : $2^{20} = 2 \\times 524\\,288 = 1\\,048\\,576$, ce qui dépasse $1\\,000\\,000$.

Il faut donc 20 divisions, soit $20 \\times 20 = 400$ minutes. Or $400 = 6 \\times 60 + 40$ : le million est dépassé au bout de **6 h 40 min**.`
    },
    {
      title: "Objectif mention : plier une feuille trente fois",
      level: 3,
      statement: `Cet exercice se traite **sans calculatrice**.

1. Montrer que $2^{10} + 2^{10} = 2^{11}$.
2. Écrire $A = \\frac{9^4 \\times 27^2}{3^5}$ sous la forme d'une puissance de 3.
3. On sait que $2^{10} = 1\\,024$. En déduire que $2^{30} > 10^9$.
4. Une feuille de papier a une épaisseur de 0,1 mm. On imagine qu'on puisse la plier en deux 30 fois de suite. Montrer que l'épaisseur obtenue dépasserait 100 km.`,
      hints: ["Question 2 : $9 = 3^2$ et $27 = 3^3$.", "Question 3 : $2^{30} = (2^{10})^3$.", "Question 4 : chaque pliage double l'épaisseur."],
      solution: `**1.** $2^{10} + 2^{10} = 2 \\times 2^{10} = 2^1 \\times 2^{10} = 2^{11}$.

(On n'a pas « additionné les exposants » d'une somme : on a d'abord transformé la somme en produit.)

**2.** $9 = 3^2$ donc $9^4 = (3^2)^4 = 3^8$ ; $27 = 3^3$ donc $27^2 = (3^3)^2 = 3^6$.

$$A = \\frac{3^8 \\times 3^6}{3^5} = \\frac{3^{14}}{3^5} = 3^9$$

**3.** $2^{30} = (2^{10})^3 = 1\\,024^3$. Or $1\\,024 > 1\\,000 = 10^3$, donc :

$$2^{30} > (10^3)^3 = 10^9$$

**4.** Chaque pliage double l'épaisseur. Après 30 pliages, elle est multipliée par $2^{30}$ :

$$e = 2^{30} \\times 0{,}1 \\text{ mm} > 10^9 \\times 10^{-1} \\text{ mm} = 10^8 \\text{ mm}$$

Or $1 \\text{ km} = 10^3 \\text{ m} = 10^6 \\text{ mm}$, donc $10^8 \\text{ mm} = 10^2 \\text{ km} = 100$ km.

L'épaisseur dépasserait donc **100 km**. (En pratique, il est impossible de plier une feuille autant de fois : c'est ce qui rend la croissance des puissances si surprenante.)`
    }
  ]
});
