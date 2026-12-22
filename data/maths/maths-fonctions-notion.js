OB.add({
  id: "maths-fonctions-notion",
  subject: "maths",
  theme: "Organisation et gestion de données, fonctions",
  title: "Notion de fonction",
  order: 8,
  weight: 3,
  summary: `
## L'essentiel

Une **fonction** est un procédé qui, à chaque nombre $x$, associe **un seul** nombre, noté $f(x)$. Elle traduit la dépendance entre deux grandeurs : la hauteur d'un ballon en fonction du temps, un prix en fonction d'une quantité… Au brevet, il faut savoir passer d'une représentation à l'autre : **formule**, **tableau de valeurs**, **graphique**, **tableur**.

## Vocabulaire et notations

> Si $f(3) = 8$ :
> - $8$ est **l'image** de $3$ par $f$ ;
> - $3$ est **un antécédent** de $8$ par $f$.

On écrit aussi $f : x \\mapsto 3x^2 - 5$, qui se lit « la fonction $f$ qui à $x$ associe $3x^2 - 5$ ».

Un nombre a **une seule image**, mais un nombre peut avoir **plusieurs antécédents, un seul, ou aucun**. Par la fonction carré, 9 a deux antécédents ($3$ et $-3$) et $-1$ n'en a aucun.

## Avec une formule

- **Calculer une image** : on remplace $x$ par le nombre, avec des parenthèses s'il est négatif. Pour $f(x) = 3x^2 - 5$ : $f(-1) = 3 \\times (-1)^2 - 5 = -2$.
- **Chercher les antécédents** d'un nombre $k$ : on résout l'**équation** $f(x) = k$. Antécédents de 22 : $3x^2 - 5 = 22$, soit $x^2 = 9$, donc $x = 3$ ou $x = -3$.

## Avec un tableau de valeurs

| $x$ | $-1$ | $0$ | $2$ | $3$ |
|---|---|---|---|---|
| $f(x)$ | $2$ | $-1$ | $2$ | $5$ |

La première ligne contient les nombres de départ, la seconde leurs images. Ici, l'image de 0 est $-1$ ; les antécédents de 2 **visibles dans le tableau** sont $-1$ et $2$. Un tableau ne dit rien des valeurs qui n'y figurent pas.

## Avec un graphique

> La **courbe représentative** de $f$ est l'ensemble des points de coordonnées $(x\\,; f(x))$. Les nombres de départ se lisent sur l'axe des **abscisses** (horizontal), les images sur l'axe des **ordonnées** (vertical).

- **Image de 2** : on part de 2 sur l'axe des abscisses, on rejoint la courbe verticalement, puis on lit l'ordonnée du point atteint.
- **Antécédents de 4** : on part de 4 sur l'axe des ordonnées, on trace l'horizontale, et on lit les abscisses de **tous** les points d'intersection avec la courbe.

Dire que la courbe passe par le point $A(-2\\,; 5)$ signifie que $f(-2) = 5$.

Une lecture graphique donne des valeurs **approchées** : on écrit « graphiquement, on lit… » et on laisse des pointillés de lecture sur la figure. Seul un calcul donne une valeur exacte.

## Avec un tableur

Si la cellule B1 contient une valeur de $x$, on saisit en B2 une formule commençant par le signe $=$, par exemple =3*B1^2-5 (ou =3*B1*B1-5), puis on l'étire vers la droite : le tableur adapte automatiquement B1 en C1, D1, etc.

## Rédaction attendue au brevet

- « L'image de 3 par $f$ est 8 » ou « $f(3) = 8$ ».
- « Les antécédents de 15 par $h$ sont 1 et 3 » : on les cite tous.
- Dans un problème concret, on **interprète** : « au bout de 2 secondes, le ballon est à 20 m de hauteur ».

## Pièges classiques

- Confondre image et antécédent : dans $f(3) = 8$, le nombre entre parenthèses est l'antécédent.
- Lire une image sur le mauvais axe.
- N'indiquer qu'un seul antécédent quand la courbe est coupée plusieurs fois.
- Écrire $-3^2$ au lieu de $(-3)^2$ en calculant une image.
- Oublier le signe $=$ ou écrire $x$ dans une formule de tableur.
`,
  cards: [
    { q: "Qu'est-ce qu'une fonction ?", a: "Un procédé qui, à chaque nombre $x$, associe **un unique** nombre noté $f(x)$." },
    { q: "Dans $f(3) = 8$, qui est l'image et qui est l'antécédent ?", a: "8 est l'**image** de 3 ; 3 est **un antécédent** de 8." },
    { q: "Combien d'images un nombre peut-il avoir par une fonction ?", a: "Une seule." },
    { q: "Combien d'antécédents un nombre peut-il avoir ?", a: "Aucun, un seul ou plusieurs." },
    { q: "Comment calculer l'image d'un nombre avec une formule ?", a: "On remplace $x$ par ce nombre (entre parenthèses s'il est négatif) et on calcule." },
    { q: "Comment trouver par le calcul les antécédents d'un nombre $k$ ?", a: "On résout l'équation $f(x) = k$." },
    { q: "Sur un graphique, sur quel axe lit-on les images ?", a: "Sur l'axe des **ordonnées** (vertical). Les antécédents se lisent sur l'axe des abscisses." },
    { q: "Comment lire graphiquement l'image de 2 ?", a: "On part de 2 sur l'axe des abscisses, on rejoint la courbe verticalement, on lit l'ordonnée du point." },
    { q: "Comment lire graphiquement les antécédents de 4 ?", a: "On trace l'horizontale d'ordonnée 4 et on lit les abscisses de **tous** les points où elle coupe la courbe." },
    { q: "Que signifie « la courbe de $f$ passe par le point $A(-2\\,; 5)$ » ?", a: "$f(-2) = 5$ : l'image de $-2$ est 5." },
    { q: "Comment se lit $f : x \\mapsto 2x + 1$ ?", a: "« La fonction $f$ qui, à $x$, associe $2x + 1$ ». On écrit aussi $f(x) = 2x + 1$." },
    { q: "Quelle formule saisir dans un tableur pour calculer $3x^2 - 5$ quand $x$ est en B1 ?", a: "=3*B1^2-5 (elle commence par le signe égal et utilise le nom de la cellule, pas $x$)." },
    { q: "Une lecture graphique donne-t-elle une valeur exacte ?", a: "Non, en général une valeur **approchée**. Pour une valeur exacte, on calcule avec la formule." }
  ],
  qcm: [
    { q: "On donne $f(x) = 2x - 3$. L'image de 4 par $f$ est :", choices: ["$3{,}5$", "$11$", "$5$", "$-5$"], answer: 2, explain: "$f(4) = 2 \\times 4 - 3 = 5$. (3,5 est l'antécédent de 4, pas son image.)" },
    { q: "On donne $f(x) = 2x - 3$. L'antécédent de 7 par $f$ est :", choices: ["$5$", "$11$", "$2$", "$-5$"], answer: 0, explain: "On résout $2x - 3 = 7$ : $2x = 10$, donc $x = 5$. (11 est l'image de 7.)" },
    { q: "L'égalité $f(3) = 8$ signifie que :", choices: ["3 est l'image de 8", "8 est un antécédent de 3", "l'image de 8 est 3", "8 est l'image de 3"], answer: 3, explain: "Le nombre entre parenthèses est le nombre de départ (antécédent) ; le résultat est son image." },
    { q: "La courbe d'une fonction $f$ passe par le point de coordonnées $(-2\\,; 5)$. Alors :", choices: ["$f(5) = -2$", "$f(-2) = 5$", "5 est un antécédent de $-2$", "$-2$ est l'image de 5"], answer: 1, explain: "L'abscisse est le nombre de départ, l'ordonnée est son image : $f(-2) = 5$." },
    { q: "Par une fonction, un nombre peut avoir :", choices: ["plusieurs images", "autant d'images que d'antécédents", "aucune ou plusieurs images", "une seule image"], answer: 3, explain: "C'est la définition d'une fonction : à chaque nombre est associé un unique nombre." },
    { q: "Les antécédents de 9 par la fonction $g : x \\mapsto x^2$ sont :", choices: ["$3$ et $-3$", "$3$ seulement", "$81$", "$4{,}5$"], answer: 0, explain: "On résout $x^2 = 9$ : $x = 3$ ou $x = -3$. (81 est l'image de 9.)" },
    { q: "Dans un tableur, la cellule A2 contient un nombre $x$. Quelle formule calcule $3x^2 + 1$ ?", choices: ["=3x^2+1", "3*A2^2+1", "=3*A2^2+1", "=3*A2*2+1"], answer: 2, explain: "Une formule commence par le signe = et désigne le nombre par sa cellule. A2*2 calculerait le double, pas le carré." },
    { q: "On donne $h(x) = -x^2 + 4$. Alors $h(-3)$ vaut :", choices: ["$13$", "$-5$", "$5$", "$-2$"], answer: 1, explain: "$h(-3) = -(-3)^2 + 4 = -9 + 4 = -5$. Le carré de $-3$ vaut 9, puis on prend l'opposé." },
    { q: "Pour lire graphiquement l'image de 2 par une fonction, on part :", choices: ["de 2 sur l'axe des abscisses, on rejoint la courbe et on lit l'ordonnée", "de 2 sur l'axe des ordonnées, on rejoint la courbe et on lit l'abscisse", "du point où la courbe coupe l'axe des abscisses", "du point où la courbe coupe l'axe des ordonnées"], answer: 0, explain: "Le nombre de départ se place sur l'axe des abscisses ; son image se lit sur l'axe des ordonnées." },
    { q: "Voici un tableau de valeurs d'une fonction $f$ : pour $x = -1$, $0$, $2$ et $3$, on a respectivement $f(x) = 2$, $-1$, $2$ et $5$. D'après ce tableau, les antécédents de 2 sont :", choices: ["$5$", "$-1$ seulement", "$2$ seulement", "$-1$ et $2$"], answer: 3, explain: "On cherche 2 dans la ligne des images : il apparaît pour $x = -1$ et pour $x = 2$." }
  ],
  exercises: [
    {
      title: "Images et antécédents par le calcul",
      level: 1,
      statement: `On considère la fonction $f$ définie par $f(x) = 3x^2 - 5$.

1. Calculer l'image de 2, puis l'image de $-1$.
2. Le nombre 1 est-il un antécédent de $-2$ ?
3. Déterminer tous les antécédents de 22.`,
      solution: `**1.** $f(2) = 3 \\times 2^2 - 5 = 12 - 5 = 7$. L'image de 2 est 7.

$f(-1) = 3 \\times (-1)^2 - 5 = 3 - 5 = -2$. L'image de $-1$ est $-2$.

**2.** $f(1) = 3 \\times 1^2 - 5 = -2$. Oui, 1 est un antécédent de $-2$ (tout comme $-1$).

**3.** On résout $f(x) = 22$ :

$$3x^2 - 5 = 22 \\qquad 3x^2 = 27 \\qquad x^2 = 9$$

Donc $x = 3$ ou $x = -3$. Les antécédents de 22 sont **3 et $-3$**.`
    },
    {
      title: "La trajectoire du ballon",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On lance un ballon verticalement vers le haut. On note $h(t)$ sa hauteur, en mètres, $t$ secondes après le lancer. La courbe représentant la fonction $h$ pour $t$ compris entre 0 et 4 passe par les points suivants, et son point le plus haut est le point de coordonnées $(2\\,; 20)$.

| $t$ (en s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $h(t)$ (en m) | 0 | 15 | 20 | 15 | 0 |

**Partie A — Lectures**

**1.** Quelle est l'image de 1 par la fonction $h$ ? Interpréter ce résultat.

**2.** Quels sont les antécédents de 15 par $h$ ?

**3.** Quelle est la hauteur maximale atteinte par le ballon ? À quel instant ?

**Partie B — Calculs**

On admet que $h(t) = -5t^2 + 20t$.

**4.** Calculer la hauteur du ballon au bout de 0,5 s.

**5.** Montrer que $h(t) = 5t(4 - t)$.

**6.** Retrouver par le calcul les instants où le ballon est au niveau du sol.`,
      hints: ["Question 5 : développe $5t(4 - t)$.", "Question 6 : « au niveau du sol » signifie $h(t) = 0$. Utilise la forme factorisée."],
      solution: `**Partie A**

**1.** L'image de 1 est 15 : $h(1) = 15$. Une seconde après le lancer, le ballon est à 15 m de hauteur.

**2.** Les antécédents de 15 sont **1 et 3** : le ballon est à 15 m de hauteur à 1 s (en montant) et à 3 s (en redescendant).

**3.** Le point le plus haut de la courbe est $(2\\,; 20)$ : la hauteur maximale est de **20 m**, atteinte au bout de **2 s**.

**Partie B**

**4.** $h(0{,}5) = -5 \\times 0{,}5^2 + 20 \\times 0{,}5 = -5 \\times 0{,}25 + 10 = -1{,}25 + 10 = 8{,}75$.

Au bout de 0,5 s, le ballon est à 8,75 m de hauteur.

**5.** On développe : $5t(4 - t) = 5t \\times 4 - 5t \\times t = 20t - 5t^2 = -5t^2 + 20t = h(t)$.

**6.** Le ballon est au sol lorsque $h(t) = 0$, c'est-à-dire $5t(4 - t) = 0$.

Un produit est nul si et seulement si l'un de ses facteurs est nul : $5t = 0$ ou $4 - t = 0$, soit $t = 0$ ou $t = 4$.

Le ballon est au sol à l'instant du lancer ($t = 0$) et lorsqu'il retombe, **4 s** plus tard, ce qui confirme les valeurs du tableau.`
    },
    {
      title: "Une fonction dans un tableur",
      level: 2,
      brevet: true,
      points: 5,
      statement: `On a utilisé un tableur pour calculer des images par une fonction $f$.

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| **1** | $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| **2** | $f(x)$ | $12$ | $3$ | $-2$ | $-3$ | $0$ | $7$ |

1. Quelle est l'image de $-1$ par $f$ ?
2. Donner un antécédent de 0 par $f$.
3. La fonction $f$ est définie par $f(x) = 2x^2 - 3x - 2$. Quelle formule a-t-on saisie dans la cellule B2 avant de l'étirer jusqu'à la cellule G2 ?
4. Vérifier par un calcul la valeur affichée dans la cellule B2.
5. Montrer que $f(x) = (2x + 1)(x - 2)$, puis déterminer **tous** les antécédents de 0 par $f$.`,
      hints: ["Une formule de tableur commence par = et fait référence à la cellule B1.", "Question 5 : développe le produit, puis résous une équation produit nul."],
      solution: `**1.** Dans la colonne C : l'image de $-1$ est **3**.

**2.** Dans la colonne F : $f(2) = 0$, donc **2** est un antécédent de 0.

**3.** Formule saisie en B2 : =2*B1^2-3*B1-2 (ou =2*B1*B1-3*B1-2).

**4.** $f(-2) = 2 \\times (-2)^2 - 3 \\times (-2) - 2 = 2 \\times 4 + 6 - 2 = 12$. On retrouve bien la valeur 12 de la cellule B2.

**5.** On développe :

$$(2x + 1)(x - 2) = 2x^2 - 4x + x - 2 = 2x^2 - 3x - 2 = f(x)$$

Les antécédents de 0 sont les solutions de $(2x + 1)(x - 2) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul :

$2x + 1 = 0$ ou $x - 2 = 0$, soit $x = -\\frac{1}{2}$ ou $x = 2$.

Les antécédents de 0 sont **$-0{,}5$ et 2**. Le tableau ne montrait que l'un des deux : $-0{,}5$ ne figure pas dans la ligne 1.`
    },
    {
      title: "Objectif mention : l'enclos de plus grande aire",
      level: 3,
      statement: `Un éleveur dispose de 20 m de grillage pour construire un enclos rectangulaire adossé à un mur : le grillage forme trois côtés, le mur forme le quatrième. On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur.

1. Exprimer en fonction de $x$ la longueur du côté parallèle au mur. Entre quelles valeurs $x$ peut-il varier ?
2. Montrer que l'aire de l'enclos, en m², est $A(x) = 20x - 2x^2$.
3. Compléter un tableau de valeurs de $A(x)$ pour $x$ entier de 1 à 9. Quelle conjecture peut-on faire sur l'aire maximale ?
4. Développer $2(x - 5)^2$, puis en déduire que $A(x) = 50 - 2(x - 5)^2$.
5. Démontrer la conjecture de la question 3 et donner les dimensions de l'enclos d'aire maximale.`,
      hints: ["Les trois côtés grillagés mesurent $x$, $x$ et le côté parallèle au mur : leur somme vaut 20.", "Question 5 : quel est le signe d'un carré ? Que retire-t-on à 50 ?"],
      solution: `**1.** Les trois côtés grillagés ont pour longueur totale 20 m : le côté parallèle au mur mesure $20 - 2x$.

Les longueurs doivent être positives : $x > 0$ et $20 - 2x > 0$, soit $x < 10$. Donc $x$ varie **entre 0 et 10** (exclus).

**2.** $A(x) = x \\times (20 - 2x) = 20x - 2x^2$.

**3.**

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| $A(x)$ | 18 | 32 | 42 | 48 | 50 | 48 | 42 | 32 | 18 |

*Conjecture :* l'aire maximale est 50 m², obtenue pour $x = 5$. (Le tableau ne le prouve pas : il ne dit rien des valeurs non entières, comme $x = 4{,}9$ ou $x = 5{,}2$.)

**4.** $(x - 5)^2 = (x - 5)(x - 5) = x^2 - 10x + 25$, donc $2(x - 5)^2 = 2x^2 - 20x + 50$.

$$50 - 2(x - 5)^2 = 50 - 2x^2 + 20x - 50 = 20x - 2x^2 = A(x)$$

**5.** Un carré est toujours positif ou nul : $(x - 5)^2 \\geq 0$, donc $2(x - 5)^2 \\geq 0$.

$A(x)$ s'obtient en retirant à 50 un nombre positif ou nul : pour tout $x$, $A(x) \\leq 50$.

De plus, $A(x) = 50$ uniquement lorsque $(x - 5)^2 = 0$, c'est-à-dire pour $x = 5$.

L'aire maximale est donc bien **50 m²**, pour $x = 5$ : l'enclos mesure **5 m** perpendiculairement au mur et $20 - 2 \\times 5 = $ **10 m** le long du mur.`
    }
  ]
});
