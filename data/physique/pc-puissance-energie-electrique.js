OB.add({
  id: "pc-puissance-energie-electrique",
  subject: "physique",
  theme: "L'énergie et ses conversions",
  title: "Puissance et énergie électriques",
  order: 10,
  weight: 3,
  summary: `
## L'essentiel

Un appareil électrique convertit de l'énergie électrique en une autre forme d'énergie. La **puissance** indique la rapidité de cette conversion ; l'**énergie** consommée dépend de la puissance **et** de la durée d'utilisation. Deux relations à connaître parfaitement : $P = U \\times I$ et $E = P \\times t$.

## La puissance électrique

La **puissance nominale** d'un appareil est celle qu'il reçoit en fonctionnement normal, sous sa tension nominale. Elle figure sur sa plaque signalétique (par exemple « 230 V – 2 000 W »).

> $P = U \\times I$ avec $P$ en watt (W), $U$ en volt (V) et $I$ en ampère (A). On en déduit $I = \\dfrac{P}{U}$.

1 kW = 1 000 W. Ordres de grandeur : lampe à DEL 10 W ; téléviseur 100 W ; bouilloire ou four 2 000 W.

Exemple : une bouilloire de 2 000 W branchée sur le secteur (230 V) est traversée par $I = \\dfrac{P}{U} = \\dfrac{2\\,000}{230} \\approx 8{,}7$ A.

## L'énergie électrique

> $E = P \\times t$

| Système d'unités | $E$ | $P$ | $t$ |
|---|---|---|---|
| Système international | joule (J) | watt (W) | seconde (s) |
| Unités de la facture | kilowattheure (kWh) | kilowatt (kW) | heure (h) |

> 1 kWh = 1 000 W × 3 600 s = 3 600 000 J = $3{,}6 \\times 10^{6}$ J.

Exemple : un radiateur de 1 500 W fonctionne 4 h. $E = 1{,}5 \\text{ kW} \\times 4 \\text{ h} = 6$ kWh, soit $6 \\times 3{,}6 \\times 10^{6} = 2{,}16 \\times 10^{7}$ J.

Le **compteur électrique** mesure l'énergie consommée par l'installation, en kWh. Le coût se calcule par : coût = énergie (kWh) × prix du kWh.

## Puissance totale et surintensité

Les appareils d'une installation domestique sont en dérivation : les puissances s'additionnent, et les intensités aussi.

> La puissance totale reçue par des appareils fonctionnant en même temps est la somme de leurs puissances.

Si trop d'appareils sont branchés sur une même ligne (multiprise surchargée), ou en cas de **court-circuit**, l'intensité devient trop grande : c'est une **surintensité**. Les fils s'échauffent (effet Joule), ce qui peut provoquer un **incendie**.

**Protections** : un **fusible** (il fond) ou un **disjoncteur** (il se déclenche et peut être réarmé) **ouvre le circuit** dès que l'intensité dépasse la valeur indiquée (10 A, 16 A, 20 A…). Ces dispositifs protègent l'installation contre les surintensités.

Méthode pour une multiprise marquée « 16 A – 230 V » : puissance maximale $P_{\\max} = U \\times I_{\\max} = 230 \\times 16 = 3\\,680$ W. On compare cette valeur à la somme des puissances des appareils branchés.

## Rédaction attendue au brevet

1. Formule littérale.
2. Conversions : durée en **secondes** pour des joules, en **heures** (et puissance en kW) pour des kWh.
3. Application numérique, unité.
4. Conclusion : « $3\\,900 \\text{ W} > 3\\,680 \\text{ W}$ : la multiprise est en surcharge, il y a un risque d'échauffement. »

## Pièges classiques

- Confondre **puissance** (W) et **énergie** (J ou kWh) : le kWh n'est pas une puissance, et « kW/h » n'existe pas.
- Multiplier des watts par des heures et annoncer des joules, ou des watts par des minutes.
- Convertir 20 min en 0,20 h : 20 min = $\\dfrac{20}{60}$ h ≈ 0,33 h.
- Croire qu'un appareil puissant consomme forcément beaucoup : tout dépend de la durée d'utilisation.
- Remplacer un fusible par un fusible de calibre supérieur : l'installation n'est plus protégée.
`,
  cards: [
    { q: "Donne la relation entre puissance, tension et intensité.", a: "$P = U \\times I$, avec $P$ en watt (W), $U$ en volt (V) et $I$ en ampère (A)." },
    { q: "Donne la relation entre énergie, puissance et durée.", a: "$E = P \\times t$ : en J si $P$ est en W et $t$ en s ; en kWh si $P$ est en kW et $t$ en h." },
    { q: "Combien de joules vaut 1 kWh ?", a: "1 kWh = 3 600 000 J = $3{,}6 \\times 10^{6}$ J." },
    { q: "Qu'est-ce que la puissance nominale d'un appareil ?", a: "La puissance qu'il reçoit en fonctionnement normal, sous sa tension nominale. Elle est indiquée sur l'appareil." },
    { q: "Quelle est l'unité de puissance ? L'unité d'énergie du Système international ?", a: "Puissance : le watt (W). Énergie : le joule (J)." },
    { q: "Dans quelle unité le compteur électrique mesure-t-il l'énergie ?", a: "En kilowattheure (kWh)." },
    { q: "Comment calcule-t-on le coût de l'énergie électrique consommée ?", a: "Coût = énergie en kWh × prix d'un kWh." },
    { q: "Comment calcule-t-on la puissance totale de plusieurs appareils fonctionnant ensemble ?", a: "On additionne leurs puissances." },
    { q: "Qu'est-ce qu'une surintensité ? Quel est son danger ?", a: "Une intensité supérieure à ce que les fils peuvent supporter. Elle provoque un échauffement et un risque d'incendie." },
    { q: "Quelles sont les deux causes possibles d'une surintensité ?", a: "Trop d'appareils branchés sur la même ligne (surcharge) ou un court-circuit." },
    { q: "Quel est le rôle d'un fusible ou d'un disjoncteur ?", a: "Ouvrir le circuit quand l'intensité dépasse une valeur limite, pour protéger l'installation." },
    { q: "Quelle différence entre un fusible et un disjoncteur ?", a: "Le fusible fond et doit être remplacé ; le disjoncteur se déclenche et peut être réarmé." },
    { q: "Quelle puissance maximale peut-on brancher sur une prise 230 V protégée par un disjoncteur 16 A ?", a: "$P_{\\max} = U \\times I_{\\max} = 230 \\times 16 = 3\\,680$ W." },
    { q: "Quelle est la tension du secteur en France ?", a: "230 V." }
  ],
  qcm: [
    { q: "Un appareil branché sur 230 V est traversé par un courant de 4,0 A. Sa puissance est :", choices: ["57,5 W", "234 W", "920 W", "920 J"], answer: 2, explain: "$P = U \\times I = 230 \\times 4{,}0 = 920$ W. La puissance s'exprime en watt, pas en joule." },
    { q: "Un four de 2 kW fonctionne pendant 1 h 30 min. L'énergie consommée est :", choices: ["3 kWh", "2,6 kWh", "1,33 kWh", "3 000 kWh"], answer: 0, explain: "1 h 30 min = 1,5 h, donc $E = P \\times t = 2 \\times 1{,}5 = 3$ kWh." },
    { q: "Le kilowattheure est une unité :", choices: ["de puissance", "d'énergie", "d'intensité", "de durée"], answer: 1, explain: "C'est l'énergie consommée par un appareil de 1 kW fonctionnant pendant 1 h." },
    { q: "Une lampe de 10 W reste allumée 5 minutes. L'énergie consommée vaut :", choices: ["50 J", "2 J", "0,5 J", "3 000 J"], answer: 3, explain: "5 min = 300 s, donc $E = P \\times t = 10 \\times 300 = 3\\,000$ J. Multiplier des watts par des minutes ne donne pas des joules." },
    { q: "Un sèche-cheveux de 1 840 W est branché sur le secteur (230 V). L'intensité qui le traverse est :", choices: ["8 A", "0,125 A", "423 200 A", "1 610 A"], answer: 0, explain: "$I = \\dfrac{P}{U} = \\dfrac{1\\,840}{230} = 8$ A." },
    { q: "Sur une multiprise limitée à 3 680 W, on branche un radiateur de 2 000 W, un fer à repasser de 1 500 W et une bouilloire de 1 800 W. Alors :", choices: ["tout va bien, les appareils sont en dérivation", "seule la bouilloire ne fonctionnera pas", "il y a surcharge : 5 300 W dépassent la limite", "la tension va tripler"], answer: 2, explain: "Les puissances s'additionnent : $2\\,000 + 1\\,500 + 1\\,800 = 5\\,300$ W, supérieur à 3 680 W. Il y a un risque d'échauffement." },
    { q: "Un disjoncteur sert à :", choices: ["augmenter la tension", "mesurer l'énergie consommée", "économiser de l'électricité", "ouvrir le circuit en cas de surintensité"], answer: 3, explain: "Il protège l'installation en coupant le courant quand l'intensité dépasse son calibre." },
    { q: "2 kWh correspondent à :", choices: ["2 000 J", "7 200 000 J", "7 200 J", "120 000 J"], answer: 1, explain: "$2 \\times 3{,}6 \\times 10^{6} = 7{,}2 \\times 10^{6}$ J." },
    { q: "Un téléviseur de 100 W fonctionne 4 h par jour. Avec un kWh à 0,20 €, le coût journalier est :", choices: ["80 €", "0,80 €", "0,08 €", "8 €"], answer: 2, explain: "$E = 0{,}1 \\text{ kW} \\times 4 \\text{ h} = 0{,}4$ kWh, soit $0{,}4 \\times 0{,}20 = 0{,}08$ €." },
    { q: "Deux appareils consomment la même énergie. Le premier a une puissance double de celle du second. Il a fonctionné :", choices: ["deux fois plus longtemps", "deux fois moins longtemps", "aussi longtemps", "quatre fois moins longtemps"], answer: 1, explain: "$E = P \\times t$ : à énergie égale, si la puissance est doublée, la durée est divisée par deux." }
  ],
  exercises: [
    {
      title: "Puissance, énergie et conversions",
      level: 1,
      statement: `1. Une bouilloire de puissance 2 000 W fonctionne pendant 3 minutes. Calculer l'énergie consommée en joules, puis en kilowattheures.
2. Un chargeur délivre une tension de 5,0 V et un courant de 2,0 A. Calculer la puissance fournie.
3. Un radiateur de 1 500 W fonctionne 6 h. Calculer l'énergie consommée en kWh et le coût correspondant si le kWh est facturé 0,20 €.`,
      solution: `**1.** $t = 3$ min $= 180$ s. $E = P \\times t = 2\\,000 \\times 180 = 360\\,000$ J.

En kWh : $\\dfrac{360\\,000}{3\\,600\\,000} = 0{,}1$ kWh. (Autre méthode : $2 \\text{ kW} \\times 0{,}05 \\text{ h} = 0{,}1$ kWh.)

**2.** $P = U \\times I = 5{,}0 \\times 2{,}0 = 10$ W.

**3.** $P = 1{,}5$ kW. $E = P \\times t = 1{,}5 \\times 6 = 9$ kWh. Coût : $9 \\times 0{,}20 = 1{,}80$ €.`
    },
    {
      title: "La multiprise de la cuisine",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Dans une cuisine, plusieurs appareils sont branchés sur une même multiprise.

**Document 1 — Inscription sur la multiprise**

« 230 V – 16 A max »

**Document 2 — Puissance nominale des appareils**

| Appareil | Bouilloire | Grille-pain | Four à micro-ondes | Cafetière |
|---|---|---|---|---|
| Puissance (W) | 2 200 | 900 | 1 150 | 800 |

**Document 3 — Extrait d'une fiche de prévention (rédigé pour l'exercice)**

« Une multiprise surchargée s'échauffe. C'est l'une des causes d'incendie d'origine électrique dans les habitations. »

1. Calculer la puissance maximale que peut supporter la multiprise.
2. Calculer l'intensité du courant qui traverse la bouilloire en fonctionnement.
3. Peut-on faire fonctionner en même temps la bouilloire, le grille-pain et la cafetière ? Justifier.
4. On ajoute le four à micro-ondes pendant que les trois autres fonctionnent. Calculer la puissance totale, puis l'intensité totale. Conclure.
5. Quel phénomène explique l'échauffement mentionné dans le document 3 ?
6. Quel dispositif du tableau électrique protège la ligne dans cette situation ? Comment agit-il ?`,
      hints: ["Les appareils sont en dérivation : les puissances s'additionnent."],
      solution: `**1.** $P_{\\max} = U \\times I_{\\max} = 230 \\times 16 = 3\\,680$ W.

**2.** $I = \\dfrac{P}{U} = \\dfrac{2\\,200}{230} \\approx 9{,}6$ A.

**3.** Puissance totale : $2\\,200 + 900 + 800 = 3\\,900$ W. Or $3\\,900 \\text{ W} > 3\\,680 \\text{ W}$ : **non**, la multiprise serait déjà en surcharge.

**4.** $P_{\\text{totale}} = 3\\,900 + 1\\,150 = 5\\,050$ W.

$I = \\dfrac{P_{\\text{totale}}}{U} = \\dfrac{5\\,050}{230} \\approx 22$ A.

L'intensité (22 A) dépasse largement les 16 A autorisés : il y a **surintensité**.

**5.** L'**effet Joule** : un conducteur traversé par un courant s'échauffe, d'autant plus que l'intensité est grande. Les fils de la multiprise, prévus pour 16 A au maximum, chauffent dangereusement.

**6.** Le **disjoncteur** (ou le fusible) qui protège la ligne : il **ouvre le circuit** dès que l'intensité dépasse son calibre, ce qui coupe le courant avant que les fils ne s'échauffent trop.`
    },
    {
      title: "Changer les ampoules : une bonne affaire ?",
      level: 2,
      brevet: true,
      points: 7,
      statement: `Une famille hésite à remplacer une ancienne lampe halogène par une lampe à DEL donnant le même éclairage.

**Document — Caractéristiques (données pour l'exercice)**

| | Lampe halogène | Lampe à DEL |
|---|---|---|
| Puissance | 60 W | 9 W |
| Prix d'achat | 2 € | 5 € |

La lampe est allumée en moyenne 3 h par jour, 365 jours par an. Prix du kWh : 0,20 €.

1. Calculer la durée de fonctionnement annuelle de la lampe, en heures.
2. Calculer l'énergie consommée en un an par chaque lampe, en kWh.
3. Calculer le coût annuel de fonctionnement de chaque lampe.
4. Quelle économie annuelle la lampe à DEL permet-elle sur la facture ?
5. Au bout de combien de jours d'utilisation le surcoût à l'achat de la lampe à DEL est-il compensé ?
6. Les deux lampes fournissent le même éclairage. Que peut-on en déduire sur leur rendement ? Sous quelle forme la lampe halogène dissipe-t-elle davantage d'énergie ?`,
      hints: ["Convertis les puissances en kW avant de multiplier par les heures.", "Question 5 : calcule l'économie réalisée chaque jour."],
      solution: `**1.** $t = 3 \\times 365 = 1\\,095$ h.

**2.** $E = P \\times t$.

- Halogène : $P = 0{,}060$ kW, $E = 0{,}060 \\times 1\\,095 = 65{,}7$ kWh.
- DEL : $P = 0{,}009$ kW, $E = 0{,}009 \\times 1\\,095 \\approx 9{,}9$ kWh.

**3.** Halogène : $65{,}7 \\times 0{,}20 = 13{,}14$ €. DEL : $9{,}855 \\times 0{,}20 \\approx 1{,}97$ €.

**4.** $13{,}14 - 1{,}97 = 11{,}17$ € : environ **11 € par an**.

**5.** Surcoût à l'achat : $5 - 2 = 3$ €.

Chaque jour, la lampe à DEL économise $(0{,}060 - 0{,}009) \\times 3 = 0{,}153$ kWh, soit $0{,}153 \\times 0{,}20 = 0{,}0306$ €.

$\\dfrac{3}{0{,}0306} \\approx 98$ : le surcoût est compensé au bout d'environ **98 jours**, soit un peu plus de trois mois.

**6.** Pour la même énergie lumineuse (utile), la lampe à DEL reçoit beaucoup moins d'énergie électrique : son **rendement est bien meilleur**. La lampe halogène dissipe une grande partie de l'énergie reçue sous forme d'**énergie thermique** (elle chauffe).`
    },
    {
      title: "Objectif mention : le rendement d'une bouilloire",
      level: 3,
      statement: `On veut déterminer le rendement d'une bouilloire électrique portant l'inscription « 230 V – 2 200 W ».

**Expérience** : on verse 1,0 L d'eau à 20 °C dans la bouilloire. On la met en marche : l'eau atteint 100 °C au bout de 2 min 50 s.

Données :
- masse de 1,0 L d'eau : 1,0 kg ;
- pour élever de 1 °C la température de 1 kg d'eau, il faut lui fournir une énergie de 4 180 J ;
- prix du kWh : 0,20 €.

1. Calculer l'énergie électrique reçue par la bouilloire pendant le chauffage, en joules.
2. Calculer l'énergie thermique reçue par l'eau.
3. En déduire le rendement de la bouilloire. Que devient l'énergie qui n'a pas servi à chauffer l'eau ?
4. Calculer le coût de ce chauffage.
5. Un utilisateur fait chauffer chaque matin 1,0 L d'eau alors qu'il n'utilise que 25 cL pour son thé. En admettant que l'énergie électrique nécessaire est proportionnelle à la masse d'eau chauffée, estimer l'énergie gaspillée en un an, en kWh, et le coût correspondant.`,
      hints: ["Question 2 : l'eau s'échauffe de 80 °C.", "Question 5 : quelle fraction de l'eau chauffée est inutile ?"],
      solution: `**1.** $t = 2$ min 50 s $= 2 \\times 60 + 50 = 170$ s.

$$E_{\\text{élec}} = P \\times t = 2\\,200 \\times 170 = 374\\,000 \\text{ J}$$

**2.** L'eau s'échauffe de $100 - 20 = 80$ °C. Pour 1,0 kg d'eau :

$$E_{\\text{eau}} = 4\\,180 \\times 1{,}0 \\times 80 = 334\\,400 \\text{ J}$$

**3.** $\\text{rendement} = \\dfrac{E_{\\text{eau}}}{E_{\\text{élec}}} = \\dfrac{334\\,400}{374\\,000} \\approx 0{,}89$, soit environ **89 %**.

D'après la conservation de l'énergie, les $374\\,000 - 334\\,400 = 39\\,600$ J restants ont été transférés sous forme thermique à la bouilloire elle-même (parois, résistance) et à l'air environnant.

**4.** $E_{\\text{élec}} = \\dfrac{374\\,000}{3\\,600\\,000} \\approx 0{,}104$ kWh. Coût : $0{,}104 \\times 0{,}20 \\approx 0{,}021$ €, soit environ **2 centimes**.

**5.** 25 cL = 0,25 L : seul un quart de l'eau est utile, les **trois quarts** de l'énergie sont gaspillés.

Énergie gaspillée chaque jour : $\\dfrac{3}{4} \\times 0{,}104 \\approx 0{,}078$ kWh.

En un an : $0{,}078 \\times 365 \\approx 28{,}5$ kWh, soit $28{,}5 \\times 0{,}20 = 5{,}70$ €.

La somme est modeste, mais l'énergie gaspillée (environ 28 kWh) correspond à plus de 270 chauffages inutiles d'un litre d'eau : ne chauffer que la quantité nécessaire est un geste simple de sobriété.`
    }
  ]
});
