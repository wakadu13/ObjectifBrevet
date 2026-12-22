OB.add({
  id: "pc-etats-matiere",
  subject: "physique",
  theme: "Organisation et transformations de la matière",
  title: "États de la matière, mélanges et masse volumique",
  order: 1,
  weight: 3,
  summary: `
## L'essentiel

La matière existe sous trois états physiques : **solide**, **liquide** et **gaz**. Elle peut passer de l'un à l'autre sans changer de nature : c'est une **transformation physique**. Pour reconnaître une espèce chimique, on utilise ses propriétés caractéristiques : températures de changement d'état, solubilité et surtout **masse volumique**.

## Les trois états et le modèle des particules

| État | Forme propre | Volume propre | Particules |
|---|---|---|---|
| Solide | oui | oui | serrées, liées, presque immobiles |
| Liquide | non | oui | serrées, mais mobiles les unes par rapport aux autres |
| Gaz | non | non (compressible) | très espacées, très agitées |

## Les changements d'état

- solide → liquide : **fusion** ; liquide → solide : **solidification** ;
- liquide → gaz : **vaporisation** ; gaz → liquide : **liquéfaction** ;
- solide → gaz : **sublimation** ; gaz → solide : **condensation**.

> Lors d'un changement d'état, la **masse se conserve** mais le **volume varie**. Les particules restent les mêmes : seule leur disposition change.

> Pour un **corps pur**, la température reste **constante** pendant tout le changement d'état : on observe un **palier** (0 °C pour la fusion de la glace, 100 °C pour l'ébullition de l'eau à pression normale). Pour un mélange, il n'y a pas de palier.

## Corps purs et mélanges

Un **corps pur** contient une seule espèce chimique ; un **mélange** en contient plusieurs.

- Mélange **homogène** : on ne distingue pas les constituants à l'œil nu (eau salée, air).
- Mélange **hétérogène** : on distingue plusieurs constituants (eau et huile, eau boueuse).
- Deux liquides sont **miscibles** s'ils forment un mélange homogène (eau et alcool), **non miscibles** sinon (eau et huile).
- Quand on dissout un **soluté** dans un **solvant**, on obtient une **solution**. La **solubilité** est la masse maximale de soluté que l'on peut dissoudre dans un litre de solvant ; au-delà, la solution est **saturée**. La masse totale se conserve : $m_{\\text{solution}} = m_{\\text{solvant}} + m_{\\text{soluté}}$.

L'air est un mélange : environ 78 % de diazote, 21 % de dioxygène et 1 % d'autres gaz.

## La masse volumique

> $\\rho = \\dfrac{m}{V}$ avec $m$ la masse et $V$ le volume de l'échantillon. On en déduit $m = \\rho \\times V$ et $V = \\dfrac{m}{\\rho}$.

Les unités doivent être cohérentes : $m$ en g et $V$ en cm³ donnent $\\rho$ en g/cm³ ; $m$ en kg et $V$ en m³ donnent $\\rho$ en kg/m³.

> Eau liquide : $\\rho = 1$ g/cm³ $= 1$ kg/L $= 1\\,000$ kg/m³. Un litre d'eau a une masse d'un kilogramme.

Conversions utiles : 1 mL = 1 cm³ ; 1 L = 1 dm³ ; 1 m³ = 1 000 L ; 1 g/cm³ = 1 000 kg/m³.

Un corps non miscible à l'eau **flotte** si sa masse volumique est inférieure à celle de l'eau, et **coule** si elle est supérieure.

## Rédaction attendue au brevet

1. Écrire la **formule littérale** : $\\rho = \\dfrac{m}{V}$.
2. Convertir si nécessaire, puis remplacer par les valeurs.
3. Donner le résultat avec son **unité**.
4. Comparer avec les valeurs d'un tableau pour **identifier** l'espèce, en écrivant une phrase de conclusion.

Exemple : un objet de 54 g occupe 20 cm³. $\\rho = \\dfrac{54}{20} = 2{,}7$ g/cm³ : c'est la masse volumique de l'aluminium.

## Pièges classiques

- Confondre **masse** (en kg, mesurée avec une balance) et **volume** (en L ou m³, mesuré avec une éprouvette graduée).
- Confondre **fusion** et **dissolution** : le sucre se dissout dans l'eau, il ne fond pas.
- Dire que la « buée » ou le « brouillard » est de la vapeur d'eau : la vapeur d'eau est un gaz invisible, la buée est faite de gouttelettes liquides.
- Oublier de soustraire la masse du récipient vide quand on pèse un liquide.
- Mélanger les unités (g avec m³, kg avec mL).
`,
  cards: [
    { q: "Quels sont les trois états physiques de la matière ?", a: "Solide, liquide et gaz." },
    { q: "Comment s'appelle le passage de l'état solide à l'état liquide ? Et le passage inverse ?", a: "Solide → liquide : **fusion**. Liquide → solide : **solidification**." },
    { q: "Comment s'appelle le passage de l'état liquide à l'état gazeux ? Et le passage inverse ?", a: "Liquide → gaz : **vaporisation**. Gaz → liquide : **liquéfaction**." },
    { q: "Qu'est-ce que la sublimation ?", a: "Le passage direct de l'état solide à l'état gazeux, sans passer par l'état liquide." },
    { q: "Lors d'un changement d'état, que deviennent la masse et le volume ?", a: "La **masse se conserve**, le **volume varie**." },
    { q: "Comment reconnaît-on un corps pur sur une courbe de changement d'état ?", a: "La température reste constante pendant le changement d'état : la courbe présente un **palier**." },
    { q: "Quelles sont les températures de changement d'état de l'eau pure à pression normale ?", a: "Fusion (et solidification) à 0 °C ; ébullition à 100 °C." },
    { q: "Quelle est la différence entre un mélange homogène et un mélange hétérogène ?", a: "Homogène : on ne distingue pas les constituants à l'œil nu. Hétérogène : on en distingue au moins deux." },
    { q: "Que signifie « deux liquides sont miscibles » ?", a: "Ils se mélangent en formant un mélange homogène (exemple : eau et alcool)." },
    { q: "Qu'est-ce que la solubilité d'une espèce dans l'eau ?", a: "La masse maximale de cette espèce que l'on peut dissoudre dans un litre d'eau. Au-delà, la solution est saturée." },
    { q: "Donne la formule de la masse volumique.", a: "$\\rho = \\dfrac{m}{V}$ : masse de l'échantillon divisée par son volume (en g/cm³, kg/L ou kg/m³)." },
    { q: "Quelle est la masse volumique de l'eau liquide ?", a: "1 g/cm³ = 1 kg/L = 1 000 kg/m³." },
    { q: "Convertis : 1 mL en cm³, 1 L en dm³, 1 m³ en L.", a: "1 mL = 1 cm³ ; 1 L = 1 dm³ ; 1 m³ = 1 000 L." },
    { q: "Quelle est la composition approximative de l'air ?", a: "Environ 78 % de diazote, 21 % de dioxygène et 1 % d'autres gaz." }
  ],
  qcm: [
    { q: "La formation de buée sur une vitre froide est une :", choices: ["vaporisation", "fusion", "liquéfaction", "sublimation"], answer: 2, explain: "La vapeur d'eau (gaz) contenue dans l'air devient liquide au contact de la vitre froide : c'est une liquéfaction." },
    { q: "On fait fondre 50 g de glace dans un récipient fermé. La masse d'eau liquide obtenue est :", choices: ["50 g", "un peu moins de 50 g", "un peu plus de 50 g", "impossible à prévoir"], answer: 0, explain: "La masse se conserve lors d'un changement d'état. C'est le volume qui diminue lors de la fusion de la glace." },
    { q: "Un liquide a une masse de 120 g pour un volume de 150 mL. Sa masse volumique vaut :", choices: ["1,25 g/mL", "0,80 g/mL", "18 000 g/mL", "30 g/mL"], answer: 1, explain: "$\\rho = \\dfrac{m}{V} = \\dfrac{120}{150} = 0{,}80$ g/mL. L'erreur classique est de diviser le volume par la masse." },
    { q: "Une masse volumique de 2,7 g/cm³ correspond à :", choices: ["27 kg/m³", "270 kg/m³", "0,0027 kg/m³", "2 700 kg/m³"], answer: 3, explain: "1 g/cm³ = 1 000 kg/m³, donc 2,7 g/cm³ = 2 700 kg/m³." },
    { q: "Pendant l'ébullition de l'eau pure, la température :", choices: ["augmente régulièrement", "reste constante", "diminue lentement", "augmente puis diminue"], answer: 1, explain: "Un corps pur change d'état à température constante : on observe un palier à 100 °C à pression normale." },
    { q: "On dissout 15 g de sel dans 200 g d'eau. La masse de la solution est :", choices: ["200 g", "185 g", "215 g", "un peu moins de 215 g car le sel disparaît"], answer: 2, explain: "La masse se conserve lors d'une dissolution : 200 + 15 = 215 g. Le sel n'a pas disparu, il est dissous." },
    { q: "L'huile (0,92 g/cm³) versée dans l'eau (1,00 g/cm³) :", choices: ["flotte, car elle est non miscible à l'eau et sa masse volumique est plus faible", "coule, car elle est plus épaisse", "se mélange à l'eau", "flotte, car elle est plus légère quel que soit son volume"], answer: 0, explain: "Les deux liquides ne sont pas miscibles et celui de plus faible masse volumique se place au-dessus. C'est la masse volumique qui compte, pas la masse." },
    { q: "Quel est le volume occupé par 500 g d'un métal de masse volumique 8,0 g/cm³ ?", choices: ["4 000 cm³", "0,016 cm³", "508 cm³", "62,5 cm³"], answer: 3, explain: "$V = \\dfrac{m}{\\rho} = \\dfrac{500}{8{,}0} = 62{,}5$ cm³." },
    { q: "Lequel de ces mélanges est hétérogène ?", choices: ["l'eau sucrée", "l'air", "l'eau et le sable", "le sirop de menthe dilué"], answer: 2, explain: "On distingue les grains de sable dans l'eau : le mélange est hétérogène. Les trois autres sont homogènes." },
    { q: "Le sucre que l'on met dans le thé chaud :", choices: ["fond", "se dissout", "s'évapore", "se solidifie"], answer: 1, explain: "Il s'agit d'une dissolution (un soluté dans un solvant), pas d'une fusion : la fusion est le passage solide → liquide d'un corps seul." }
  ],
  exercises: [
    {
      title: "Calculer une masse volumique et convertir",
      level: 1,
      statement: `Un cube métallique d'arête 2,0 cm a une masse de 71,2 g.

1. Calculer le volume du cube en cm³.
2. Calculer la masse volumique du métal en g/cm³.
3. Convertir cette masse volumique en kg/m³.`,
      hints: ["Volume d'un cube : arête × arête × arête."],
      solution: `**1.** $V = 2{,}0 \\times 2{,}0 \\times 2{,}0 = 8{,}0$ cm³.

**2.** $\\rho = \\dfrac{m}{V} = \\dfrac{71{,}2}{8{,}0} = 8{,}9$ g/cm³.

**3.** 1 g/cm³ = 1 000 kg/m³, donc $\\rho = 8{,}9 \\times 1\\,000 = 8\\,900$ kg/m³.`
    },
    {
      title: "Identifier un liquide inconnu",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Au laboratoire, un flacon a perdu son étiquette. On sait seulement qu'il contient l'un des liquides du document 1.

**Document 1 — Masses volumiques à 20 °C**

| Liquide | Masse volumique (g/mL) | Miscible à l'eau ? |
|---|---|---|
| Éthanol | 0,79 | oui |
| Huile de tournesol | 0,92 | non |
| Eau | 1,00 | — |
| Glycérol | 1,26 | oui |

**Document 2 — Mesures réalisées**

- Masse de l'éprouvette graduée vide : 62,4 g.
- Masse de l'éprouvette contenant 50,0 mL du liquide inconnu : 108,4 g.

1. Quel instrument a servi à mesurer les masses ? Quel est le volume de liquide prélevé ?
2. Calculer la masse du liquide prélevé.
3. Calculer la masse volumique du liquide, puis l'identifier.
4. On verse ce liquide dans un bécher contenant de l'eau. Décrire et expliquer ce que l'on observe.
5. Calculer la masse, en kilogramme, de 2,0 L de ce liquide.`,
      hints: ["La balance a pesé l'éprouvette ET le liquide.", "Question 5 : 0,92 g/mL = 0,92 kg/L."],
      solution: `**1.** Les masses ont été mesurées avec une **balance**. Le volume prélevé est $V = 50{,}0$ mL.

**2.** $m = 108{,}4 - 62{,}4 = 46{,}0$ g.

**3.** $\\rho = \\dfrac{m}{V} = \\dfrac{46{,}0}{50{,}0} = 0{,}92$ g/mL.

D'après le document 1, cette valeur est celle de l'**huile de tournesol**.

**4.** L'huile n'est pas miscible à l'eau : on observe **deux phases** (mélange hétérogène). La masse volumique de l'huile (0,92 g/mL) est inférieure à celle de l'eau (1,00 g/mL), donc l'huile se place **au-dessus** de l'eau.

**5.** $\\rho = 0{,}92$ g/mL $= 0{,}92$ kg/L.

$m = \\rho \\times V = 0{,}92 \\times 2{,}0 = 1{,}84$ kg, soit environ 1,8 kg.`
    },
    {
      title: "Eau pure ou eau salée ?",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On place au congélateur deux tubes à essais, l'un contenant un liquide A, l'autre un liquide B. L'un des deux est de l'eau pure, l'autre de l'eau salée. On relève la température toutes les deux minutes.

**Document — Relevés de température (en °C)**

| Temps (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 |
|---|---|---|---|---|---|---|---|---|
| Liquide A | 12 | 5 | 0 | 0 | 0 | 0 | −4 | −9 |
| Liquide B | 12 | 6 | 1 | −3 | −5 | −7 | −10 | −13 |

1. Nommer le changement d'état étudié.
2. Décrire l'évolution de la température du liquide A en distinguant trois phases.
3. Lequel des deux liquides est l'eau pure ? Justifier.
4. Dans quel(s) état(s) physique(s) se trouve le contenu du tube A à la date $t = 8$ min ?
5. Avant l'expérience, le tube A contenait 20,0 g de liquide. Quelle masse de glace contient-il à la fin ? Le niveau dans le tube a monté : que peut-on en conclure ?`,
      solution: `**1.** Le liquide devient solide : c'est une **solidification**.

**2.** De 0 à 4 min, la température du liquide A **diminue** de 12 °C à 0 °C. De 4 à 10 min, elle **reste constante** à 0 °C : c'est un palier. Après 10 min, elle **diminue de nouveau**.

**3.** Le liquide A présente un **palier de température** à 0 °C pendant le changement d'état : c'est la propriété d'un corps pur, et 0 °C est la température de solidification de l'eau. Le liquide A est donc l'**eau pure**. Le liquide B, sans palier, est un mélange : l'eau salée.

**4.** À $t = 8$ min, on est sur le palier : le tube contient à la fois de l'eau **liquide** et de la **glace** (solide).

**5.** La masse se conserve lors d'un changement d'état : le tube contient **20,0 g** de glace. Le niveau a monté, donc le **volume a augmenté** : pour une même masse, la glace occupe plus de volume que l'eau liquide (sa masse volumique est plus faible).`
    },
    {
      title: "Objectif mention : la couronne est-elle en or pur ?",
      level: 3,
      statement: `Un bijoutier veut vérifier qu'une couronne est en or pur. Il la pèse : 982 g. Il la plonge ensuite entièrement dans un récipient gradué contenant de l'eau : le niveau passe de 250 mL à 310 mL.

Données : masse volumique de l'or : 19,3 g/cm³ ; masse volumique de l'argent : 10,5 g/cm³.

1. Déterminer le volume de la couronne en cm³.
2. La couronne est-elle en or pur ? Justifier par un calcul.
3. On admet que la couronne est un alliage d'or et d'argent et que le volume de l'alliage est la somme des volumes des deux métaux. Déterminer le volume d'or, puis la masse d'or contenue dans la couronne.
4. En déduire le pourcentage en masse d'or dans la couronne.`,
      hints: ["Le volume d'eau déplacé est égal au volume de l'objet immergé.", "Question 3 : appelle $V$ le volume d'or ; le volume d'argent vaut alors $60 - V$. Écris la masse totale en fonction de $V$."],
      solution: `**1.** Le volume de la couronne est égal au volume d'eau déplacé : $V_c = 310 - 250 = 60$ mL $= 60$ cm³.

**2.** $\\rho = \\dfrac{m}{V_c} = \\dfrac{982}{60} \\approx 16{,}4$ g/cm³.

Cette valeur est différente de la masse volumique de l'or (19,3 g/cm³) : la couronne **n'est pas en or pur**. Autre méthode : 60 cm³ d'or pur auraient une masse de $19{,}3 \\times 60 = 1\\,158$ g, et non 982 g.

**3.** Soit $V$ le volume d'or en cm³ ; le volume d'argent est $60 - V$.

La masse de chaque métal s'écrit $m = \\rho \\times V$, donc :

$$19{,}3 \\times V + 10{,}5 \\times (60 - V) = 982$$

$$19{,}3V + 630 - 10{,}5V = 982$$

$$8{,}8V = 352 \\quad\\text{donc}\\quad V = \\dfrac{352}{8{,}8} = 40 \\text{ cm}^3$$

La masse d'or est $m_{\\text{or}} = 19{,}3 \\times 40 = 772$ g.

Vérification : il reste 20 cm³ d'argent, soit $10{,}5 \\times 20 = 210$ g, et $772 + 210 = 982$ g.

**4.** $\\dfrac{772}{982} \\approx 0{,}786$ : la couronne contient environ **79 % d'or** en masse.`
    }
  ]
});
