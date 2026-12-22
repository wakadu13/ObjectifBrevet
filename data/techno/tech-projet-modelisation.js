OB.add({
  id: "tech-projet-modelisation",
  subject: "techno",
  theme: "Technologie",
  title: "Démarche de projet, modélisation et prototypage",
  order: 6,
  weight: 1,
  summary: `
## L'essentiel

Créer un objet technique ne s'improvise pas : on suit une **démarche de projet**, de l'analyse du besoin jusqu'à la validation d'un prototype. Les outils numériques (maquette 3D, simulation, impression 3D) permettent de **tester avant de fabriquer** et de corriger rapidement. Ce chapitre sert aussi pour présenter un projet à l'épreuve orale.

## Les étapes d'un projet

1. **Analyser le besoin** : à qui l'objet rend-il service, dans quel but ?
2. **Rédiger le cahier des charges** : fonctions, critères, niveaux, contraintes.
3. **Rechercher des solutions** : croquis, schémas, comparaison de plusieurs idées, choix argumenté.
4. **Modéliser et simuler** : maquette numérique, vérification virtuelle.
5. **Réaliser un prototype**.
6. **Tester et valider** : comparer les mesures au cahier des charges.
7. **Améliorer** si nécessaire, puis présenter le projet.

> La démarche est **itérative** : si un test échoue, on revient à une étape précédente (solution, modèle ou programme), on corrige, puis on teste de nouveau.

## Organiser le travail

- **Répartir les tâches** selon les compétences et donner des **rôles** (chef de projet, responsable de la modélisation, de la programmation, des tests, de la communication).
- Établir un **planning**. Le **diagramme de Gantt** représente chaque tâche par une barre dont la longueur correspond à sa durée, placée sur un calendrier.
- Repérer les **antériorités** : une tâche ne peut commencer que lorsque celles dont elle dépend sont terminées. Des tâches indépendantes peuvent être menées **en parallèle** par des élèves différents.

La durée du projet est celle du **plus long enchaînement** de tâches dépendantes. Tout retard sur cet enchaînement retarde la fin du projet ; les autres tâches disposent d'une **marge**.

## Représenter une idée

| Représentation | Caractéristiques | Usage |
|---|---|---|
| **Croquis** | dessin à main levée, rapide, annoté | chercher et communiquer une idée |
| **Schéma** | représentation simplifiée avec des symboles normalisés | expliquer un fonctionnement (circuit, mécanisme) |
| **Plan** | dessin précis, coté, à l'**échelle** | fabriquer |
| **Maquette numérique** | modèle 3D réalisé avec un logiciel de CAO | visualiser, simuler, fabriquer |

> Échelle $= \\dfrac{\\text{dimension sur le dessin}}{\\text{dimension réelle}}$. À l'échelle 1/20, 1 cm sur le plan représente 20 cm en réalité.

## La maquette numérique et la simulation

En **CAO** (conception assistée par ordinateur), un modeleur volumique construit une pièce à partir d'une **esquisse** en 2D, à laquelle on donne du volume (**extrusion**, révolution), puis que l'on modifie (enlèvement de matière, perçage, congé). Les pièces sont ensuite réunies dans un **assemblage**.

La maquette numérique permet de vérifier les formes et l'encombrement, de calculer la masse, et de **simuler** un comportement : résistance à un effort, mouvement d'un mécanisme, fonctionnement d'un programme. Simuler évite de gaspiller du temps et de la matière. Une simulation repose sur un **modèle** simplifié : ses résultats doivent être confirmés par des essais réels.

## Du modèle au prototype

- **Maquette** : représentation de l'objet, souvent à échelle réduite, qui ne fonctionne pas forcément.
- **Prototype** : premier exemplaire **fonctionnel**, destiné aux tests.

Procédés de fabrication rapide :

| Procédé | Principe |
|---|---|
| **Impression 3D** (fabrication additive) | dépôt de matière fondue **couche par couche** (fil de PLA, par exemple) |
| Découpe laser | découpe de plaques (bois, carton, acrylique) selon un tracé 2D |
| Fraisage numérique | enlèvement de matière dans un bloc (fabrication soustractive) |

Chaîne numérique de l'impression 3D : modèle CAO → export au format **STL** → logiciel **trancheur**, qui découpe le modèle en couches et calcule les trajectoires → imprimante.

## Tester et valider

Un test suit un **protocole** : ce que l'on mesure, avec quel instrument, dans quelles conditions. On compare chaque **valeur mesurée** au **niveau** attendu, on note l'écart, et l'on conclut : validé, ou à améliorer.

## Pièges classiques

- Fabriquer avant d'avoir un cahier des charges : on ne peut rien valider.
- Confondre maquette et prototype, croquis et plan.
- Additionner les durées de toutes les tâches pour obtenir la durée du projet, alors que certaines se déroulent en parallèle.
- Se tromper de sens pour l'échelle : dimension réelle = dimension sur le plan **÷** échelle.
`,
  cards: [
    { q: "Cite dans l'ordre les grandes étapes d'un projet technique.", a: "Analyse du besoin, cahier des charges, recherche de solutions, modélisation et simulation, prototype, tests et validation, amélioration." },
    { q: "Que signifie « démarche itérative » ?", a: "On revient à une étape précédente pour corriger quand un test échoue, puis on teste de nouveau." },
    { q: "Qu'est-ce qu'un diagramme de Gantt ?", a: "Un planning où chaque tâche est représentée par une barre proportionnelle à sa durée, placée sur un calendrier." },
    { q: "Qu'est-ce qu'une antériorité entre deux tâches ?", a: "Une tâche doit être terminée avant qu'une autre puisse commencer." },
    { q: "Comment détermine-t-on la durée minimale d'un projet ?", a: "C'est la durée du plus long enchaînement de tâches dépendantes ; les tâches indépendantes se font en parallèle." },
    { q: "Quelle différence entre un croquis et un plan ?", a: "Le croquis est un dessin rapide à main levée pour chercher une idée ; le plan est précis, coté et à l'échelle, pour fabriquer." },
    { q: "Que signifie l'échelle 1/50 ?", a: "1 cm sur le dessin représente 50 cm dans la réalité." },
    { q: "Que signifie CAO ?", a: "Conception assistée par ordinateur : on crée une maquette numérique 3D de l'objet." },
    { q: "Qu'est-ce qu'une extrusion en CAO ?", a: "L'opération qui donne une épaisseur à une esquisse 2D pour créer un volume." },
    { q: "À quoi sert une simulation ?", a: "À prévoir le comportement de l'objet (résistance, mouvement, programme) avant de le fabriquer, pour gagner du temps et de la matière." },
    { q: "Quelle différence entre une maquette et un prototype ?", a: "La maquette représente l'objet, souvent à échelle réduite ; le prototype est un premier exemplaire fonctionnel destiné aux tests." },
    { q: "Quel est le principe de l'impression 3D ?", a: "La fabrication additive : la matière est déposée couche par couche à partir d'un modèle numérique." },
    { q: "Quel est le rôle du logiciel trancheur ?", a: "Découper le modèle 3D (fichier STL) en couches et calculer les trajectoires de l'imprimante." },
    { q: "Comment valide-t-on un prototype ?", a: "En suivant un protocole de test et en comparant chaque mesure au niveau fixé par le cahier des charges." }
  ],
  qcm: [
    { q: "Quelle étape vient en premier dans un projet ?", choices: ["la fabrication du prototype", "l'analyse du besoin", "la modélisation 3D", "les tests"], answer: 1, explain: "Sans besoin clairement défini, on ne peut ni rédiger le cahier des charges ni juger les solutions." },
    { q: "Sur un plan à l'échelle 1/25, une cloison mesure 12 cm. Sa longueur réelle est de :", choices: ["3 m", "0,48 cm", "30 cm", "25 m"], answer: 0, explain: "$12 \\times 25 = 300$ cm, soit 3 m." },
    { q: "Dans un diagramme de Gantt, la longueur d'une barre représente :", choices: ["le coût de la tâche", "le nombre d'élèves", "l'importance de la tâche", "la durée de la tâche"], answer: 3, explain: "Chaque barre s'étend de la date de début à la date de fin de la tâche." },
    { q: "Deux tâches indépendantes durent 3 séances et 5 séances. Menées en parallèle par deux groupes, elles sont terminées en :", choices: ["8 séances", "3 séances", "5 séances", "2 séances"], answer: 2, explain: "Elles se déroulent en même temps : la durée est celle de la plus longue." },
    { q: "L'impression 3D par dépôt de fil est un procédé :", choices: ["par enlèvement de matière", "par ajout de matière, couche par couche", "de pliage", "de moulage"], answer: 1, explain: "C'est une fabrication additive, à la différence du fraisage, qui est soustractif." },
    { q: "Le format de fichier couramment envoyé au logiciel trancheur est :", choices: ["STL", "MP3", "PDF", "JPEG"], answer: 0, explain: "Le fichier STL décrit la surface du modèle 3D par des triangles." },
    { q: "Un prototype mesure 210 g alors que le cahier des charges impose 200 g maximum. Il faut :", choices: ["valider le prototype", "supprimer l'exigence", "recommencer l'analyse du besoin", "modifier la conception puis refaire le test"], answer: 3, explain: "L'exigence n'est pas respectée : on revient à la modélisation pour alléger la pièce (démarche itérative)." },
    { q: "L'intérêt principal de la simulation est :", choices: ["de remplacer définitivement les essais réels", "de rendre l'objet plus esthétique", "de détecter des défauts avant de fabriquer", "d'imprimer plus vite"], answer: 2, explain: "Elle économise du temps et de la matière, mais ses résultats doivent être confirmés par des tests réels." },
    { q: "En CAO, pour créer un cylindre plein à partir d'un cercle, on utilise :", choices: ["un assemblage", "une extrusion", "une mise en plan", "un tranchage"], answer: 1, explain: "L'extrusion donne une hauteur à l'esquisse circulaire." },
    { q: "Un croquis est :", choices: ["un dessin coté à l'échelle", "un fichier 3D", "un programme", "un dessin à main levée, annoté, pour exprimer une idée"], answer: 3, explain: "Il sert à la recherche de solutions ; le plan et la maquette numérique viennent ensuite." }
  ],
  exercises: [
    {
      title: "Étapes et échelle",
      level: 1,
      statement: `Une classe conçoit une passerelle miniature pour un concours.

1. Remettre dans l'ordre les étapes suivantes : tester la résistance du prototype ; rédiger le cahier des charges ; dessiner des croquis de plusieurs solutions ; analyser le besoin ; modéliser la passerelle en CAO ; fabriquer le prototype.
2. La passerelle réelle dont s'inspirent les élèves mesure 18 m de long. Ils réalisent une maquette à l'échelle 1/30. Quelle est la longueur de la maquette ?
3. Sur la maquette, la largeur est de 8 cm. Quelle est la largeur réelle ?`,
      solution: `**1.** Analyser le besoin → rédiger le cahier des charges → dessiner des croquis de plusieurs solutions → modéliser la passerelle en CAO → fabriquer le prototype → tester la résistance du prototype.

**2.** $18$ m $= 1\\,800$ cm. $1\\,800 \\div 30 = 60$ cm.

**3.** $8 \\times 30 = 240$ cm, soit **2,40 m**.`
    },
    {
      title: "Planifier le projet « nichoir connecté »",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Le projet (rédigé pour l'exercice).** Une équipe de quatre élèves conçoit un nichoir équipé d'un capteur qui compte les entrées et sorties des oiseaux et envoie les données à un téléphone. Elle dispose de 13 séances.

**Document 2 — Liste des tâches.**

| Tâche | Description | Durée (séances) | Tâches à terminer avant |
|---|---|---|---|
| A | Analyse du besoin et cahier des charges | 2 | — |
| B | Recherche de solutions, croquis | 2 | A |
| C | Modélisation du nichoir en CAO | 3 | B |
| D | Programmation de la carte et du capteur | 4 | B |
| E | Fabrication des pièces (découpe laser et impression 3D) | 2 | C |
| F | Assemblage du nichoir et de l'électronique | 1 | D et E |
| G | Tests et validation | 2 | F |

1. Associer chacune des tâches A, C, E et G à l'étape de la démarche de projet correspondante. (4 points)
2. Quelles tâches peuvent être menées en parallèle ? Justifier. (3 points)
3. Calculer la durée de l'enchaînement A, B, C, E, F, G, puis celle de l'enchaînement A, B, D, F, G. (4 points)
4. En déduire la durée minimale du projet. L'équipe peut-elle tenir le délai ? (3 points)
5. L'imprimante 3D tombe en panne : la tâche E dure 2 séances de plus. Quelle est la conséquence ? (3 points)
6. La programmation (tâche D) prend une séance de retard. Le projet est-il retardé ? (3 points)
7. Proposer une répartition des rôles entre les quatre élèves. (2 points)
8. Lors des tests, le capteur compte deux passages quand un seul oiseau entre. Que doit faire l'équipe ? (3 points)`,
      hints: ["La tâche F ne peut commencer que lorsque D et E sont toutes deux terminées."],
      solution: `**1.** A : analyse du besoin et rédaction du cahier des charges. C : modélisation. E : réalisation du prototype. G : tests et validation.

**2.** Les tâches **C et D** (et aussi **D et E**) peuvent être menées en parallèle : C et D ne dépendent toutes deux que de B, et pas l'une de l'autre. Une partie de l'équipe modélise puis fabrique pendant que l'autre programme.

**3.**

- A, B, C, E, F, G : $2 + 2 + 3 + 2 + 1 + 2 = 12$ séances.
- A, B, D, F, G : $2 + 2 + 4 + 1 + 2 = 11$ séances.

**4.** La durée minimale est celle du plus long enchaînement : **12 séances**. L'équipe dispose de 13 séances : le délai peut être tenu, avec **une séance de marge**.

**5.** L'enchaînement A, B, C, E, F, G passe à $12 + 2 = 14$ séances. Or $14 > 13$ : le projet aurait **une séance de retard**. Il faut réagir : utiliser une autre imprimante, fabriquer toutes les pièces à la découpe laser, ou simplifier les pièces.

**6.** L'enchaînement A, B, D, F, G passe de 11 à 12 séances, ce qui égale l'autre enchaînement sans le dépasser : la durée du projet reste de 12 séances. Le projet **n'est pas retardé**, car la tâche D disposait d'une séance de marge.

**7.** Par exemple : un chef de projet qui suit le planning et participe aux tests ; un responsable de la modélisation CAO ; un responsable de la programmation ; un responsable de la fabrication et de l'assemblage. Tous participent à l'analyse du besoin et à la présentation.

**8.** Le test révèle un écart par rapport au cahier des charges : le prototype n'est pas validé. L'équipe doit rechercher la cause (par exemple le capteur détecte l'oiseau deux fois pendant son passage), **corriger le programme** (en ignorant une nouvelle détection pendant un court délai) ou la position du capteur, puis **refaire le test**. C'est le caractère itératif de la démarche.`
    },
    {
      title: "Imprimer un support de téléphone",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Le projet (rédigé pour l'exercice).** Chaque élève d'une classe de 28 conçoit en CAO puis imprime en 3D un support de téléphone.

**Document 2 — Extrait du cahier des charges.**

| Fonction | Critère | Niveau |
|---|---|---|
| Maintenir le téléphone incliné | angle par rapport à l'horizontale | 60°, à ± 5° |
| Accepter différents téléphones avec coque | largeur de la rainure | 13 mm minimum |
| Rester stable | pas de basculement avec un téléphone de 250 g | exigé |
| Limiter la matière | masse du support | 35 g maximum |

**Document 3 — Informations données par le logiciel trancheur pour le modèle de Lina.** Masse de PLA : 32 g. Durée d'impression : 2 h 40 min.

**Document 4 — Données.** Une bobine de 1 kg de PLA coûte 22 €. L'imprimante consomme en moyenne 120 W. Prix de l'électricité : 0,25 € par kWh. Masse volumique du PLA : 1,24 g/cm³.

**Document 5 — Tests sur le prototype de Lina.** Angle mesuré : 63°. Largeur de la rainure : 12 mm. Stable avec un téléphone de 250 g. Masse mesurée : 32 g.

1. Décrire la chaîne numérique qui mène du modèle 3D à la pièce imprimée. (4 points)
2. Calculer le volume de PLA utilisé pour le support. (3 points)
3. Calculer le coût de la matière pour un support. (3 points)
4. Calculer l'énergie consommée par l'imprimante pour un support, puis son coût. (4 points)
5. Le collège possède 4 imprimantes. Combien d'heures de fonctionnement faut-il au total pour la classe, et combien d'heures par imprimante ? (4 points)
6. Comparer les résultats des tests au cahier des charges. Le prototype de Lina est-il validé ? (5 points)
7. Quelle étape Lina doit-elle reprendre ? Pourquoi la CAO facilite-t-elle cette correction ? (2 points)`,
      hints: ["Volume = masse ÷ masse volumique.", "2 h 40 min = 160 min ; convertis en heures pour calculer l'énergie."],
      solution: `**1.** Le modèle est créé dans un logiciel de **CAO**, puis exporté au format **STL**. Le logiciel **trancheur** le découpe en couches, calcule les trajectoires de la buse et produit le fichier de commandes. L'**imprimante 3D** dépose alors le PLA fondu couche par couche.

**2.** $V = \\dfrac{m}{\\rho} = \\dfrac{32}{1{,}24} \\approx 25{,}8$ cm³.

**3.** 1 kg $= 1\\,000$ g coûte 22 €, soit $0{,}022$ € par gramme. $32 \\times 0{,}022 = 0{,}704$ €, soit environ **0,70 €**.

**4.** Durée : 2 h 40 min $= 160$ min $= \\dfrac{160}{60}$ h $\\approx 2{,}67$ h. Énergie : $120 \\times \\dfrac{160}{60} = 320$ Wh $= 0{,}32$ kWh. Coût : $0{,}32 \\times 0{,}25 = 0{,}08$ €.

**5.** Durée totale : $28 \\times 160 = 4\\,480$ min, soit $4\\,480 \\div 60 \\approx 74{,}7$ h (74 h 40 min). Avec 4 imprimantes, chacune imprime 7 supports : $7 \\times 160 = 1\\,120$ min, soit **18 h 40 min** par imprimante.

**6.**

| Critère | Niveau attendu | Mesure | Conclusion |
|---|---|---|---|
| Angle | entre 55° et 65° | 63° | respecté |
| Largeur de la rainure | 13 mm minimum | 12 mm | **non respecté** |
| Stabilité avec 250 g | exigée | stable | respecté |
| Masse | 35 g maximum | 32 g | respecté |

Trois exigences sur quatre sont satisfaites, mais la rainure est trop étroite de 1 mm : le prototype **n'est pas validé**.

**7.** Lina doit reprendre la **modélisation** : modifier la cote de la rainure (13 mm ou un peu plus), puis réimprimer et refaire les tests. En CAO, il suffit de changer la valeur de la cote dans l'esquisse : le modèle se met à jour automatiquement, sans tout redessiner. Elle devra vérifier que la masse reste inférieure à 35 g.`
    },
    {
      title: "Choisir une version grâce à la simulation",
      level: 2,
      statement: `Des élèves conçoivent une équerre de fixation pour une étagère, imprimée en 3D. Ils en modélisent trois versions et simulent l'effet d'une charge de 50 N appliquée à l'extrémité.

| Version | Description | Masse | Déformation maximale simulée |
|---|---|---|---|
| A | équerre fine, sans renfort | 18 g | 4,2 mm |
| B | équerre fine avec une nervure de renfort | 21 g | 1,1 mm |
| C | équerre pleine et épaisse | 35 g | 0,6 mm |

Cahier des charges : déformation inférieure à 1,5 mm sous 50 N ; masse inférieure à 25 g.

1. Quelle masse faut-il suspendre pour exercer une charge d'environ 50 N ? (On prendra un poids de 10 N par kilogramme.)
2. Éliminer les versions qui ne conviennent pas, en justifiant.
3. Quelle version retenir ? Qu'apporte la nervure ?
4. Quel est l'intérêt d'avoir simulé avant d'imprimer ? Pourquoi faut-il tout de même réaliser un essai réel ?`,
      solution: `**1.** $50 \\div 10 = 5$ kg.

**2.** Version A : déformation de 4,2 mm, supérieure à 1,5 mm : éliminée. Version C : masse de 35 g, supérieure à 25 g : éliminée (bien qu'elle soit la plus rigide).

**3.** La **version B** : déformation de 1,1 mm (inférieure à 1,5 mm) et masse de 21 g (inférieure à 25 g). La nervure rigidifie fortement l'équerre : pour 3 g de matière en plus par rapport à la version A, la déformation est presque divisée par 4 ($4{,}2 \\div 1{,}1 \\approx 3{,}8$). Bien placer la matière est plus efficace que d'en ajouter partout.

**4.** La simulation a permis de comparer trois versions **sans les fabriquer** : économie de temps, de matière et d'énergie. Mais elle repose sur un modèle simplifié (matériau supposé parfait, alors qu'une pièce imprimée est faite de couches superposées, moins résistantes dans certaines directions). Un **essai réel**, en suspendant 5 kg et en mesurant la déformation, est donc nécessaire pour valider le prototype.`
    },
    {
      title: "Objectif mention : du prototype à la petite série",
      level: 3,
      statement: `Une mini-entreprise de collégiens veut vendre un porte-clés lumineux. Le boîtier peut être fabriqué de deux façons.

| | Impression 3D | Moulage par injection (sous-traité) |
|---|---|---|
| Coût fixe de départ | 0 € (imprimantes du collège) | 1 500 € (fabrication du moule) |
| Coût par boîtier | 1,20 € | 0,15 € |
| Durée par boîtier | 45 min par imprimante | quelques secondes |
| Modification de la forme | immédiate, en changeant le modèle | impossible sans refaire le moule |

Le collège dispose de 3 imprimantes, utilisables 6 h par jour.

1. Calculer le coût total de fabrication de 200 boîtiers avec chaque procédé.
2. À partir de combien de boîtiers l'injection devient-elle moins chère que l'impression 3D ? Poser et résoudre une inéquation.
3. Combien de boîtiers les trois imprimantes peuvent-elles produire par jour ? Combien de jours faut-il pour en produire 200 ?
4. Après la vente des 50 premiers porte-clés, des clients signalent que le bouton est difficile à presser. Expliquer en quoi cela oriente le choix du procédé pour la suite.
5. Rédiger une recommandation argumentée pour une production de 200 porte-clés, puis indiquer à quelle condition ce choix devrait être revu. Préciser à quelles étapes de la démarche de projet correspondent le retour des clients et la modification du boîtier.`,
      hints: ["Coût total = coût fixe + coût par boîtier × nombre de boîtiers.", "Question 2 : compare 1,20 × n et 1 500 + 0,15 × n."],
      solution: `**1.**

- Impression 3D : $200 \\times 1{,}20 = 240$ €.
- Injection : $1\\,500 + 200 \\times 0{,}15 = 1\\,500 + 30 = 1\\,530$ €.

**2.** On cherche $n$ tel que $1\\,500 + 0{,}15n < 1{,}20n$, soit $1\\,500 < 1{,}05n$, donc $n > \\dfrac{1\\,500}{1{,}05} \\approx 1\\,428{,}6$. L'injection devient moins chère **à partir de 1 429 boîtiers**.

**3.** Une imprimante fonctionne $6 \\times 60 = 360$ min par jour et produit $360 \\div 45 = 8$ boîtiers. Les trois imprimantes en produisent $3 \\times 8 = 24$ par jour. Pour 200 boîtiers : $200 \\div 24 \\approx 8{,}3$, soit **9 jours** de fonctionnement.

**4.** Le produit n'est pas encore au point : il faut modifier la forme du boîtier. Avec l'impression 3D, il suffit de corriger le modèle CAO et d'imprimer la nouvelle version, sans surcoût. Avec l'injection, il faudrait refaire un moule à 1 500 €. Tant que la conception peut encore évoluer, le procédé le plus **flexible** est préférable.

**5.** Pour 200 porte-clés, il faut choisir l'**impression 3D** : elle coûte 240 € contre 1 530 € pour l'injection, elle permet d'améliorer le boîtier après les premiers retours, et le délai de 9 jours reste acceptable. Ses limites sont la durée de fabrication et la mobilisation des imprimantes du collège.

Ce choix devrait être revu si la demande dépassait environ 1 430 exemplaires **et** si la forme du boîtier était définitivement validée : l'injection deviendrait alors plus économique et beaucoup plus rapide.

Le retour des clients correspond à l'étape de **test et de validation** (en conditions réelles d'usage) ; la modification du boîtier est un retour à l'étape de **modélisation**, suivie d'un nouveau prototype et de nouveaux tests : c'est la démarche itérative.`
    }
  ]
});
