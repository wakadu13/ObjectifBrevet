OB.add({
  id: "tech-materiaux-energies",
  subject: "techno",
  theme: "Technologie",
  title: "Matériaux, énergies et cycle de vie des objets",
  order: 3,
  weight: 2,
  summary: `
## L'essentiel

Concevoir un objet, c'est **choisir** : des matériaux adaptés aux contraintes, une source d'énergie, et des solutions qui limitent l'impact sur l'environnement **tout au long de la vie** de l'objet. Au brevet, il faut savoir justifier un choix à partir d'un tableau de propriétés, calculer une énergie ou un rendement, et analyser un cycle de vie.

## Les familles de matériaux

| Famille | Exemples | Propriétés typiques |
|---|---|---|
| **Métaux** et alliages | acier, aluminium, cuivre | résistants, conducteurs de l'électricité et de la chaleur, recyclables |
| **Matières plastiques** | PVC, PET, polypropylène | légers, isolants, faciles à mettre en forme, issus surtout du pétrole |
| **Céramiques et verres** | verre, porcelaine, brique | durs, résistants à la chaleur, isolants, cassants |
| **Matériaux organiques** | bois, coton, cuir, carton | d'origine végétale ou animale, renouvelables |
| **Composites** | fibre de carbone et résine, béton armé | association de plusieurs matériaux pour cumuler leurs qualités ; difficiles à recycler |

On choisit un matériau en comparant ses **propriétés** aux contraintes : masse volumique (légèreté), résistance mécanique, conductivité électrique ou thermique, résistance à la corrosion, coût, aptitude au recyclage.

## Sources et formes d'énergie

- **Sources renouvelables** : Soleil, vent, eau (hydraulique), biomasse, géothermie.
- **Sources non renouvelables** : charbon, pétrole, gaz (fossiles), uranium.
- **Formes d'énergie** : électrique, mécanique (mouvement), thermique (chaleur), lumineuse (rayonnement), chimique (pile, carburant, aliment).

Un objet ne crée pas d'énergie : il la **convertit**. Une partie est toujours **perdue**, le plus souvent en chaleur.

> Énergie = puissance × durée : $E = P \\times t$. Avec $P$ en watts et $t$ en heures, $E$ est en **wattheures (Wh)** ; 1 kWh = 1 000 Wh.

> Rendement $= \\dfrac{\\text{énergie utile}}{\\text{énergie absorbée}}$. C'est un nombre **sans unité, toujours inférieur à 1** (ou à 100 %).

Exemple : un moteur absorbe 200 W et fournit 150 W de puissance mécanique. Rendement : $\\dfrac{150}{200} = 0{,}75$, soit 75 % ; les 50 W restants sont perdus en chaleur.

Pour une batterie : énergie stockée (Wh) = tension (V) × capacité (Ah).

## Le cycle de vie d'un objet

1. **Extraction** des matières premières
2. **Fabrication**
3. **Transport** et distribution
4. **Utilisation** (énergie consommée, entretien, réparation)
5. **Fin de vie** : réemploi, recyclage, incinération ou mise en décharge

L'**analyse du cycle de vie (ACV)** évalue les impacts à chaque étape : énergie consommée, émissions de gaz à effet de serre, eau utilisée, déchets. Elle évite de déplacer un problème d'une étape vers une autre.

L'**éco-conception** consiste à réduire ces impacts **dès la conception** : moins de matière, matériaux recyclés ou recyclables, objet démontable et **réparable**, faible consommation, durée de vie allongée.

## L'évolution des objets

Un objet évolue avec les **besoins**, les **découvertes scientifiques**, les **nouveaux matériaux** et les contraintes économiques ou environnementales. Les objets qui répondent au même besoin au fil du temps forment une **lignée** (de la bougie à la lampe à DEL). Une **innovation** apporte une amélioration ; une **rupture technologique** change le principe de fonctionnement.

## Méthode : justifier un choix

1. Relever les contraintes du cahier des charges.
2. Éliminer les solutions qui ne respectent pas une contrainte, **en citant la valeur**.
3. Parmi celles qui restent, choisir selon le critère prioritaire (coût, masse, impact) et conclure.

## Pièges classiques

- Confondre puissance (W) et énergie (Wh ou J).
- Annoncer un rendement supérieur à 1 : c'est le signe que le rapport a été inversé.
- Juger l'impact d'un objet sur une seule étape de sa vie.
- Confondre source d'énergie (le vent) et forme d'énergie (mécanique).
`,
  cards: [
    { q: "Cite les cinq grandes familles de matériaux.", a: "Métaux, matières plastiques, céramiques et verres, matériaux organiques, composites." },
    { q: "Qu'est-ce qu'un matériau composite ?", a: "L'association d'au moins deux matériaux dont on cumule les qualités (fibre de carbone et résine, béton armé)." },
    { q: "Cite quatre propriétés prises en compte pour choisir un matériau.", a: "Masse volumique, résistance mécanique, conductivité (électrique ou thermique), résistance à la corrosion ; aussi coût et recyclabilité." },
    { q: "Cite quatre sources d'énergie renouvelables.", a: "Soleil, vent, eau (hydraulique), biomasse (ou géothermie)." },
    { q: "Cite les sources d'énergie non renouvelables.", a: "Charbon, pétrole, gaz naturel (fossiles) et uranium." },
    { q: "Quelle relation lie énergie, puissance et durée ?", a: "$E = P \\times t$ ; en Wh si $P$ est en W et $t$ en h." },
    { q: "Définis le rendement.", a: "Rendement = énergie utile ÷ énergie absorbée. Sans unité, toujours inférieur à 1 (100 %)." },
    { q: "Comment calcule-t-on l'énergie stockée dans une batterie ?", a: "Énergie (Wh) = tension (V) × capacité (Ah)." },
    { q: "Quelles sont les cinq étapes du cycle de vie d'un objet ?", a: "Extraction des matières premières, fabrication, transport, utilisation, fin de vie." },
    { q: "Qu'est-ce que l'analyse du cycle de vie (ACV) ?", a: "L'évaluation des impacts environnementaux d'un objet à chaque étape de sa vie." },
    { q: "Qu'est-ce que l'éco-conception ?", a: "Prendre en compte l'environnement dès la conception : moins de matière, objet réparable, recyclable, économe en énergie." },
    { q: "Qu'est-ce qu'une lignée d'objets ?", a: "L'ensemble des objets qui répondent au même besoin au cours du temps, avec des principes techniques différents." },
    { q: "Que devient l'énergie « perdue » par un objet technique ?", a: "Elle est dissipée, le plus souvent sous forme de chaleur ; elle n'est pas utile à la fonction recherchée." },
    { q: "Combien de Wh dans 1 kWh ?", a: "1 000 Wh." }
  ],
  qcm: [
    { q: "L'aluminium appartient à la famille :", choices: ["des composites", "des métaux", "des céramiques", "des matières plastiques"], answer: 1, explain: "C'est un métal léger, conducteur et recyclable." },
    { q: "Un appareil de 1 500 W fonctionne 2 h. Il consomme :", choices: ["750 Wh", "1 502 Wh", "3 kWh", "3 Wh"], answer: 2, explain: "$E = P \\times t = 1\\,500 \\times 2 = 3\\,000$ Wh $= 3$ kWh." },
    { q: "Un moteur absorbe 500 Wh et restitue 400 Wh d'énergie mécanique. Son rendement est de :", choices: ["80 %", "125 %", "100 Wh", "20 %"], answer: 0, explain: "$400 \\div 500 = 0{,}8$, soit 80 %. Un rendement ne peut pas dépasser 100 %." },
    { q: "Laquelle de ces sources d'énergie est renouvelable ?", choices: ["le gaz naturel", "l'uranium", "le charbon", "la biomasse"], answer: 3, explain: "Le bois et les végétaux se renouvellent à l'échelle humaine s'ils sont gérés durablement." },
    { q: "L'étape « utilisation » du cycle de vie d'un lave-linge correspond à :", choices: ["l'extraction du minerai de fer", "la consommation d'eau et d'électricité chez l'utilisateur", "le démontage en déchetterie", "l'assemblage en usine"], answer: 1, explain: "Pour un appareil électroménager, c'est souvent l'étape dont l'impact est le plus important." },
    { q: "Concevoir un téléphone dont la batterie se remplace facilement relève :", choices: ["d'une rupture technologique", "de la fonction d'estime", "de l'éco-conception", "d'une contrainte de sécurité"], answer: 2, explain: "La réparabilité allonge la durée de vie de l'objet et réduit les déchets." },
    { q: "Une batterie de 12 V et 5 Ah stocke :", choices: ["60 Wh", "2,4 Wh", "17 Wh", "60 W"], answer: 0, explain: "$12 \\times 5 = 60$ Wh. Le watt est une unité de puissance, pas d'énergie." },
    { q: "Pour le cadre d'un vélo de course, on choisit un composite à fibre de carbone surtout pour :", choices: ["son faible coût", "sa facilité de recyclage", "sa conductivité électrique", "sa légèreté associée à une grande résistance"], answer: 3, explain: "Le composite est cher et difficile à recycler, mais très léger et très rigide." },
    { q: "Le passage de la lampe à incandescence à la lampe à DEL est :", choices: ["un simple changement d'esthétique", "une rupture technologique : le principe de production de lumière a changé", "un retour en arrière", "sans effet sur la consommation"], answer: 1, explain: "La lumière n'est plus produite par un filament chauffé mais par un composant électronique, beaucoup plus efficace." },
    { q: "Dans une lampe à incandescence, l'énergie électrique est surtout convertie en :", choices: ["énergie lumineuse", "énergie mécanique", "énergie thermique", "énergie chimique"], answer: 2, explain: "L'essentiel de l'énergie est perdu en chaleur : c'est pourquoi son rendement lumineux est très faible." }
  ],
  exercises: [
    {
      title: "Choisir un matériau pour une gamelle de randonnée",
      level: 1,
      statement: `Une entreprise conçoit une gamelle de randonnée qui doit aller sur un réchaud. Contraintes : résister à 300 °C, masse volumique inférieure à 5 g/cm³, bonne conductivité thermique.

| Matériau | Température maximale d'utilisation | Masse volumique (g/cm³) | Conductivité thermique |
|---|---|---|---|
| Acier inoxydable | plus de 800 °C | 7,9 | moyenne |
| Aluminium | environ 400 °C | 2,7 | très bonne |
| Polypropylène | environ 100 °C | 0,9 | très faible |
| Verre | environ 400 °C | 2,5 | faible |

1. À quelle famille appartient chacun de ces matériaux ?
2. Éliminer les matériaux qui ne conviennent pas, en justifiant par une valeur.
3. Quel matériau retenir ?`,
      solution: `**1.** Acier inoxydable et aluminium : **métaux**. Polypropylène : **matière plastique**. Verre : famille des **céramiques et verres**.

**2.**

- Polypropylène : éliminé, il ne résiste qu'à 100 °C environ (il en faut 300).
- Acier inoxydable : éliminé, sa masse volumique est de 7,9 g/cm³, supérieure à 5 g/cm³.
- Verre : il résiste à la chaleur et il est léger, mais sa conductivité thermique est faible (et il est cassant) : il ne convient pas.

**3.** L'**aluminium** : il résiste à 400 °C, sa masse volumique est de 2,7 g/cm³ et sa conductivité thermique est très bonne.`
    },
    {
      title: "Le rendement d'une bouilloire",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Plaque signalétique d'une bouilloire.** 230 V — 2 000 W — capacité 1,7 L.

**Document 2 — Un essai (valeurs rédigées pour l'exercice).** On chauffe 1 L d'eau (soit 1 kg) de 20 °C à 100 °C. La bouilloire s'arrête au bout de 3 min 10 s.

**Document 3 — Une donnée.** Pour élever de 1 °C la température de 1 kg d'eau, il faut lui fournir une énergie de 4 180 J. On rappelle que l'énergie en joules s'obtient en multipliant la puissance en watts par la durée en secondes.

1. Quelle conversion d'énergie la bouilloire réalise-t-elle ? Nommer le composant qui l'assure. (2 points)
2. Calculer l'énergie électrique absorbée par la bouilloire pendant l'essai, en joules. (3 points)
3. Calculer l'énergie utile, reçue par l'eau. (3 points)
4. Calculer le rendement de la bouilloire. Que devient l'énergie restante ? (3 points)
5. Proposer un geste d'utilisation qui évite de gaspiller de l'énergie. (1 point)`,
      hints: ["3 min 10 s = 190 s.", "L'eau s'échauffe de 80 °C."],
      solution: `**1.** La bouilloire convertit l'**énergie électrique en énergie thermique** (chaleur), grâce à sa **résistance chauffante**.

**2.** Durée : $3 \\times 60 + 10 = 190$ s. Énergie absorbée : $E = P \\times t = 2\\,000 \\times 190 = 380\\,000$ J.

**3.** L'eau s'échauffe de $100 - 20 = 80$ °C. Énergie utile : $4\\,180 \\times 1 \\times 80 = 334\\,400$ J.

**4.** Rendement $= \\dfrac{334\\,400}{380\\,000} = 0{,}88$, soit **88 %**. Les 12 % restants ($380\\,000 - 334\\,400 = 45\\,600$ J) sont perdus : ils ont chauffé les parois de la bouilloire et l'air ambiant, et une partie de l'eau s'est évaporée.

**5.** Ne chauffer que la quantité d'eau nécessaire (ou détartrer régulièrement la résistance).`
    },
    {
      title: "Gobelet jetable ou réutilisable ?",
      level: 2,
      brevet: true,
      points: 13,
      statement: `Le foyer d'un collège sert des boissons et hésite entre deux types de gobelets.

**Document 1 — Les étapes de la vie des deux gobelets.**

| Étape | Gobelet en carton jetable | Gobelet réutilisable en polypropylène |
|---|---|---|
| Matières premières | bois, fine couche de plastique | pétrole |
| Fabrication et transport | usine, livraison | usine, livraison |
| Utilisation | un seul usage | lavage après chaque usage |
| Fin de vie | incinération (difficile à recycler) | recyclable |

**Document 2 — Émissions de gaz à effet de serre (valeurs rédigées pour l'exercice, en grammes d'équivalent CO₂).**

| | Gobelet jetable | Gobelet réutilisable |
|---|---|---|
| Fabrication, transport et fin de vie | 30 g par gobelet | 250 g par gobelet |
| Lavage | — | 10 g par usage |

**Document 3.** Le foyer sert 200 boissons par semaine pendant 36 semaines. Un gobelet réutilisable supporte au moins 150 lavages. Le foyer en achèterait 60.

1. Nommer la démarche qui consiste à étudier les impacts d'un objet à chaque étape de sa vie, et citer ces étapes. (3 points)
2. Pour une seule boisson servie, quel gobelet émet le moins ? (1 point)
3. Calculer les émissions totales correspondant à 20 boissons pour chaque solution. (3 points)
4. À partir de combien d'utilisations le gobelet réutilisable devient-il préférable ? (3 points)
5. Calculer les émissions annuelles du foyer pour chaque solution et conclure. (3 points)`,
      hints: ["Question 4 : compare 30 × n et 250 + 10 × n.", "Question 5 : les 60 gobelets servent toute l'année ; chaque boisson servie entraîne un lavage."],
      solution: `**1.** C'est l'**analyse du cycle de vie** (ACV). Étapes : extraction des matières premières, fabrication, transport, utilisation, fin de vie.

**2.** Pour une seule boisson : 30 g pour le jetable, $250 + 10 = 260$ g pour le réutilisable. Le **jetable** émet le moins.

**3.** Pour 20 boissons : jetable, $20 \\times 30 = 600$ g ; réutilisable (un seul gobelet lavé 20 fois), $250 + 20 \\times 10 = 450$ g.

**4.** On cherche $n$ tel que $250 + 10n < 30n$, soit $250 < 20n$, donc $n > 12{,}5$. Le gobelet réutilisable devient préférable **à partir de 13 utilisations**. Vérification : pour 13 usages, $13 \\times 30 = 390$ g contre $250 + 130 = 380$ g.

**5.** Nombre de boissons par an : $200 \\times 36 = 7\\,200$.

- Jetables : $7\\,200 \\times 30 = 216\\,000$ g, soit **216 kg** d'équivalent CO₂.
- Réutilisables : $60 \\times 250 + 7\\,200 \\times 10 = 15\\,000 + 72\\,000 = 87\\,000$ g, soit **87 kg**.

Chaque gobelet sert $7\\,200 \\div 60 = 120$ fois dans l'année, ce qui est inférieur aux 150 lavages supportés : 60 gobelets suffisent. La solution réutilisable émet environ 2,5 fois moins et produit beaucoup moins de déchets : c'est elle qu'il faut retenir, à condition que les gobelets soient effectivement rapportés et réutilisés.`
    },
    {
      title: "L'évolution de l'éclairage",
      level: 2,
      statement: `On compare trois lampes domestiques produisant un éclairage équivalent.

| | Incandescence | Fluocompacte | DEL |
|---|---|---|---|
| Puissance électrique | 60 W | 14 W | 8 W |
| Flux lumineux | 720 lm | 770 lm | 800 lm |
| Durée de vie | 1 000 h | 8 000 h | 20 000 h |

Prix de l'électricité : 0,25 € par kWh.

1. Calculer l'efficacité lumineuse de chaque lampe, en lumens par watt.
2. Calculer l'énergie consommée par chaque lampe pour 1 000 h d'utilisation, en kWh, puis le coût correspondant.
3. Combien de lampes à incandescence faut-il pour éclairer aussi longtemps qu'une seule lampe à DEL ? Quel est l'intérêt pour l'environnement ?
4. Ces trois lampes forment une lignée d'objets. Expliquer ce terme et indiquer ce qui a motivé cette évolution.`,
      solution: `**1.** Incandescence : $720 \\div 60 = 12$ lm/W. Fluocompacte : $770 \\div 14 = 55$ lm/W. DEL : $800 \\div 8 = 100$ lm/W.

**2.**

- Incandescence : $60 \\times 1\\,000 = 60\\,000$ Wh $= 60$ kWh, soit $60 \\times 0{,}25 = 15$ €.
- Fluocompacte : $14$ kWh, soit $3{,}50$ €.
- DEL : $8$ kWh, soit $2$ €.

**3.** $20\\,000 \\div 1\\,000 = 20$ lampes à incandescence pour une seule DEL. On fabrique, transporte et jette vingt fois moins de lampes : moins de matières premières extraites et moins de déchets, en plus de l'économie d'énergie pendant l'utilisation.

**4.** Une **lignée** regroupe des objets qui répondent au même besoin (ici s'éclairer) à des époques différentes, avec des principes techniques différents. L'évolution a été motivée par la recherche d'une consommation d'énergie plus faible et d'une durée de vie plus longue, rendue possible par des progrès scientifiques et techniques (électronique, nouveaux matériaux), et encouragée par la réglementation.`
    },
    {
      title: "Objectif mention : alimenter une station météo autonome",
      level: 3,
      statement: `Des élèves installent une station météo sur le toit du collège. Elle doit fonctionner toute l'année sans raccordement au secteur.

**Données.**

- La station (capteurs, carte, émetteur radio) consomme en moyenne 0,5 W, jour et nuit.
- Panneau solaire envisagé : puissance de 5 W en plein soleil. En hiver, l'ensoleillement du site équivaut à 3 h de plein soleil par jour.
- L'ensemble régulateur et batterie a un rendement de 80 % : seulement 80 % de l'énergie produite par le panneau est restituée à la station.
- Batterie envisagée : 3,7 V, 6 Ah.
- Exigence du cahier des charges : la station doit fonctionner **3 jours consécutifs sans soleil**.

1. Calculer l'énergie consommée par la station en une journée.
2. Calculer l'énergie produite par le panneau un jour d'hiver, puis l'énergie réellement disponible pour la station. Le panneau est-il suffisant ?
3. Calculer l'énergie stockée dans la batterie pleine, puis l'autonomie sans soleil. L'exigence est-elle respectée ?
4. Déterminer la capacité minimale de la batterie (en Ah) permettant de respecter l'exigence.
5. Après trois jours sans soleil, la batterie est vide. Avec le panneau de 5 W, peut-elle se recharger en hiver ? Proposer et justifier par un calcul une modification du système.
6. Citer deux choix d'éco-conception pertinents pour ce projet.`,
      hints: ["Une journée dure 24 h.", "Question 5 : compare l'énergie disponible chaque jour à l'énergie consommée chaque jour."],
      solution: `**1.** $E = P \\times t = 0{,}5 \\times 24 = 12$ Wh par jour.

**2.** Énergie produite : $5 \\times 3 = 15$ Wh. Énergie disponible : $15 \\times 0{,}80 = 12$ Wh. Elle est égale à la consommation quotidienne (12 Wh) : le panneau est **tout juste suffisant**, sans aucune marge.

**3.** Énergie stockée : $3{,}7 \\times 6 = 22{,}2$ Wh. Autonomie : $\\dfrac{22{,}2}{12} = 1{,}85$ jour. Or $1{,}85 < 3$ : l'exigence **n'est pas respectée**.

**4.** Énergie nécessaire pour 3 jours : $3 \\times 12 = 36$ Wh. Capacité : $\\dfrac{36}{3{,}7} \\approx 9{,}73$ Ah. Il faut une batterie d'au moins **10 Ah** sous 3,7 V (soit 37 Wh).

**5.** En hiver, le panneau fournit 12 Wh utilisables par jour et la station en consomme 12 : il ne reste **rien** pour recharger la batterie. Après une période sans soleil, la batterie resterait vide et la station s'arrêterait au moindre jour gris.

Modification : choisir un panneau plus puissant. Avec un panneau de 10 W : $10 \\times 3 \\times 0{,}80 = 24$ Wh disponibles par jour, soit 12 Wh de plus que la consommation. La batterie de 36 Wh serait alors rechargée en $36 \\div 12 = 3$ jours de soleil. (Autre piste : réduire la consommation, par exemple en mettant la carte en veille entre deux mesures.)

**6.** Par exemple : utiliser une source d'énergie renouvelable (c'est le cas) ; choisir un boîtier démontable pour remplacer facilement la batterie et réparer la station ; réutiliser des composants de récupération ; imprimer le boîtier dans un plastique recyclable ou d'origine végétale ; prévoir la collecte de la batterie en fin de vie.`
    }
  ]
});
