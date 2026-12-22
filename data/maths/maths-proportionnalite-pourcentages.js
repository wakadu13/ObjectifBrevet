OB.add({
  id: "maths-proportionnalite-pourcentages",
  subject: "maths",
  theme: "Organisation et gestion de données, fonctions",
  title: "Proportionnalité, pourcentages et ratios",
  order: 7,
  weight: 3,
  summary: `
## L'essentiel

Deux grandeurs sont **proportionnelles** lorsqu'on passe de l'une à l'autre en multipliant toujours par un même nombre, le **coefficient de proportionnalité**. Cette idée est partout au brevet : prix, recettes, échelles, vitesses, pourcentages, agrandissements. Les **pourcentages d'évolution** sont la source d'erreurs la plus fréquente.

## Reconnaître et utiliser la proportionnalité

- **Dans un tableau** : tous les quotients $\\frac{y}{x}$ sont égaux.
- **Sur un graphique** : les points sont alignés sur une droite passant par l'**origine** du repère.

> **Quatrième proportionnelle (produit en croix).** Si le tableau ci-dessous est un tableau de proportionnalité, alors $x = \\frac{b \\times c}{a}$.

| $a$ | $c$ |
|---|---|
| $b$ | $x$ |

Exemple : 3 kg de pommes coûtent 7,20 €. Prix de 5 kg : $\\frac{7{,}20 \\times 5}{3} = 12$ €. Autre méthode, souvent plus sûre : le **passage à l'unité** (1 kg coûte 2,40 €).

## Pourcentages

- **Appliquer un taux** : 30 % de 150, c'est $\\frac{30}{100} \\times 150 = 45$.
- **Calculer un taux** : 12 élèves sur 30, c'est $\\frac{12}{30} = 0{,}4 = 40$ %.

## Évolutions en pourcentage

> - **Augmenter** de $t$ %, c'est multiplier par $1 + \\frac{t}{100}$.
> - **Diminuer** de $t$ %, c'est multiplier par $1 - \\frac{t}{100}$.

| Évolution | $+20$ % | $+8$ % | $-15$ % | $-35$ % | $+100$ % |
|---|---|---|---|---|---|
| Coefficient multiplicateur | $1{,}20$ | $1{,}08$ | $0{,}85$ | $0{,}65$ | $2$ |

Trois questions types :

- **Valeur finale** : 80 € baissé de 15 % → $80 \\times 0{,}85 = 68$ €.
- **Valeur initiale** : 204 € après une baisse de 15 % → $204 \\div 0{,}85 = 240$ €.
- **Taux d'évolution** : de 60 € à 75 € → $\\frac{75 - 60}{60} = 0{,}25$, soit $+25$ %.

> Taux d'évolution $= \\frac{\\text{valeur finale} - \\text{valeur initiale}}{\\text{valeur initiale}}$

**Évolutions successives** : on **multiplie** les coefficients, on n'additionne jamais les pourcentages. Une hausse de 10 % suivie d'une baisse de 10 % donne $1{,}1 \\times 0{,}9 = 0{,}99$ : une baisse globale de 1 %.

## Échelles

> Échelle $= \\frac{\\text{distance sur le plan}}{\\text{distance réelle}}$, les deux dans la **même unité**.

À l'échelle $\\frac{1}{25\\,000}$, 1 cm sur la carte représente 25 000 cm, soit 250 m. Donc 6 cm représentent 1,5 km.

## Ratios

Deux quantités sont dans le **ratio $2 : 3$** si, lorsque la première vaut 2 parts, la seconde vaut 3 parts. Pour partager 40 € dans le ratio $2 : 3$ : il y a $2 + 3 = 5$ parts de $40 \\div 5 = 8$ €, d'où 16 € et 24 €.

De même, trois quantités dans le ratio $5 : 3 : 2$ représentent $\\frac{5}{10}$, $\\frac{3}{10}$ et $\\frac{2}{10}$ du total.

## Pièges classiques

- Additionner des pourcentages successifs.
- Croire qu'une hausse de 20 % est annulée par une baisse de 20 %.
- Pour retrouver un prix avant une remise de 20 %, **ajouter** 20 % au prix soldé : il faut **diviser** par 0,8.
- Calculer un taux d'évolution en divisant par la valeur finale.
- Mélanger les unités dans un calcul d'échelle.
- Utiliser le produit en croix dans une situation qui n'est pas proportionnelle (âge et taille, tarif avec abonnement…).
`,
  cards: [
    { q: "Quand dit-on que deux grandeurs sont proportionnelles ?", a: "Quand on passe de l'une à l'autre en multipliant toujours par le même nombre (le coefficient de proportionnalité)." },
    { q: "Comment reconnaître la proportionnalité sur un graphique ?", a: "Les points sont alignés sur une droite qui passe par l'**origine** du repère." },
    { q: "Par quoi multiplie-t-on pour augmenter de $t$ % ?", a: "Par $1 + \\frac{t}{100}$. Exemple : $+20$ % → $\\times 1{,}2$." },
    { q: "Par quoi multiplie-t-on pour diminuer de $t$ % ?", a: "Par $1 - \\frac{t}{100}$. Exemple : $-35$ % → $\\times 0{,}65$." },
    { q: "Formule du taux d'évolution ?", a: "$\\frac{\\text{valeur finale} - \\text{valeur initiale}}{\\text{valeur initiale}}$, puis on l'exprime en pourcentage." },
    { q: "Comment retrouver un prix initial connaissant le prix après une baisse de 20 % ?", a: "On **divise** le prix final par le coefficient multiplicateur 0,8." },
    { q: "Comment traiter deux évolutions successives ?", a: "On **multiplie** les coefficients multiplicateurs. On n'additionne pas les pourcentages." },
    { q: "Une hausse de 10 % suivie d'une baisse de 10 % : bilan ?", a: "$1{,}1 \\times 0{,}9 = 0{,}99$ : une baisse globale de 1 %." },
    { q: "Définition de l'échelle d'un plan ?", a: "$\\frac{\\text{distance sur le plan}}{\\text{distance réelle}}$, les deux distances étant dans la même unité." },
    { q: "Que signifie « partager dans le ratio $2 : 3$ » ?", a: "On fait $2 + 3 = 5$ parts égales : le premier en reçoit 2, le second 3." },
    { q: "Comment calculer une quatrième proportionnelle ?", a: "Par le produit en croix : si $a$ correspond à $b$ et $c$ à $x$, alors $x = \\frac{b \\times c}{a}$." },
    { q: "Comment calculer 30 % de 150 ?", a: "$\\frac{30}{100} \\times 150 = 0{,}3 \\times 150 = 45$." },
    { q: "Quel pourcentage d'évolution correspond au coefficient 0,92 ?", a: "Une baisse de 8 %, car $0{,}92 = 1 - \\frac{8}{100}$." },
    { q: "Quel coefficient multiplicateur correspond à un doublement ? À quel pourcentage ?", a: "Coefficient 2, soit une hausse de 100 %." }
  ],
  qcm: [
    { q: "Augmenter une quantité de 20 % revient à la multiplier par :", choices: ["$20$", "$0{,}20$", "$1{,}20$", "$1{,}02$"], answer: 2, explain: "$1 + \\frac{20}{100} = 1{,}20$. Multiplier par 0,20 donnerait seulement le montant de l'augmentation." },
    { q: "30 % de 150 est égal à :", choices: ["$45$", "$50$", "$5$", "$180$"], answer: 0, explain: "$0{,}3 \\times 150 = 45$." },
    { q: "4 cahiers identiques coûtent 6,80 €. Combien coûtent 10 de ces cahiers ?", choices: ["12,80 €", "27,20 €", "68 €", "17 €"], answer: 3, explain: "Un cahier coûte $6{,}80 \\div 4 = 1{,}70$ €, donc 10 cahiers coûtent 17 €." },
    { q: "Un prix passe de 60 € à 75 €. Il a augmenté de :", choices: ["15 %", "25 %", "20 %", "125 %"], answer: 1, explain: "$\\frac{75 - 60}{60} = \\frac{15}{60} = 0{,}25$, soit 25 %. Diviser par 75 (valeur finale) donnerait 20 %, ce qui est faux." },
    { q: "Diminuer une quantité de 35 % revient à la multiplier par :", choices: ["$0{,}35$", "$1{,}35$", "$-0{,}35$", "$0{,}65$"], answer: 3, explain: "$1 - \\frac{35}{100} = 0{,}65$." },
    { q: "Sur une carte à l'échelle $\\frac{1}{50\\,000}$, deux villages sont distants de 4 cm. La distance réelle est :", choices: ["2 km", "20 km", "200 m", "12,5 km"], answer: 0, explain: "$4 \\times 50\\,000 = 200\\,000$ cm $= 2\\,000$ m $= 2$ km." },
    { q: "On partage 40 € entre deux personnes dans le ratio $2 : 3$. Elles reçoivent :", choices: ["20 € et 20 €", "10 € et 30 €", "16 € et 24 €", "13 € et 27 €"], answer: 2, explain: "$2 + 3 = 5$ parts de $40 \\div 5 = 8$ € : $2 \\times 8 = 16$ € et $3 \\times 8 = 24$ €." },
    { q: "Dans un tableau de proportionnalité, 6 correspond à 15. À quel nombre correspond 10 ?", choices: ["$19$", "$25$", "$4$", "$90$"], answer: 1, explain: "Coefficient : $15 \\div 6 = 2{,}5$ ; $10 \\times 2{,}5 = 25$. Ajouter 4 (ou 9) est l'erreur classique : la proportionnalité est multiplicative." },
    { q: "Un prix augmente de 50 %, puis baisse de 50 %. Au total :", choices: ["il a baissé de 25 %", "il est revenu à sa valeur initiale", "il a augmenté de 25 %", "il a baissé de 50 %"], answer: 0, explain: "$1{,}5 \\times 0{,}5 = 0{,}75$ : le prix final vaut 75 % du prix initial, soit une baisse de 25 %." },
    { q: "Après une remise de 20 %, un article coûte 48 €. Son prix avant remise était :", choices: ["57,60 €", "68 €", "38,40 €", "60 €"], answer: 3, explain: "Prix initial $\\times 0{,}8 = 48$, donc prix initial $= 48 \\div 0{,}8 = 60$ €. Ajouter 20 % à 48 € (57,60 €) est faux." }
  ],
  exercises: [
    {
      title: "Trois situations de base",
      level: 1,
      statement: `1. 3 kg de pommes coûtent 7,20 €. Le prix est proportionnel à la masse. Quel est le prix de 5 kg de ces pommes ?
2. Un pull coûte 80 €. Pendant les soldes, son prix baisse de 15 %. Quel est son nouveau prix ?
3. Sur une carte à l'échelle $\\frac{1}{25\\,000}$, un sentier mesure 6 cm. Quelle est sa longueur réelle, en kilomètres ?`,
      solution: `**1.** Prix d'un kilogramme : $7{,}20 \\div 3 = 2{,}40$ €. Prix de 5 kg : $5 \\times 2{,}40 = 12$ €.

**2.** Baisser de 15 %, c'est multiplier par $1 - \\frac{15}{100} = 0{,}85$.

Nouveau prix : $80 \\times 0{,}85 = 68$ €.

**3.** Longueur réelle : $6 \\times 25\\,000 = 150\\,000$ cm $= 1\\,500$ m $= 1{,}5$ km.`
    },
    {
      title: "Hausse, puis soldes",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Un magasin vend un vélo 450 €. En janvier, le commerçant augmente ce prix de 10 %. En février, pendant les soldes, il baisse le nouveau prix de 10 %.

1. Calculer le prix du vélo après l'augmentation de janvier.
2. Calculer le prix du vélo pendant les soldes.
3. Un client affirme : « Le vélo est revenu à son prix de départ. » A-t-il raison ? Déterminer le pourcentage d'évolution global du prix entre le début de janvier et les soldes.
4. Dans le même magasin, un casque coûte 204 € après une baisse de 15 %. Quel était son prix avant cette baisse ?`,
      hints: ["Utilise les coefficients multiplicateurs 1,1 et 0,9.", "Question 4 : le prix initial multiplié par 0,85 donne 204."],
      solution: `**1.** Augmenter de 10 %, c'est multiplier par $1{,}1$ : $450 \\times 1{,}1 = 495$ €.

**2.** Baisser de 10 %, c'est multiplier par $0{,}9$ : $495 \\times 0{,}9 = 445{,}50$ €.

**3.** Le client a **tort** : $445{,}50 \\neq 450$. La baisse de 10 % s'applique à 495 €, un prix plus élevé que le prix de départ : elle représente 49,50 €, alors que la hausse n'était que de 45 €.

Coefficient multiplicateur global : $1{,}1 \\times 0{,}9 = 0{,}99 = 1 - \\frac{1}{100}$.

Le prix a globalement **baissé de 1 %**. (Vérification : $450 \\times 0{,}99 = 445{,}50$.)

**4.** Soit $p$ le prix avant la baisse. On a $p \\times 0{,}85 = 204$, donc :

$$p = \\frac{204}{0{,}85} = 240$$

Le casque coûtait **240 €**. (Vérification : $240 \\times 0{,}85 = 204$.)`
    },
    {
      title: "Le cocktail de fruits",
      level: 2,
      brevet: true,
      points: 5,
      statement: `Pour la fête du collège, des élèves préparent un cocktail sans alcool en mélangeant du jus d'orange, du jus d'ananas et du sirop de grenadine dans le ratio $5 : 3 : 2$.

1. Quels volumes de chaque ingrédient faut-il pour préparer 2 L de cocktail ? Répondre en centilitres.
2. Les élèves disposent de 1,2 L de jus d'ananas et des autres ingrédients en grande quantité. Quel volume maximal de cocktail peuvent-ils préparer ?
3. Le cocktail est vendu 2 € le verre de 25 cL et 3 € le verre de 40 cL. Le prix est-il proportionnel au volume ? Justifier.`,
      hints: ["Combien de parts au total ?", "Question 2 : le jus d'ananas représente 3 parts sur 10."],
      solution: `**1.** Il y a $5 + 3 + 2 = 10$ parts. $2 \\text{ L} = 200$ cL, donc une part vaut $200 \\div 10 = 20$ cL.

- Jus d'orange : $5 \\times 20 = 100$ cL.
- Jus d'ananas : $3 \\times 20 = 60$ cL.
- Grenadine : $2 \\times 20 = 40$ cL.

**2.** Le jus d'ananas représente 3 parts : $1{,}2 \\text{ L} = 120$ cL, donc une part vaut au maximum $120 \\div 3 = 40$ cL.

Le cocktail compte 10 parts : $10 \\times 40 = 400$ cL. Ils peuvent préparer au maximum **4 L** de cocktail.

**3.** On compare les prix pour 1 cL :

$$\\frac{2}{25} = 0{,}08 \\qquad \\frac{3}{40} = 0{,}075$$

Les quotients ne sont pas égaux : le prix **n'est pas proportionnel** au volume. (Le grand verre est proportionnellement moins cher.)`
    },
    {
      title: "Objectif mention : deux idées reçues à démonter",
      level: 3,
      statement: `**Partie A — La vitesse moyenne.** Une automobiliste parcourt 120 km à l'aller à la vitesse moyenne de 60 km/h, puis revient par la même route à la vitesse moyenne de 40 km/h.

**1.** Calculer la durée de l'aller, puis celle du retour.

**2.** Calculer sa vitesse moyenne sur l'ensemble du trajet aller-retour. Est-elle égale à 50 km/h ?

**3.** Démontrer que cette vitesse moyenne ne dépend pas de la distance $d$ (en km) entre les deux villes.

**Partie B — Compenser une baisse.** Le prix d'un article baisse de 20 %.

**4.** Quel pourcentage d'augmentation faut-il appliquer ensuite pour que l'article retrouve son prix initial ?

**5.** Plus généralement, un prix est multiplié par un coefficient $k$ (avec $k > 0$). Par quel coefficient faut-il le multiplier pour revenir au prix initial ? Appliquer ce résultat à une hausse de 25 %.`,
      hints: ["Vitesse moyenne = distance totale ÷ durée totale.", "Question 3 : la durée de l'aller est $\\frac{d}{60}$ heures.", "Question 4 : cherche le coefficient $c$ tel que $0{,}8 \\times c = 1$."],
      solution: `**Partie A**

**1.** Aller : $t_1 = \\frac{120}{60} = 2$ h. Retour : $t_2 = \\frac{120}{40} = 3$ h.

**2.** Distance totale : $240$ km. Durée totale : $2 + 3 = 5$ h.

$$v = \\frac{240}{5} = 48 \\text{ km/h}$$

La vitesse moyenne est de **48 km/h**, et non 50 km/h : l'automobiliste roule plus longtemps à 40 km/h (3 h) qu'à 60 km/h (2 h), donc la vitesse la plus faible « pèse » davantage.

**3.** Pour une distance $d$ : l'aller dure $\\frac{d}{60}$ h et le retour $\\frac{d}{40}$ h.

$$\\frac{d}{60} + \\frac{d}{40} = \\frac{2d}{120} + \\frac{3d}{120} = \\frac{5d}{120} = \\frac{d}{24}$$

La distance totale est $2d$, donc :

$$v = 2d \\div \\frac{d}{24} = 2d \\times \\frac{24}{d} = 48 \\text{ km/h}$$

Les $d$ se simplifient : la vitesse moyenne vaut 48 km/h quelle que soit la distance.

**Partie B**

**4.** Baisser de 20 %, c'est multiplier par $0{,}8$. On cherche le coefficient $c$ tel que $0{,}8 \\times c = 1$ :

$$c = \\frac{1}{0{,}8} = 1{,}25$$

Multiplier par 1,25, c'est augmenter de **25 %** (et non de 20 %).

**5.** Il faut multiplier par l'**inverse** de $k$, c'est-à-dire par $\\frac{1}{k}$, car $k \\times \\frac{1}{k} = 1$.

Pour une hausse de 25 % : $k = 1{,}25$ et $\\frac{1}{1{,}25} = 0{,}8$. Il faut donc une **baisse de 20 %** pour revenir au prix initial.`
    }
  ]
});
