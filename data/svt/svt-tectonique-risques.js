OB.add({
  id: "svt-tectonique-risques",
  subject: "svt",
  theme: "La planète Terre, l'environnement et l'action humaine",
  title: "La Terre : tectonique des plaques, séismes et volcans",
  order: 9,
  weight: 3,
  summary: `
## L'essentiel

La surface de la Terre est découpée en **plaques lithosphériques** rigides qui se déplacent lentement. Leurs mouvements expliquent la répartition des **séismes**, des **volcans** et des chaînes de montagnes. Ces phénomènes naturels deviennent des **risques** lorsqu'ils menacent des populations.

## La structure du globe

De la surface vers le centre : la **croûte** (continentale ou océanique), le **manteau**, puis le **noyau**. Pour comprendre la tectonique, on distingue surtout :

- la **lithosphère** : enveloppe **rigide** d'environ 100 km d'épaisseur (croûte + partie supérieure du manteau), découpée en une douzaine de grandes plaques ;
- l'**asthénosphère**, située en dessous : partie du manteau solide mais **moins rigide**, déformable, sur laquelle les plaques se déplacent.

## Séismes et volcans

Un **séisme** est dû à la rupture brutale de roches soumises à des contraintes, le long d'une **faille**. La rupture se produit en profondeur, au **foyer** ; elle libère de l'énergie sous forme d'**ondes sismiques** qui se propagent dans toutes les directions. L'**épicentre** est le point de la surface situé à la verticale du foyer.

> La **magnitude** mesure l'énergie libérée par le séisme (une seule valeur). L'**intensité** évalue les dégâts et les effets ressentis en un lieu (elle diminue en s'éloignant de l'épicentre).

Un **volcan** est le lieu où du **magma** (roche fondue contenant des gaz) arrive en surface.

| | Volcanisme effusif | Volcanisme explosif |
|---|---|---|
| Magma | fluide, les gaz s'échappent facilement | visqueux, les gaz restent piégés |
| Manifestations | coulées de lave | explosions, panaches de cendres, nuées ardentes |
| Contexte fréquent | dorsales, points chauds | zones de subduction |

## Les mouvements des plaques

Séismes et volcans ne sont pas répartis au hasard : ils dessinent les **frontières des plaques**.

| Frontière | Mouvement | Ce qui s'y passe |
|---|---|---|
| **Dorsale océanique** | **divergence** : les plaques s'écartent | du magma remonte et forme de la nouvelle lithosphère océanique |
| **Zone de subduction** | **convergence** | une plaque océanique plonge sous une autre et s'enfonce dans le manteau ; fosse, séismes de plus en plus profonds, volcans explosifs |
| **Zone de collision** | convergence de deux continents | formation d'une chaîne de montagnes (Himalaya, Alpes) |

Les plaques se déplacent de **quelques centimètres par an** (mesures GPS). Le moteur de ces mouvements est l'énergie interne de la Terre (chaleur).

> Vitesse = distance ÷ durée. Astuce : 1 km par million d'années = 0,1 cm par an ; 100 km par million d'années = 10 cm par an.

## Aléa, enjeu, risque

- **Aléa** : probabilité qu'un phénomène naturel dangereux se produise en un lieu.
- **Enjeux** : personnes, biens et activités susceptibles d'être touchés.
- **Risque** : il résulte du **croisement d'un aléa et d'enjeux**. Un aléa fort dans un désert est un risque faible.

On ne peut pas empêcher un séisme ni prévoir sa date. On réduit le risque par la **prévention** : cartes d'aléa, constructions parasismiques, surveillance des volcans (séismes, déformations, gaz), plans d'évacuation, information et exercices.

## Pièges classiques

- Confondre magnitude et intensité, foyer et épicentre.
- Écrire que les plaques « flottent sur du magma » : l'asthénosphère est **solide**.
- Confondre aléa et risque.
- Dans un calcul de vitesse, oublier de convertir les km en cm.
`,
  cards: [
    { q: "Qu'est-ce que la lithosphère ?", a: "L'enveloppe rigide superficielle de la Terre (croûte + partie supérieure du manteau), d'environ 100 km d'épaisseur, découpée en plaques." },
    { q: "Qu'est-ce que l'asthénosphère ?", a: "La partie du manteau située sous la lithosphère, solide mais moins rigide, sur laquelle se déplacent les plaques." },
    { q: "Quelle est l'origine d'un séisme ?", a: "La rupture brutale de roches en profondeur, le long d'une faille, qui libère de l'énergie sous forme d'ondes sismiques." },
    { q: "Distingue foyer et épicentre.", a: "Foyer : lieu de la rupture en profondeur. Épicentre : point de la surface à la verticale du foyer." },
    { q: "Distingue magnitude et intensité.", a: "Magnitude : énergie libérée par le séisme. Intensité : effets et dégâts constatés en un lieu donné." },
    { q: "Qu'est-ce que le magma ?", a: "De la roche fondue contenant des gaz dissous, formée en profondeur." },
    { q: "Caractérise une éruption effusive.", a: "Magma fluide, gaz libérés facilement : coulées de lave." },
    { q: "Caractérise une éruption explosive.", a: "Magma visqueux, gaz piégés : explosions, cendres, nuées ardentes." },
    { q: "Que se passe-t-il au niveau d'une dorsale océanique ?", a: "Deux plaques s'écartent (divergence) ; du magma remonte et forme de la nouvelle lithosphère océanique." },
    { q: "Qu'est-ce que la subduction ?", a: "L'enfoncement d'une plaque océanique sous une autre plaque, dans le manteau, au niveau d'une zone de convergence." },
    { q: "Quel est l'ordre de grandeur de la vitesse des plaques ?", a: "Quelques centimètres par an." },
    { q: "Définis l'aléa.", a: "La probabilité qu'un phénomène naturel dangereux se produise en un lieu donné." },
    { q: "Comment définit-on un risque naturel ?", a: "C'est le croisement d'un aléa et d'enjeux (personnes, biens, activités exposés)." },
    { q: "Cite trois mesures de prévention du risque sismique.", a: "Constructions parasismiques, cartes de zonage, information et exercices d'alerte pour la population." }
  ],
  qcm: [
    { q: "L'épicentre d'un séisme est :", choices: ["le lieu de la rupture en profondeur", "le point de la surface à la verticale du foyer", "l'appareil qui enregistre les ondes", "la faille"], answer: 1, explain: "La rupture a lieu au foyer ; l'épicentre est sa projection en surface, là où les dégâts sont en général les plus forts." },
    { q: "La magnitude d'un séisme mesure :", choices: ["l'énergie libérée au foyer", "les dégâts dans une ville", "la profondeur du foyer", "la durée du séisme"], answer: 0, explain: "Elle est unique pour un séisme donné, alors que l'intensité varie selon le lieu." },
    { q: "Au niveau d'une dorsale océanique, les plaques :", choices: ["se rapprochent", "coulissent sans s'écarter", "plongent dans le manteau", "s'écartent"], answer: 3, explain: "C'est une frontière divergente, où se forme de la lithosphère océanique." },
    { q: "Dans une zone de subduction :", choices: ["deux continents s'affrontent", "de la lithosphère océanique se forme", "une plaque océanique plonge sous une autre plaque", "il n'y a pas de séismes"], answer: 2, explain: "La plaque plongeante s'enfonce dans le manteau ; les foyers sismiques y sont de plus en plus profonds." },
    { q: "Une plaque parcourt 300 km en 5 millions d'années. Sa vitesse moyenne est de :", choices: ["60 cm/an", "6 cm/an", "0,6 cm/an", "15 cm/an"], answer: 1, explain: "$300 \\text{ km} = 3 \\times 10^{7}$ cm ; $3 \\times 10^{7} \\div (5 \\times 10^{6}) = 6$ cm/an." },
    { q: "Un magma visqueux et riche en gaz donne plutôt :", choices: ["de longues coulées de lave fluide", "un séisme sans éruption", "une dorsale", "une éruption explosive avec nuées ardentes"], answer: 3, explain: "Les gaz, piégés par la viscosité du magma, se libèrent brutalement." },
    { q: "Un séisme de forte magnitude se produit dans une région inhabitée. Dans cette région :", choices: ["l'aléa est fort mais le risque est faible", "l'aléa est faible et le risque fort", "l'aléa et le risque sont forts", "il n'y a pas d'aléa"], answer: 0, explain: "Sans enjeux exposés, un aléa même fort ne constitue qu'un risque faible." },
    { q: "La lithosphère est :", choices: ["une couche liquide", "la partie centrale de la Terre", "une enveloppe rigide découpée en plaques", "une couche de magma sous les volcans"], answer: 2, explain: "Elle comprend la croûte et le sommet du manteau, et repose sur l'asthénosphère, moins rigide." },
    { q: "Peut-on aujourd'hui prévoir la date exacte d'un séisme ?", choices: ["Oui, grâce aux satellites", "Non, on peut seulement identifier les zones à risque et s'y préparer", "Oui, quelques jours avant", "Non, et on ne connaît pas non plus les zones concernées"], answer: 1, explain: "Les zones sismiques sont bien connues, mais le moment de la rupture reste imprévisible : d'où l'importance de la prévention." },
    { q: "La chaîne de l'Himalaya résulte :", choices: ["d'une divergence de plaques", "d'un point chaud", "de la collision de deux plaques continentales", "de l'érosion"], answer: 2, explain: "Après disparition d'un océan par subduction, l'Inde est entrée en collision avec l'Asie." }
  ],
  exercises: [
    {
      title: "Calculer la vitesse d'ouverture d'un océan",
      level: 1,
      statement: `Dans l'océan Atlantique, on a daté des roches du plancher océanique situées à 200 km de l'axe de la dorsale : elles ont 10 millions d'années. On admet qu'elles se sont formées à l'axe de la dorsale.

1. Calculer la vitesse à laquelle ces roches se sont éloignées de l'axe, en cm par an.
2. Le même phénomène se produit de l'autre côté de la dorsale. À quelle vitesse les deux plaques s'écartent-elles l'une de l'autre ?
3. De combien l'océan s'élargit-il au cours d'une vie humaine de 80 ans ?`,
      hints: ["1 km = 100 000 cm."],
      solution: `**1.** $200$ km $= 200 \\times 100\\,000 = 2 \\times 10^{7}$ cm et $10$ millions d'années $= 10^{7}$ ans.

$$v = \\dfrac{2 \\times 10^{7}}{10^{7}} = 2 \\text{ cm/an}$$

**2.** Chaque plaque s'éloigne de l'axe à 2 cm/an : elles s'écartent l'une de l'autre de $2 \\times 2 = 4$ cm/an.

**3.** $4 \\times 80 = 320$ cm, soit **3,2 m** en 80 ans.`
    },
    {
      title: "Deux séismes, deux bilans",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Deux séismes fictifs comparés (données rédigées pour l'exercice).**

| | Séisme A | Séisme B |
|---|---|---|
| Magnitude | 7,0 | 7,0 |
| Profondeur du foyer | 12 km | 14 km |
| Distance entre l'épicentre et la grande ville la plus proche | 20 km | 22 km |
| Population de cette ville | 1,5 million d'habitants | 1,4 million d'habitants |
| Bâtiments construits selon les normes parasismiques | moins de 10 % | plus de 90 % |
| Exercices d'alerte dans les écoles | rares | plusieurs fois par an |
| Nombre de victimes | plusieurs dizaines de milliers | moins de 50 |

**Document 2 — Le contexte.** Les deux villes sont situées à proximité d'une frontière entre deux plaques lithosphériques qui se rapprochent de quelques centimètres par an.

**Document 3 — Une construction parasismique.** Un bâtiment parasismique possède une structure renforcée et souple, capable de se déformer sans s'effondrer lorsque le sol vibre.

1. Expliquer l'origine des séismes dans ces deux régions. (3 points)
2. Montrer que l'aléa sismique est comparable dans les deux villes. (3 points)
3. Comparer les enjeux dans les deux villes. (2 points)
4. Expliquer la différence de bilan humain entre les deux séismes. (3 points)
5. En déduire sur quoi l'être humain peut agir pour réduire le risque sismique. (2 points)`,
      hints: ["Aléa : le phénomène lui-même. Enjeux : ce qui est exposé."],
      solution: `**1.** Les deux villes sont proches d'une frontière de plaques en convergence (document 2). Le rapprochement des plaques soumet les roches à des contraintes qui s'accumulent. Lorsque les roches cèdent, elles rompent brutalement le long d'une faille, au foyer : l'énergie libérée se propage sous forme d'ondes sismiques qui font vibrer le sol.

**2.** Les deux séismes ont la **même magnitude** (7,0), donc la même énergie libérée ; leurs foyers sont à des profondeurs proches (12 et 14 km) et les épicentres à des distances voisines des villes (20 et 22 km). Les deux villes sont dans le même contexte tectonique. Le phénomène naturel est donc comparable : l'aléa est le même.

**3.** Les enjeux humains sont proches : 1,5 million d'habitants d'un côté, 1,4 million de l'autre.

**4.** Avec un aléa et des enjeux comparables, le bilan est pourtant très différent. Dans la ville A, moins de 10 % des bâtiments sont parasismiques : ils s'effondrent sur leurs occupants. Dans la ville B, plus de 90 % résistent en se déformant sans s'effondrer (document 3), et la population, entraînée par des exercices réguliers, sait comment se protéger. La ville B est donc beaucoup **moins vulnérable**.

**5.** On ne peut ni empêcher un séisme ni prévoir sa date : on ne peut pas agir sur l'aléa. En revanche, on peut réduire le risque en protégeant les enjeux : **constructions parasismiques**, **éducation et préparation** de la population, organisation des secours.`
    },
    {
      title: "Un volcan sous surveillance",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Un volcan d'une zone de subduction (cas rédigé pour l'exercice).** Ce volcan domine une vallée où vivent 30 000 personnes. Ses éruptions passées ont produit des nuées ardentes, mélanges de gaz brûlants et de cendres dévalant les pentes à plus de 100 km/h, qui ont atteint des zones situées jusqu'à 8 km du cratère.

**Document 2 — Relevés de l'observatoire.**

| | Mois habituel | Semaine 1 | Semaine 2 | Semaine 3 |
|---|---|---|---|---|
| Nombre de petits séismes par jour sous le volcan | 5 | 20 | 80 | 300 |
| Gonflement du sommet (cm) | 0 | 2 | 9 | 25 |
| Dioxyde de soufre émis (tonnes par jour) | 100 | 150 | 600 | 2 000 |

**Document 3 — Le magma.** Lorsque du magma monte vers la surface, il fracture les roches, pousse sur les flancs du volcan, et les gaz qu'il contient s'échappent en plus grande quantité.

1. De quel type d'éruption s'agit-il ? Justifier avec le document 1 et tes connaissances sur le magma. (3 points)
2. Décrire l'évolution des trois paramètres mesurés. (3 points)
3. À l'aide du document 3, interpréter ces mesures. (3 points)
4. Les autorités décident d'évacuer les habitants dans un rayon de 10 km. Justifier cette décision en utilisant les notions d'aléa, d'enjeu et de risque. (3 points)`,
      solution: `**1.** Les éruptions produisent des nuées ardentes et des cendres : il s'agit d'un volcanisme **explosif**. Dans les zones de subduction, le magma est **visqueux** : les gaz y restent piégés, la pression augmente, puis ils se libèrent brutalement en pulvérisant le magma.

**2.** Les trois paramètres augmentent fortement et de plus en plus vite en trois semaines : le nombre de séismes passe de 5 à 300 par jour (multiplié par 60), le sommet gonfle de 25 cm, et les émissions de dioxyde de soufre passent de 100 à 2 000 tonnes par jour (multipliées par 20).

**3.** D'après le document 3, ces trois signes traduisent la **montée du magma** : il fracture les roches (petits séismes), déforme l'édifice (gonflement) et libère ses gaz (dioxyde de soufre). Leur accélération indique que le magma se rapproche de la surface : une éruption est probable à court terme.

**4.** L'**aléa** est fort : une éruption explosive est probable et les nuées ardentes, très rapides, ont déjà atteint 8 km. Les **enjeux** sont importants : 30 000 personnes vivent dans la vallée. Le **risque**, qui résulte du croisement de l'aléa et des enjeux, est donc majeur. On ne peut pas agir sur l'éruption, et la vitesse des nuées ardentes (plus de 100 km/h) rend toute fuite impossible au dernier moment : la seule protection est d'éloigner les habitants à l'avance. Le rayon de 10 km, supérieur aux 8 km atteints dans le passé, laisse une marge de sécurité.`
    },
    {
      title: "Lire une coupe de zone de subduction",
      level: 2,
      statement: `Au large d'une côte, on a localisé les foyers de séismes enregistrés pendant dix ans le long d'une ligne perpendiculaire à une fosse océanique (données rédigées pour l'exercice).

| Distance à la fosse, vers le continent (km) | 0 | 100 | 200 | 300 | 400 |
|---|---|---|---|---|---|
| Profondeur moyenne des foyers (km) | 10 | 60 | 120 | 180 | 240 |

Des volcans actifs s'alignent sur le continent à environ 200 km de la fosse.

1. Comment évolue la profondeur des foyers quand on s'éloigne de la fosse vers le continent ?
2. La lithosphère est rigide et cassante, alors que l'asthénosphère ne l'est pas. Que révèle la présence de séismes à 240 km de profondeur ?
3. Nommer le phénomène mis en évidence et préciser quelle plaque est concernée.
4. À partir de 100 km de la fosse, de combien de kilomètres les foyers s'enfoncent-ils quand on avance de 100 km ? La plaque plonge-t-elle à la verticale ?
5. Quel type d'éruptions peut-on attendre des volcans de cette région ?`,
      solution: `**1.** Plus on s'éloigne de la fosse vers le continent, plus les foyers sont **profonds** : de 10 km sous la fosse à 240 km à 400 km de distance.

**2.** Des séismes ne peuvent se produire que dans un matériau rigide et cassant. Leur présence à 240 km de profondeur, bien au-delà de l'épaisseur normale de la lithosphère (environ 100 km), montre qu'il existe à cette profondeur de la **lithosphère rigide** enfoncée dans le manteau.

**3.** Il s'agit de la **subduction** : la plaque **océanique** plonge sous la plaque qui porte le continent. Les foyers des séismes dessinent le plan incliné de la plaque plongeante.

**4.** Entre 100 et 400 km, la profondeur augmente de $240 - 60 = 180$ km pour 300 km de distance, soit **60 km de profondeur pour 100 km** parcourus. La plaque ne plonge donc pas à la verticale mais **en oblique**.

**5.** Des éruptions **explosives** (magma visqueux, riche en gaz), caractéristiques des zones de subduction.`
    },
    {
      title: "Objectif mention : la plaque Pacifique sur un point chaud",
      level: 3,
      statement: `L'archipel d'Hawaï, au milieu de la plaque Pacifique, est un alignement d'îles volcaniques. Seule l'île la plus au sud-est porte des volcans très actifs. On explique cet alignement par un **point chaud** : une source de magma profonde et fixe, au-dessus de laquelle la plaque se déplace.

**Données simplifiées.**

| Île | Distance au volcan actif actuel (km) | Âge des roches volcaniques (millions d'années) |
|---|---|---|
| Hawaï | 0 | 0 (actif) |
| Maui | 180 | 1,8 |
| Oahu | 350 | 3,5 |
| Kauai | 500 | 5,0 |

1. Comment l'âge des îles évolue-t-il quand on s'éloigne du volcan actif ?
2. Expliquer, à l'aide d'un raisonnement rédigé, comment un point chaud fixe et une plaque mobile peuvent produire un alignement de volcans d'âges croissants.
3. Calculer la vitesse de déplacement de la plaque Pacifique en cm par an, à partir de chacune des trois îles éteintes. La vitesse est-elle constante ?
4. Les îles éteintes se trouvent au nord-ouest du volcan actif. Dans quelle direction la plaque se déplace-t-elle ?
5. Un nouveau volcan sous-marin se forme actuellement à une trentaine de kilomètres au sud-est de l'île d'Hawaï. Ce fait est-il cohérent avec le modèle ? En utilisant la vitesse trouvée, estimer depuis combien de temps la plaque a parcouru ces 30 km.`,
      hints: ["Le volcan ne se déplace pas tout seul : c'est la plaque qui l'emporte loin de la source de magma.", "Convertis les km en cm et les millions d'années en années."],
      solution: `**1.** Plus une île est éloignée du volcan actif, plus elle est **ancienne** : 1,8 million d'années à 180 km, 5,0 millions d'années à 500 km.

**2.** Le point chaud, fixe, alimente en magma un volcan situé à sa verticale : une île se forme. Mais la plaque qui porte cette île se déplace : l'île est peu à peu emportée loin de la source de magma, et son volcan s'éteint. Pendant ce temps, le point chaud perce la plaque à un nouvel endroit et construit un nouveau volcan. En se répétant, ce mécanisme produit un alignement d'îles d'autant plus anciennes qu'elles sont loin du point chaud : c'est une trace du déplacement de la plaque.

**3.** $v = \\dfrac{\\text{distance}}{\\text{durée}}$, avec 1 km $= 10^{5}$ cm.

- Maui : $\\dfrac{180 \\times 10^{5}}{1{,}8 \\times 10^{6}} = 10$ cm/an.
- Oahu : $\\dfrac{350 \\times 10^{5}}{3{,}5 \\times 10^{6}} = 10$ cm/an.
- Kauai : $\\dfrac{500 \\times 10^{5}}{5{,}0 \\times 10^{6}} = 10$ cm/an.

La vitesse est constante sur les cinq derniers millions d'années : environ **10 cm par an**.

**4.** Les îles anciennes ont été emportées vers le nord-ouest : la plaque Pacifique se déplace **vers le nord-ouest**.

**5.** Oui : puisque la plaque se déplace vers le nord-ouest au-dessus d'un point chaud fixe, l'île d'Hawaï s'éloigne à son tour de la source de magma, et le prochain volcan doit apparaître au **sud-est** de l'île la plus récente. C'est exactement ce que l'on observe : le modèle permet une prévision vérifiée.

Durée : $30$ km $= 3 \\times 10^{6}$ cm, et $\\dfrac{3 \\times 10^{6}}{10} = 3 \\times 10^{5}$ ans. À 10 cm par an, la plaque parcourt 30 km en **300 000 ans**.`
    }
  ]
});
