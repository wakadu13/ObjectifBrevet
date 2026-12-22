OB.add({
  id: "maths-scratch",
  subject: "maths",
  theme: "Algorithmique et programmation",
  title: "Algorithmique et programmation avec Scratch",
  order: 19,
  weight: 3,
  summary: `
## L'essentiel

Un **algorithme** est une suite finie d'instructions qui permet de résoudre un problème. Un **programme** est sa traduction dans un langage, ici Scratch. Au brevet, on ne programme pas sur machine : il faut **lire, comprendre, exécuter à la main, compléter ou corriger** un script donné sur papier.

Dans ces fiches, les scripts sont écrits en texte : le décalage vers la droite montre les instructions placées **à l'intérieur** d'une boucle ou d'une condition.

## Les briques de base

| Notion | Blocs Scratch | Rôle |
|---|---|---|
| **Événement** | quand le drapeau vert est cliqué | déclenche le script |
| **Variable** | mettre $x$ à 5 ; ajouter 2 à $x$ | mémorise une valeur qui peut changer |
| **Entrée** | demander « … » et attendre ; réponse | récupère un nombre saisi par l'utilisateur |
| **Boucle** | répéter 10 fois ; répéter jusqu'à ce que … | recommence plusieurs fois les mêmes instructions |
| **Condition** | si … alors ; si … alors … sinon | exécute des instructions seulement si un test est vrai |
| **Bloc personnalisé** | définir Carré (côté) | regroupe des instructions sous un nom, pour les réutiliser |

> « mettre $x$ à 5 » **remplace** la valeur de $x$ par 5. « ajouter 2 à $x$ » **augmente** $x$ de 2.

## Se déplacer et tracer

La scène est un repère : l'abscisse $x$ va de $-240$ à $240$ et l'ordonnée $y$ de $-180$ à $180$. Le centre est le point $(0\\,;0)$.

> **s'orienter à 90** : vers la droite ; **à 0** : vers le haut ; **à 180** : vers le bas ; **à −90** : vers la gauche.

Le lutin trace quand le **stylo est en position d'écriture** ; on le **relève** pour se déplacer sans tracer.

Exemple, un carré de côté 50 :

- stylo en position d'écriture
- répéter 4 fois :
  - avancer de 50
  - tourner à droite de 90°

## Polygones réguliers

Pour tracer un polygone régulier, le lutin fait **un tour complet** sur lui-même, soit $360°$, en autant de virages que de côtés.

> Polygone régulier à $n$ côtés : répéter $n$ fois « avancer, puis tourner de $\\dfrac{360°}{n}$ ».

| Figure | Répétitions | Angle |
|---|---|---|
| Triangle équilatéral | 3 | $120°$ |
| Carré | 4 | $90°$ |
| Pentagone régulier | 5 | $72°$ |
| Hexagone régulier | 6 | $60°$ |

Attention : pour le triangle équilatéral, on tourne de $120°$ et non de $60°$. Le lutin tourne de l'angle **extérieur**, pas de l'angle du triangle.

## Méthode : exécuter un script à la main

On dresse un **tableau de suivi** : une colonne par variable, une ligne par étape (ou par tour de boucle).

Exemple : mettre $a$ à 2 ; répéter 3 fois : mettre $a$ à $3 \\times a - 1$.

| Étape | Valeur de $a$ |
|---|---|
| Départ | 2 |
| Tour 1 | $3 \\times 2 - 1 = 5$ |
| Tour 2 | $3 \\times 5 - 1 = 14$ |
| Tour 3 | $3 \\times 14 - 1 = 41$ |

## Scripts et calcul littéral

Beaucoup d'exercices cachent un **programme de calcul** : on demande un nombre, on effectue des opérations, on affiche le résultat. Pour prouver une propriété valable « quel que soit le nombre choisi », on appelle $x$ le nombre de départ et on exprime le résultat **en fonction de $x$**.

## Rédaction attendue au brevet

- Pour « quelle figure est tracée ? » : nommer la figure, donner ses dimensions, justifier par le nombre de répétitions et l'angle.
- Pour « que vaut la variable à la fin ? » : montrer les valeurs successives.
- Pour « modifier le script » : recopier uniquement la ou les lignes modifiées, en indiquant lesquelles.

## Pièges classiques

- Confondre « mettre à » et « ajouter à ».
- Oublier qu'une instruction placée **après** la boucle (non décalée) n'est exécutée qu'une seule fois.
- Dans une boucle, utiliser l'ancienne valeur d'une variable alors qu'elle vient d'être modifiée.
- Pour un test « si $x > 10$ », oublier que le cas $x = 10$ part dans le « sinon ».
- Oublier de relever le stylo entre deux figures.
`,
  cards: [
    { q: "Qu'est-ce qu'un algorithme ?", a: "Une suite finie d'instructions, exécutées dans l'ordre, qui permet de résoudre un problème." },
    { q: "Qu'est-ce qu'une variable ?", a: "Une « boîte » qui porte un nom et mémorise une valeur ; cette valeur peut changer pendant l'exécution du programme." },
    { q: "Quelle est la différence entre « mettre $x$ à 3 » et « ajouter 3 à $x$ » ?", a: "« mettre à » remplace la valeur de $x$ par 3 ; « ajouter à » augmente la valeur actuelle de 3." },
    { q: "À quoi sert une boucle « répéter $n$ fois » ?", a: "À exécuter $n$ fois de suite les instructions qu'elle contient, sans les recopier." },
    { q: "Quand s'arrête une boucle « répéter jusqu'à ce que (condition) » ?", a: "Dès que la condition devient vraie. On ne connaît pas forcément à l'avance le nombre de tours." },
    { q: "À quoi sert le bloc « si … alors … sinon » ?", a: "À exécuter un groupe d'instructions si le test est vrai, et un autre groupe s'il est faux." },
    { q: "À quoi sert un bloc personnalisé (« définir … ») ?", a: "À regrouper des instructions sous un nom pour les réutiliser plusieurs fois, éventuellement avec un paramètre (ex. : Carré (côté))." },
    { q: "Dans Scratch, que signifie « s'orienter à 90 » ? « à 0 » ?", a: "À 90 : le lutin regarde vers la droite. À 0 : vers le haut. (180 : vers le bas ; −90 : vers la gauche.)" },
    { q: "De quel angle tourner pour tracer un polygone régulier à $n$ côtés ?", a: "De $\\dfrac{360°}{n}$ à chaque sommet." },
    { q: "Quel angle pour tracer un triangle équilatéral ? un hexagone régulier ?", a: "Triangle équilatéral : $120°$. Hexagone régulier : $60°$." },
    { q: "Quelles sont les dimensions de la scène Scratch ?", a: "$x$ varie de $-240$ à $240$ et $y$ de $-180$ à $180$ ; le centre est $(0\\,;0)$." },
    { q: "Comment exécuter un script « à la main » sans se tromper ?", a: "Avec un tableau de suivi : une colonne par variable, une ligne par étape ou par tour de boucle." },
    { q: "Que contient « réponse » après le bloc « demander … et attendre » ?", a: "La valeur saisie au clavier par l'utilisateur." },
    { q: "Une boucle « répéter 3 fois » contient une boucle « répéter 5 fois ». Combien de fois les instructions de la boucle intérieure sont-elles exécutées ?", a: "$3 \\times 5 = 15$ fois." }
  ],
  qcm: [
    { q: "Stylo en position d'écriture, puis « répéter 3 fois : avancer de 100 ; tourner à droite de 120° ». Le lutin trace :", choices: ["un triangle rectangle", "un triangle équilatéral de côté 100", "un hexagone régulier", "trois segments qui ne se referment pas"], answer: 1, explain: "Trois côtés égaux et $3 \\times 120° = 360°$ : la figure se referme, c'est un triangle équilatéral." },
    { q: "« mettre $x$ à 3 ; répéter 4 fois : ajouter 5 à $x$ ». À la fin, $x$ vaut :", choices: ["8", "20", "23", "60"], answer: 2, explain: "$x$ prend successivement les valeurs 3, 8, 13, 18, 23 : $3 + 4 \\times 5 = 23$." },
    { q: "Pour tracer un hexagone régulier, on répète 6 fois « avancer de 40 ; tourner de … ». L'angle manquant est :", choices: ["$60°$", "$120°$", "$90°$", "$30°$"], answer: 0, explain: "$360° \\div 6 = 60°$." },
    { q: "« si réponse > 10 alors dire Grand, sinon dire Petit ». L'utilisateur saisit 10. Le lutin dit :", choices: ["Grand", "rien", "Grand puis Petit", "Petit"], answer: 3, explain: "$10 > 10$ est faux : on exécute la partie « sinon »." },
    { q: "Après « s'orienter à 0 ; avancer de 50 », le lutin, parti de $(0\\,;0)$, se trouve en :", choices: ["$(50\\,;0)$", "$(0\\,;50)$", "$(-50\\,;0)$", "$(0\\,;-50)$"], answer: 1, explain: "« S'orienter à 0 » : vers le haut. Seule l'ordonnée augmente." },
    { q: "« mettre $a$ à 4 ; mettre $b$ à $a \\times a$ ; mettre $a$ à $b - a$ ». À la fin, $a$ vaut :", choices: ["12", "16", "0", "4"], answer: 0, explain: "$b = 4 \\times 4 = 16$, puis $a = 16 - 4 = 12$." },
    { q: "« mettre $n$ à 1 ; répéter jusqu'à ce que $n > 20$ : mettre $n$ à $2 \\times n$ ». À la fin, $n$ vaut :", choices: ["16", "20", "32", "40"], answer: 2, explain: "$n$ vaut 1, 2, 4, 8, 16 (pas encore supérieur à 20), puis 32 : la boucle s'arrête." },
    { q: "« répéter 3 fois : [ répéter 4 fois : avancer de 10 ; tourner à droite de 90° ] puis avancer de 30 ». Combien de fois le bloc « avancer de 10 » est-il exécuté ?", choices: ["3", "4", "7", "12"], answer: 3, explain: "La boucle intérieure (4 tours) est exécutée 3 fois : $3 \\times 4 = 12$." },
    { q: "Stylo en position d'écriture, puis « répéter 2 fois : avancer de 80 ; tourner à droite de 90° ; avancer de 40 ; tourner à droite de 90° ». Le lutin trace :", choices: ["un carré de côté 80", "un rectangle de 80 sur 40", "un parallélogramme non rectangle", "un triangle"], answer: 1, explain: "Deux fois « longueur 80, angle droit, largeur 40, angle droit » : un rectangle de 80 sur 40." },
    { q: "« demander un nombre ; mettre $r$ à réponse $\\times$ 2 ; ajouter 3 à $r$ ; dire $r$ ». Si on saisit le nombre $x$, le lutin dit :", choices: ["$2x + 3$", "$2(x + 3)$", "$5x$", "$x + 5$"], answer: 0, explain: "On double d'abord ($2x$), puis on ajoute 3 : $2x + 3$." }
  ],
  exercises: [
    {
      title: "Suivre une variable",
      level: 1,
      statement: `On considère le script suivant :

- quand le drapeau vert est cliqué
- mettre $x$ à 5
- répéter 3 fois :
  - mettre $x$ à $2 \\times x - 1$
- dire $x$

1. Que dit le lutin à la fin du script ? Présenter les valeurs successives de $x$ dans un tableau.
2. On remplace « mettre $x$ à 5 » par « mettre $x$ à 1 ». Que dit alors le lutin ? Expliquer.`,
      solution: `**1.**

| Étape | Valeur de $x$ |
|---|---|
| Départ | 5 |
| Tour 1 | $2 \\times 5 - 1 = 9$ |
| Tour 2 | $2 \\times 9 - 1 = 17$ |
| Tour 3 | $2 \\times 17 - 1 = 33$ |

Le lutin dit **33**.

**2.** Avec $x = 1$ : $2 \\times 1 - 1 = 1$. La valeur de $x$ ne change pas, quel que soit le nombre de tours. Le lutin dit **1**.`
    },
    {
      title: "Une rangée de carrés",
      level: 2,
      brevet: true,
      points: 7,
      statement: `On donne un bloc personnalisé et un script principal. On rappelle que « s'orienter à 90 » signifie que le lutin regarde vers la droite.

**Bloc personnalisé** — définir Carré (longueur) :

- stylo en position d'écriture
- répéter 4 fois :
  - avancer de longueur
  - tourner à gauche de 90°
- relever le stylo

**Script principal** :

- quand le drapeau vert est cliqué
- aller à $x = -200$, $y = 0$
- s'orienter à 90
- mettre côté à 20
- répéter 4 fois :
  - Carré (côté)
  - avancer de côté + 10
  - ajouter 20 à côté

1. Expliquer pourquoi le bloc Carré trace bien un carré. Dans quelle direction regarde le lutin lorsque le bloc est terminé ?
2. Combien de carrés sont tracés ? Donner la longueur du côté de chacun.
3. Quel est l'écart entre deux carrés consécutifs ?
4. Quelles sont les coordonnées du lutin à la fin du script ? Quelle est alors la valeur de la variable côté ?
5. Quelle est la longueur totale du tracé ?
6. Quelles modifications faut-il apporter au bloc pour tracer des triangles équilatéraux à la place des carrés ?`,
      hints: ["Fais un tableau de suivi avec trois colonnes : numéro du tour, valeur de côté, abscisse du lutin au début du tour.", "Pendant le bloc Carré, le lutin revient à son point de départ."],
      solution: `**1.** Le lutin trace 4 segments de même longueur en tournant chaque fois de $90°$ : la figure a 4 côtés égaux et des angles droits, c'est un carré. Il a tourné en tout de $4 \\times 90° = 360°$ : il est revenu à son point de départ et regarde de nouveau **vers la droite**.

**2.** La boucle principale est exécutée 4 fois : **4 carrés**. La variable côté vaut 20 au premier tour et augmente de 20 à chaque tour : les côtés mesurent **20, 40, 60 et 80**.

**3.** Après avoir tracé un carré, le lutin (stylo relevé) avance de côté + 10 : il longe le côté du carré puis avance encore de 10. L'écart entre deux carrés est de **10**.

**4.**

| Tour | côté | Abscisse au début du tour | Déplacement après le carré |
|---|---|---|---|
| 1 | 20 | $-200$ | 30 |
| 2 | 40 | $-170$ | 50 |
| 3 | 60 | $-120$ | 70 |
| 4 | 80 | $-50$ | 90 |

À la fin : abscisse $-50 + 90 = 40$ ; l'ordonnée n'a pas changé. Le lutin est au point de coordonnées **$(40\\,;0)$**.

La variable côté a été augmentée une dernière fois à la fin du 4e tour : elle vaut **100**.

**5.** Seuls les carrés sont tracés (le stylo est relevé pendant les déplacements) :

$4 \\times 20 + 4 \\times 40 + 4 \\times 60 + 4 \\times 80 = 4 \\times 200 = 800$.

La longueur totale du tracé est **800**.

**6.** Dans le bloc, on remplace « répéter 4 fois » par « **répéter 3 fois** » et « tourner à gauche de 90° » par « **tourner à gauche de 120°** » ($360° \\div 3 = 120°$).`
    },
    {
      title: "Un programme de calcul",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On considère le script suivant :

- quand le drapeau vert est cliqué
- demander « Choisis un nombre » et attendre
- mettre $a$ à réponse
- mettre $b$ à $a \\times a$
- ajouter $6 \\times a$ à $b$
- ajouter 9 à $b$
- si $b > 100$ alors :
  - dire « Grand ! »
- sinon :
  - dire $b$

1. Vérifier que si l'on saisit 2, le lutin dit 25.
2. Que dit le lutin si l'on saisit $-3$ ?
3. On saisit un nombre $x$. Exprimer la valeur de $b$ avant le test en fonction de $x$, puis montrer que $b = (x + 3)^2$.
4. Quels nombres faut-il saisir pour que le lutin dise 49 ?
5. Quel est le plus petit nombre entier positif pour lequel le lutin dit « Grand ! » ?`,
      hints: ["Question 3 : développe $(x + 3)^2$ avec la double distributivité.", "Question 4 : deux nombres ont pour carré 49."],
      solution: `**1.** $a = 2$ ; $b = 2 \\times 2 = 4$ ; puis $b = 4 + 6 \\times 2 = 16$ ; puis $b = 16 + 9 = 25$. Comme $25 > 100$ est faux, le lutin dit **25**.

**2.** $a = -3$ ; $b = (-3) \\times (-3) = 9$ ; puis $b = 9 + 6 \\times (-3) = 9 - 18 = -9$ ; puis $b = -9 + 9 = 0$. Le lutin dit **0**.

**3.** $b = x \\times x + 6 \\times x + 9 = x^2 + 6x + 9$.

Or $(x + 3)^2 = (x + 3)(x + 3) = x^2 + 3x + 3x + 9 = x^2 + 6x + 9$.

Donc $b = (x + 3)^2$.

**4.** On résout $(x + 3)^2 = 49$. Deux nombres ont pour carré 49 : $7$ et $-7$.

- $x + 3 = 7$ donne $x = 4$ ;
- $x + 3 = -7$ donne $x = -10$.

Comme $49 > 100$ est faux, le lutin dit bien 49 : il faut saisir **4 ou −10**.

**5.** Le lutin dit « Grand ! » si $(x + 3)^2 > 100$. Pour $x$ positif, $x + 3$ est positif, donc il faut $x + 3 > 10$, soit $x > 7$.

Vérification : pour $x = 7$, $b = 10^2 = 100$, qui n'est pas strictement supérieur à 100 ; pour $x = 8$, $b = 11^2 = 121 > 100$.

Le plus petit entier positif est **8**.`
    },
    {
      title: "Le script à corriger",
      level: 2,
      statement: `Samia veut tracer un rectangle de longueur 120 et de largeur 50, puis faire dire son périmètre au lutin. Elle a écrit :

- quand le drapeau vert est cliqué
- stylo en position d'écriture
- mettre périmètre à 0
- répéter 4 fois :
  - avancer de 120
  - tourner à droite de 90°
  - avancer de 50
  - tourner à droite de 90°
  - ajouter 120 à périmètre
- dire périmètre

1. Le script trace-t-il bien un rectangle ? Combien de fois chaque côté est-il parcouru ?
2. Quelle valeur le lutin annonce-t-il ? Est-ce le périmètre du rectangle ?
3. Corriger le script pour qu'il trace le rectangle une seule fois et annonce le bon périmètre.`,
      solution: `**1.** À chaque tour de boucle, le lutin trace une longueur puis une largeur, en tournant deux fois de $90°$. Il faut **2 tours** pour refermer le rectangle. Avec 4 tours, le rectangle est bien tracé, mais le lutin en fait deux fois le tour : chaque côté est parcouru **2 fois**.

**2.** La variable périmètre part de 0 et augmente de 120 à chaque tour : $4 \\times 120 = 480$. Le lutin annonce **480**.

Le périmètre du rectangle est $2 \\times (120 + 50) = 340$ : la valeur annoncée est fausse.

**3.** Deux corrections :

- remplacer « répéter 4 fois » par « **répéter 2 fois** » ;
- remplacer « ajouter 120 à périmètre » par « **ajouter 170 à périmètre** » (une longueur et une largeur par tour : $120 + 50$).

On obtient alors $2 \\times 170 = 340$.`
    },
    {
      title: "Objectif mention : un algorithme très ancien",
      level: 3,
      statement: `**Partie A — Que calcule ce script ?**

- quand le drapeau vert est cliqué
- demander « Premier entier ? » et attendre, puis mettre $a$ à réponse
- demander « Second entier ? » et attendre, puis mettre $b$ à réponse
- répéter jusqu'à ce que $a = b$ :
  - si $a > b$ alors :
    - mettre $a$ à $a - b$
  - sinon :
    - mettre $b$ à $b - a$
- dire $a$

1. On saisit 84 puis 60. Dresser le tableau de suivi des variables $a$ et $b$. Que dit le lutin ? Combien de tours de boucle ont été effectués ?
2. Recommencer avec 35 et 12.
3. Montrer que si un entier $d$ divise à la fois $a$ et $b$ (avec $a > b$), alors il divise aussi $a - b$.
4. Conjecturer ce que calcule ce script, et utiliser le résultat de la question 1 pour rendre irréductible la fraction $\\dfrac{84}{60}$.

**Partie B — Du polygone au cercle**

On considère le bloc : définir Polygone ($n$) : stylo en position d'écriture ; répéter $n$ fois : avancer de $360 \\div n$ ; tourner à droite de $360 \\div n$ degrés.

5. Quelle figure trace Polygone (4) ? Polygone (6) ? Donner la longueur d'un côté dans chaque cas.
6. Montrer que le périmètre de la figure tracée est le même quel que soit $n$.
7. Pour $n = 360$, la figure ressemble à un cercle. Estimer son rayon, arrondi à l'unité.`,
      hints: ["Question 3 : écris $a = d \\times k$ et $b = d \\times k'$ avec $k$ et $k'$ entiers, puis factorise $a - b$.", "Question 7 : quel est le périmètre d'un cercle de rayon $r$ ?"],
      solution: `**Partie A**

**1.**

| Étape | $a$ | $b$ | Test $a > b$ |
|---|---|---|---|
| Départ | 84 | 60 | vrai : $a$ devient $84 - 60$ |
| Tour 1 | 24 | 60 | faux : $b$ devient $60 - 24$ |
| Tour 2 | 24 | 36 | faux : $b$ devient $36 - 24$ |
| Tour 3 | 24 | 12 | vrai : $a$ devient $24 - 12$ |
| Tour 4 | 12 | 12 | $a = b$ : la boucle s'arrête |

Le lutin dit **12**, après **4 tours** de boucle.

**2.** Les couples $(a\\,;b)$ successifs sont : $(35\\,;12)$, $(23\\,;12)$, $(11\\,;12)$, $(11\\,;1)$, puis $a$ diminue de 1 à chaque tour : $(10\\,;1)$, $(9\\,;1)$, …, $(1\\,;1)$. Le lutin dit **1**.

**3.** Si $d$ divise $a$ et $b$, il existe deux entiers $k$ et $k'$ tels que $a = d \\times k$ et $b = d \\times k'$. Alors :

$$a - b = d \\times k - d \\times k' = d \\times (k - k')$$

Comme $k - k'$ est un entier, $d$ divise $a - b$.

**4.** D'après la question 3, à chaque tour, les diviseurs communs à $a$ et $b$ restent des diviseurs communs aux deux nouveaux nombres (et inversement, car $a = (a - b) + b$). Quand les deux nombres sont égaux, leur plus grand diviseur commun est ce nombre lui-même.

On conjecture que le script calcule le **plus grand diviseur commun** (PGCD) des deux entiers saisis : 12 pour 84 et 60 ; 1 pour 35 et 12 (ces deux nombres n'ont aucun diviseur commun autre que 1). C'est l'algorithme des différences, connu depuis l'Antiquité.

$$\\dfrac{84}{60} = \\dfrac{12 \\times 7}{12 \\times 5} = \\dfrac{7}{5}$$

En divisant par le plus grand diviseur commun, on obtient directement la fraction irréductible.

**Partie B**

**5.** Polygone (4) : 4 côtés de longueur $360 \\div 4 = 90$ et des angles de $90°$ : un **carré de côté 90**.

Polygone (6) : 6 côtés de longueur $360 \\div 6 = 60$ et des virages de $60°$ : un **hexagone régulier de côté 60**.

**6.** La figure a $n$ côtés de longueur $\\dfrac{360}{n}$. Son périmètre est $n \\times \\dfrac{360}{n} = 360$, quel que soit $n$.

**7.** Pour $n = 360$, le lutin trace 360 côtés de longueur 1 en tournant de $1°$ à chaque fois : le polygone est presque un cercle de périmètre 360.

$2 \\pi r \\approx 360$ donne $r \\approx \\dfrac{360}{2\\pi} \\approx 57$.

Le rayon est d'environ **57**.`
    }
  ]
});
