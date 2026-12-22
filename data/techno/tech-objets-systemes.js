OB.add({
  id: "tech-objets-systemes",
  subject: "techno",
  theme: "Technologie",
  title: "Analyser un objet technique",
  order: 1,
  weight: 2,
  summary: `
## L'essentiel

Un **objet technique** est fabriqué par l'être humain pour répondre à un **besoin**. L'analyser, c'est répondre à trois questions : **à quoi sert-il ?** (fonction d'usage), **que doit-il faire pour cela ?** (fonctions techniques) et **comment le fait-il ?** (solutions techniques). Ce vocabulaire est attendu dans presque tous les sujets de technologie.

## Besoin, fonction d'usage, fonction d'estime

- Le **besoin** est une nécessité ou un désir éprouvé par un utilisateur : se déplacer, s'éclairer, communiquer.
- La **fonction d'usage** est le service rendu par l'objet : elle répond à la question « à quoi sert-il ? » et s'exprime par un **verbe à l'infinitif**. Exemple : une lampe torche sert à *éclairer une zone de façon autonome*.
- La **fonction d'estime** traduit ce qui plaît à l'utilisateur (forme, couleur, marque, prix) : elle influence le choix entre deux objets de même usage.

## Fonctions techniques et solutions techniques

> Une **fonction technique** est une action que l'objet doit réaliser pour assurer sa fonction d'usage. Une **solution technique** est le composant ou le dispositif choisi pour réaliser cette fonction technique.

Exemple de la lampe torche :

| Fonction technique | Solution technique |
|---|---|
| Stocker l'énergie | batterie rechargeable |
| Commander l'allumage | bouton-poussoir |
| Produire la lumière | DEL (diode électroluminescente) |
| Diriger le faisceau | réflecteur et lentille |
| Protéger les composants | boîtier en aluminium |

Une même fonction technique peut être réalisée par **plusieurs solutions** (pile ou batterie, DEL ou ampoule). Le choix dépend des contraintes : coût, masse, autonomie, impact environnemental.

## Le cahier des charges

Le **cahier des charges** est le document qui décrit ce que l'objet doit faire, **sans imposer la manière de le faire**. Il liste les fonctions attendues et les **contraintes** (sécurité, budget, normes, environnement, esthétique). Chaque fonction y est précisée par :

| Élément | Rôle | Exemple pour la lampe |
|---|---|---|
| **Critère** | ce que l'on mesure pour juger la fonction | autonomie |
| **Niveau** | valeur à atteindre, avec son unité | 5 h minimum |
| Flexibilité | marge de tolérance | ± 30 min |

> Une fonction sans critère ni niveau ne peut pas être vérifiée. Le prototype est validé si chaque **valeur mesurée** respecte le **niveau** attendu.

## Les diagrammes fonctionnels

- Le **diagramme d'expression du besoin** (« bête à cornes ») répond à trois questions : *À qui l'objet rend-il service ?* (l'utilisateur) — *Sur quoi agit-il ?* (la matière d'œuvre) — *Dans quel but ?* (la fonction d'usage).
- Le **diagramme des interactions** (« pieuvre ») place l'objet au centre, entouré des éléments de son environnement (utilisateur, énergie, milieu extérieur, normes…). Une **fonction principale (FP)** relie deux éléments extérieurs à travers l'objet ; une **fonction contrainte (FC)** relie l'objet à un seul élément.
- Le **diagramme fonctionnel** (ou tableau) associe à chaque fonction technique sa solution technique.

## Méthode pour l'épreuve

1. Repérer dans les documents la phrase qui décrit le service rendu : c'est la fonction d'usage.
2. Pour chaque composant cité, se demander « à quoi sert-il dans l'objet ? » : on obtient la fonction technique.
3. Pour vérifier une exigence, comparer la valeur du document au niveau du cahier des charges, **avec les unités**, puis conclure par « l'exigence est respectée » ou « n'est pas respectée ».

## Pièges classiques

- Confondre fonction technique (une action, un verbe) et solution technique (un composant, un nom).
- Donner une solution à la place de la fonction d'usage (« la lampe sert à avoir une DEL »).
- Oublier que le cahier des charges ne décrit pas les solutions.
`,
  cards: [
    { q: "Qu'est-ce qu'un objet technique ?", a: "Un objet conçu et fabriqué par l'être humain pour répondre à un besoin." },
    { q: "Qu'est-ce que la fonction d'usage ?", a: "Le service rendu par l'objet à l'utilisateur : elle répond à la question « à quoi sert-il ? »." },
    { q: "Qu'est-ce que la fonction d'estime ?", a: "Ce qui rend l'objet attirant pour l'utilisateur : esthétique, couleur, marque, prix." },
    { q: "Qu'est-ce qu'une fonction technique ?", a: "Une action que l'objet doit réaliser pour assurer sa fonction d'usage (stocker l'énergie, guider, transmettre…)." },
    { q: "Qu'est-ce qu'une solution technique ?", a: "Le composant ou le dispositif retenu pour réaliser une fonction technique (batterie, roue, engrenage…)." },
    { q: "Comment formule-t-on une fonction ?", a: "Par un verbe à l'infinitif suivi d'un complément : « produire de la lumière »." },
    { q: "Qu'est-ce qu'un cahier des charges ?", a: "Le document qui décrit les fonctions attendues d'un objet et ses contraintes, sans imposer les solutions." },
    { q: "Dans un cahier des charges, qu'est-ce qu'un critère ?", a: "La caractéristique mesurable qui permet de juger si une fonction est remplie (masse, autonomie, vitesse…)." },
    { q: "Dans un cahier des charges, qu'est-ce qu'un niveau ?", a: "La valeur chiffrée que le critère doit atteindre, avec son unité (5 h, 2 kg maximum…)." },
    { q: "Qu'est-ce qu'une contrainte ?", a: "Une limite imposée à la conception : sécurité, coût, normes, environnement, dimensions." },
    { q: "Quelles sont les trois questions du diagramme « bête à cornes » ?", a: "À qui l'objet rend-il service ? Sur quoi agit-il ? Dans quel but ?" },
    { q: "Dans un diagramme « pieuvre », quelle différence entre FP et FC ?", a: "Une fonction principale relie deux éléments de l'environnement via l'objet ; une fonction contrainte relie l'objet à un seul élément." },
    { q: "Comment valide-t-on un prototype par rapport au cahier des charges ?", a: "On mesure chaque critère et on compare la valeur obtenue au niveau attendu." }
  ],
  qcm: [
    { q: "La fonction d'usage d'un vélo est de :", choices: ["posséder deux roues", "permettre à une personne de se déplacer en pédalant", "être de couleur rouge", "transmettre le mouvement par une chaîne"], answer: 1, explain: "La fonction d'usage exprime le service rendu ; la chaîne est une solution technique." },
    { q: "« Batterie lithium-ion » est :", choices: ["une solution technique", "une fonction technique", "une fonction d'usage", "un critère"], answer: 0, explain: "C'est un composant, qui réalise la fonction technique « stocker l'énergie électrique »." },
    { q: "Dans la ligne « Résister à la pluie — indice de protection — IP44 minimum », le critère est :", choices: ["résister à la pluie", "IP44 minimum", "la pluie", "l'indice de protection"], answer: 3, explain: "Le critère est ce que l'on mesure ; « IP44 minimum » est le niveau à atteindre." },
    { q: "Le cahier des charges :", choices: ["donne le plan de fabrication", "liste les composants à acheter", "décrit les fonctions et contraintes sans imposer les solutions", "est rédigé après la fabrication"], answer: 2, explain: "Il précise le « quoi », pas le « comment », afin de laisser libre la recherche de solutions." },
    { q: "Un casque de vélo doit peser moins de 300 g. Le prototype pèse 0,32 kg. L'exigence est :", choices: ["respectée", "non respectée", "impossible à vérifier", "respectée à 20 g près"], answer: 1, explain: "0,32 kg = 320 g, ce qui dépasse 300 g." },
    { q: "Laquelle de ces formulations est une fonction technique d'un grille-pain ?", choices: ["résistance chauffante", "ressort d'éjection", "produire de la chaleur", "avoir du pain grillé au petit déjeuner"], answer: 2, explain: "C'est une action exprimée par un verbe ; les deux premières sont des solutions techniques." },
    { q: "Deux bouilloires rendent exactement le même service, mais l'une est choisie pour son design. Ce choix relève de :", choices: ["la fonction d'estime", "la fonction d'usage", "la fonction technique", "la contrainte de sécurité"], answer: 0, explain: "La fonction d'estime regroupe ce qui plaît à l'utilisateur au-delà de l'usage." },
    { q: "Dans le diagramme « bête à cornes » d'un aspirateur, la réponse à « Sur quoi agit-il ? » est :", choices: ["l'utilisateur", "le moteur", "nettoyer le logement", "les poussières du sol"], answer: 3, explain: "L'objet agit sur la matière d'œuvre : ici les poussières à éliminer." },
    { q: "Pour une même fonction technique « stocker l'énergie », un concepteur :", choices: ["n'a qu'une solution possible", "doit toujours choisir la moins chère", "peut choisir entre plusieurs solutions selon les contraintes", "doit modifier la fonction d'usage"], answer: 2, explain: "Pile, batterie, ressort, réservoir… le choix dépend du coût, de la masse, de l'autonomie, de l'environnement." }
  ],
  exercises: [
    {
      title: "Fonctions et solutions d'une gourde isotherme",
      level: 1,
      statement: `Une gourde isotherme comporte : une double paroi en acier inoxydable avec du vide entre les deux parois, un bouchon vissé muni d'un joint en silicone, une anse, un revêtement extérieur antidérapant.

1. Formuler la fonction d'usage de cette gourde.
2. Associer à chaque fonction technique la solution technique correspondante :
   - contenir le liquide sans altérer son goût ;
   - limiter les échanges de chaleur avec l'extérieur ;
   - assurer l'étanchéité ;
   - faciliter le transport.
3. Citer une fonction d'estime possible.`,
      solution: `**1.** Fonction d'usage : **transporter une boisson en la maintenant à température** (chaude ou froide).

**2.**

| Fonction technique | Solution technique |
|---|---|
| Contenir le liquide sans altérer son goût | paroi intérieure en acier inoxydable |
| Limiter les échanges de chaleur | double paroi avec du vide |
| Assurer l'étanchéité | bouchon vissé avec joint en silicone |
| Faciliter le transport | anse (et revêtement antidérapant) |

**3.** Fonction d'estime : plaire par sa couleur, sa forme ou sa marque.`
    },
    {
      title: "Vérifier un cahier des charges",
      level: 2,
      statement: `Une équipe d'élèves conçoit un abri de jardin pour vélos. Extrait du cahier des charges :

| Fonction | Critère | Niveau |
|---|---|---|
| Abriter des vélos | nombre de vélos | 4 minimum |
| Résister au vent | vitesse du vent supportée | 100 km/h |
| S'intégrer au jardin | surface au sol | 5 m² maximum |
| Respecter le budget | coût des matériaux | 350 € maximum |

Caractéristiques du projet retenu : abri rectangulaire de 2,40 m sur 2,20 m ; un vélo occupe une largeur de 0,55 m ; essai en soufflerie sur maquette validé jusqu'à l'équivalent de 110 km/h ; matériaux : 12 planches à 14,50 € pièce, 6 m² de toiture à 18 € le m², visserie 45 €.

1. Calculer la surface au sol. L'exigence est-elle respectée ?
2. Les vélos sont rangés côte à côte sur la longueur de 2,40 m. Combien de vélos l'abri peut-il contenir ?
3. Calculer le coût des matériaux et conclure.
4. Le projet peut-il être validé ? Justifier.`,
      hints: ["Compare chaque valeur calculée au niveau du cahier des charges, avec l'unité."],
      solution: `**1.** $2{,}40 \\times 2{,}20 = 5{,}28$ m². Or $5{,}28 > 5$ : l'exigence de surface **n'est pas respectée**.

**2.** $2{,}40 \\div 0{,}55 \\approx 4{,}36$ : l'abri contient **4 vélos**. L'exigence (4 minimum) est respectée.

**3.** Planches : $12 \\times 14{,}50 = 174$ €. Toiture : $6 \\times 18 = 108$ €. Total : $174 + 108 + 45 = 327$ €. Or $327 \\leq 350$ : le budget est **respecté**.

**4.** Trois exigences sont respectées (nombre de vélos, vent : $110 \\geq 100$ km/h, budget), mais la surface dépasse le maximum de 0,28 m². En l'état, le projet **ne peut pas être validé** : il faut par exemple ramener la profondeur à 2,05 m ($2{,}40 \\times 2{,}05 = 4{,}92$ m²), ce qui ne change pas le nombre de vélos.`
    },
    {
      title: "Une trottinette électrique en libre-service",
      level: 2,
      brevet: true,
      points: 13,
      statement: `Une ville souhaite proposer des trottinettes électriques en libre-service (étude rédigée pour l'exercice).

**Document 1 — Description.** L'utilisateur déverrouille la trottinette avec son téléphone. Une batterie alimente un moteur électrique logé dans la roue avant. Une gâchette au guidon permet de régler la vitesse. Un boîtier électronique limite la vitesse et transmet la position GPS à l'exploitant. Deux freins (un électrique, un à tambour) assurent l'arrêt. Un phare et un feu arrière à DEL s'allument automatiquement.

**Document 2 — Extrait du cahier des charges.**

| Fonction | Critère | Niveau |
|---|---|---|
| FP1 : permettre à l'utilisateur de se déplacer en ville | autonomie | 30 km minimum |
| FC1 : respecter la réglementation | vitesse maximale | 25 km/h |
| FC2 : assurer la sécurité de l'utilisateur | distance de freinage à 25 km/h | 5 m maximum |
| FC3 : résister aux intempéries | indice de protection | IP54 minimum |
| FC4 : être transportable par un agent | masse | 25 kg maximum |

**Document 3 — Mesures sur le prototype.** Autonomie : 34 km. Vitesse maximale : 25 km/h. Distance de freinage à 25 km/h : 5,6 m. Indice de protection : IP55. Masse : 22,5 kg.

1. Formuler la fonction d'usage de la trottinette. (2 points)
2. Indiquer la solution technique retenue pour chacune des fonctions techniques suivantes : stocker l'énergie ; convertir l'énergie électrique en mouvement ; régler la vitesse ; localiser la trottinette. (4 points)
3. Expliquer la différence entre FP1 et les fonctions FC1 à FC4. (2 points)
4. Comparer les mesures du prototype aux niveaux du cahier des charges et conclure sur sa validation. (4 points)
5. Proposer une piste d'amélioration pour l'exigence non satisfaite. (1 point)`,
      solution: `**1.** Fonction d'usage : **permettre à une personne de se déplacer en ville** sur de courtes distances, sans effort.

**2.**

| Fonction technique | Solution technique |
|---|---|
| Stocker l'énergie | batterie |
| Convertir l'énergie électrique en mouvement | moteur électrique dans la roue avant |
| Régler la vitesse | gâchette au guidon (associée au boîtier électronique) |
| Localiser la trottinette | boîtier électronique avec GPS |

**3.** FP1 est la **fonction principale** : elle exprime le service rendu, la raison d'être de l'objet. FC1 à FC4 sont des **fonctions contraintes** : elles expriment des limites imposées par l'environnement de l'objet (réglementation, sécurité, météo, manutention).

**4.**

| Critère | Niveau attendu | Mesure | Conclusion |
|---|---|---|---|
| Autonomie | 30 km minimum | 34 km | respecté |
| Vitesse maximale | 25 km/h | 25 km/h | respecté |
| Distance de freinage | 5 m maximum | 5,6 m | **non respecté** |
| Indice de protection | IP54 minimum | IP55 | respecté |
| Masse | 25 kg maximum | 22,5 kg | respecté |

Quatre exigences sur cinq sont satisfaites. La distance de freinage dépasse le maximum de 0,6 m : le prototype **ne peut pas être validé**, d'autant qu'il s'agit d'une exigence de sécurité.

**5.** Améliorer le freinage : par exemple remplacer le frein à tambour par un frein à disque, ajouter un frein sur la roue arrière ou utiliser des pneus offrant une meilleure adhérence, puis refaire la mesure.`
    },
    {
      title: "Un distributeur automatique de croquettes",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Le besoin (texte rédigé pour l'exercice).** « Je pars travailler à 7 h et je rentre à 19 h. Mon chat doit recevoir deux repas de 30 g de croquettes, à heures fixes, même en mon absence. Je veux pouvoir vérifier depuis mon téléphone que le repas a bien été servi. »

**Document 2 — Le produit étudié.** Un réservoir de 1,5 kg de croquettes surmonte une vis sans fin entraînée par un moteur. Une carte programmable déclenche le moteur aux heures choisies. Un capteur de masse placé sous la gamelle mesure la quantité servie. Un module Wi-Fi envoie une notification au téléphone. L'ensemble est alimenté par le secteur, avec des piles de secours.

1. Compléter le diagramme d'expression du besoin en répondant aux trois questions : À qui le produit rend-il service ? Sur quoi agit-il ? Dans quel but ? (3 points)
2. Donner la fonction technique assurée par chacun des éléments suivants : réservoir, vis sans fin et moteur, capteur de masse, module Wi-Fi, piles de secours. (5 points)
3. Calculer le nombre de jours d'autonomie du réservoir plein. (2 points)
4. Proposer deux lignes de cahier des charges (fonction, critère, niveau) cohérentes avec le besoin exprimé. (2 points)`,
      solution: `**1.**

- À qui rend-il service ? Au **propriétaire du chat** (l'utilisateur).
- Sur quoi agit-il ? Sur les **croquettes** (la nourriture du chat).
- Dans quel but ? **Distribuer automatiquement** des portions de croquettes à heures fixes, en l'absence du propriétaire.

**2.**

| Élément | Fonction technique |
|---|---|
| Réservoir | stocker les croquettes |
| Vis sans fin et moteur | doser et déplacer les croquettes vers la gamelle |
| Capteur de masse | mesurer la quantité servie |
| Module Wi-Fi | communiquer l'information au téléphone de l'utilisateur |
| Piles de secours | alimenter le système en cas de coupure du secteur |

**3.** Consommation quotidienne : $2 \\times 30 = 60$ g. Réservoir : $1{,}5$ kg $= 1\\,500$ g. Autonomie : $1\\,500 \\div 60 = 25$ jours.

**4.** Par exemple :

| Fonction | Critère | Niveau |
|---|---|---|
| Distribuer une portion | masse de la portion | 30 g, à ± 3 g |
| Distribuer à heures fixes | nombre de repas programmables par jour | 2 minimum |
| Informer l'utilisateur | délai de la notification | moins de 1 minute après le repas |`
    },
    {
      title: "Objectif mention : choisir entre deux solutions techniques",
      level: 3,
      statement: `Un collège veut équiper son garage à vélos d'un éclairage qui s'allume automatiquement à l'arrivée d'un élève quand il fait sombre. Le garage n'est pas raccordé au réseau électrique ; le raccordement coûterait 900 €.

Extrait du cahier des charges :

| Fonction | Critère | Niveau |
|---|---|---|
| Éclairer le garage | flux lumineux | 1 500 lm minimum |
| Fonctionner en hiver | durée d'éclairage quotidienne assurée | 2 h minimum, 3 jours de suite sans soleil |
| Limiter le coût | coût total sur 10 ans | 800 € maximum |

Deux solutions sont étudiées.

| | Solution A : projecteur solaire autonome | Solution B : projecteur sur secteur |
|---|---|---|
| Flux lumineux | 1 600 lm | 2 000 lm |
| Puissance électrique | 16 W | 20 W |
| Alimentation | panneau solaire + batterie de 12 V, 9 Ah | réseau électrique |
| Prix d'achat | 140 € | 60 € |
| Entretien | batterie à remplacer tous les 5 ans : 45 € | aucun |
| Raccordement | aucun | 900 € |

Prix de l'électricité : 0,25 € par kWh. L'éclairage fonctionne en moyenne 2 h par jour, 180 jours par an.

1. Les deux solutions respectent-elles l'exigence de flux lumineux ?
2. Pour la solution A, calculer l'énergie stockée dans la batterie pleine, en Wh (énergie = tension × capacité), puis la durée d'éclairage possible sans soleil. L'exigence d'autonomie est-elle respectée ?
3. Pour la solution B, calculer l'énergie consommée en un an, en kWh, puis le coût de l'électricité sur 10 ans.
4. Calculer le coût total de chaque solution sur 10 ans et les comparer au cahier des charges.
5. Rédiger une conclusion argumentée indiquant la solution à retenir, en citant un argument qui ne figure pas dans le cahier des charges.`,
      hints: ["Durée = énergie stockée ÷ puissance.", "Solution A : une seule batterie de remplacement est nécessaire sur 10 ans (à la fin de la 5e année)."],
      solution: `**1.** Oui : $1\\,600 \\geq 1\\,500$ lm et $2\\,000 \\geq 1\\,500$ lm.

**2.** Énergie stockée : $12 \\times 9 = 108$ Wh. Durée d'éclairage : $\\dfrac{108}{16} = 6{,}75$ h. Besoin sur 3 jours sans soleil : $3 \\times 2 = 6$ h. Or $6{,}75 \\geq 6$ : l'exigence est **respectée**, avec une faible marge (45 minutes).

**3.** Durée annuelle : $2 \\times 180 = 360$ h. Énergie : $20 \\times 360 = 7\\,200$ Wh $= 7{,}2$ kWh par an. Coût annuel : $7{,}2 \\times 0{,}25 = 1{,}80$ €, soit $18$ € sur 10 ans.

**4.**

- Solution A : $140 + 45 = 185$ € (achat + une batterie de remplacement).
- Solution B : $60 + 900 + 18 = 978$ €.

La solution A respecte le maximum de 800 € ; la solution B le **dépasse** de 178 €, à cause du raccordement et non de l'électricité consommée, qui ne coûte presque rien.

**5.** La **solution A** doit être retenue : elle satisfait les trois exigences (flux, autonomie, coût), alors que la solution B échoue sur le coût. Arguments supplémentaires : elle utilise une énergie renouvelable et ne nécessite aucuns travaux de tranchée ; en revanche, sa batterie devra être recyclée, et sa marge d'autonomie est faible : il faudra vérifier que la capacité de la batterie ne diminue pas trop avec le froid et le vieillissement, ou choisir une batterie un peu plus grande.`
    }
  ]
});
