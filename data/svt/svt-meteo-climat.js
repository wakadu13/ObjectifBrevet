OB.add({
  id: "svt-meteo-climat",
  subject: "svt",
  theme: "La planète Terre, l'environnement et l'action humaine",
  title: "Météorologie, climat et changement climatique",
  order: 10,
  weight: 2,
  summary: `
## L'essentiel

La **météo** décrit le temps qu'il fait à un moment donné ; le **climat** décrit les conditions moyennes sur une longue durée. Depuis le XIXe siècle, les activités humaines renforcent l'**effet de serre** et réchauffent le climat de la planète. Comprendre ce mécanisme permet d'argumenter sur ses conséquences et sur les solutions.

## Météo et climat : deux échelles

| | Météorologie | Climatologie |
|---|---|---|
| Objet | le temps qu'il fait (température, pluie, vent, pression) | les moyennes de ces mesures |
| Durée | quelques heures à quelques jours | au moins **30 ans** |
| Espace | un lieu précis | une région ou la Terre entière |

> Une journée ou un hiver très froid ne contredit pas le réchauffement climatique : c'est un évènement **météorologique**, alors que le climat se juge sur des moyennes de plusieurs dizaines d'années.

## Les mouvements de l'atmosphère et des océans

La Terre étant sphérique, l'énergie solaire reçue par unité de surface est **plus forte à l'équateur qu'aux pôles**. Cette inégalité met en mouvement l'air et l'eau :

- l'air chaud, moins dense, s'élève ; l'air froid, plus dense, descend. Au sol, l'air se déplace des zones de **haute pression** (anticyclones) vers les zones de **basse pression** (dépressions) : c'est le **vent** ;
- les **courants océaniques** transportent de la chaleur des régions chaudes vers les régions froides.

Atmosphère et océans **redistribuent** ainsi l'énergie solaire à la surface du globe, ce qui détermine les grandes zones climatiques.

## L'effet de serre

La surface de la Terre, chauffée par le Soleil, émet un rayonnement **infrarouge**. Certains gaz de l'atmosphère en absorbent une partie et la renvoient vers le sol : ce sont les **gaz à effet de serre** (vapeur d'eau, dioxyde de carbone CO₂, méthane CH₄, protoxyde d'azote).

> L'effet de serre est un phénomène **naturel** et indispensable : sans lui, la température moyenne de la Terre serait d'environ −18 °C au lieu de +15 °C. Le problème est son **renforcement** par les activités humaines.

## Le changement climatique actuel

**Causes.** La combustion des énergies fossiles (charbon, pétrole, gaz), la déforestation et l'élevage intensif libèrent des gaz à effet de serre. La teneur de l'air en CO₂ est passée d'environ **280 ppm** avant l'ère industrielle à plus de **420 ppm** aujourd'hui.

**Conséquences.** La température moyenne mondiale a augmenté de plus de **1 °C** depuis la fin du XIXe siècle. On observe : fonte des glaciers et des calottes glaciaires, **montée du niveau des mers** (environ 20 cm depuis 1900), vagues de chaleur, sécheresses et fortes pluies plus fréquentes, acidification des océans, déplacement ou disparition d'espèces.

La montée des mers a deux causes : la **dilatation** de l'eau qui se réchauffe et la fonte des **glaces continentales** (glaciers, Groenland, Antarctique). La fonte de la banquise, glace de mer déjà flottante, ne fait pas monter le niveau.

**Agir.** L'**atténuation** consiste à réduire les émissions (sobriété, énergies renouvelables, isolation, transports moins polluants, protection des forêts). L'**adaptation** consiste à se préparer aux effets inévitables (digues, végétalisation des villes, gestion de l'eau).

## Les risques météorologiques

Tempêtes, cyclones, orages violents, inondations, canicules, sécheresses. En France, la **carte de vigilance** de Météo-France utilise quatre couleurs : vert, jaune, orange, rouge. Comme pour tout risque, on croise l'**aléa** et les **enjeux**.

## Pièges classiques

- Confondre effet de serre et « trou » de la couche d'ozone : ce sont deux phénomènes différents.
- Dire que l'effet de serre est mauvais en soi : c'est son augmentation rapide qui pose problème.
- Attribuer la montée des mers à la fonte de la banquise.
`,
  cards: [
    { q: "Quelle différence entre météo et climat ?", a: "La météo décrit le temps en un lieu sur quelques heures ou jours ; le climat correspond aux moyennes sur au moins 30 ans." },
    { q: "Pourquoi l'équateur est-il plus chaud que les pôles ?", a: "La Terre est sphérique : la même énergie solaire s'y répartit sur une surface plus petite qu'aux pôles." },
    { q: "Qu'est-ce que le vent ?", a: "Un déplacement d'air des zones de haute pression vers les zones de basse pression." },
    { q: "Quel est le rôle des courants océaniques et atmosphériques dans le climat ?", a: "Ils redistribuent la chaleur des régions chaudes vers les régions froides." },
    { q: "Qu'est-ce que l'effet de serre ?", a: "Le piégeage d'une partie du rayonnement infrarouge émis par la Terre par certains gaz de l'atmosphère, ce qui réchauffe la surface." },
    { q: "Cite trois gaz à effet de serre.", a: "Vapeur d'eau, dioxyde de carbone (CO₂), méthane (CH₄)." },
    { q: "Quelle serait la température moyenne de la Terre sans effet de serre ?", a: "Environ −18 °C, au lieu de +15 °C." },
    { q: "Quelles activités humaines augmentent l'effet de serre ?", a: "Combustion des énergies fossiles, déforestation, élevage et agriculture intensifs." },
    { q: "Comment a évolué la teneur de l'air en CO₂ depuis l'ère industrielle ?", a: "D'environ 280 ppm à plus de 420 ppm." },
    { q: "De combien la température moyenne mondiale a-t-elle augmenté depuis la fin du XIXe siècle ?", a: "De plus de 1 °C." },
    { q: "Quelles sont les deux causes de la montée du niveau des mers ?", a: "La dilatation de l'eau de mer qui se réchauffe et la fonte des glaces continentales." },
    { q: "Pourquoi la fonte de la banquise ne fait-elle pas monter le niveau des mers ?", a: "La banquise est de la glace de mer qui flotte déjà : en fondant, elle occupe le volume d'eau qu'elle déplaçait." },
    { q: "Distingue atténuation et adaptation.", a: "Atténuation : réduire les émissions de gaz à effet de serre. Adaptation : se préparer aux conséquences du changement climatique." },
    { q: "Quelles sont les couleurs de la vigilance météorologique en France ?", a: "Vert, jaune, orange, rouge, par niveau de danger croissant." }
  ],
  qcm: [
    { q: "« Il a neigé ce matin à Lyon » est une information :", choices: ["climatique", "météorologique", "géologique", "sans rapport avec l'atmosphère"], answer: 1, explain: "Elle concerne un lieu et un moment précis ; le climat se définit par des moyennes sur au moins 30 ans." },
    { q: "L'effet de serre est :", choices: ["un phénomène naturel, renforcé par les activités humaines", "une pollution apparue au XXe siècle", "un trou dans la couche d'ozone", "le réchauffement de l'air par les serres agricoles"], answer: 0, explain: "Sans effet de serre naturel, la Terre serait à −18 °C ; les émissions humaines l'amplifient." },
    { q: "Les gaz à effet de serre absorbent surtout :", choices: ["la lumière visible du Soleil", "les ultraviolets", "le vent", "le rayonnement infrarouge émis par la Terre"], answer: 3, explain: "La surface terrestre, chauffée par le Soleil, émet des infrarouges qu'une partie de l'atmosphère retient." },
    { q: "La principale cause de l'augmentation actuelle du CO₂ atmosphérique est :", choices: ["la respiration des êtres vivants", "les éruptions volcaniques", "la combustion des énergies fossiles", "la fonte des glaces"], answer: 2, explain: "Charbon, pétrole et gaz libèrent en quelques décennies du carbone stocké pendant des millions d'années." },
    { q: "Quel phénomène contribue à la montée du niveau des mers ?", choices: ["la fonte de la banquise arctique", "la fonte des glaciers continentaux", "l'évaporation des océans", "les marées"], answer: 1, explain: "La glace continentale apporte de l'eau nouvelle à l'océan ; la banquise, elle, flotte déjà." },
    { q: "À la surface de la Terre, le vent souffle :", choices: ["des basses pressions vers les hautes pressions", "toujours du nord vers le sud", "des hautes pressions vers les basses pressions", "uniquement au-dessus des océans"], answer: 2, explain: "L'air se déplace des anticyclones vers les dépressions." },
    { q: "Isoler son logement pour consommer moins de chauffage est une mesure :", choices: ["d'adaptation", "sans effet sur le climat", "de vigilance météorologique", "d'atténuation"], answer: 3, explain: "Elle réduit les émissions de gaz à effet de serre : c'est agir sur la cause." },
    { q: "Un hiver particulièrement froid en Europe prouve-t-il que le climat ne se réchauffe pas ?", choices: ["Non, car le climat s'évalue sur des moyennes mondiales de plusieurs dizaines d'années", "Oui, car la température a baissé", "Oui, si l'hiver suivant est froid aussi", "Non, car les thermomètres sont peu fiables"], answer: 0, explain: "Une variation ponctuelle et locale relève de la météo, pas du climat." },
    { q: "La teneur en CO₂ de l'atmosphère avant l'ère industrielle était d'environ :", choices: ["28 ppm", "420 ppm", "280 ppm", "2 800 ppm"], answer: 2, explain: "Elle est passée de 280 ppm à plus de 420 ppm, soit une hausse d'environ 50 %." },
    { q: "Construire une digue pour protéger une ville côtière de la montée des eaux est une mesure :", choices: ["d'atténuation", "d'adaptation", "de réduction des émissions", "inutile"], answer: 1, explain: "On ne s'attaque pas à la cause mais on se prépare à une conséquence : c'est de l'adaptation." }
  ],
  exercises: [
    {
      title: "Météo ou climat ?",
      level: 1,
      statement: `Classer chaque information dans la catégorie « météo » ou « climat », en justifiant.

1. « Demain, des averses sont prévues sur la Bretagne avec un vent de 60 km/h. »
2. « À Marseille, la température moyenne de juillet sur la période 1991-2020 est proche de 25 °C. »
3. « La canicule de la semaine dernière a fait monter le thermomètre à 41 °C à Nîmes. »
4. « Dans les Alpes, la durée moyenne d'enneigement a diminué au cours des cinquante dernières années. »`,
      solution: `**1.** **Météo** : prévision pour un lieu précis et pour le lendemain.

**2.** **Climat** : moyenne calculée sur 30 ans.

**3.** **Météo** : évènement ponctuel, d'une semaine, en un lieu donné (même si la multiplication de tels évènements est, elle, un signe du changement climatique).

**4.** **Climat** : évolution d'une moyenne sur plusieurs dizaines d'années.`
    },
    {
      title: "CO₂ et température",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Teneur de l'atmosphère en CO₂ mesurée à l'observatoire de Mauna Loa (Hawaï) et écart de la température moyenne mondiale par rapport à la période 1850-1900 (valeurs arrondies).**

| Année | 1960 | 1980 | 2000 | 2020 |
|---|---|---|---|---|
| CO₂ (ppm) | 317 | 339 | 369 | 414 |
| Écart de température (°C) | +0,3 | +0,5 | +0,7 | +1,2 |

**Document 2 — Une expérience (description rédigée pour l'exercice).** Deux bouteilles transparentes identiques, fermées et munies d'un thermomètre, sont placées sous la même lampe pendant 20 minutes. La bouteille A contient de l'air ; la bouteille B contient de l'air enrichi en CO₂.

| | Température initiale | Température après 20 min |
|---|---|---|
| Bouteille A | 20,0 °C | 26,5 °C |
| Bouteille B | 20,0 °C | 29,0 °C |

**Document 3.** Avant l'ère industrielle, la teneur en CO₂ était d'environ 280 ppm. La combustion du charbon, du pétrole et du gaz produit du CO₂.

1. Décrire l'évolution de la teneur en CO₂ et celle de la température entre 1960 et 2020. (3 points)
2. Calculer le pourcentage d'augmentation de la teneur en CO₂ entre l'ère préindustrielle et 2020. (2 points)
3. Que montre l'expérience du document 2 ? Préciser le rôle de la bouteille A. (4 points)
4. En mettant en relation les trois documents, expliquer l'origine du réchauffement climatique actuel. (4 points)`,
      hints: ["Pourcentage d'augmentation = (valeur finale − valeur initiale) ÷ valeur initiale × 100."],
      solution: `**1.** Entre 1960 et 2020, la teneur en CO₂ augmente de 317 à 414 ppm, soit $414 - 317 = 97$ ppm de plus. Dans le même temps, l'écart de température passe de +0,3 °C à +1,2 °C : la température moyenne mondiale s'élève de 0,9 °C. Les deux grandeurs augmentent ensemble, et de plus en plus vite.

**2.** $\\dfrac{414 - 280}{280} \\times 100 \\approx 48$ : la teneur en CO₂ a augmenté d'environ **48 %**.

**3.** La bouteille A est le **témoin** : elle montre l'échauffement de l'air ordinaire sous la lampe (+6,5 °C). Dans la bouteille B, seule la teneur en CO₂ diffère, et l'échauffement est plus important (+9,0 °C, soit 2,5 °C de plus). L'air enrichi en CO₂ retient donc davantage de chaleur : le CO₂ est un **gaz à effet de serre**.

**4.** Les activités humaines brûlent des énergies fossiles, ce qui libère du CO₂ (document 3) : sa teneur dans l'atmosphère a augmenté de près de moitié depuis l'ère préindustrielle (documents 1 et 3). Or le CO₂ absorbe une partie du rayonnement infrarouge émis par la Terre et renforce l'effet de serre (document 2). L'atmosphère retient donc plus d'énergie, et la température moyenne augmente (document 1). Le réchauffement actuel est ainsi lié au **renforcement de l'effet de serre par les émissions humaines**.

*Remarque : le document 1 seul ne montre qu'une évolution simultanée ; c'est l'expérience qui établit le lien de cause à effet.*`
    },
    {
      title: "Glaces et niveau des mers",
      level: 2,
      brevet: true,
      points: 12,
      statement: `Des élèves veulent savoir quelles glaces font monter le niveau des mers en fondant.

**Document 1 — Deux types de glace.** La banquise est de l'eau de mer gelée qui flotte sur l'océan. Les calottes glaciaires (Groenland, Antarctique) et les glaciers de montagne reposent sur les continents.

**Document 2 — Deux montages.** Dans deux récipients identiques contenant de l'eau à la même température, on place une pierre qui dépasse de la surface.

- Montage 1 : des glaçons flottent sur l'eau.
- Montage 2 : la même masse de glaçons est posée sur la pierre, hors de l'eau.

On repère le niveau de l'eau avant et après la fonte complète.

| | Niveau initial | Niveau final |
|---|---|---|
| Montage 1 | 8,0 cm | 8,0 cm |
| Montage 2 | 8,0 cm | 8,9 cm |

**Document 3 — Une autre expérience.** On chauffe de 20 °C à 60 °C un ballon rempli d'eau, surmonté d'un tube fin : le niveau de l'eau monte de 4 cm dans le tube.

1. Indiquer ce que modélise chaque montage du document 2. (2 points)
2. Présenter les résultats et conclure. (4 points)
3. Que montre l'expérience du document 3 ? (2 points)
4. Rédiger un texte expliquant les deux causes de la montée actuelle du niveau des mers. (4 points)`,
      solution: `**1.** Le montage 1 modélise la **banquise** (glace qui flotte sur l'océan). Le montage 2 modélise les **glaces continentales** (glaciers, calottes), la pierre représentant le continent.

**2.** Dans le montage 1, le niveau reste à 8,0 cm : la fonte de la glace flottante ne change pas le niveau de l'eau. Dans le montage 2, le niveau monte de 8,0 à 8,9 cm, soit **0,9 cm de plus** : l'eau de fonte s'écoule de la pierre vers le récipient et s'ajoute à l'eau déjà présente. Conclusion : seule la fonte des glaces continentales fait monter le niveau des mers ; la fonte de la banquise n'a pas d'effet direct sur ce niveau.

**3.** Sans ajout d'eau, le niveau monte quand la température augmente : l'eau **se dilate** en se réchauffant, elle occupe un volume plus grand.

**4.** Le réchauffement climatique fait monter le niveau des mers pour deux raisons. D'une part, les océans se réchauffent : l'eau se dilate et occupe plus de volume (document 3). D'autre part, les glaciers de montagne et les calottes glaciaires du Groenland et de l'Antarctique fondent : l'eau produite rejoint l'océan et s'y ajoute (document 2, montage 2). La fonte de la banquise, en revanche, ne modifie pas le niveau. Cette montée menace les régions côtières basses et les îles, ce qui impose des mesures d'adaptation.`
    },
    {
      title: "Comprendre une alerte météorologique",
      level: 2,
      statement: `**Situation (rédigée pour l'exercice).** Une dépression très creuse approche d'un littoral. Le service météorologique prévoit des rafales de 140 km/h et une forte houle au moment de la marée haute. Deux communes sont concernées.

| | Commune A | Commune B |
|---|---|---|
| Vent prévu | 140 km/h | 140 km/h |
| Population | 12 000 habitants | 150 habitants |
| Habitations situées à moins de 2 m au-dessus du niveau de la mer | 1 800 | 0 |
| Digue de protection | ancienne, non entretenue | sans objet |

1. Rappeler ce qui met l'air en mouvement entre un anticyclone et une dépression.
2. L'aléa est-il différent dans les deux communes ?
3. Comparer les enjeux, puis le risque, dans les deux communes.
4. Proposer deux mesures à prendre dans la commune A : l'une immédiate, l'autre à long terme.`,
      solution: `**1.** L'air se déplace des zones de **haute pression** (anticyclone) vers les zones de **basse pression** (dépression). Plus l'écart de pression est grand, plus le vent est fort.

**2.** Non : le vent prévu est le même (140 km/h) et les deux communes sont sur le même littoral. L'**aléa** est identique.

**3.** Les **enjeux** sont bien plus importants dans la commune A : 12 000 habitants contre 150, et 1 800 habitations en zone basse exposées à la submersion, mal protégées par une digue en mauvais état. Dans la commune B, aucune habitation n'est en zone basse. Le **risque**, croisement de l'aléa et des enjeux, est donc élevé dans la commune A et faible dans la commune B.

**4.** Mesure immédiate : alerter la population (vigilance orange ou rouge), évacuer les habitations de la zone basse, interdire l'accès au front de mer. Mesure à long terme : entretenir ou renforcer la digue, ne plus autoriser de constructions en zone basse, voire déplacer les habitations les plus exposées ; ces mesures relèvent de l'adaptation, d'autant plus nécessaire que le niveau de la mer monte.`
    },
    {
      title: "Objectif mention : si la calotte du Groenland fondait",
      level: 3,
      statement: `**Données (ordres de grandeur).**

- Volume de glace de la calotte du Groenland : $2{,}9 \\times 10^{6}$ km³.
- En fondant, 1 km³ de glace donne environ 0,92 km³ d'eau liquide.
- Surface totale des océans : $3{,}6 \\times 10^{8}$ km².
- Hausse actuelle du niveau moyen des mers : environ 4 mm par an.

1. Calculer le volume d'eau liquide que produirait la fonte totale de la calotte du Groenland.
2. En supposant que cette eau se répartit uniformément sur la surface des océans, calculer la hausse du niveau marin correspondante, en mètres.
3. Citer deux raisons pour lesquelles ce calcul n'est qu'une estimation.
4. Au rythme actuel, de combien le niveau monterait-il d'ici 75 ans ? Pourquoi les scientifiques envisagent-ils une valeur plus élevée ?
5. Un internaute écrit : « La banquise arctique a perdu une grande partie de sa surface d'été, c'est donc elle qui fait monter les mers. » Rédiger une réponse argumentée, en expliquant pourquoi la disparition de la banquise reste néanmoins préoccupante.`,
      hints: ["Hauteur = volume ÷ surface ; convertis ensuite les km en m.", "Question 5 : compare la couleur de la glace et celle de l'océan, et ce que chacune fait de la lumière solaire."],
      solution: `**1.** $2{,}9 \\times 10^{6} \\times 0{,}92 \\approx 2{,}67 \\times 10^{6}$ km³ d'eau liquide.

**2.** Hauteur $= \\dfrac{\\text{volume}}{\\text{surface}} = \\dfrac{2{,}67 \\times 10^{6}}{3{,}6 \\times 10^{8}} \\approx 7{,}4 \\times 10^{-3}$ km, soit environ **7,4 m**.

**3.** Par exemple : la surface des océans augmenterait à mesure que l'eau envahit les côtes basses, ce qui réduit un peu la hausse ; les données sont des ordres de grandeur ; le calcul ignore la dilatation de l'eau et la fonte des autres glaces, ainsi que le fait que la hausse ne serait pas identique partout.

**4.** $4 \\times 75 = 300$ mm, soit **30 cm** au rythme actuel. Mais ce rythme n'est pas constant : il s'accélère, car le réchauffement se poursuit, la dilatation des océans continue et la fonte des glaces continentales s'intensifie. La hausse réelle dépendra surtout des émissions futures de gaz à effet de serre.

**5.** L'affirmation est fausse : la banquise est de la glace de mer qui **flotte**. Une glace flottante déplace un volume d'eau dont la masse est égale à la sienne ; en fondant, elle occupe ce même volume, et le niveau ne change pas (comme un glaçon qui fond dans un verre plein sans le faire déborder). Ce sont la dilatation de l'eau et la fonte des glaces **continentales** qui font monter les mers.

La disparition de la banquise est pourtant préoccupante : la glace, blanche, renvoie vers l'espace une grande partie de la lumière solaire, alors que l'océan, sombre, l'absorbe. Moins il y a de banquise, plus l'océan absorbe d'énergie et se réchauffe, ce qui fait fondre encore plus de glace : le réchauffement s'**amplifie** de lui-même. S'y ajoute la perte d'un milieu de vie pour de nombreuses espèces.`
    }
  ]
});
