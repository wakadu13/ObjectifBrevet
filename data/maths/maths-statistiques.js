OB.add({
  id: "maths-statistiques",
  subject: "maths",
  theme: "Organisation et gestion de données, fonctions",
  title: "Statistiques",
  order: 10,
  weight: 3,
  summary: `
## L'essentiel

Les statistiques servent à **résumer** une série de données par quelques nombres et à **comparer** plusieurs séries. Au brevet, on demande presque chaque année de calculer une moyenne, une médiane ou une étendue, souvent à partir d'un tableau d'effectifs, d'un diagramme ou d'une feuille de **tableur**, puis d'**interpréter** le résultat.

## Vocabulaire

- **Effectif** d'une valeur : nombre de fois où elle apparaît. **Effectif total** : nombre total de données.
- **Fréquence** d'une valeur : $\\frac{\\text{effectif}}{\\text{effectif total}}$. Elle s'exprime par une fraction, un nombre décimal entre 0 et 1 ou un pourcentage. La somme des fréquences vaut 1 (soit 100 %).

## Moyenne

> **Moyenne** $= \\frac{\\text{somme des valeurs}}{\\text{effectif total}}$
>
> **Moyenne pondérée** $= \\frac{\\text{somme des produits (valeur} \\times \\text{effectif)}}{\\text{effectif total}}$

Exemple (notes et coefficients) : 10 coefficient 1 et 14 coefficient 3 donnent $\\frac{10 \\times 1 + 14 \\times 3}{1 + 3} = \\frac{52}{4} = 13$.

La moyenne est sensible aux valeurs extrêmes : une seule valeur très grande suffit à la tirer vers le haut.

## Médiane

> La **médiane** est une valeur qui partage la série, **rangée dans l'ordre croissant**, en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié lui sont supérieures ou égales.

Méthode, pour un effectif total $N$ :

- $N$ **impair** : la médiane est la valeur centrale, de rang $\\frac{N + 1}{2}$. Pour $3\\,; 7\\,; 8\\,; 12\\,; 20$ (5 valeurs), c'est la 3e : **8**.
- $N$ **pair** : on prend la moyenne des deux valeurs centrales, de rangs $\\frac{N}{2}$ et $\\frac{N}{2} + 1$. Pour $4\\,; 6\\,; 10\\,; 14$, c'est $\\frac{6 + 10}{2} = $ **8**.

Avec un tableau d'effectifs, on utilise les **effectifs cumulés croissants** pour repérer la valeur de rang cherché.

## Étendue

> **Étendue** $=$ plus grande valeur $-$ plus petite valeur.

Elle mesure la **dispersion** : plus elle est grande, plus les valeurs sont étalées.

## Diagrammes

- **Diagramme en bâtons** ou en barres : la hauteur est proportionnelle à l'effectif.
- **Diagramme circulaire** : l'angle de chaque secteur est proportionnel à l'effectif ; angle $=$ fréquence $\\times 360°$. Une fréquence de 25 % correspond à 90°.
- **Histogramme** : pour des données regroupées en classes ($[150\\,; 160[$, etc.).

## Tableur

| Formule | Rôle |
|---|---|
| =SOMME(B2:I2) | somme des cellules de B2 à I2 |
| =MOYENNE(B2:B11) | moyenne des cellules de B2 à B11 |
| =MEDIANE(B2:B11) | médiane |
| =MAX(B2:B11)-MIN(B2:B11) | étendue |

Les deux-points désignent une **plage** (de… à…) ; le point-virgule sépare des cellules isolées.

## Interpréter et comparer

- Médiane de 11 à un contrôle : « au moins la moitié des élèves ont obtenu 11 ou moins, et au moins la moitié 11 ou plus ».
- Deux séries de même moyenne peuvent être très différentes : on compare aussi leurs médianes et leurs étendues (régularité).

## Pièges classiques

- Chercher la médiane sans avoir **rangé** les valeurs.
- Confondre la médiane avec la moyenne, ou avec le milieu entre la plus petite et la plus grande valeur.
- Dans un tableau d'effectifs, diviser par le nombre de **valeurs différentes** au lieu de l'effectif total.
- Donner le **rang** de la médiane au lieu de sa **valeur**.
- Oublier l'unité et la phrase d'interprétation.
`,
  cards: [
    { q: "Comment calcule-t-on la moyenne d'une série ?", a: "On divise la somme de toutes les valeurs par l'effectif total." },
    { q: "Comment calcule-t-on une moyenne pondérée ?", a: "On additionne les produits valeur × effectif (ou coefficient), puis on divise par la somme des effectifs (ou des coefficients)." },
    { q: "Qu'est-ce que la médiane d'une série ?", a: "Une valeur qui partage la série ordonnée en deux groupes de même effectif : au moins la moitié des valeurs sont inférieures ou égales, au moins la moitié sont supérieures ou égales." },
    { q: "Quelle est la première chose à faire pour trouver une médiane ?", a: "**Ranger** les valeurs dans l'ordre croissant." },
    { q: "Médiane d'une série de $N$ valeurs, avec $N$ impair ?", a: "C'est la valeur centrale, de rang $\\frac{N+1}{2}$." },
    { q: "Médiane d'une série de $N$ valeurs, avec $N$ pair ?", a: "La moyenne des deux valeurs centrales, de rangs $\\frac{N}{2}$ et $\\frac{N}{2} + 1$." },
    { q: "Qu'est-ce que l'étendue d'une série ?", a: "La différence entre la plus grande et la plus petite valeur. Elle mesure la dispersion." },
    { q: "Comment calcule-t-on une fréquence ?", a: "$\\frac{\\text{effectif}}{\\text{effectif total}}$ ; on la donne en fraction, en décimal ou en pourcentage." },
    { q: "Dans un diagramme circulaire, comment calculer l'angle d'un secteur ?", a: "Angle $=$ fréquence $\\times 360°$ (l'angle est proportionnel à l'effectif)." },
    { q: "Quelle formule de tableur calcule la moyenne des cellules B2 à B11 ?", a: "=MOYENNE(B2:B11)" },
    { q: "Quelle formule de tableur calcule la somme des cellules B2 à I2 ?", a: "=SOMME(B2:I2)" },
    { q: "Entre la moyenne et la médiane, laquelle est la plus sensible aux valeurs extrêmes ?", a: "La **moyenne**. La médiane ne dépend que de l'ordre des valeurs, pas de la taille des plus grandes." },
    { q: "Comment interpréter « le salaire médian est de 1 800 € » ?", a: "Au moins la moitié des salariés gagnent 1 800 € ou moins, et au moins la moitié gagnent 1 800 € ou plus." },
    { q: "Que vaut la somme de toutes les fréquences d'une série ?", a: "1, c'est-à-dire 100 %." }
  ],
  qcm: [
    { q: "La moyenne de la série 8 ; 12 ; 13 est :", choices: ["$12$", "$33$", "$11$", "$5$"], answer: 2, explain: "$\\frac{8 + 12 + 13}{3} = \\frac{33}{3} = 11$. (12 est la médiane, 5 l'étendue.)" },
    { q: "La médiane de la série 3 ; 7 ; 8 ; 12 ; 20 est :", choices: ["$8$", "$10$", "$7$", "$17$"], answer: 0, explain: "La série est rangée et compte 5 valeurs : la médiane est la 3e, soit 8. (10 est la moyenne, 17 l'étendue.)" },
    { q: "La médiane de la série 4 ; 6 ; 10 ; 14 est :", choices: ["$6$", "$10$", "$8{,}5$", "$8$"], answer: 3, explain: "L'effectif est pair : on prend la moyenne des deux valeurs centrales, $\\frac{6 + 10}{2} = 8$. (8,5 est la moyenne de la série.)" },
    { q: "L'étendue de la série 5 ; 9 ; 2 ; 14 ; 7 est :", choices: ["$9$", "$12$", "$7$", "$14$"], answer: 1, explain: "Plus grande valeur moins plus petite valeur : $14 - 2 = 12$." },
    { q: "Emma a obtenu 10 (coefficient 1) et 14 (coefficient 3). Sa moyenne est :", choices: ["$12$", "$24$", "$6{,}5$", "$13$"], answer: 3, explain: "$\\frac{10 \\times 1 + 14 \\times 3}{1 + 3} = \\frac{52}{4} = 13$. La moyenne simple (12) ne tient pas compte des coefficients." },
    { q: "Dans une classe de 30 élèves, 12 viennent au collège à vélo. La fréquence correspondante est :", choices: ["40 %", "12 %", "2,5 %", "36 %"], answer: 0, explain: "$\\frac{12}{30} = 0{,}4 = 40$ %." },
    { q: "Quelle formule de tableur calcule la moyenne des dix cellules B2 à B11 ?", choices: ["=SOMME(B2:B11)", "=MOYENNE(B2;B11)", "=MOYENNE(B2:B11)", "=MEDIANE(B2:B11)"], answer: 2, explain: "Les deux-points désignent la plage de B2 à B11. Avec un point-virgule, le tableur ne ferait la moyenne que des deux cellules B2 et B11." },
    { q: "La médiane des notes d'un contrôle est 11. Cela signifie que :", choices: ["la moyenne de la classe est 11", "au moins la moitié des élèves ont 11 ou moins, et au moins la moitié ont 11 ou plus", "la note la plus fréquente est 11", "les notes vont de 0 à 22"], answer: 1, explain: "La médiane partage la série ordonnée en deux groupes de même effectif. Elle ne renseigne ni sur la moyenne ni sur la note la plus fréquente." },
    { q: "Dans une série de 15 valeurs toutes différentes, on remplace la plus grande par une valeur encore plus grande. Alors :", choices: ["la moyenne augmente et la médiane ne change pas", "la moyenne et la médiane augmentent", "seule la médiane augmente", "ni la moyenne ni la médiane ne changent"], answer: 0, explain: "La somme augmente, donc la moyenne aussi. La médiane est la 8e valeur de la série ordonnée : elle n'est pas modifiée." },
    { q: "Dans un diagramme circulaire, une catégorie de fréquence 25 % est représentée par un secteur d'angle :", choices: ["25°", "45°", "100°", "90°"], answer: 3, explain: "$0{,}25 \\times 360° = 90°$ : un quart de disque." }
  ],
  exercises: [
    {
      title: "Moyenne, médiane, étendue",
      level: 1,
      statement: `Voici les notes sur 20 obtenues par Inès en mathématiques ce trimestre :

12 ; 8 ; 15 ; 10 ; 8 ; 17 ; 14

1. Calculer la moyenne de ces notes.
2. Déterminer la médiane de cette série.
3. Calculer l'étendue de cette série.`,
      hints: ["Pour la médiane, commence par ranger les notes dans l'ordre croissant."],
      solution: `**1.** Somme : $12 + 8 + 15 + 10 + 8 + 17 + 14 = 84$. Il y a 7 notes.

Moyenne : $\\frac{84}{7} = 12$.

**2.** On range les notes dans l'ordre croissant : 8 ; 8 ; 10 ; **12** ; 14 ; 15 ; 17.

Il y a 7 valeurs (effectif impair) : la médiane est la 4e valeur, soit **12**.

**3.** Étendue : $17 - 8 = 9$.`
    },
    {
      title: "Le contrôle commun",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Un professeur a saisi dans un tableur les résultats d'un contrôle noté sur 20.

| | A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|---|
| **1** | Note | 6 | 8 | 10 | 11 | 12 | 14 | 15 | 17 | Total |
| **2** | Effectif | 2 | 3 | 4 | 5 | 4 | 3 | 2 | 2 | |

1. Quelle formule peut-on saisir dans la cellule J2 pour obtenir l'effectif total ? Calculer cet effectif.
2. Calculer la moyenne de la classe à ce contrôle.
3. Déterminer la médiane des notes. Interpréter ce résultat.
4. Calculer l'étendue de la série.
5. Quel pourcentage des élèves a obtenu une note supérieure ou égale à 12 ?
6. Un élève absent rattrape le contrôle et obtient 19. Calculer la nouvelle moyenne, arrondie au dixième. La médiane change-t-elle ?`,
      hints: ["Question 2 : c'est une moyenne pondérée par les effectifs.", "Question 3 : avec 25 notes, la médiane est la 13e. Utilise les effectifs cumulés."],
      solution: `**1.** Formule : =SOMME(B2:I2).

Effectif total : $2 + 3 + 4 + 5 + 4 + 3 + 2 + 2 = 25$ élèves.

**2.** Somme des notes :

$$6 \\times 2 + 8 \\times 3 + 10 \\times 4 + 11 \\times 5 + 12 \\times 4 + 14 \\times 3 + 15 \\times 2 + 17 \\times 2$$

$$= 12 + 24 + 40 + 55 + 48 + 42 + 30 + 34 = 285$$

Moyenne : $\\frac{285}{25} = 11{,}4$.

**3.** L'effectif total est 25 (impair) : la médiane est la valeur de rang $\\frac{25 + 1}{2} = 13$.

Effectifs cumulés croissants : 2 élèves ont 6 ; 5 ont au plus 8 ; 9 ont au plus 10 ; 14 ont au plus 11. La 13e note est donc **11**.

La médiane est 11 : au moins la moitié des élèves ont obtenu 11 ou moins, et au moins la moitié ont obtenu 11 ou plus.

**4.** Étendue : $17 - 6 = 11$ points.

**5.** Nombre d'élèves ayant au moins 12 : $4 + 3 + 2 + 2 = 11$.

$$\\frac{11}{25} = 0{,}44$$

**44 %** des élèves ont obtenu au moins 12.

**6.** Nouvelle somme : $285 + 19 = 304$ ; nouvel effectif : 26.

Nouvelle moyenne : $\\frac{304}{26} \\approx 11{,}7$.

Avec 26 notes (effectif pair), la médiane est la moyenne des 13e et 14e notes. D'après les effectifs cumulés, ces deux notes valent 11 (la note 19 se place en dernier et ne modifie pas le début du classement). La médiane reste **11** : elle ne change pas, alors que la moyenne a augmenté.`
    },
    {
      title: "Quel sauteur sélectionner ?",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Un entraîneur doit choisir entre deux sauteurs en longueur pour une compétition. Voici leurs cinq derniers sauts, en mètres.

| | Saut 1 | Saut 2 | Saut 3 | Saut 4 | Saut 5 |
|---|---|---|---|---|---|
| **Adam** | 7,10 | 7,45 | 6,90 | 7,60 | 7,20 |
| **Bilal** | 7,25 | 7,30 | 7,20 | 7,35 | 7,15 |

1. Calculer la longueur moyenne des sauts de chaque athlète. Peut-on les départager ainsi ?
2. Déterminer la médiane et l'étendue de chaque série.
3. L'entraîneur veut le sauteur le plus régulier. Lequel doit-il choisir ? Et s'il espère un saut à plus de 7,50 m ? Argumenter.
4. Quelle longueur Adam doit-il réussir à son sixième saut pour que sa moyenne sur six sauts soit de 7,30 m ?`,
      hints: ["Question 4 : quelle doit être la somme des six sauts ?"],
      solution: `**1.** Adam : $7{,}10 + 7{,}45 + 6{,}90 + 7{,}60 + 7{,}20 = 36{,}25$ ; moyenne $\\frac{36{,}25}{5} = 7{,}25$ m.

Bilal : $7{,}25 + 7{,}30 + 7{,}20 + 7{,}35 + 7{,}15 = 36{,}25$ ; moyenne $\\frac{36{,}25}{5} = 7{,}25$ m.

Les deux moyennes sont égales : la moyenne **ne permet pas** de les départager.

**2.** Séries rangées dans l'ordre croissant :

- Adam : 6,90 ; 7,10 ; **7,20** ; 7,45 ; 7,60. Médiane : 7,20 m. Étendue : $7{,}60 - 6{,}90 = 0{,}70$ m.
- Bilal : 7,15 ; 7,20 ; **7,25** ; 7,30 ; 7,35. Médiane : 7,25 m. Étendue : $7{,}35 - 7{,}15 = 0{,}20$ m.

**3.** L'étendue des sauts de Bilal (0,20 m) est bien plus faible que celle d'Adam (0,70 m) : **Bilal est le plus régulier**, et sa médiane est légèrement meilleure.

En revanche, seul Adam a déjà dépassé 7,50 m (7,60 m au saut 4), alors que le meilleur saut de Bilal est de 7,35 m. Si l'entraîneur vise un saut exceptionnel et accepte le risque d'un saut raté, il choisira **Adam**.

**4.** Pour une moyenne de 7,30 m sur six sauts, la somme doit être $6 \\times 7{,}30 = 43{,}80$ m.

La somme des cinq premiers sauts est 36,25 m. Le sixième saut doit donc mesurer :

$$43{,}80 - 36{,}25 = 7{,}55 \\text{ m}$$`
    },
    {
      title: "Objectif mention : moyenne ou médiane, que disent les salaires ?",
      level: 3,
      statement: `Une petite entreprise compte 9 personnes. Voici les salaires mensuels, en euros :

| Salaire (en €) | 1 500 | 1 800 | 2 200 | 7 100 |
|---|---|---|---|---|
| Effectif | 4 | 3 | 1 | 1 |

1. Calculer le salaire moyen, le salaire médian et l'étendue des salaires.
2. La directrice affirme : « Chez nous, le salaire moyen est de 2 300 €. » Un salarié répond : « La plupart d'entre nous gagnent bien moins que cela. » Qui a raison ? Quel indicateur décrit le mieux la situation d'un salarié « typique » ?
3. On envisage deux mesures : (a) augmenter chaque salaire de 100 € ; (b) augmenter chaque salaire de 5 %. Pour chacune, déterminer la nouvelle moyenne, la nouvelle médiane et la nouvelle étendue.
4. Démontrer que, dans une série de $n$ valeurs de moyenne $m$, si l'on ajoute un même nombre $k$ à chaque valeur, la moyenne devient $m + k$.`,
      hints: ["Question 3 (b) : augmenter de 5 %, c'est multiplier par 1,05. Que devient une somme dont tous les termes sont multipliés par 1,05 ?", "Question 4 : note $S$ la somme des valeurs, de sorte que $m = \\frac{S}{n}$."],
      solution: `**1.** *Moyenne :*

$$\\frac{1\\,500 \\times 4 + 1\\,800 \\times 3 + 2\\,200 \\times 1 + 7\\,100 \\times 1}{9} = \\frac{6\\,000 + 5\\,400 + 2\\,200 + 7\\,100}{9} = \\frac{20\\,700}{9} = 2\\,300$$

Le salaire moyen est de 2 300 €.

*Médiane :* il y a 9 salaires, la médiane est le 5e dans l'ordre croissant. Les quatre premiers valent 1 500 €, le cinquième vaut **1 800 €**.

*Étendue :* $7\\,100 - 1\\,500 = 5\\,600$ €.

**2.** Les deux affirmations sont **exactes** : la moyenne vaut bien 2 300 €, mais 8 salariés sur 9 gagnent moins que cette moyenne. Elle est tirée vers le haut par le seul salaire de 7 100 €.

La **médiane** (1 800 €) décrit mieux le salarié « typique » : au moins la moitié du personnel gagne 1 800 € ou moins. La moyenne seule donne ici une image trompeuse.

**3. (a) Hausse de 100 € pour tous.** Les salaires deviennent 1 600 ; 1 900 ; 2 300 ; 7 200.

- Moyenne : la somme augmente de $9 \\times 100 = 900$ €, donc la moyenne vaut $\\frac{21\\,600}{9} = 2\\,400$ € (elle augmente de 100 €).
- Médiane : le 5e salaire devient 1 900 €.
- Étendue : $7\\,200 - 1\\,600 = 5\\,600$ €, inchangée.

**(b) Hausse de 5 % pour tous.** Chaque salaire est multiplié par 1,05 : 1 575 ; 1 890 ; 2 310 ; 7 455.

- Moyenne : la somme est multipliée par 1,05, donc la moyenne aussi : $2\\,300 \\times 1{,}05 = 2\\,415$ €.
- Médiane : $1\\,800 \\times 1{,}05 = 1\\,890$ €.
- Étendue : $7\\,455 - 1\\,575 = 5\\,880$ € (elle est aussi multipliée par 1,05 : l'écart entre les salaires se creuse).

*Remarque :* la mesure (a) profite davantage aux petits salaires (100 € contre 75 € pour un salaire de 1 500 €), la mesure (b) au salaire le plus élevé (355 €).

**4.** Notons $x_1, x_2, \\dots, x_n$ les valeurs et $S = x_1 + x_2 + \\dots + x_n$ leur somme : $m = \\frac{S}{n}$.

Après ajout de $k$ à chaque valeur, la nouvelle somme est :

$$(x_1 + k) + (x_2 + k) + \\dots + (x_n + k) = S + n \\times k$$

car le nombre $k$ est ajouté $n$ fois. La nouvelle moyenne est donc :

$$\\frac{S + nk}{n} = \\frac{S}{n} + \\frac{nk}{n} = m + k$$`
    }
  ]
});
