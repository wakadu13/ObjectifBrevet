OB.add({
  id: "maths-methode-epreuve",
  subject: "maths",
  theme: "Épreuve",
  title: "Réussir l'épreuve de mathématiques",
  order: 21,
  weight: 3,
  summary: `
## L'essentiel

Connaître son cours ne suffit pas : une partie des points se joue sur la **gestion du temps**, la **rédaction** et la **vérification**. Ce chapitre rassemble les réflexes qui font la différence entre une bonne copie et une très bonne copie.

## La structure de l'épreuve

L'épreuve dure **2 heures** et elle est notée sur **20 points**.

| Partie | Durée | Points | Calculatrice |
|---|---|---|---|
| **1. Automatismes** : questions courtes | 20 min | 6 | **interdite** |
| **2. Raisonnement et résolution de problèmes** : plusieurs exercices indépendants | 1 h 40 | 14 | autorisée |

Les exercices de la seconde partie peuvent porter sur tous les thèmes : nombres et calculs, fonctions, statistiques et probabilités, grandeurs et mesures, géométrie, algorithmique (Scratch). Certains s'appuient sur des situations de la vie courante ou d'autres disciplines, avec des documents à exploiter.

## Gérer son temps

1. **Lire tout le sujet** de la seconde partie en 3 à 5 minutes et repérer les exercices les plus abordables.
2. **Commencer par ce qu'on maîtrise** : les exercices sont indépendants, on peut les traiter dans l'ordre de son choix, à condition d'indiquer clairement leur numéro.
3. Répartir le temps selon le **barème** : un exercice sur 4 points ne mérite pas 40 minutes.
4. Ne pas rester bloqué plus de 3 ou 4 minutes sur une question : on laisse de la place et on continue.
5. Garder **10 minutes** pour relire.

> Une question du type « Montrer que la longueur vaut 7,5 cm » donne la réponse : même sans avoir réussi à le démontrer, on **utilise ce résultat** dans les questions suivantes.

## Rédiger pour gagner tous les points

Une réponse juste sans justification ne rapporte qu'une partie des points. Une démonstration suit toujours le même schéma :

> **Je sais que** (données de l'énoncé) → **Or** (propriété ou théorème, cité par son nom) → **Donc** (conclusion).

- Écrire la **formule littérale** avant de remplacer par les valeurs.
- Ne pas enchaîner des égalités fausses : $5^2 + 12^2 = 169 = 13$ est une faute, car $169 \\neq 13$.
- Terminer par une **phrase réponse** qui reprend les mots de la question, avec l'**unité**.
- Respecter l'arrondi demandé et distinguer $=$ (valeur exacte) et $\\approx$ (valeur approchée).

Pour les questions ouvertes (« tâche à prise d'initiative »), **toute trace de recherche compte** : un schéma, un essai, un calcul inachevé peuvent rapporter des points. Ne jamais rendre une question blanche.

## Vérifier la vraisemblance

Avant de passer à la suite, on se demande si le résultat est **plausible** :

- une probabilité est comprise entre 0 et 1 ;
- l'hypoténuse est le plus long côté ; un cosinus ou un sinus est compris entre 0 et 1 ;
- un prix après réduction est inférieur au prix de départ ;
- une vitesse de piéton tourne autour de 5 km/h, une hauteur d'immeuble ne se compte pas en kilomètres ;
- une longueur, une aire, un volume ne sont jamais négatifs.

Un résultat absurde signale une erreur : si le temps manque pour la trouver, l'écrire sur la copie (« ce résultat n'est pas vraisemblable car… ») montre du recul.

## Bien utiliser la calculatrice

- Vérifier le mode **degrés** avant toute trigonométrie.
- Taper le calcul **en une seule fois**, avec des parenthèses, plutôt que de recopier des valeurs arrondies.
- Garder les **valeurs exactes** ($\\pi$, $\\sqrt{2}$, fractions) jusqu'au dernier calcul ; n'arrondir qu'à la fin.
- La calculatrice ne dispense pas d'écrire le calcul sur la copie.

## Les erreurs qui coûtent des points

- Oublier l'unité, ou donner une aire en cm.
- Arrondir au lieu de tronquer (ou l'inverse), ou ne pas respecter « au dixième », « à l'unité ».
- Citer un théorème sans vérifier ses conditions (triangle rectangle, droites parallèles).
- Confondre théorème, réciproque et contraposée.
- Lire une information sur la figure (« on voit que… ») : une figure n'est pas une preuve.
- Mal recopier une donnée de l'énoncé.
- Répondre à une autre question que celle posée (donner le rayon quand on demande le diamètre).
`,
  cards: [
    { q: "Quelle est la durée de l'épreuve de mathématiques du brevet, et sur combien de points est-elle notée ?", a: "2 heures, sur 20 points." },
    { q: "Comment se décompose l'épreuve de mathématiques ?", a: "Partie 1 : automatismes, 20 min, 6 points, sans calculatrice. Partie 2 : raisonnement et résolution de problèmes, 1 h 40, 14 points, avec calculatrice." },
    { q: "Quel est le schéma d'une démonstration ?", a: "Je sais que (données) → Or (propriété ou théorème cité) → Donc (conclusion)." },
    { q: "Que faire d'un résultat donné par l'énoncé (« Montrer que … ») qu'on n'a pas réussi à démontrer ?", a: "On l'admet et on l'utilise dans les questions suivantes." },
    { q: "Que doit contenir la conclusion d'une question ?", a: "Une phrase réponse qui reprend les mots de la question, avec l'unité et l'arrondi demandé." },
    { q: "Quelle est la différence entre $=$ et $\\approx$ ?", a: "$=$ pour une valeur exacte, $\\approx$ pour une valeur approchée (arrondie)." },
    { q: "Pourquoi ne faut-il pas écrire $5^2 + 12^2 = 169 = 13$ ?", a: "Parce que $169 \\neq 13$ : on écrit $BC^2 = 169$, puis $BC = \\sqrt{169} = 13$ sur une autre ligne." },
    { q: "À quel moment faut-il arrondir dans un calcul en plusieurs étapes ?", a: "Seulement à la fin : on garde les valeurs exactes ($\\pi$, racines, fractions) pour les calculs intermédiaires." },
    { q: "Que faire face à une question ouverte où l'on ne trouve pas la solution complète ?", a: "Laisser toutes les traces de recherche (schéma, essais, calculs) : elles sont prises en compte dans la notation." },
    { q: "Cite trois contrôles de vraisemblance.", a: "Probabilité entre 0 et 1 ; hypoténuse plus longue que les autres côtés ; prix réduit inférieur au prix initial ; ordre de grandeur réaliste." },
    { q: "Quelle vérification faire sur la calculatrice avant un calcul de trigonométrie ?", a: "Qu'elle est en mode degrés : $\\cos(60°)$ doit donner $0{,}5$." },
    { q: "Dans quel ordre traiter les exercices de la seconde partie ?", a: "Dans l'ordre de son choix (ils sont indépendants), en commençant par ceux qu'on maîtrise et en indiquant clairement leur numéro." },
    { q: "Comment arrondir 7,348 au dixième ? au centième ?", a: "Au dixième : 7,3 (le chiffre suivant, 4, est inférieur à 5). Au centième : 7,35 (le chiffre suivant, 8, est au moins égal à 5)." }
  ],
  qcm: [
    { q: "L'épreuve de mathématiques du brevet dure :", choices: ["1 heure", "1 h 30", "2 heures", "3 heures"], answer: 2, explain: "2 heures : 20 minutes d'automatismes, puis 1 h 40 de raisonnement et résolution de problèmes." },
    { q: "La partie « automatismes » est notée sur :", choices: ["6 points", "4 points", "10 points", "14 points"], answer: 0, explain: "6 points sur les 20 de l'épreuve ; la seconde partie est notée sur 14 points." },
    { q: "La calculatrice est :", choices: ["autorisée pendant toute l'épreuve", "autorisée uniquement pour la seconde partie", "interdite pendant toute l'épreuve", "autorisée uniquement pour les automatismes"], answer: 1, explain: "Les automatismes se traitent sans calculatrice ; elle est autorisée pour la partie « raisonnement et résolution de problèmes »." },
    { q: "L'arrondi au centième de 12,3456 est :", choices: ["12,34", "12,3", "12,345", "12,35"], answer: 3, explain: "Le chiffre des millièmes est 5 : on arrondit le centième au-dessus, soit 12,35." },
    { q: "Un élève trouve qu'un randonneur marche à 85 km/h. Que doit-il faire ?", choices: ["Recopier le résultat sans commentaire", "Relire son calcul et ses unités, car le résultat n'est pas vraisemblable", "Diviser par 10 pour obtenir un résultat plausible", "Supprimer la question de sa copie"], answer: 1, explain: "Un résultat absurde signale une erreur (souvent une conversion de durée). On la cherche ; à défaut, on signale sur la copie que le résultat n'est pas vraisemblable." },
    { q: "À la question « Démontrer que le triangle est rectangle », on attend :", choices: ["une vérification à l'équerre sur la figure", "la phrase « on voit que l'angle est droit »", "les deux calculs séparés puis la réciproque du théorème de Pythagore", "la mesure de l'angle au rapporteur"], answer: 2, explain: "Une figure n'est pas une preuve : on calcule séparément le carré du plus long côté et la somme des deux autres carrés, puis on cite la réciproque." },
    { q: "La question 2 demande « Montrer que $AB = 15$ cm ». Tu n'y arrives pas. Pour la question 3, qui utilise $AB$ :", choices: ["tu utilises $AB = 15$ cm", "tu ne peux pas répondre", "tu mesures $AB$ sur la figure", "tu choisis une valeur au hasard"], answer: 0, explain: "Le résultat est donné par l'énoncé : on peut l'admettre pour traiter la suite." },
    { q: "La valeur exacte de la diagonale d'un carré de côté 3 cm est :", choices: ["4,24 cm", "4,2 cm", "18 cm", "$3\\sqrt{2}$ cm"], answer: 3, explain: "$d^2 = 3^2 + 3^2 = 18$, donc $d = \\sqrt{18} = 3\\sqrt{2}$ cm. Les valeurs 4,24 et 4,2 sont des valeurs approchées." },
    { q: "Dans une question ouverte, tu as commencé un raisonnement sans aboutir. Il vaut mieux :", choices: ["tout barrer", "ne rien écrire sur la copie", "laisser tes essais et tes calculs sur la copie", "recopier l'énoncé"], answer: 2, explain: "Les traces de recherche, même incomplètes, sont prises en compte dans la notation." },
    { q: "Pour calculer le volume d'un cylindre puis la masse de son contenu, on doit :", choices: ["arrondir le volume à l'unité avant de continuer", "garder la valeur exacte du volume et n'arrondir que le résultat final", "remplacer $\\pi$ par 3", "arrondir chaque nombre au dixième"], answer: 1, explain: "Arrondir trop tôt fausse le résultat final. On garde l'expression exacte (avec $\\pi$) dans la calculatrice jusqu'au bout." }
  ],
  exercises: [
    {
      title: "Corriger une copie",
      level: 1,
      statement: `Énoncé donné aux élèves : « Le triangle $ABC$ est rectangle en $A$ avec $AB = 5$ cm et $AC = 12$ cm. Calculer $BC$. »

Voici la réponse d'un élève (copie rédigée pour l'exercice) :

« $BC = 5^2 + 12^2 = 25 + 144 = 169 = 13$ »

1. Le résultat final est-il juste ?
2. Relever au moins trois défauts de rédaction qui feraient perdre des points.
3. Rédiger la réponse attendue.`,
      solution: `**1.** Oui : $BC$ mesure bien 13 cm. Mais la rédaction est très insuffisante.

**2.** Défauts :

- la condition (triangle rectangle en $A$) et le nom du théorème ne sont pas cités ;
- la première égalité est fausse : c'est $BC^2$, et non $BC$, qui est égal à $5^2 + 12^2$ ;
- l'enchaînement « $169 = 13$ » est faux : il manque la racine carrée ;
- il n'y a ni unité, ni phrase de conclusion.

**3.** Le triangle $ABC$ est rectangle en $A$. D'après le théorème de Pythagore :

$$BC^2 = AB^2 + AC^2 = 5^2 + 12^2 = 25 + 144 = 169$$

Donc $BC = \\sqrt{169} = 13$. Le côté $[BC]$ mesure **13 cm**.`
    },
    {
      title: "Synthèse : la terrasse",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Une terrasse a la forme d'un trapèze rectangle $ABCD$ : les côtés $[AB]$ et $[DC]$ sont parallèles, les angles en $A$ et en $D$ sont droits, $AB = 6$ m, $AD = 4$ m et $DC = 9$ m.

On note $H$ le point de $[DC]$ tel que $ABHD$ soit un rectangle.

1. Calculer $HC$, puis montrer que $BC = 5$ m.
2. Calculer le périmètre de la terrasse.
3. Calculer l'aire de la terrasse.
4. Calculer la mesure de l'angle $\\widehat{BCD}$, arrondie au degré.
5. On recouvre la terrasse de dalles carrées de 50 cm de côté. Pour tenir compte des découpes, on achète 10 % de dalles en plus du nombre strictement nécessaire à couvrir l'aire. Les dalles sont vendues par paquets de 8, au prix de 23,60 € le paquet. Combien de paquets faut-il acheter et quel est le montant de la dépense ?
6. Le magasin accorde une remise de 15 % pour tout achat supérieur à 350 €. Quel est le prix finalement payé ?`,
      hints: ["Question 1 : $DH = AB$. Le triangle $BHC$ est rectangle en $H$.", "Question 5 : quelle est l'aire d'une dalle, en m² ?"],
      solution: `**1.** $ABHD$ est un rectangle, donc $DH = AB = 6$ m et $BH = AD = 4$ m. Comme $H \\in [DC]$ : $HC = DC - DH = 9 - 6 = 3$ m.

Le triangle $BHC$ est rectangle en $H$. D'après le théorème de Pythagore :

$$BC^2 = BH^2 + HC^2 = 4^2 + 3^2 = 25 \\quad\\text{donc}\\quad BC = \\sqrt{25} = 5 \\text{ m}$$

**2.** Périmètre : $AB + BC + CD + DA = 6 + 5 + 9 + 4 = 24$ m.

**3.** La terrasse est formée du rectangle $ABHD$ et du triangle rectangle $BHC$ :

$$\\text{Aire} = 6 \\times 4 + \\dfrac{3 \\times 4}{2} = 24 + 6 = 30 \\text{ m²}$$

**4.** Dans le triangle $BHC$ rectangle en $H$ :

$$\\tan(\\widehat{BCH}) = \\dfrac{BH}{HC} = \\dfrac{4}{3} \\quad\\text{donc}\\quad \\widehat{BCD} = \\arctan\\left(\\dfrac{4}{3}\\right) \\approx 53°$$

**5.** Une dalle a pour aire $0{,}5 \\times 0{,}5 = 0{,}25$ m². Il faut $30 \\div 0{,}25 = 120$ dalles pour couvrir l'aire.

Avec 10 % en plus : $120 \\times 1{,}1 = 132$ dalles.

$132 \\div 8 = 16{,}5$ : il faut acheter **17 paquets**.

Dépense : $17 \\times 23{,}60 = 401{,}20$ €.

**6.** $401{,}20 > 350$ : la remise s'applique. Diminuer de 15 % revient à multiplier par $0{,}85$ :

$$401{,}20 \\times 0{,}85 = 341{,}02$$

Le prix payé est **341,02 €**.`
    },
    {
      title: "Synthèse : le club de natation",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Une piscine propose deux tarifs :

- **Tarif A** : 6 € par entrée ;
- **Tarif B** : une carte annuelle à 30 €, puis 3,50 € par entrée.

**Partie 1 — Comparer les tarifs**

1. Calculer le prix payé pour 10 entrées avec chacun des tarifs.
2. On note $x$ le nombre d'entrées. Exprimer en fonction de $x$ les prix $f(x)$ avec le tarif A et $g(x)$ avec le tarif B. Préciser la nature de chacune de ces fonctions.
3. Résoudre l'équation $6x = 3{,}5x + 30$ et interpréter le résultat.
4. À partir de combien d'entrées le tarif B est-il le plus avantageux ?

**Partie 2 — Les habitudes des nageurs**

Voici le nombre d'entrées annuelles de 9 membres d'un club : 4 ; 7 ; 9 ; 12 ; 12 ; 15 ; 18 ; 20 ; 29.

5. Calculer la moyenne, la médiane et l'étendue de cette série.
6. On choisit au hasard l'un de ces 9 membres. Quelle est la probabilité que le tarif B soit strictement plus avantageux pour lui que le tarif A ?`,
      hints: ["Question 4 : appuie-toi sur la question 3, et vérifie avec 12 puis 13 entrées.", "Question 6 : pour quels membres le nombre d'entrées dépasse-t-il le seuil trouvé ?"],
      solution: `**Partie 1**

**1.** Tarif A : $10 \\times 6 = 60$ €. Tarif B : $30 + 10 \\times 3{,}5 = 65$ €.

**2.** $f(x) = 6x$ : c'est une fonction **linéaire**. $g(x) = 3{,}5x + 30$ : c'est une fonction **affine**.

**3.** $6x = 3{,}5x + 30$

$6x - 3{,}5x = 30$

$2{,}5x = 30$

$x = \\dfrac{30}{2{,}5} = 12$

Pour **12 entrées**, les deux tarifs reviennent au même prix ($6 \\times 12 = 72$ € et $3{,}5 \\times 12 + 30 = 72$ €).

**4.** Chaque entrée supplémentaire coûte moins cher avec le tarif B (3,50 € contre 6 €). Au-delà de 12 entrées, le tarif B est donc moins cher : il est le plus avantageux **à partir de 13 entrées** (vérification : $f(13) = 78$ € et $g(13) = 75{,}50$ €).

**Partie 2**

**5.** Somme : $4 + 7 + 9 + 12 + 12 + 15 + 18 + 20 + 29 = 126$. Moyenne : $126 \\div 9 = 14$ entrées.

La série est rangée dans l'ordre croissant et compte 9 valeurs : la médiane est la 5e valeur, soit **12**.

Étendue : $29 - 4 = 25$.

**6.** Le tarif B est strictement plus avantageux pour les membres qui viennent plus de 12 fois : ceux qui comptent 15, 18, 20 et 29 entrées, soit 4 membres sur 9.

Le membre est choisi au hasard (équiprobabilité) : la probabilité est $\\dfrac{4}{9}$.`
    },
    {
      title: "Synthèse : la course d'orientation",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Lors d'une course d'orientation, les élèves doivent relier trois balises $A$, $B$ et $C$ dans cet ordre, puis revenir en $A$.

On sait que $AB = 480$ m, $BC = 360$ m et $CA = 600$ m.

1. Démontrer que le triangle $ABC$ est rectangle et préciser en quel point.
2. Calculer la mesure de l'angle $\\widehat{BAC}$, arrondie au degré.
3. Yanis parcourt le circuit complet en 12 minutes. Calculer sa vitesse moyenne en m/min, puis en km/h.
4. Zoé court à la vitesse moyenne de 9 km/h. Arrive-t-elle avant ou après Yanis ? Calculer la durée de sa course en minutes et secondes.`,
      hints: ["Question 3 : la distance est le périmètre du triangle.", "Question 4 : convertis 9 km/h en m/min."],
      solution: `**1.** Le plus long côté est $[CA]$.

- D'une part : $CA^2 = 600^2 = 360\\,000$.
- D'autre part : $AB^2 + BC^2 = 480^2 + 360^2 = 230\\,400 + 129\\,600 = 360\\,000$.

Donc $CA^2 = AB^2 + BC^2$. D'après la réciproque du théorème de Pythagore, le triangle $ABC$ est **rectangle en $B$**.

**2.** Dans le triangle $ABC$ rectangle en $B$ :

$$\\cos(\\widehat{BAC}) = \\dfrac{AB}{AC} = \\dfrac{480}{600} = 0{,}8 \\quad\\text{donc}\\quad \\widehat{BAC} = \\arccos(0{,}8) \\approx 37°$$

**3.** Distance du circuit : $480 + 360 + 600 = 1\\,440$ m.

$v = \\dfrac{1\\,440}{12} = 120$ m/min.

En une heure : $120 \\times 60 = 7\\,200$ m, soit **7,2 km/h**.

**4.** $9$ km/h $> 7{,}2$ km/h : Zoé est plus rapide, elle arrive **avant** Yanis.

$9$ km/h $= 9\\,000$ m en 60 min, soit $150$ m/min.

$t = \\dfrac{1\\,440}{150} = 9{,}6$ min. Or $0{,}6 \\times 60 = 36$ s : Zoé met **9 min 36 s**.`
    },
    {
      title: "Objectif mention : la cuve de récupération d'eau de pluie",
      level: 3,
      statement: `**Document 1 — Le toit.** Vu du dessus, le toit d'une maison est un rectangle de 12 m sur 8 m. Toute l'eau de pluie qui tombe sur ce toit est dirigée vers une cuve.

**Document 2 — La cuve.** La cuve est un cylindre de 1,60 m de diamètre intérieur et de 2 m de hauteur.

**Document 3 — La pluie.** Dire qu'il est tombé « 1 mm de pluie » signifie que l'eau recueillie sur une surface horizontale y formerait une couche de 1 mm d'épaisseur. Lors d'un mois d'automne, il est tombé 45 mm de pluie.

1. La cuve, vide au début du mois et dont on ne prélève rien, déborde-t-elle au cours de ce mois ? Si oui, quel volume d'eau est perdu, en litres ?
2. Quelle hauteur de pluie, arrondie au dixième de millimètre, suffit à remplir exactement la cuve vide ?
3. Lors d'une averse de 20 mm sur la cuve vide, quelle hauteur d'eau obtient-on dans la cuve ? Arrondir au centimètre.
4. On note $p$ la hauteur de pluie en millimètres et $h(p)$ la hauteur d'eau dans la cuve en mètres (tant qu'elle ne déborde pas). Montrer que $h$ est une fonction linéaire et donner une valeur approchée de son coefficient.

*Toute trace de recherche, même incomplète, sera prise en compte.*`,
      hints: ["L'eau recueillie forme un pavé droit : aire du toit × hauteur de pluie. Attention aux unités.", "Le rayon de la cuve est 0,80 m.", "Question 3 : volume d'eau = aire du disque de base × hauteur d'eau."],
      solution: `**1.** *Volume d'eau recueilli.* Aire du toit vue du dessus : $12 \\times 8 = 96$ m². Hauteur de pluie : $45$ mm $= 0{,}045$ m.

$$V_{\\text{eau}} = 96 \\times 0{,}045 = 4{,}32 \\text{ m³}$$

*Volume de la cuve.* Le rayon est $1{,}60 \\div 2 = 0{,}80$ m.

$$V_{\\text{cuve}} = \\pi \\times 0{,}8^2 \\times 2 = 1{,}28\\pi \\approx 4{,}021 \\text{ m³}$$

$4{,}32 > 4{,}021$ : **la cuve déborde**.

Volume perdu : $4{,}32 - 1{,}28\\pi \\approx 0{,}299$ m³, soit **environ 299 litres** ($1$ m³ $= 1\\,000$ L).

**2.** On cherche la hauteur de pluie $p$ (en m) telle que $96 \\times p = 1{,}28\\pi$ :

$$p = \\dfrac{1{,}28\\pi}{96} \\approx 0{,}0419 \\text{ m}$$

Il suffit d'environ **41,9 mm** de pluie pour remplir la cuve.

**3.** Volume recueilli : $96 \\times 0{,}020 = 1{,}92$ m³. Ce volume occupe dans la cuve un cylindre de rayon $0{,}8$ m et de hauteur $h$ :

$$\\pi \\times 0{,}8^2 \\times h = 1{,}92 \\quad\\text{donc}\\quad h = \\dfrac{1{,}92}{0{,}64\\pi} = \\dfrac{3}{\\pi} \\approx 0{,}95 \\text{ m}$$

La hauteur d'eau est d'environ **95 cm**.

**4.** Pour $p$ millimètres de pluie, soit $\\dfrac{p}{1\\,000}$ m, le volume recueilli est $96 \\times \\dfrac{p}{1\\,000} = 0{,}096\\,p$ (en m³). La hauteur d'eau dans la cuve vérifie $0{,}64\\pi \\times h(p) = 0{,}096\\,p$, donc :

$$h(p) = \\dfrac{0{,}096}{0{,}64\\pi} \\times p = \\dfrac{0{,}15}{\\pi} \\times p$$

$h$ est de la forme $p \\mapsto a \\times p$ : c'est une **fonction linéaire**, de coefficient $a = \\dfrac{0{,}15}{\\pi} \\approx 0{,}048$.

Chaque millimètre de pluie fait monter l'eau d'environ 4,8 cm dans la cuve. On retrouve la question 3 : $0{,}048 \\times 20 \\approx 0{,}95$ m ; et la question 2 : la cuve est pleine quand $h(p) = 2$, soit $p = \\dfrac{2\\pi}{0{,}15} \\approx 41{,}9$ mm.`
    }
  ]
});
