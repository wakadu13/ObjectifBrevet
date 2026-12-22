OB.add({
  id: "maths-fonctions-lineaires-affines",
  subject: "maths",
  theme: "Organisation et gestion de données, fonctions",
  title: "Fonctions linéaires et affines",
  order: 9,
  weight: 3,
  summary: `
## L'essentiel

Les fonctions affines sont celles dont la représentation graphique est une **droite**. Elles modélisent les situations à « tarif fixe + prix à l'unité », et les fonctions linéaires modélisent la **proportionnalité**. L'exercice de **comparaison de tarifs** est un grand classique du brevet.

## Définitions

> Une fonction **affine** est une fonction de la forme $f(x) = ax + b$, où $a$ et $b$ sont deux nombres fixés.
> - Si $b = 0$ : $f(x) = ax$, la fonction est **linéaire** (situation de proportionnalité, de coefficient $a$).
> - Si $a = 0$ : $f(x) = b$, la fonction est **constante**.

Une fonction linéaire est donc un cas particulier de fonction affine.

Exemple : un abonnement à 40 € plus 7 € par séance coûte $g(x) = 7x + 40$ pour $x$ séances (fonction affine, non linéaire) ; un tarif de 12 € la séance coûte $f(x) = 12x$ (fonction linéaire).

## Représentation graphique

> - La représentation graphique d'une fonction **affine** est une **droite**.
> - Celle d'une fonction **linéaire** est une droite passant par l'**origine** du repère.
> - Celle d'une fonction **constante** est une droite parallèle à l'axe des abscisses.

Dans $f(x) = ax + b$ :

- $b$ est l'**ordonnée à l'origine** : $f(0) = b$, la droite coupe l'axe des ordonnées au point $(0\\,; b)$ ;
- $a$ est le **coefficient directeur** : quand $x$ augmente de 1, $f(x)$ varie de $a$. Si $a > 0$ la droite « monte », si $a < 0$ elle « descend », si $a = 0$ elle est horizontale.

**Tracer la droite** : deux points suffisent. On calcule deux images, par exemple $f(0)$ et $f(2)$, on place les points et on trace à la règle. Un troisième point sert de contrôle.

## Déterminer une fonction affine

> Si la droite passe par $A(x_A\\,; y_A)$ et $B(x_B\\,; y_B)$ avec $x_A \\neq x_B$, alors $a = \\frac{y_B - y_A}{x_B - x_A}$.

Exemple : la droite passe par $(0\\,; 1)$ et $(2\\,; 7)$. Alors $a = \\frac{7 - 1}{2 - 0} = 3$ et $b = f(0) = 1$, donc $f(x) = 3x + 1$.

Si l'ordonnée à l'origine n'est pas donnée, on trouve $b$ en écrivant qu'un point connu vérifie la formule : avec $a = 3$ et $f(2) = 7$, on a $3 \\times 2 + b = 7$, donc $b = 1$.

Pour une fonction **linéaire**, une seule image suffit : si $g(5) = 12$, alors $a = \\frac{12}{5} = 2{,}4$.

## Lien avec les pourcentages

Augmenter de 8 % revient à appliquer la fonction linéaire $x \\mapsto 1{,}08x$ ; diminuer de 15 %, la fonction $x \\mapsto 0{,}85x$.

## Comparer deux tarifs

- **Par le calcul** : on résout l'équation $f(x) = g(x)$ pour trouver la valeur de $x$ où les tarifs sont égaux, puis on compare avant et après.
- **Graphiquement** : cette valeur est l'**abscisse du point d'intersection** des deux droites ; le tarif le plus avantageux est celui dont la droite est **en dessous**.

Exemple : $12x = 7x + 40$ donne $5x = 40$, soit $x = 8$. Pour moins de 8 séances, le tarif à 12 € est le moins cher ; au-delà, c'est l'abonnement.

## Pièges classiques

- Confondre $a$ et $b$ : dans $f(x) = 5 - 2x$, le coefficient directeur est $-2$ et l'ordonnée à l'origine est 5.
- Croire qu'une situation affine est proportionnelle : avec $g(x) = 7x + 40$, doubler le nombre de séances ne double pas le prix.
- Calculer $a$ en inversant les différences : les **ordonnées** sont au numérateur.
- Répondre à une comparaison de tarifs sans phrase de conclusion ni prise en compte du contexte (un nombre de séances est un entier).
`,
  cards: [
    { q: "Quelle est la forme d'une fonction affine ?", a: "$f(x) = ax + b$, où $a$ et $b$ sont deux nombres fixés." },
    { q: "Quelle est la forme d'une fonction linéaire ?", a: "$f(x) = ax$. C'est une fonction affine avec $b = 0$ ; elle traduit une situation de proportionnalité." },
    { q: "Quelle est la représentation graphique d'une fonction affine ?", a: "Une **droite**." },
    { q: "Quelle est la représentation graphique d'une fonction linéaire ?", a: "Une droite passant par l'**origine** du repère." },
    { q: "Dans $f(x) = ax + b$, comment s'appelle $a$ et que représente-t-il ?", a: "Le **coefficient directeur** : quand $x$ augmente de 1, $f(x)$ varie de $a$." },
    { q: "Dans $f(x) = ax + b$, comment s'appelle $b$ et que représente-t-il ?", a: "L'**ordonnée à l'origine** : $b = f(0)$, la droite coupe l'axe des ordonnées en $(0\\,; b)$." },
    { q: "Comment calculer le coefficient directeur d'une droite passant par $A$ et $B$ ?", a: "$a = \\frac{y_B - y_A}{x_B - x_A}$ (différence des ordonnées sur différence des abscisses)." },
    { q: "Que dire de la droite si $a > 0$ ? si $a < 0$ ? si $a = 0$ ?", a: "$a > 0$ : elle monte ; $a < 0$ : elle descend ; $a = 0$ : elle est horizontale (fonction constante)." },
    { q: "Combien de points faut-il pour tracer la droite d'une fonction affine ?", a: "Deux points suffisent (un troisième permet de vérifier)." },
    { q: "Quelle fonction traduit une augmentation de 8 % ?", a: "La fonction linéaire $x \\mapsto 1{,}08x$." },
    { q: "Quelle fonction traduit une baisse de 15 % ?", a: "La fonction linéaire $x \\mapsto 0{,}85x$." },
    { q: "Comment trouver par le calcul la valeur pour laquelle deux tarifs $f$ et $g$ sont égaux ?", a: "On résout l'équation $f(x) = g(x)$." },
    { q: "Comment lire graphiquement la valeur pour laquelle deux tarifs sont égaux ?", a: "C'est l'**abscisse du point d'intersection** des deux droites." },
    { q: "Un tarif « 40 € d'abonnement puis 7 € par séance » est-il proportionnel au nombre de séances ?", a: "Non : $g(x) = 7x + 40$ est affine mais pas linéaire (sa droite ne passe pas par l'origine)." }
  ],
  qcm: [
    { q: "Laquelle de ces fonctions est linéaire ?", choices: ["$x \\mapsto 3x + 1$", "$x \\mapsto x^2$", "$x \\mapsto -4x$", "$x \\mapsto 5$"], answer: 2, explain: "Une fonction linéaire est de la forme $x \\mapsto ax$ : ici $a = -4$." },
    { q: "L'ordonnée à l'origine de la fonction $f : x \\mapsto 3x - 2$ est :", choices: ["$-2$", "$3$", "$2$", "$\\frac{2}{3}$"], answer: 0, explain: "$f(0) = -2$ : c'est le nombre $b$ dans $ax + b$. Le nombre 3 est le coefficient directeur." },
    { q: "Une droite représentant une fonction affine passe par les points $(0\\,; 1)$ et $(2\\,; 7)$. Son coefficient directeur est :", choices: ["$7$", "$6$", "$\\frac{1}{3}$", "$3$"], answer: 3, explain: "$a = \\frac{7 - 1}{2 - 0} = \\frac{6}{2} = 3$." },
    { q: "Augmenter un prix de 8 % revient à lui appliquer la fonction :", choices: ["$x \\mapsto x + 8$", "$x \\mapsto 1{,}08x$", "$x \\mapsto 0{,}08x$", "$x \\mapsto 1{,}8x$"], answer: 1, explain: "$1 + \\frac{8}{100} = 1{,}08$. La fonction $x \\mapsto 0{,}08x$ ne donne que le montant de l'augmentation." },
    { q: "La représentation graphique d'une fonction linéaire est :", choices: ["une droite parallèle à l'axe des abscisses", "une courbe passant par l'origine", "une droite qui ne passe pas par l'origine", "une droite passant par l'origine"], answer: 3, explain: "$f(0) = a \\times 0 = 0$ : la droite passe par l'origine du repère." },
    { q: "Si le coefficient directeur d'une fonction affine est négatif, sa droite :", choices: ["descend quand on la parcourt de gauche à droite", "monte quand on la parcourt de gauche à droite", "est horizontale", "passe forcément par l'origine"], answer: 0, explain: "Quand $x$ augmente de 1, $f(x)$ varie de $a$ : si $a < 0$, les images diminuent." },
    { q: "$g$ est une fonction linéaire telle que $g(5) = 12$. Alors $g(x) =$", choices: ["$x + 7$", "$\\frac{5}{12}x$", "$2{,}4x$", "$12x + 5$"], answer: 2, explain: "$g(x) = ax$ avec $a \\times 5 = 12$, donc $a = \\frac{12}{5} = 2{,}4$." },
    { q: "On donne $f(x) = -2x + 6$. L'antécédent de 0 par $f$ est :", choices: ["$6$", "$3$", "$-3$", "$-2$"], answer: 1, explain: "$-2x + 6 = 0$ donne $-2x = -6$, soit $x = 3$. (6 est l'image de 0.)" },
    { q: "Un taxi facture 15 € de prise en charge, puis 2 € par kilomètre. Le prix d'une course de $x$ km est donné par :", choices: ["$x \\mapsto 2x + 15$", "$x \\mapsto 15x + 2$", "$x \\mapsto 17x$", "$x \\mapsto 2x$"], answer: 0, explain: "La partie fixe (15) est l'ordonnée à l'origine, le prix par kilomètre (2) est le coefficient directeur." },
    { q: "La représentation graphique de la fonction constante $f : x \\mapsto 4$ est :", choices: ["une droite parallèle à l'axe des ordonnées", "une droite passant par l'origine", "un seul point", "une droite parallèle à l'axe des abscisses"], answer: 3, explain: "Tous les points ont pour ordonnée 4 : ils forment une droite horizontale." }
  ],
  exercises: [
    {
      title: "Reconnaître, calculer, tracer",
      level: 1,
      statement: `On considère la fonction affine $f$ définie par $f(x) = -2x + 5$.

1. Donner le coefficient directeur et l'ordonnée à l'origine de $f$.
2. Calculer l'image de 3.
3. Déterminer l'antécédent de 11.
4. Donner les coordonnées de deux points permettant de tracer la droite représentant $f$.
5. $g$ est la fonction linéaire telle que $g(4) = 6$. Déterminer l'expression de $g(x)$.`,
      solution: `**1.** Coefficient directeur : $a = -2$. Ordonnée à l'origine : $b = 5$.

**2.** $f(3) = -2 \\times 3 + 5 = -1$.

**3.** On résout $-2x + 5 = 11$ : $-2x = 6$, donc $x = -3$. L'antécédent de 11 est $-3$.

**4.** $f(0) = 5$ et $f(2) = -4 + 5 = 1$ : la droite passe par les points $(0\\,; 5)$ et $(2\\,; 1)$.

**5.** $g(x) = ax$ avec $a \\times 4 = 6$, donc $a = \\frac{6}{4} = 1{,}5$. Ainsi $g(x) = 1{,}5x$.`
    },
    {
      title: "Les tarifs de la salle d'escalade",
      level: 2,
      brevet: true,
      points: 8,
      statement: `Une salle d'escalade propose trois tarifs pour l'année.

- **Tarif A :** 12 € la séance.
- **Tarif B :** une carte d'adhérent à 40 €, puis 7 € la séance.
- **Tarif C :** un forfait annuel de 200 € donnant un accès illimité.

1. Calculer le prix payé pour 5 séances avec chacun des trois tarifs.
2. On note $x$ le nombre de séances dans l'année. Exprimer en fonction de $x$ les prix $f(x)$, $g(x)$ et $h(x)$ payés avec les tarifs A, B et C.
3. Préciser la nature de chacune de ces trois fonctions. Laquelle traduit une situation de proportionnalité ?
4. Résoudre l'équation $12x = 7x + 40$. Interpréter le résultat.
5. À partir de combien de séances le tarif C devient-il plus avantageux que le tarif B ?
6. Maëlle pense venir une fois toutes les deux semaines pendant un an (soit 26 séances) ; Tom pense venir 15 fois. Quel tarif conseiller à chacun ?`,
      hints: ["Question 5 : cherche pour quelle valeur de $x$ on a $7x + 40 = 200$, puis raisonne avec des nombres entiers de séances.", "Sur un graphique, le tarif le plus avantageux est celui dont la droite est la plus basse."],
      solution: `**1.** Pour 5 séances :

- Tarif A : $5 \\times 12 = 60$ €.
- Tarif B : $40 + 5 \\times 7 = 75$ €.
- Tarif C : 200 €.

**2.** $f(x) = 12x$ ; $g(x) = 7x + 40$ ; $h(x) = 200$.

**3.** $f$ est une fonction **linéaire** (de coefficient 12) : elle traduit une situation de proportionnalité. $g$ est une fonction **affine** non linéaire. $h$ est une fonction **constante**.

**4.** $12x = 7x + 40$ donne $12x - 7x = 40$, soit $5x = 40$, donc $x = 8$.

Pour **8 séances**, les tarifs A et B reviennent au même prix ($12 \\times 8 = 96$ € et $7 \\times 8 + 40 = 96$ €). Pour moins de 8 séances, le tarif A est moins cher ; pour plus de 8 séances, c'est le tarif B.

**5.** On résout $7x + 40 = 200$ : $7x = 160$, donc $x = \\frac{160}{7} \\approx 22{,}9$.

Le nombre de séances est un entier :

- pour 22 séances, le tarif B coûte $7 \\times 22 + 40 = 194$ €, moins que 200 € ;
- pour 23 séances, il coûte $7 \\times 23 + 40 = 201$ €, plus que 200 €.

Le tarif C devient plus avantageux que le tarif B **à partir de 23 séances**.

**6.** Maëlle (26 séances) : $26 \\geq 23$, donc le **tarif C** (200 €) est le plus avantageux. En effet, le tarif B coûterait $7 \\times 26 + 40 = 222$ € et le tarif A $12 \\times 26 = 312$ €.

Tom (15 séances) : 15 est compris entre 8 et 22, donc le **tarif B** est le plus avantageux : $7 \\times 15 + 40 = 145$ €, contre $12 \\times 15 = 180$ € avec le tarif A et 200 € avec le tarif C.`
    },
    {
      title: "Degrés Celsius et degrés Fahrenheit",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Aux États-Unis, les températures sont exprimées en degrés Fahrenheit (°F). On passe des degrés Celsius aux degrés Fahrenheit par une fonction affine $f$ : si $x$ est la température en °C, alors $f(x)$ est la température en °F.

On sait que l'eau gèle à 0 °C, soit 32 °F, et qu'elle bout à 100 °C, soit 212 °F.

1. Traduire ces deux informations par deux égalités faisant intervenir $f$.
2. Montrer que $f(x) = 1{,}8x + 32$.
3. Convertir 20 °C en degrés Fahrenheit.
4. Un thermomètre indique 50 °F. Quelle est la température en degrés Celsius ?
5. Léo affirme : « Quand la température en °C double, la température en °F double aussi. » A-t-il raison ? Justifier.
6. Existe-t-il une température qui s'exprime par le même nombre dans les deux unités ?`,
      hints: ["Question 2 : $b = f(0)$, puis calcule le coefficient directeur avec les deux points connus.", "Question 6 : résous $f(x) = x$."],
      solution: `**1.** $f(0) = 32$ et $f(100) = 212$.

**2.** $f$ est affine : $f(x) = ax + b$.

- $b = f(0) = 32$.
- $a = \\frac{f(100) - f(0)}{100 - 0} = \\frac{212 - 32}{100} = \\frac{180}{100} = 1{,}8$.

Donc $f(x) = 1{,}8x + 32$.

**3.** $f(20) = 1{,}8 \\times 20 + 32 = 36 + 32 = 68$. Donc 20 °C correspondent à **68 °F**.

**4.** On résout $1{,}8x + 32 = 50$ : $1{,}8x = 18$, donc $x = 10$. La température est de **10 °C**.

**5.** Léo a **tort**. Contre-exemple : $f(10) = 50$ et $f(20) = 68$. La température en °C a doublé, mais $68 \\neq 2 \\times 50$. La fonction $f$ est affine mais pas linéaire (car $b = 32 \\neq 0$) : les deux grandeurs ne sont pas proportionnelles.

**6.** On cherche $x$ tel que $f(x) = x$ :

$$1{,}8x + 32 = x \\qquad 0{,}8x = -32 \\qquad x = \\frac{-32}{0{,}8} = -40$$

*Vérification :* $1{,}8 \\times (-40) + 32 = -72 + 32 = -40$.

Oui : **$-40$ °C et $-40$ °F** désignent la même température.`
    },
    {
      title: "Objectif mention : réservoirs et points alignés",
      level: 3,
      statement: `**Partie A — Deux réservoirs.** Un réservoir R1 contient 600 L d'eau et se vide à raison de 25 L par minute. Au même instant, un réservoir R2, qui contient déjà 150 L, se remplit à raison de 20 L par minute. La capacité de R2 est de 500 L. On note $t$ le temps écoulé, en minutes.

**1.** Exprimer en fonction de $t$ les volumes $V_1(t)$ et $V_2(t)$, en litres, contenus dans R1 et R2 (tant que R1 n'est pas vide et que R2 n'est pas plein).

**2.** À quel instant les deux réservoirs contiennent-ils le même volume d'eau ? Quel est ce volume ?

**3.** À quel instant R2 est-il plein ? Quel volume reste-t-il alors dans R1 ?

**4.** Quel est le signe du coefficient directeur de chacune des deux fonctions ? Comment cela se traduit-il sur leurs représentations graphiques ?

**Partie B — Alignement.** Dans un repère, on donne les points $A(1\\,; 2)$, $B(4\\,; 11)$, $C(-2\\,; -7)$ et $D(100\\,; 298)$.

**5.** Déterminer la fonction affine $f$ dont la droite représentative passe par $A$ et $B$.

**6.** Les points $A$, $B$ et $C$ sont-ils alignés ? Et les points $A$, $B$ et $D$ ?`,
      hints: ["Un réservoir qui se vide perd du volume : son coefficient directeur est négatif.", "Trois points sont alignés si le troisième appartient à la droite définie par les deux premiers : il suffit de calculer une image."],
      solution: `**Partie A**

**1.** $V_1(t) = 600 - 25t$ et $V_2(t) = 150 + 20t$.

**2.** On résout $V_1(t) = V_2(t)$ :

$$600 - 25t = 150 + 20t \\qquad 450 = 45t \\qquad t = 10$$

$V_1(10) = 600 - 250 = 350$ et $V_2(10) = 150 + 200 = 350$.

Au bout de **10 minutes**, les deux réservoirs contiennent **350 L**.

**3.** R2 est plein lorsque $150 + 20t = 500$ : $20t = 350$, donc $t = 17{,}5$.

R2 est plein au bout de **17 min 30 s**. À cet instant : $V_1(17{,}5) = 600 - 25 \\times 17{,}5 = 600 - 437{,}5 = 162{,}5$. Il reste **162,5 L** dans R1 (qui n'est donc pas encore vide : le modèle est bien valable).

**4.** $V_1$ a pour coefficient directeur $-25$ (négatif) : sa droite descend. $V_2$ a pour coefficient directeur $20$ (positif) : sa droite monte. Les deux droites se coupent au point de coordonnées $(10\\,; 350)$, ce qui correspond à la question 2.

**Partie B**

**5.** $f(x) = ax + b$ avec :

$$a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{11 - 2}{4 - 1} = \\frac{9}{3} = 3$$

Le point $A(1\\,; 2)$ est sur la droite : $f(1) = 2$, soit $3 \\times 1 + b = 2$, donc $b = -1$.

Ainsi $f(x) = 3x - 1$. *Contrôle avec $B$ :* $f(4) = 12 - 1 = 11$.

**6.** $f(-2) = 3 \\times (-2) - 1 = -7$ : c'est l'ordonnée de $C$. Le point $C$ appartient à la droite $(AB)$ : **$A$, $B$ et $C$ sont alignés**.

$f(100) = 3 \\times 100 - 1 = 299 \\neq 298$ : le point $D$ n'appartient pas à la droite $(AB)$. **$A$, $B$ et $D$ ne sont pas alignés** (même si, sur un dessin, on ne verrait pas la différence : seul le calcul permet de conclure).`
    }
  ]
});
