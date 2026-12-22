OB.add({
  id: "pc-ions-ph",
  subject: "physique",
  theme: "Organisation et transformations de la matière",
  title: "Ions, pH et réactions acido-basiques",
  order: 4,
  weight: 3,
  summary: `
## L'essentiel

Un **ion** est un atome (ou un groupe d'atomes) qui a **gagné ou perdu un ou plusieurs électrons**. Les ions sont présents dans les solutions aqueuses ; deux d'entre eux, H⁺ et HO⁻, déterminent le caractère **acide** ou **basique** d'une solution, mesuré par le **pH**.

## Formation et formule des ions

- Un atome qui **perd** des électrons devient un ion **positif** (cation) : Na⁺, Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺, H⁺.
- Un atome qui **gagne** des électrons devient un ion **négatif** (anion) : Cl⁻.

> Lors de la formation d'un ion, le **noyau ne change pas** : le nombre de protons reste le même. Seul le nombre d'électrons varie.

Méthode : l'atome de cuivre ($Z = 29$) possède 29 protons et 29 électrons. L'ion Cu²⁺ porte deux charges positives : il a **perdu 2 électrons**. Il possède donc 29 protons et $29 - 2 = 27$ électrons. L'ion chlorure Cl⁻ ($Z = 17$) a gagné 1 électron : 17 protons et 18 électrons.

Une solution est toujours **électriquement neutre** : elle contient autant de charges positives que de charges négatives. Une solution de chlorure de cuivre contient donc deux ions Cl⁻ pour un ion Cu²⁺.

## Tests d'identification des ions

| Ion testé | Réactif ajouté | Précipité observé |
|---|---|---|
| Chlorure Cl⁻ | nitrate d'argent | **blanc**, qui noircit à la lumière |
| Cuivre Cu²⁺ | hydroxyde de sodium (soude) | **bleu** |
| Fer II Fe²⁺ | hydroxyde de sodium | **vert** |
| Fer III Fe³⁺ | hydroxyde de sodium | **rouille** (orangé) |
| Zinc Zn²⁺ | hydroxyde de sodium | **blanc** |

## Le pH

Le pH se mesure avec du **papier pH** (peu précis) ou un **pH-mètre** (précis). C'est un nombre sans unité, compris entre 0 et 14 pour les solutions courantes.

> pH < 7 : solution **acide**, elle contient plus d'ions H⁺ que d'ions HO⁻.
> pH = 7 : solution **neutre**, autant d'ions H⁺ que d'ions HO⁻.
> pH > 7 : solution **basique**, plus d'ions HO⁻ que d'ions H⁺.

Plus le pH est faible, plus la solution est acide. **Diluer** une solution (ajouter de l'eau) rapproche son pH de 7 **sans jamais le franchir** : un acide dilué reste acide.

## Deux transformations chimiques à connaître

**Acide chlorhydrique et fer.** L'acide chlorhydrique contient des ions H⁺ et Cl⁻. Versé sur du fer, il provoque une effervescence : le gaz formé détone à l'approche d'une flamme (c'est du **dihydrogène**), et la solution obtenue donne un précipité vert avec la soude (elle contient des **ions Fe²⁺**).

> Fe + 2 H⁺ → Fe²⁺ + H₂

Les ions chlorure ne réagissent pas : ce sont des ions **spectateurs**. Le pH de la solution augmente, car des ions H⁺ sont consommés.

**Acide et base.** Les ions H⁺ d'une solution acide réagissent avec les ions HO⁻ d'une solution basique en formant de l'eau : H⁺ + HO⁻ → H₂O. Cette réaction dégage de la chaleur.

## Sécurité

Les solutions très acides ou très basiques sont **corrosives**. On porte une blouse, des lunettes et des gants ; on lit les pictogrammes. Pour diluer, on verse **l'acide dans l'eau**, jamais l'inverse. On ne mélange pas de produits ménagers entre eux.

## Rédaction attendue au brevet

« On ajoute quelques gouttes de nitrate d'argent : il se forme un précipité blanc, donc la solution contient des ions chlorure. » Chaque test se rédige en trois temps : **réactif, observation, conclusion**.

## Pièges classiques

- Croire qu'un ion positif a gagné des protons : il a **perdu des électrons**.
- Affirmer qu'en diluant beaucoup un acide on obtient une solution basique.
- Oublier la charge dans la formule de l'ion : Cu désigne l'atome, Cu²⁺ l'ion.
- Citer les ions chlorure comme réactifs de la réaction entre le fer et l'acide chlorhydrique.
`,
  cards: [
    { q: "Qu'est-ce qu'un ion ?", a: "Un atome ou un groupe d'atomes qui a gagné ou perdu un ou plusieurs électrons. Il porte une charge électrique." },
    { q: "Comment se forme un ion positif ? Un ion négatif ?", a: "Ion positif : l'atome perd des électrons. Ion négatif : l'atome gagne des électrons. Le noyau ne change pas." },
    { q: "Donne les formules des ions sodium, chlorure, cuivre, fer II, fer III et zinc.", a: "Na⁺, Cl⁻, Cu²⁺, Fe²⁺, Fe³⁺ et Zn²⁺." },
    { q: "Quels ions sont responsables de l'acidité et de la basicité ?", a: "L'ion hydrogène H⁺ (acidité) et l'ion hydroxyde HO⁻ (basicité)." },
    { q: "Comment reconnaît-on une solution acide, neutre ou basique à son pH ?", a: "Acide : pH < 7. Neutre : pH = 7. Basique : pH > 7." },
    { q: "Avec quoi mesure-t-on le pH ?", a: "Avec du papier pH (valeur approchée) ou avec un pH-mètre (valeur précise)." },
    { q: "Quel est l'effet d'une dilution sur le pH ?", a: "Le pH se rapproche de 7 sans le franchir : il augmente pour un acide, diminue pour une base." },
    { q: "Comment met-on en évidence les ions chlorure ?", a: "Avec du nitrate d'argent : il se forme un précipité blanc qui noircit à la lumière." },
    { q: "Comment met-on en évidence les ions cuivre Cu²⁺ ?", a: "Avec de l'hydroxyde de sodium (soude) : précipité bleu." },
    { q: "Quelle couleur de précipité donne la soude avec les ions Fe²⁺ ? Fe³⁺ ? Zn²⁺ ?", a: "Fe²⁺ : vert. Fe³⁺ : rouille. Zn²⁺ : blanc." },
    { q: "Écris l'équation de la réaction entre le fer et l'acide chlorhydrique.", a: "Fe + 2 H⁺ → Fe²⁺ + H₂. Les ions chlorure sont spectateurs." },
    { q: "Quels sont les produits de la réaction entre le fer et l'acide chlorhydrique, et comment les identifie-t-on ?", a: "Du dihydrogène (détonation à l'approche d'une flamme) et des ions fer II (précipité vert avec la soude)." },
    { q: "Que se passe-t-il quand on mélange une solution acide et une solution basique ?", a: "Les ions H⁺ et HO⁻ réagissent pour former de l'eau (H⁺ + HO⁻ → H₂O) ; la réaction dégage de la chaleur." },
    { q: "Quelles précautions prendre pour manipuler un acide concentré ?", a: "Blouse, lunettes et gants ; et pour diluer, verser l'acide dans l'eau, jamais l'eau dans l'acide." }
  ],
  qcm: [
    { q: "L'ion Fe³⁺ provient d'un atome de fer qui a :", choices: ["gagné 3 protons", "gagné 3 électrons", "perdu 3 électrons", "perdu 3 neutrons"], answer: 2, explain: "Un ion positif a perdu des électrons (charges négatives). Le noyau, donc le nombre de protons, ne change pas." },
    { q: "L'ion chlorure Cl⁻ ($Z = 17$) possède :", choices: ["17 protons et 18 électrons", "17 protons et 16 électrons", "18 protons et 17 électrons", "16 protons et 17 électrons"], answer: 0, explain: "L'atome de chlore a 17 protons et 17 électrons ; l'ion Cl⁻ a gagné un électron : 18 électrons." },
    { q: "Une solution de pH égal à 9 est :", choices: ["acide", "neutre", "très acide", "basique"], answer: 3, explain: "Le pH est supérieur à 7 : la solution est basique." },
    { q: "Parmi ces solutions, laquelle est la plus acide ?", choices: ["un soda de pH 2,5", "du lait de pH 6,5", "de l'eau de mer de pH 8", "du jus d'orange de pH 3,5"], answer: 0, explain: "Plus le pH est faible, plus la solution est acide : 2,5 est le plus petit pH de la liste." },
    { q: "On dilue cent fois une solution acide de pH 3. Son nouveau pH peut être :", choices: ["1", "5", "9", "3"], answer: 1, explain: "La dilution rapproche le pH de 7 sans le dépasser : il augmente mais reste inférieur à 7." },
    { q: "On ajoute de la soude à une solution : un précipité bleu apparaît. La solution contient des ions :", choices: ["chlorure", "fer II", "cuivre", "zinc"], answer: 2, explain: "Le précipité bleu avec l'hydroxyde de sodium caractérise les ions cuivre Cu²⁺." },
    { q: "Le gaz formé lors de la réaction entre le fer et l'acide chlorhydrique est :", choices: ["du dioxygène", "du dioxyde de carbone", "du chlore", "du dihydrogène"], answer: 3, explain: "Le gaz détone à l'approche d'une flamme : c'est le dihydrogène H₂." },
    { q: "Pendant la réaction du fer avec l'acide chlorhydrique, le pH de la solution :", choices: ["diminue", "augmente", "reste égal à 7", "devient supérieur à 7"], answer: 1, explain: "Des ions H⁺ sont consommés : la solution devient moins acide, son pH augmente (en restant inférieur à 7)." },
    { q: "Une solution de chlorure de fer III contient des ions Fe³⁺ et Cl⁻. Pour un ion Fe³⁺, elle contient :", choices: ["1 ion Cl⁻", "2 ions Cl⁻", "3 ions Cl⁻", "aucun ion Cl⁻"], answer: 2, explain: "La solution est électriquement neutre : il faut trois charges négatives pour compenser les trois charges positives de Fe³⁺." },
    { q: "Pour diluer un acide concentré en sécurité, on doit :", choices: ["verser l'acide dans l'eau", "verser l'eau dans l'acide", "chauffer l'acide avant d'ajouter l'eau", "mélanger l'acide à une base concentrée"], answer: 0, explain: "On verse toujours l'acide dans l'eau : l'inverse peut provoquer des projections d'acide concentré." }
  ],
  exercises: [
    {
      title: "Composition de quelques ions",
      level: 1,
      statement: `On donne les numéros atomiques : sodium $Z = 11$ ; chlore $Z = 17$ ; zinc $Z = 30$ ; fer $Z = 26$.

1. Donner le nombre de protons et d'électrons de l'atome de sodium, puis de l'ion Na⁺.
2. Même question pour l'atome de chlore et l'ion Cl⁻.
3. Donner le nombre de protons et d'électrons des ions Zn²⁺ et Fe³⁺.
4. Une solution contient des ions Zn²⁺ et des ions Cl⁻. Combien d'ions chlorure y a-t-il pour un ion zinc ? Justifier.`,
      solution: `**1.** Atome de sodium : 11 protons, 11 électrons (atome neutre). Ion Na⁺ : il a perdu 1 électron, donc 11 protons et 10 électrons.

**2.** Atome de chlore : 17 protons, 17 électrons. Ion Cl⁻ : il a gagné 1 électron, donc 17 protons et 18 électrons.

**3.** Zn²⁺ : 30 protons et $30 - 2 = 28$ électrons. Fe³⁺ : 26 protons et $26 - 3 = 23$ électrons.

**4.** Une solution est électriquement neutre. Un ion Zn²⁺ porte deux charges positives ; il faut donc **deux ions Cl⁻** (une charge négative chacun) pour les compenser.`
    },
    {
      title: "Le détartrant et la canalisation",
      level: 2,
      brevet: true,
      points: 8,
      statement: `Un détartrant ménager est utilisé pour éliminer le calcaire. On veut savoir s'il peut être versé dans une vieille canalisation en fer.

**Document 1 — Étiquette du détartrant (rédigée pour l'exercice)**

« Contient de l'acide chlorhydrique. Provoque de graves brûlures de la peau et des lésions oculaires. Ne pas mélanger avec d'autres produits. »

**Document 2 — Tests réalisés au laboratoire sur le détartrant**

| Test | Observation |
|---|---|
| Mesure au pH-mètre | pH = 1,2 |
| Ajout de nitrate d'argent | précipité blanc |

**Document 3 — Expérience**

On verse le détartrant sur de la poudre de fer dans un tube à essais. Une effervescence se produit. On approche une flamme de l'ouverture du tube : on entend une détonation. On filtre ensuite la solution, puis on ajoute de la soude au filtrat : un précipité vert se forme. Après réaction, le pH du mélange vaut 3,5.

1. Le détartrant est-il acide, neutre ou basique ? Justifier. Quel ion est responsable de cette propriété ?
2. Quel ion le test au nitrate d'argent met-il en évidence ? Donner sa formule.
3. Citer deux précautions à prendre pour manipuler ce produit.
4. Identifier, en justifiant, les deux produits formés dans l'expérience du document 3.
5. Recopier et ajuster l'équation de la réaction : Fe + … H⁺ → Fe²⁺ + H₂.
6. Expliquer l'évolution du pH au cours de l'expérience.
7. Peut-on utiliser ce détartrant dans une canalisation en fer ? Répondre par une phrase argumentée.`,
      hints: ["Question 5 : vérifie la conservation des atomes et celle des charges.", "Question 6 : quel ion est consommé ?"],
      solution: `**1.** Le pH vaut 1,2 : il est inférieur à 7, donc le détartrant est **acide** (très acide). L'ion responsable est l'ion hydrogène **H⁺**.

**2.** Le précipité blanc avec le nitrate d'argent met en évidence l'ion **chlorure**, de formule **Cl⁻**.

**3.** Porter des **lunettes** et des **gants** (ainsi qu'une blouse), et ne pas le mélanger à un autre produit.

**4.** Le gaz qui détone à l'approche d'une flamme est du **dihydrogène**. Le précipité vert obtenu avec la soude montre que la solution contient des **ions fer II** (Fe²⁺).

**5.** Fe + **2** H⁺ → Fe²⁺ + H₂.

Il y a 1 atome de fer et 2 atomes d'hydrogène de chaque côté, et deux charges positives de chaque côté.

**6.** Le pH passe de 1,2 à 3,5 : il **augmente**, la solution devient moins acide. En effet, les ions H⁺, responsables de l'acidité, sont **consommés** par la réaction.

**7.** Non : l'acide chlorhydrique contenu dans le détartrant réagit avec le fer, qui est consommé. La canalisation serait attaquée et finirait par se percer ; de plus, il se formerait du dihydrogène, gaz inflammable.`
    },
    {
      title: "Quelle solution dans quel flacon ?",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Trois flacons notés A, B et C ont perdu leur étiquette. Ils contiennent, dans le désordre : une solution de chlorure de cuivre (Cu²⁺ et Cl⁻), une solution de sulfate de fer II (Fe²⁺ et ions sulfate) et une solution de chlorure de zinc (Zn²⁺ et Cl⁻).

**Document — Résultats des tests**

| | Flacon A | Flacon B | Flacon C |
|---|---|---|---|
| Ajout d'hydroxyde de sodium | précipité blanc | précipité bleu | précipité vert |
| Ajout de nitrate d'argent | précipité blanc | précipité blanc | pas de précipité blanc |

1. Pourquoi faut-il prélever un peu de chaque solution dans des tubes à essais avant de faire les tests ?
2. Quel ion le test au nitrate d'argent met-il en évidence ? Dans quels flacons est-il présent ?
3. Attribuer chaque solution à son flacon en justifiant.
4. Les ions sulfate portent deux charges négatives. Combien y a-t-il d'ions sulfate pour un ion Fe²⁺ dans la solution de sulfate de fer II ? Justifier.`,
      solution: `**1.** Pour ne pas **polluer** tout le contenu des flacons avec les réactifs : on travaille sur de petits échantillons, un tube par test.

**2.** Le nitrate d'argent donne un précipité blanc avec les ions **chlorure** Cl⁻. Ils sont présents dans les flacons **A et B**, pas dans le C.

**3.**
- Flacon **B** : précipité bleu avec la soude, donc présence d'ions Cu²⁺, et présence d'ions chlorure : c'est le **chlorure de cuivre**.
- Flacon **A** : précipité blanc avec la soude, donc présence d'ions Zn²⁺, et présence d'ions chlorure : c'est le **chlorure de zinc**.
- Flacon **C** : précipité vert avec la soude, donc présence d'ions Fe²⁺, et pas d'ions chlorure : c'est le **sulfate de fer II**.

**4.** La solution est électriquement neutre. L'ion Fe²⁺ porte deux charges positives et l'ion sulfate deux charges négatives : il y a **un ion sulfate pour un ion Fe²⁺**.`
    },
    {
      title: "Objectif mention : diluer pour rejeter",
      level: 3,
      statement: `À la fin d'une séance, il reste 20 mL d'une solution d'acide chlorhydrique de pH égal à 2. Le règlement du laboratoire (rédigé pour l'exercice) autorise le rejet à l'évier des solutions dont le pH est compris entre 5 et 9.

Donnée : pour une solution d'acide chlorhydrique, tant que le pH reste nettement inférieur à 7, chaque dilution par 10 (volume final dix fois plus grand) augmente le pH d'une unité.

1. Par combien faut-il diluer la solution pour amener son pH à 5 ?
2. Quel volume d'eau faut-il ajouter aux 20 mL de solution ? Cette méthode est-elle raisonnable ?
3. Un élève propose : « Diluons encore un million de fois, le pH passera à 11. » Expliquer son erreur.
4. Proposer une autre méthode, fondée sur une transformation chimique, pour ramener le pH vers 7, et écrire l'équation de la réaction. Quelle précaution faut-il prendre ?
5. Lorsque le pH vaut 7, la solution obtenue donne un précipité blanc avec le nitrate d'argent. Pourquoi ?`,
      hints: ["De pH 2 à pH 5, il y a trois unités : trois dilutions par 10 successives.", "Question 4 : quel ion peut consommer les ions H⁺ ?"],
      solution: `**1.** Pour passer de pH 2 à pH 5, il faut gagner 3 unités, soit trois dilutions par 10 successives : $10 \\times 10 \\times 10 = 1\\,000$. Il faut diluer **1 000 fois**.

**2.** Le volume final doit être $1\\,000 \\times 20$ mL $= 20\\,000$ mL $= 20$ L. Il faut donc ajouter $20 - 0{,}020 = 19{,}98$ L d'eau, soit environ **20 L**. C'est beaucoup d'eau pour 20 mL de solution : la méthode fonctionne mais gaspille de l'eau.

**3.** La dilution rapproche le pH de 7 **sans jamais le franchir** : en ajoutant de l'eau (neutre) à un acide, on obtient au mieux une solution presque neutre, jamais basique. La règle « une unité par dilution par 10 » n'est plus valable quand le pH s'approche de 7.

**4.** On peut ajouter progressivement une **solution basique** (par exemple de la soude diluée), qui apporte des ions HO⁻. Ils réagissent avec les ions H⁺ :

H⁺ + HO⁻ → H₂O

Les ions H⁺ sont consommés, le pH augmente. Précautions : porter lunettes et gants, verser la base **petit à petit** en contrôlant le pH (pH-mètre ou papier pH) pour ne pas dépasser 7, et se méfier de l'échauffement, car la réaction dégage de la chaleur.

**5.** Les ions chlorure Cl⁻ de l'acide chlorhydrique sont **spectateurs** : ils n'ont pas réagi et sont toujours présents dans la solution. Ils forment un précipité blanc avec le nitrate d'argent.`
    }
  ]
});
