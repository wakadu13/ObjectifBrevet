OB.add({
  id: "sciences-methode-epreuve",
  subject: "physique",
  theme: "Épreuve",
  title: "Réussir l'épreuve de sciences",
  order: 12,
  weight: 3,
  summary: `
## L'épreuve en bref

L'épreuve écrite de sciences du brevet dure **1 heure**. Elle porte sur **deux disciplines** parmi les trois suivantes : **physique-chimie, SVT et technologie**. Les deux disciplines retenues sont communiquées quelques semaines avant l'examen ; il faut donc réviser les trois pendant l'année. Chaque discipline donne lieu à un exercice d'environ **30 minutes**, souvent réunis par un thème commun.

Le sujet s'appuie toujours sur des **documents** (textes, tableaux, graphiques, schémas, résultats d'expériences). Le barème est indiqué sur le sujet : il sert à répartir son temps.

> Gestion du temps : 30 minutes par discipline, pas davantage. Commencer par 2 minutes de lecture de l'ensemble de l'exercice, garder 2 minutes à la fin pour vérifier unités et phrases de conclusion.

## Comprendre les verbes de consigne

| Consigne | Ce qui est attendu |
|---|---|
| Citer, nommer, indiquer, relever | une réponse courte, sans justification |
| Décrire | dire ce que l'on voit (évolution d'une courbe, observation), avec des valeurs |
| Expliquer, justifier | donner la raison, avec « car », « donc », en s'appuyant sur un document ou une connaissance |
| Calculer | formule littérale, application numérique, unité |
| Déduire, conclure | utiliser le résultat précédent pour répondre |
| Montrer que | le résultat est donné : il faut détailler le raisonnement qui y mène |

## Exploiter les documents

1. Lire le **titre**, la légende et, pour un graphique, les **grandeurs et unités** portées sur les axes.
2. Pour extraire une valeur d'un graphique : partir de l'axe, tracer les pointillés jusqu'à la courbe, lire sur l'autre axe. Pour un tableau : repérer la bonne ligne et la bonne colonne.
3. **Citer sa source** : « D'après le document 2, … ».
4. **Croiser** les documents : une question de synthèse demande presque toujours de combiner une donnée d'un document avec un résultat ou une connaissance.

## Rédiger un calcul

> Trois étapes obligatoires : **formule littérale**, **application numérique** avec les valeurs converties, **résultat avec son unité**. Puis une phrase de conclusion.

Exemple : « $v = \\dfrac{d}{t} = \\dfrac{2\\,400}{72} \\approx 33$ m/s. La voiture roule à environ 33 m/s. »

- **Unités** : convertir avant de calculer (g en kg, mA en A, km/h en m/s, min en s ou en h).
- **Chiffres significatifs** : ne pas recopier tous les chiffres de la calculatrice. On arrondit le résultat avec autant de chiffres significatifs que la donnée la moins précise (souvent 2 ou 3).
- **Ordre de grandeur** : vérifier que le résultat est vraisemblable (une vitesse de marche de 500 m/s signale une erreur).

## Rédiger une réponse argumentée

Structure efficace : **« Je vois que… »** (information tirée d'un document, avec des valeurs), **« Or je sais que… »** (connaissance du cours), **« Donc… »** (conclusion qui répond à la question).

## La démarche expérimentale

| Étape | Contenu |
|---|---|
| Problème | la question à laquelle on cherche à répondre |
| Hypothèse | une réponse possible, que l'on peut tester : « Je suppose que… » |
| Protocole | liste du matériel, étapes numérotées avec des verbes à l'infinitif, schéma légendé |
| Observations, mesures | ce que l'on voit ou mesure, sans interpréter |
| Interprétation, conclusion | ce que l'on en déduit ; l'hypothèse est **validée** ou **réfutée** |

> Dans une expérience, on ne fait varier qu'**un seul paramètre à la fois**, et on garde une expérience **témoin** pour comparer.

## Pièges classiques

- Répondre sans utiliser les documents, ou recopier un document sans répondre à la question.
- Donner un résultat sans unité, ou sans formule littérale.
- Confondre observation (« l'eau de chaux se trouble ») et interprétation (« il s'est formé du dioxyde de carbone »).
- Passer 45 minutes sur la première discipline.
- Laisser une question blanche : une formule juste ou une lecture correcte de document rapporte des points.
`,
  cards: [
    { q: "Quelle est la durée de l'épreuve de sciences du brevet et sur quoi porte-t-elle ?", a: "1 heure, sur deux disciplines parmi physique-chimie, SVT et technologie (environ 30 minutes chacune)." },
    { q: "Quelles sont les trois étapes de la rédaction d'un calcul ?", a: "Formule littérale, application numérique (valeurs converties), résultat avec son unité — puis une phrase de conclusion." },
    { q: "Que faut-il regarder en premier sur un graphique ?", a: "Le titre, puis les grandeurs et les unités portées sur chaque axe (et l'échelle)." },
    { q: "Quelle différence entre « décrire » et « expliquer » ?", a: "Décrire : dire ce que l'on observe, avec des valeurs. Expliquer : donner la cause, en s'appuyant sur ses connaissances ou un document." },
    { q: "Que demande la consigne « montrer que » ?", a: "Le résultat est donné dans l'énoncé : il faut détailler le raisonnement ou le calcul qui y conduit." },
    { q: "Quelles sont les étapes de la démarche expérimentale ?", a: "Problème, hypothèse, protocole (expérience), observations ou mesures, interprétation et conclusion." },
    { q: "Qu'est-ce qu'une hypothèse ?", a: "Une réponse possible au problème posé, que l'on peut tester par une expérience." },
    { q: "Que doit contenir un protocole expérimental ?", a: "La liste du matériel, les étapes numérotées (verbes à l'infinitif) et, si possible, un schéma légendé." },
    { q: "Quelle règle faut-il respecter pour tester l'influence d'un paramètre ?", a: "Ne faire varier qu'un seul paramètre à la fois, les autres restant identiques, et comparer à une expérience témoin." },
    { q: "Quelle différence entre une observation et une interprétation ?", a: "L'observation est ce que l'on voit ou mesure ; l'interprétation est ce que l'on en déduit grâce à ses connaissances." },
    { q: "Comment structurer une réponse argumentée ?", a: "« Je vois que… » (document), « Or je sais que… » (cours), « Donc… » (conclusion)." },
    { q: "Comment choisir le nombre de chiffres d'un résultat ?", a: "On arrondit avec autant de chiffres significatifs que la donnée la moins précise, sans recopier tout l'affichage de la calculatrice." },
    { q: "Quelles conversions faut-il maîtriser en physique-chimie ?", a: "g ↔ kg, mA ↔ A, mL ↔ L, min ↔ s ou h, km/h ↔ m/s (diviser ou multiplier par 3,6), kWh ↔ J." },
    { q: "Comment reconnaît-on une situation de proportionnalité sur un graphique ?", a: "Les points sont alignés sur une droite qui passe par l'origine." }
  ],
  qcm: [
    { q: "Lors de l'épreuve de sciences, combien de disciplines sont évaluées ?", choices: ["une seule, tirée au sort", "deux parmi physique-chimie, SVT et technologie", "les trois, 20 minutes chacune", "uniquement la physique-chimie"], answer: 1, explain: "L'épreuve d'une heure porte sur deux des trois disciplines scientifiques et technologiques, à raison d'environ 30 minutes chacune." },
    { q: "Laquelle de ces réponses à « Calculer le poids d'un objet de 2 kg » est la mieux rédigée ?", choices: ["20", "$2 \\times 9{,}8 = 19{,}6$", "$P = 19{,}6$", "$P = m \\times g = 2 \\times 9{,}8 = 19{,}6$ N"], answer: 3, explain: "On attend la formule littérale, l'application numérique et l'unité." },
    { q: "« L'eau de chaux se trouble » est :", choices: ["une observation", "une hypothèse", "une interprétation", "un protocole"], answer: 0, explain: "C'est ce que l'on voit. L'interprétation serait : « il s'est formé du dioxyde de carbone »." },
    { q: "On veut savoir si la température de l'eau influe sur la vitesse de dissolution du sucre. Il faut :", choices: ["changer la température et la quantité de sucre en même temps", "utiliser un seul bécher d'eau chaude", "ne faire varier que la température, en gardant la même masse de sucre et le même volume d'eau", "agiter seulement le bécher d'eau froide"], answer: 2, explain: "Pour conclure sur l'effet d'un paramètre, il doit être le seul à varier entre les expériences." },
    { q: "La calculatrice affiche 33,33333 pour une vitesse calculée à partir de $d = 2{,}4$ km et $t = 72$ s. On écrit :", choices: ["$v = 33{,}33333$ m/s", "$v \\approx 33$ m/s", "$v = 33{,}33333$", "$v \\approx 30$ m/s"], answer: 1, explain: "Les données ont deux chiffres significatifs : on arrondit le résultat à 33 m/s, avec l'unité." },
    { q: "La consigne « Justifier » demande :", choices: ["de recopier le document", "de répondre par oui ou par non", "de faire un schéma", "de donner la raison, en s'appuyant sur un document ou sur le cours"], answer: 3, explain: "Une justification relie la réponse à une preuve : valeur lue, loi, définition, calcul." },
    { q: "Sur un graphique, les points sont alignés sur une droite passant par l'origine. Les deux grandeurs sont :", choices: ["proportionnelles", "égales", "indépendantes", "inversement proportionnelles"], answer: 0, explain: "Une droite passant par l'origine traduit une relation de proportionnalité (par exemple $U = R \\times I$ ou $P = m \\times g$)." },
    { q: "Une hypothèse est :", choices: ["le résultat d'une mesure", "la liste du matériel", "une réponse possible au problème, à tester", "la conclusion de l'expérience"], answer: 2, explain: "L'hypothèse se formule avant l'expérience ; celle-ci permet de la valider ou de la réfuter." },
    { q: "Il reste 5 minutes et une question de calcul n'est pas traitée. Le mieux est :", choices: ["de la laisser blanche", "d'écrire au moins la formule littérale et les conversions", "de recopier l'énoncé", "de donner un nombre au hasard"], answer: 1, explain: "Une formule juste et des données correctement converties sont valorisées, même sans résultat final." }
  ],
  exercises: [
    {
      title: "Lire un tableau et un graphique",
      level: 1,
      statement: `On chauffe de l'eau dans un ballon et on relève sa température au cours du temps.

**Document — Relevés**

| Temps (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|---|
| Température (°C) | 20 | 40 | 60 | 80 | 100 | 100 | 100 |

On trace le graphique de la température en fonction du temps.

1. Quelle grandeur porte-t-on en abscisse ? en ordonnée ? Avec quelles unités ?
2. Quelle est la température de l'eau à la date 6 min ?
3. Au bout de combien de temps l'eau atteint-elle 50 °C ? Expliquer la méthode.
4. Décrire l'évolution de la température.
5. Interpréter la seconde partie de la courbe.`,
      solution: `**1.** En abscisse : le **temps**, en minutes. En ordonnée : la **température**, en degrés Celsius.

**2.** D'après le tableau, à 6 min la température est de **80 °C**.

**3.** 50 °C est à mi-chemin entre 40 °C (2 min) et 60 °C (4 min), et la température augmente régulièrement : l'eau atteint 50 °C au bout de **3 min**. Sur le graphique, on part de 50 °C sur l'axe des ordonnées, on rejoint la courbe horizontalement, puis on descend verticalement lire la date sur l'axe des abscisses.

**4.** De 0 à 8 min, la température **augmente régulièrement** de 20 °C à 100 °C (20 °C toutes les 2 minutes). À partir de 8 min, elle **reste constante** à 100 °C.

**5.** Le palier à 100 °C correspond à l'**ébullition** de l'eau : pendant le changement d'état d'un corps pur, la température ne varie pas.`
    },
    {
      title: "Sujet type : la trottinette électrique (physique-chimie, 30 min)",
      level: 2,
      brevet: true,
      points: 10,
      statement: `De plus en plus de personnes utilisent une trottinette électrique pour leurs déplacements en ville.

**Document 1 — Fiche technique (rédigée pour l'exercice)**

| Caractéristique | Valeur |
|---|---|
| Masse de la trottinette | 14 kg |
| Vitesse maximale | 25 km/h |
| Tension de la batterie | 36 V |
| Énergie stockée dans la batterie chargée | 280 Wh |
| Puissance nominale du moteur | 250 W |
| Autonomie annoncée | « jusqu'à 30 km » |

**Document 2 — Fonctionnement**

La batterie alimente un moteur électrique placé dans la roue. Lorsque la trottinette roule, le moteur et la batterie s'échauffent légèrement.

1. Recopier et compléter la chaîne énergétique du moteur : énergie … → [moteur] → énergie … (utile) + énergie … (dissipée).
2. Convertir la vitesse maximale en m/s. Arrondir au centième.
3. Une utilisatrice de masse 56 kg roule à la vitesse maximale. Calculer l'énergie cinétique de l'ensemble {trottinette + utilisatrice}.
4. Calculer l'intensité du courant qui traverse le moteur lorsqu'il fonctionne à sa puissance nominale.
5. Calculer la durée pendant laquelle la batterie peut alimenter le moteur à sa puissance nominale. Donner le résultat en heures, puis en heures et minutes.
6. En déduire la distance parcourue pendant cette durée à la vitesse maximale. L'autonomie annoncée par le fabricant est-elle plausible ? Argumenter.`,
      hints: ["Question 3 : n'oublie pas d'additionner les masses et d'utiliser la vitesse en m/s.", "Question 5 : $E = P \\times t$ avec $E$ en Wh et $P$ en W donne $t$ en heures."],
      solution: `**1.** Énergie **électrique** → [moteur] → énergie **cinétique** (utile) + énergie **thermique** (dissipée).

**2.** $v = \\dfrac{25}{3{,}6} \\approx 6{,}94$ m/s.

**3.** Masse totale : $m = 14 + 56 = 70$ kg.

$$E_c = \\dfrac{1}{2} \\times m \\times v^2 = \\dfrac{1}{2} \\times 70 \\times 6{,}94^2 \\approx 1{,}7 \\times 10^{3} \\text{ J}$$

L'énergie cinétique de l'ensemble vaut environ 1 700 J.

**4.** $P = U \\times I$ donc $I = \\dfrac{P}{U} = \\dfrac{250}{36} \\approx 6{,}9$ A.

**5.** $E = P \\times t$ donc $t = \\dfrac{E}{P} = \\dfrac{280}{250} = 1{,}12$ h.

$0{,}12 \\text{ h} = 0{,}12 \\times 60 \\approx 7$ min : la batterie peut alimenter le moteur pendant environ **1 h 07 min**.

**6.** $d = v \\times t = 25 \\times 1{,}12 = 28$ km.

Le calcul donne 28 km en supposant que le moteur fonctionne en permanence à sa puissance nominale. En pratique, le moteur ne fournit pas toujours sa puissance maximale (descentes, vitesse plus faible, utilisatrice légère) : l'énergie de la batterie dure alors plus longtemps. L'autonomie « jusqu'à 30 km » est donc **plausible**, mais elle correspond à des conditions favorables ; avec des côtes, du vent ou de nombreux redémarrages, elle sera plus faible.`
    },
    {
      title: "Démarche expérimentale : la résistance d'un fil",
      level: 2,
      brevet: true,
      points: 8,
      statement: `Des élèves se demandent si la résistance d'un fil métallique dépend de sa longueur. Ils disposent d'un long fil de constantan (un alliage métallique), d'une règle, d'un générateur, d'un ampèremètre, d'un voltmètre, de fils de connexion et de pinces crocodiles.

**Document — Résultats obtenus avec le même fil, pour une tension de 2,2 V à ses bornes**

| Longueur $L$ du fil (cm) | 20 | 40 | 60 | 80 |
|---|---|---|---|---|
| Intensité $I$ (A) | 1,00 | 0,50 | 0,33 | 0,25 |

1. Formuler le problème étudié et proposer une hypothèse.
2. Rédiger le protocole de l'expérience (étapes numérotées), en précisant le branchement des appareils de mesure.
3. Quel paramètre fait-on varier ? Citer deux paramètres qui doivent rester identiques.
4. Calculer la résistance du fil pour chaque longueur. Arrondir au dixième.
5. La résistance est-elle proportionnelle à la longueur ? Justifier.
6. Conclure : l'hypothèse est-elle validée ? Prévoir la résistance d'un fil identique de 1,0 m.`,
      hints: ["Loi d'Ohm : $R = \\dfrac{U}{I}$.", "Pour tester la proportionnalité, calcule le quotient $\\dfrac{R}{L}$."],
      solution: `**1.** Problème : la résistance d'un fil métallique dépend-elle de sa longueur ? Hypothèse : « Je suppose que plus le fil est long, plus sa résistance est grande. »

**2.** Protocole :

1. Réaliser un circuit en série comportant le générateur, l'ampèremètre et une portion de fil de constantan de 20 cm, tenue par deux pinces crocodiles.
2. Brancher le voltmètre en dérivation aux bornes de la portion de fil.
3. Régler le générateur pour que la tension aux bornes du fil soit de 2,2 V et relever l'intensité.
4. Recommencer en déplaçant une pince pour obtenir des longueurs de 40 cm, 60 cm et 80 cm, en réglant à chaque fois la tension à 2,2 V.
5. Calculer la résistance pour chaque longueur.

**3.** On fait varier **la longueur** du fil. Doivent rester identiques : le **matériau** du fil, son **diamètre** (on utilise le même fil) et la tension appliquée.

**4.** D'après la loi d'Ohm, $R = \\dfrac{U}{I}$.

| $L$ (cm) | 20 | 40 | 60 | 80 |
|---|---|---|---|---|
| $R$ (Ω) | 2,2 | 4,4 | 6,7 | 8,8 |

Détail : $\\dfrac{2{,}2}{1{,}00} = 2{,}2$ ; $\\dfrac{2{,}2}{0{,}50} = 4{,}4$ ; $\\dfrac{2{,}2}{0{,}33} \\approx 6{,}7$ ; $\\dfrac{2{,}2}{0{,}25} = 8{,}8$.

**5.** $\\dfrac{R}{L}$ vaut $\\dfrac{2{,}2}{20} = 0{,}11$ ; $\\dfrac{4{,}4}{40} = 0{,}11$ ; $\\dfrac{6{,}7}{60} \\approx 0{,}11$ ; $\\dfrac{8{,}8}{80} = 0{,}11$ Ω/cm. Le quotient est constant (aux incertitudes de mesure près) : la résistance est **proportionnelle** à la longueur. Quand la longueur double, la résistance double.

**6.** L'hypothèse est **validée** : la résistance du fil augmente avec sa longueur, et elle lui est même proportionnelle. Pour 1,0 m = 100 cm : $R = 0{,}11 \\times 100 = 11$ Ω.`
    },
    {
      title: "Objectif mention : tâche complexe — recharger un vélo au soleil",
      level: 3,
      statement: `Une famille souhaite recharger la batterie d'un vélo à assistance électrique uniquement grâce à un panneau solaire installé sur le toit du garage. Elle utilise le vélo tous les jours et doit recharger entièrement la batterie chaque soir. **Le projet est-il réaliste, en été comme en hiver ?**

**Document 1 — La batterie du vélo**

Énergie stockée lorsque la batterie est pleine : 500 Wh. Lors de la recharge, 20 % de l'énergie électrique fournie au chargeur est dissipée sous forme thermique.

**Document 2 — Le panneau solaire**

Surface : 1,6 m². Rendement : 20 % (le panneau convertit en énergie électrique 20 % de l'énergie lumineuse qu'il reçoit).

**Document 3 — Ensoleillement du lieu (données pour l'exercice)**

Par beau temps, à midi, chaque mètre carré de panneau reçoit une puissance lumineuse de 1 000 W. Sur une journée entière, l'énergie lumineuse reçue par mètre carré équivaut à 5 h de ce plein soleil en été, et à 1,5 h en hiver.

Rédiger une réponse argumentée en présentant clairement les étapes du raisonnement et les calculs. Toute piste de recherche, même inaboutie, sera valorisée.`,
      hints: ["Commence par calculer la puissance électrique maximale fournie par le panneau.", "Quelle énergie électrique faut-il fournir au chargeur pour stocker 500 Wh, sachant que 80 % seulement est stockée ?", "Compare l'énergie produite en une journée d'été, puis d'hiver, à l'énergie nécessaire."],
      solution: `**Étape 1 — Énergie à fournir au chargeur.** D'après le document 1, 20 % de l'énergie fournie est dissipée : seuls 80 % sont stockés. Pour stocker 500 Wh, il faut fournir une énergie $E_{\\text{néc}}$ telle que $0{,}80 \\times E_{\\text{néc}} = 500$, soit

$$E_{\\text{néc}} = \\dfrac{500}{0{,}80} = 625 \\text{ Wh}$$

**Étape 2 — Puissance électrique du panneau en plein soleil.** D'après les documents 2 et 3, le panneau reçoit une puissance lumineuse $1\\,000 \\times 1{,}6 = 1\\,600$ W et en convertit 20 % :

$$P_{\\text{élec}} = 0{,}20 \\times 1\\,600 = 320 \\text{ W}$$

**Étape 3 — Énergie électrique produite en une journée.** $E = P \\times t$, avec $t$ la durée équivalente de plein soleil (document 3).

- En été : $E = 320 \\times 5 = 1\\,600$ Wh.
- En hiver : $E = 320 \\times 1{,}5 = 480$ Wh.

**Étape 4 — Comparaison.**

- En été : $1\\,600 \\text{ Wh} > 625 \\text{ Wh}$. Le panneau produit environ 2,5 fois l'énergie nécessaire ($\\dfrac{1\\,600}{625} \\approx 2{,}6$) : la recharge quotidienne est largement assurée, même par temps moyennement ensoleillé.
- En hiver : $480 \\text{ Wh} < 625 \\text{ Wh}$. Le panneau ne fournit qu'environ 77 % de l'énergie nécessaire ($\\dfrac{480}{625} \\approx 0{,}77$) : la batterie ne peut pas être entièrement rechargée chaque jour.

**Conclusion.** Le projet est réaliste **en été**, mais **pas en hiver** avec ce seul panneau. Pour le rendre possible toute l'année, il faudrait augmenter la surface de panneaux : il manque $625 - 480 = 145$ Wh par jour, et il faudrait une surface d'au moins $1{,}6 \\times \\dfrac{625}{480} \\approx 2{,}1$ m², soit deux panneaux. Autre difficulté à signaler : le panneau produit en journée alors que la recharge a lieu le soir ; il faut donc soit recharger la batterie quand le vélo est disponible en journée, soit stocker l'énergie dans une batterie intermédiaire (avec de nouvelles pertes), soit compléter avec le réseau électrique.`
    }
  ]
});
