OB.add({
  id: "svt-nutrition-organismes",
  subject: "svt",
  theme: "Le vivant et son évolution",
  title: "Nutrition et organisation des êtres vivants",
  order: 3,
  weight: 2,
  summary: `
## L'essentiel

Tous les êtres vivants sont constitués de **cellules**, et toutes les cellules ont besoin de matière et d'énergie. Ce chapitre explique comment les animaux et les végétaux approvisionnent leurs cellules, et le rôle que jouent les micro-organismes dans cette nutrition.

## La cellule, unité du vivant

| Élément | Cellule animale | Cellule végétale |
|---|---|---|
| Membrane, cytoplasme, noyau | oui | oui |
| Paroi rigide | non | oui |
| Grande vacuole | non | oui |
| Chloroplastes (contiennent la chlorophylle) | non | oui, dans les parties vertes |

## Ce dont toute cellule a besoin

Pour fonctionner, une cellule utilise des **nutriments** (comme le glucose) et, le plus souvent, du **dioxygène**. Elle produit de l'énergie et rejette des déchets, dont le dioxyde de carbone : c'est la **respiration cellulaire**.

> Respiration : glucose + dioxygène → dioxyde de carbone + eau + **énergie utilisable**. Elle a lieu dans toutes les cellules, animales **et végétales**, jour et nuit.

## Chez les animaux

Les nutriments proviennent de la **digestion** des aliments, le dioxygène de l'air ou de l'eau (poumons, branchies). Le **sang**, mis en mouvement par le cœur, les distribue à tous les organes et emporte les déchets (CO₂ vers les poumons, urée vers les reins).

## Chez les végétaux chlorophylliens

Un végétal ne mange pas : il **fabrique lui-même sa matière organique** à partir de matière minérale.

> Photosynthèse : dioxyde de carbone + eau + **lumière** → matière organique (glucose, amidon) + dioxygène. Elle a lieu dans les **chloroplastes**, uniquement à la lumière.

- L'**eau** et les **sels minéraux** sont absorbés dans le sol par les poils absorbants des **racines**.
- Le **CO₂** entre par de petits orifices des feuilles, les **stomates**.
- La **sève brute** (eau + sels minéraux) monte des racines vers les feuilles.
- La **sève élaborée** (eau + matière organique fabriquée) est distribuée des feuilles vers tous les organes : racines, fruits, graines, organes de réserve (tubercules).

## Le rôle des micro-organismes

- **Mycorhizes** : association entre les racines et des champignons du sol. Le champignon augmente l'absorption d'eau et de sels minéraux ; la plante lui fournit de la matière organique.
- **Nodosités** des légumineuses (pois, trèfle, haricot) : des bactéries y utilisent le diazote de l'air et fournissent de l'azote à la plante.
- **Microbiote** intestinal des animaux : il participe à la digestion.

Ces associations à bénéfice réciproque sont des **symbioses**.

## Méthode : interpréter une expérience

1. Repérer ce qui varie entre les montages (un seul facteur à la fois) et le **témoin**.
2. Décrire les résultats avec des valeurs.
3. Conclure sur le rôle du facteur testé.

Test à connaître : l'**eau iodée**, jaune orangé, devient **bleu-noir** en présence d'amidon.

## Pièges classiques

- Croire que les plantes ne respirent que la nuit : elles respirent **en permanence** ; à la lumière, la photosynthèse masque la respiration.
- Dire que la plante « se nourrit de terre » : la matière organique vient surtout du CO₂ de l'air et de l'eau.
- Confondre sève brute (montante, minérale) et sève élaborée (riche en sucres).
`,
  cards: [
    { q: "Quels sont les trois éléments communs à une cellule animale et à une cellule végétale ?", a: "La membrane, le cytoplasme et le noyau." },
    { q: "Que possède une cellule végétale et pas une cellule animale ?", a: "Une paroi rigide, une grande vacuole et, dans les parties vertes, des chloroplastes." },
    { q: "Quels sont les besoins d'une cellule animale ?", a: "Des nutriments (glucose…) et du dioxygène ; elle rejette du dioxyde de carbone et d'autres déchets." },
    { q: "Écris le bilan de la respiration cellulaire.", a: "Glucose + dioxygène → dioxyde de carbone + eau + énergie." },
    { q: "Écris le bilan de la photosynthèse.", a: "Dioxyde de carbone + eau + lumière → matière organique (glucose) + dioxygène." },
    { q: "Dans quelle partie de la cellule a lieu la photosynthèse ?", a: "Dans les chloroplastes, qui contiennent la chlorophylle." },
    { q: "Par où le CO₂ entre-t-il dans la feuille ?", a: "Par les stomates, petits orifices situés surtout sur la face inférieure des feuilles." },
    { q: "Que contient la sève brute et dans quel sens circule-t-elle ?", a: "De l'eau et des sels minéraux ; elle monte des racines vers les feuilles." },
    { q: "Que contient la sève élaborée et où va-t-elle ?", a: "De l'eau et de la matière organique (sucres) fabriquée dans les feuilles ; elle est distribuée à tous les organes." },
    { q: "Quel test met en évidence l'amidon ?", a: "L'eau iodée : elle passe du jaune orangé au bleu-noir en présence d'amidon." },
    { q: "Qu'est-ce qu'une mycorhize ?", a: "Une association à bénéfice réciproque entre une racine et un champignon du sol, qui améliore l'absorption d'eau et de sels minéraux." },
    { q: "Que font les bactéries des nodosités des légumineuses ?", a: "Elles utilisent le diazote de l'air et fournissent de l'azote à la plante, qui leur donne de la matière organique." },
    { q: "Qu'est-ce qu'une symbiose ?", a: "Une association durable entre deux êtres vivants d'espèces différentes, bénéfique pour les deux." },
    { q: "Chez un animal, qu'est-ce qui apporte nutriments et dioxygène aux cellules ?", a: "Le sang, mis en circulation par le cœur." }
  ],
  qcm: [
    { q: "La photosynthèse permet à la plante de produire :", choices: ["du dioxyde de carbone et de l'eau", "des sels minéraux", "de la matière organique et du dioxygène", "de la lumière"], answer: 2, explain: "À la lumière, la plante fabrique du glucose à partir de CO₂ et d'eau et rejette du dioxygène." },
    { q: "Une plante verte respire :", choices: ["jour et nuit", "seulement la nuit", "seulement le jour", "jamais"], answer: 0, explain: "Toutes les cellules vivantes respirent en permanence ; la photosynthèse, elle, n'a lieu qu'à la lumière." },
    { q: "La sève brute est constituée :", choices: ["d'eau et de sucres", "de chlorophylle", "de dioxygène dissous uniquement", "d'eau et de sels minéraux"], answer: 3, explain: "Elle provient de l'absorption racinaire et monte vers les feuilles." },
    { q: "On place une feuille restée 48 h à l'obscurité dans de l'eau iodée. On observe :", choices: ["une coloration bleu-noir", "aucune coloration bleu-noir", "un dégagement de bulles", "une couleur verte plus intense"], answer: 1, explain: "Sans lumière, pas de photosynthèse : la feuille n'a pas fabriqué d'amidon et a consommé ses réserves." },
    { q: "Quel élément ne trouve-t-on que dans une cellule végétale ?", choices: ["le noyau", "la membrane", "le chloroplaste", "le cytoplasme"], answer: 2, explain: "Les chloroplastes sont le lieu de la photosynthèse ; les trois autres éléments existent aussi dans la cellule animale." },
    { q: "Une pomme de terre est riche en amidon. Cet amidon provient :", choices: ["du sol, absorbé par les racines", "de la matière organique fabriquée dans les feuilles et transportée par la sève élaborée", "de la sève brute", "de l'air entré par les stomates du tubercule"], answer: 1, explain: "Le tubercule est un organe de réserve souterrain, sans photosynthèse : il reçoit les sucres des feuilles." },
    { q: "Dans une mycorhize, le champignon apporte à la plante :", choices: ["du glucose", "de la lumière", "du dioxyde de carbone", "de l'eau et des sels minéraux"], answer: 3, explain: "Ses filaments explorent un grand volume de sol ; en échange, la plante lui fournit de la matière organique." },
    { q: "Au cours d'un effort, un muscle prélève dans le sang davantage :", choices: ["de glucose et de dioxygène", "de dioxyde de carbone", "d'urée", "de sels minéraux uniquement"], answer: 0, explain: "Ses cellules respirent plus intensément pour produire l'énergie nécessaire à la contraction." },
    { q: "Dans une enceinte fermée contenant une plante aquatique éclairée, la teneur de l'eau en dioxygène :", choices: ["diminue", "reste constante", "augmente", "devient nulle"], answer: 2, explain: "À la lumière, la photosynthèse produit plus de dioxygène que la respiration n'en consomme." }
  ],
  exercises: [
    {
      title: "Comparer deux cellules",
      level: 1,
      statement: `On observe au microscope deux préparations.

- Préparation 1 : des cellules aux contours anguleux, limitées par une paroi épaisse, contenant de nombreux grains verts.
- Préparation 2 : des cellules aux contours arrondis, sans paroi, contenant un noyau coloré en bleu par le bleu de méthylène.

1. Identifier la préparation qui correspond à une feuille d'élodée et celle qui correspond à des cellules de la joue.
2. Nommer les grains verts et indiquer leur rôle.
3. Citer deux éléments présents dans les deux types de cellules.`,
      solution: `**1.** La préparation 1 présente une paroi et des grains verts : ce sont des cellules **végétales** (feuille d'élodée). La préparation 2, sans paroi, correspond aux cellules **animales** de la joue.

**2.** Les grains verts sont des **chloroplastes**. Ils contiennent la chlorophylle et sont le lieu de la photosynthèse.

**3.** Deux éléments communs parmi : la membrane, le cytoplasme, le noyau.`
    },
    {
      title: "Les échanges gazeux d'une plante aquatique",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Le montage.** On place des rameaux d'élodée (plante aquatique verte) dans une enceinte fermée remplie d'eau. Une sonde mesure la concentration de l'eau en dioxygène. L'enceinte est d'abord à l'obscurité, puis éclairée, puis remise à l'obscurité.

**Document 2 — Résultats (valeurs rédigées pour l'exercice).**

| Temps (min) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Conditions | obscurité | obscurité | lumière | lumière | lumière | obscurité | obscurité |
| Dioxygène (mg/L) | 8,0 | 7,6 | 7,2 | 8,4 | 9,6 | 10,8 | 10,4 |

La lumière est allumée à 10 min et éteinte à 25 min.

**Document 3 — Une observation.** Des feuilles d'élodée éclairées pendant plusieurs heures, puis décolorées, prennent une teinte bleu-noir dans l'eau iodée. Des feuilles laissées à l'obscurité ne se colorent pas.

1. Décrire l'évolution de la concentration en dioxygène entre 0 et 10 min, puis entre 10 et 25 min. (3 points)
2. Calculer la variation de concentration par minute dans chacune de ces deux périodes. (3 points)
3. Expliquer ces variations en nommant les phénomènes biologiques en jeu. (4 points)
4. Que montre le document 3 ? En déduire, avec l'ensemble des documents, ce que produit une plante verte à la lumière. (3 points)`,
      hints: ["À la lumière, la plante ne cesse pas de respirer : les deux phénomènes se superposent."],
      solution: `**1.** Entre 0 et 10 min (obscurité), la concentration en dioxygène **diminue** de 8,0 à 7,2 mg/L. Entre 10 et 25 min (lumière), elle **augmente** de 7,2 à 10,8 mg/L.

**2.** À l'obscurité : $\\dfrac{7{,}2 - 8{,}0}{10} = -0{,}08$ mg/L par minute. À la lumière : $\\dfrac{10{,}8 - 7{,}2}{15} = +0{,}24$ mg/L par minute.

**3.** À l'obscurité, l'élodée consomme du dioxygène : elle **respire**. À la lumière, la concentration augmente : la plante produit du dioxygène par **photosynthèse**. Comme elle continue à respirer, cela signifie que la photosynthèse produit plus de dioxygène que la respiration n'en consomme. Dès que la lumière est éteinte (25 min), la concentration diminue de nouveau (10,8 à 10,4 mg/L) : la photosynthèse s'arrête, seule la respiration se poursuit.

**4.** L'eau iodée devient bleu-noir en présence d'amidon. Seules les feuilles éclairées contiennent de l'amidon : la plante fabrique de la **matière organique** à la lumière. Bilan : à la lumière, une plante verte produit de la matière organique (amidon) et du dioxygène ; c'est la photosynthèse.`
    },
    {
      title: "Des champignons au service des plantes",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Les mycorhizes.** Les racines de la plupart des plantes sont associées à des champignons microscopiques du sol. Les filaments du champignon, très fins et très longs, pénètrent dans la racine et s'étendent loin dans le sol.

**Document 2 — Une culture expérimentale (valeurs rédigées pour l'exercice).** On cultive 40 jeunes plants de tomate identiques, dans un même sol stérilisé et pauvre en phosphore, avec le même arrosage et le même éclairage. Dans 20 pots, on ajoute le champignon.

| Mesure après 8 semaines (moyenne par plant) | Sans champignon | Avec champignon |
|---|---|---|
| Masse de la plante sèche (g) | 12 | 21 |
| Quantité de phosphore dans la plante (mg) | 18 | 42 |

**Document 3 — Une expérience de marquage.** On fournit aux feuilles d'une plante mycorhizée du dioxyde de carbone dont le carbone est repérable. Quelques jours plus tard, on retrouve ce carbone dans des sucres présents dans les filaments du champignon.

1. Relever les conditions maintenues identiques dans les deux lots et expliquer pourquoi c'est nécessaire. (3 points)
2. Calculer le pourcentage d'augmentation de la masse sèche dû à la présence du champignon. (2 points)
3. À l'aide des documents 1 et 2, expliquer ce que le champignon apporte à la plante. (3 points)
4. À l'aide du document 3, expliquer ce que la plante apporte au champignon. Nommer ce type de relation. (4 points)`,
      solution: `**1.** Les plants sont identiques, le sol, l'arrosage et l'éclairage sont les mêmes. Seule la présence du champignon varie : ainsi, toute différence de résultat peut lui être attribuée. Le lot sans champignon sert de **témoin**.

**2.** $\\dfrac{21 - 12}{12} \\times 100 = 75$ : la masse sèche augmente de **75 %**.

**3.** Les plants mycorhizés contiennent plus de phosphore (42 mg contre 18 mg) et sont plus développés. Les filaments du champignon explorent un grand volume de sol (document 1) : ils absorbent de l'eau et des sels minéraux, dont le phosphore, et les transmettent à la racine. Le champignon améliore donc la **nutrition minérale** de la plante, ce qui favorise sa croissance.

**4.** Le carbone du CO₂ fourni aux feuilles se retrouve dans des sucres du champignon. Or c'est la plante qui, par photosynthèse, transforme le CO₂ en matière organique : elle en cède donc une partie au champignon, qui ne peut pas en fabriquer lui-même. Chaque partenaire tire un bénéfice de l'association : c'est une **symbiose**.`
    },
    {
      title: "Le sang à l'entrée et à la sortie d'un muscle",
      level: 1,
      statement: `On a mesuré la composition de 100 mL de sang à l'entrée et à la sortie d'un muscle au repos (ordres de grandeur).

| Pour 100 mL de sang | Sang entrant | Sang sortant |
|---|---|---|
| Dioxygène (mL) | 20 | 15 |
| Glucose (mg) | 90 | 87 |
| Dioxyde de carbone (mL) | 49 | 53 |

1. Quelles substances le muscle prélève-t-il dans le sang ? En quelle quantité pour 100 mL ?
2. Quelle substance rejette-t-il ?
3. À quoi servent les substances prélevées ?`,
      solution: `**1.** Le muscle prélève du **dioxygène** ($20 - 15 = 5$ mL pour 100 mL de sang) et du **glucose** ($90 - 87 = 3$ mg pour 100 mL de sang).

**2.** Il rejette du **dioxyde de carbone** : $53 - 49 = 4$ mL pour 100 mL de sang.

**3.** Les cellules musculaires utilisent le glucose et le dioxygène pour produire, par respiration cellulaire, l'énergie nécessaire à leur fonctionnement ; le dioxyde de carbone est un déchet de cette réaction.`
    },
    {
      title: "Objectif mention : d'où vient la matière d'un arbre ?",
      level: 3,
      statement: `**Une expérience historique.** Au XVIIe siècle, le médecin Jan Baptist van Helmont plante un jeune saule de 5 livres dans un bac contenant 200 livres de terre séchée. Il n'apporte que de l'eau de pluie pendant cinq ans. Au bout de ce temps, l'arbre pèse environ 169 livres et la terre, de nouveau séchée, n'a perdu qu'environ 2 onces (il y a 16 onces dans une livre).

Van Helmont en conclut que le saule s'est construit uniquement à partir de l'eau.

1. Calculer la masse gagnée par l'arbre et la comparer à la masse perdue par la terre.
2. Quelle idée, répandue à son époque, cette expérience permet-elle d'écarter ?
3. La conclusion de van Helmont est incomplète. À l'aide de tes connaissances, indiquer ce qu'il ignorait et rédiger une conclusion correcte.
4. La terre a tout de même perdu un peu de masse : à quoi cela correspond-il ?
5. Proposer une expérience, avec son témoin, qui permettrait de prouver que la plante a besoin de l'élément oublié par van Helmont.`,
      hints: ["Pense à tous les réactifs de la photosynthèse.", "Question 5 : un seul facteur doit varier entre les deux montages."],
      solution: `**1.** L'arbre a gagné $169 - 5 = 164$ livres. La terre a perdu 2 onces, soit $\\dfrac{2}{16} = 0{,}125$ livre. La masse gagnée par l'arbre est donc plus de mille fois supérieure à celle perdue par la terre ($164 \\div 0{,}125 = 1\\,312$).

**2.** Elle écarte l'idée que les plantes « mangent » la terre : si c'était le cas, la terre aurait perdu une masse comparable à celle gagnée par l'arbre.

**3.** Van Helmont ignorait le rôle de l'air : la plante absorbe du **dioxyde de carbone** par ses feuilles. Conclusion correcte : le saule a fabriqué sa matière organique par photosynthèse, à partir de l'eau **et** du dioxyde de carbone de l'air, grâce à l'énergie de la lumière. L'essentiel de la masse sèche d'un arbre provient ainsi de l'air et de l'eau.

**4.** Les 2 onces correspondent aux **sels minéraux** prélevés dans le sol par les racines. Ils sont nécessaires en petite quantité, mais indispensables à la croissance.

**5.** On place deux plantes identiques sous deux cloches transparentes, avec le même éclairage et le même arrosage. Sous la première cloche (témoin), l'air est normal. Sous la seconde, on place une substance qui absorbe le dioxyde de carbone (par exemple de la potasse). Après quelques jours, on recherche l'amidon dans les feuilles avec de l'eau iodée : coloration bleu-noir pour le témoin, aucune coloration pour la plante privée de CO₂. La plante a donc besoin de dioxyde de carbone pour fabriquer sa matière organique.`
    }
  ]
});
