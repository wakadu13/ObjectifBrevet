OB.add({
  id: "fr-classes-grammaticales",
  subject: "francais",
  theme: "Grammaire",
  title: "Les classes grammaticales",
  order: 1,
  weight: 3,
  summary: `
## L'essentiel

La **classe grammaticale** (ou **nature**) d'un mot, c'est son identité : elle est indiquée dans le dictionnaire et ne dépend pas de la phrase. La **fonction**, elle, est le rôle que le mot joue dans une phrase donnée. Au brevet, la consigne « Donnez la classe grammaticale de… » appelle une nature (*adjectif*, *pronom relatif*…), jamais une fonction (*sujet*, *COD*…).

> Nature = ce que le mot **est**. Fonction = ce que le mot **fait** dans la phrase.

## Les cinq classes variables

| Classe | Rôle | Exemples |
|---|---|---|
| **Nom** | désigne un être, une chose, une idée (commun ou propre) | *maison, courage, Paris* |
| **Déterminant** | précède le nom et forme avec lui un groupe nominal | *le, une, des, ce, mon, quelques, trois, quel* |
| **Adjectif** | précise le nom, s'accorde avec lui | *grand, bleue, courageux* |
| **Pronom** | remplace un nom ou un groupe nominal, ou désigne une personne | *il, le, celui-ci, le mien, qui, chacun* |
| **Verbe** | se conjugue ; exprime une action ou un état | *courir, sembler, être* |

Les déterminants se répartissent en articles (définis *le, la, les* ; indéfinis *un, une, des* ; partitifs *du, de la*), déterminants démonstratifs (*ce, cette*), possessifs (*mon, leur*), indéfinis (*chaque, plusieurs*), numéraux (*deux*), interrogatifs et exclamatifs (*quel*).

Les pronoms sont personnels (*je, me, lui, en, y*), démonstratifs (*ce, celui, cela*), possessifs (*le mien*), relatifs (*qui, que, dont, où, lequel*), interrogatifs (*qui ? que ? lequel ?*) ou indéfinis (*on, tous, personne, rien*).

## Les cinq classes invariables

| Classe | Rôle | Exemples |
|---|---|---|
| **Adverbe** | modifie un verbe, un adjectif, un autre adverbe ou la phrase | *vite, très, ne… pas, hier, heureusement* |
| **Préposition** | introduit un complément | *à, de, dans, par, pour, sans, chez, grâce à* |
| **Conjonction de coordination** | relie deux éléments de même rang | *mais, ou, et, donc, or, ni, car* |
| **Conjonction de subordination** | introduit une proposition subordonnée | *que, quand, si, comme, parce que, bien que* |
| **Interjection** | exprime une émotion | *hélas ! oh ! ouf !* |

## Méthode : identifier un mot qui change de classe

Un même mot peut appartenir à plusieurs classes. On tranche en regardant **ce qui l'entoure** et en faisant une **substitution**.

- **le, la, les, l'** : devant un nom → article défini (*le chat*). Devant un verbe → pronom personnel (*je le vois* : on peut dire *je vois le chat*).
- **leur** : devant un nom → déterminant possessif (*leur maison*, pluriel *leurs maisons*). Devant un verbe → pronom personnel, invariable (*je leur parle* = *je lui parle*).
- **que** : après un nom qu'il remplace → pronom relatif (*le livre que je lis*). Après un verbe → conjonction de subordination (*je pense que tu as raison*). En tête de question → pronom interrogatif (*Que fais-tu ?*). Dans une exclamation ou avec *ne* → adverbe (*Que c'est beau ! Il ne lit que des romans.*).
- **tout** : devant un groupe nominal → déterminant (*toute la ville, tous les jours*). Seul, remplaçant un nom → pronom (*Tous sont venus*). Devant un adjectif, au sens de « entièrement » → adverbe (*Ils sont tout contents*). Précédé d'un déterminant → nom (*un tout*).
- **si** : conjonction de subordination (*si tu viens*) ou adverbe d'intensité (*il est si grand*).

## Rédaction attendue au brevet

Donner la classe **précise** et justifier en une phrase : « *que* est un pronom relatif : il reprend l'antécédent *livre* et introduit une proposition subordonnée relative. »

## Pièges classiques

- Répondre « COD » quand on demande la classe grammaticale.
- Confondre **adjectif** et **déterminant** : *ce, mon, quelques* sont des déterminants.
- Confondre **ou** (conjonction, = *ou bien*) et **où** (pronom relatif ou adverbe interrogatif).
- Oublier que *du* peut être un article partitif (*du pain*) ou un article défini contracté (*de + le* : *le toit du garage*).
`,
  cards: [
    { q: "Quelle différence entre nature (classe grammaticale) et fonction ?", a: "La nature est ce que le mot **est** (nom, verbe, adverbe…) ; la fonction est le rôle qu'il **joue** dans la phrase (sujet, COD…)." },
    { q: "Cite les cinq classes de mots variables.", a: "Nom, déterminant, adjectif, pronom, verbe." },
    { q: "Cite les cinq classes de mots invariables.", a: "Adverbe, préposition, conjonction de coordination, conjonction de subordination, interjection." },
    { q: "Quelles sont les sept conjonctions de coordination ?", a: "*Mais, ou, et, donc, or, ni, car.*" },
    { q: "Comment distinguer *le* article et *le* pronom personnel ?", a: "Devant un nom, c'est un article défini (*le chat*). Devant un verbe, c'est un pronom personnel (*je le vois*)." },
    { q: "Comment reconnaître *que* pronom relatif ?", a: "Il suit un nom (son antécédent) qu'il remplace dans la subordonnée : *le film que j'ai vu*." },
    { q: "Comment reconnaître *que* conjonction de subordination ?", a: "Il suit un verbe et ne remplace aucun mot : *je crois que tu as raison*." },
    { q: "Quelles sont les quatre classes possibles du mot *tout* ?", a: "Déterminant (*tous les jours*), pronom (*tous sont là*), adverbe (*tout contents*), nom (*un tout*)." },
    { q: "Comment distinguer *leur* déterminant et *leur* pronom ?", a: "Devant un nom : déterminant possessif, variable (*leurs amis*). Devant un verbe : pronom personnel, invariable, remplaçable par *lui* (*je leur écris*)." },
    { q: "À quoi sert un adverbe ?", a: "Mot invariable qui modifie le sens d'un verbe, d'un adjectif, d'un autre adverbe ou de toute la phrase : *vite, très, hier, ne… pas*." },
    { q: "À quoi sert une préposition ?", a: "Mot invariable qui introduit un complément : *à, de, dans, par, pour, sans, chez, avec*…" },
    { q: "Cite les principaux pronoms relatifs.", a: "*Qui, que, quoi, dont, où*, et les formes composées *lequel, auquel, duquel*…" },
    { q: "*Ce, mon, quelques, chaque* : quelle classe ?", a: "Ce sont des **déterminants** (démonstratif, possessif, indéfinis), pas des adjectifs." },
    { q: "Quelles sont les deux classes possibles de *du* ?", a: "Article partitif (*boire du lait*) ou article défini contracté, *de + le* (*la porte du salon*)." }
  ],
  qcm: [
    { q: "Dans « Je la regarde partir », le mot *la* est :", choices: ["un article défini", "un pronom personnel", "un nom", "un adverbe"], answer: 1, explain: "*La* est placé devant un verbe et remplace un groupe nominal (une personne) : c'est un pronom personnel." },
    { q: "Dans « Le roman que tu m'as prêté est passionnant », *que* est :", choices: ["une conjonction de subordination", "un adverbe exclamatif", "un pronom interrogatif", "un pronom relatif"], answer: 3, explain: "*Que* reprend l'antécédent *roman* et introduit une proposition subordonnée relative." },
    { q: "Dans « Elle affirme que le train est parti », *que* est :", choices: ["une conjonction de subordination", "un pronom relatif", "un adverbe", "une préposition"], answer: 0, explain: "*Que* suit le verbe *affirme* et ne remplace aucun nom : il introduit une subordonnée conjonctive." },
    { q: "Dans « Les enfants étaient tout étonnés », *tout* est :", choices: ["un déterminant", "un pronom", "un adverbe", "un adjectif"], answer: 2, explain: "*Tout* modifie l'adjectif *étonnés* et signifie « entièrement » : c'est un adverbe, invariable ici." },
    { q: "Quelle liste ne contient que des mots invariables ?", choices: ["très, dans, mais, hier", "grand, vite, pour, et", "ce, sur, donc, bien", "lui, parce que, sans, souvent"], answer: 0, explain: "*Très* et *hier* sont des adverbes, *dans* une préposition, *mais* une conjonction. *Grand* (adjectif), *ce* (déterminant) et *lui* (pronom) sont variables." },
    { q: "Dans « Je leur ai rendu leurs cahiers », les deux mots *leur* et *leurs* sont respectivement :", choices: ["déterminant puis pronom", "pronom personnel puis déterminant possessif", "deux déterminants possessifs", "deux pronoms personnels"], answer: 1, explain: "Le premier précède un verbe (= *je lui ai rendu*) : pronom. Le second précède le nom *cahiers* : déterminant possessif." },
    { q: "Dans « Il travaille sérieusement », *sérieusement* est :", choices: ["un adjectif", "un nom", "une préposition", "un adverbe"], answer: 3, explain: "Mot invariable en *-ment* qui modifie le verbe *travaille* : adverbe de manière." },
    { q: "Dans « Plusieurs sont arrivés en retard », *plusieurs* est :", choices: ["un déterminant indéfini", "un adjectif", "un pronom indéfini", "un adverbe"], answer: 2, explain: "*Plusieurs* n'accompagne aucun nom : il est employé seul et occupe la place d'un groupe nominal. C'est un pronom indéfini." },
    { q: "Dans « Il est sorti car il avait fini », *car* est :", choices: ["une conjonction de subordination", "une conjonction de coordination", "une préposition", "un adverbe"], answer: 1, explain: "*Car* fait partie de la liste *mais, ou, et, donc, or, ni, car* : il coordonne deux propositions." },
    { q: "Dans « Si tu viens, préviens-moi : je serai si heureux ! », les deux *si* sont :", choices: ["conjonction de subordination puis adverbe", "adverbe puis conjonction de subordination", "deux adverbes", "deux conjonctions de subordination"], answer: 0, explain: "Le premier introduit une subordonnée de condition (conjonction) ; le second marque l'intensité devant l'adjectif *heureux* (adverbe)." }
  ],
  exercises: [
    {
      title: "Identifier la classe de chaque mot",
      level: 1,
      statement: `Donne la classe grammaticale précise de chaque mot de la phrase suivante.

*Hier, mon petit frère a couru très vite dans le jardin.*`,
      hints: ["Commence par repérer le verbe conjugué, puis les groupes nominaux."],
      solution: `- **Hier** : adverbe (de temps).
- **mon** : déterminant possessif.
- **petit** : adjectif qualificatif.
- **frère** : nom commun.
- **a couru** : verbe *courir*, au passé composé.
- **très** : adverbe (d'intensité), il modifie l'adverbe *vite*.
- **vite** : adverbe (de manière), il modifie le verbe.
- **dans** : préposition.
- **le** : article défini.
- **jardin** : nom commun.`
    },
    {
      title: "Les mots qui changent de classe",
      level: 2,
      statement: `Donne la classe grammaticale du mot en gras dans chaque phrase et justifie ta réponse.

1. Je crois **que** l'orage approche.
2. La chanson **que** tu fredonnes me plaît.
3. **Que** la mer est calme ce soir !
4. **Tous** les élèves ont rendu leur copie.
5. **Tous** ont rendu leur copie.
6. Elle arriva **toute** tremblante.
7. Ce tableau, je **le** trouve magnifique.`,
      solution: `1. **que** : conjonction de subordination. Il suit le verbe *crois*, ne remplace aucun nom et introduit une subordonnée conjonctive.
2. **que** : pronom relatif. Il reprend l'antécédent *chanson* et introduit une subordonnée relative.
3. **Que** : adverbe exclamatif. On peut le remplacer par *comme*.
4. **Tous** : déterminant indéfini. Il précède le groupe nominal *les élèves* et s'accorde avec lui.
5. **Tous** : pronom indéfini. Il est employé seul et occupe la place d'un groupe nominal sujet.
6. **toute** : adverbe. Il modifie l'adjectif *tremblante* et signifie « entièrement ». (Il prend ici la marque du féminin, parce que l'adjectif féminin commence par une consonne, mais il reste un adverbe.)
7. **le** : pronom personnel. Il précède le verbe *trouve* et reprend le groupe nominal *ce tableau*.`
    },
    {
      title: "Type brevet : questions de grammaire sur un texte",
      level: 2,
      brevet: true,
      points: 6,
      statement: `*Texte rédigé pour l'exercice.*

« La vieille horloge du salon sonna minuit. Léa, qui ne dormait pas, la regarda longtemps. Elle pensait que le temps s'était arrêté dans cette maison où tout lui rappelait son enfance. »

1. Relève dans le texte : un déterminant possessif, un adverbe, une préposition. *(1,5 point)*
2. « la regarda » : donne la classe grammaticale de *la* et précise le groupe de mots qu'il remplace. *(1,5 point)*
3. Donne la classe grammaticale de *qui*, de *que* et de *où* dans ce texte. *(1,5 point)*
4. « tout lui rappelait son enfance » : quelle est la classe grammaticale de *tout* ? Justifie. *(1,5 point)*`,
      hints: ["Question 3 : demande-toi pour chaque mot s'il a un antécédent."],
      solution: `**1.** Déterminant possessif : *son* (« son enfance »). Adverbe : *longtemps* (on accepte aussi *ne… pas*). Préposition : *dans* (« dans cette maison »).

**2.** *la* est un **pronom personnel** : il est placé devant le verbe *regarda*. Il remplace le groupe nominal « la vieille horloge du salon ».

**3.**
- *qui* : **pronom relatif** ; son antécédent est *Léa*.
- *que* : **conjonction de subordination** ; il suit le verbe *pensait* et n'a pas d'antécédent.
- *où* : **pronom relatif** ; son antécédent est *maison*.

**4.** *tout* est un **pronom indéfini** : il n'accompagne aucun nom, il est employé seul et il est le sujet du verbe *rappelait*.`
    },
    {
      title: "Objectif mention : lever une ambiguïté par la grammaire",
      level: 3,
      statement: `1. La phrase « La petite brise la glace » peut se comprendre de deux manières. Pour chacune, donne la classe grammaticale de chaque mot et reformule le sens.
2. Explique en quelques lignes pourquoi la classe grammaticale d'un mot ne peut pas toujours être déterminée hors de la phrase, en t'appuyant sur deux autres exemples de ton choix.`,
      hints: ["Cherche quel mot peut être le verbe : *brise* ou *glace* ?"],
      solution: `**1. Première lecture** : le verbe est *brise*.

- *La* : article défini ; *petite* : nom commun (une petite fille) ; *brise* : verbe *briser* au présent ; *la* : article défini ; *glace* : nom commun.
- Sens : la fillette casse la glace (ou le miroir).

**Seconde lecture** : le verbe est *glace*.

- *La* : article défini ; *petite* : adjectif qualificatif ; *brise* : nom commun (un vent léger) ; *la* : pronom personnel ; *glace* : verbe *glacer* au présent.
- Sens : le petit vent frais la fait frissonner.

**2.** Beaucoup de mots ont la même forme dans plusieurs classes : seule leur place et leurs relations avec les mots voisins permettent de trancher. Ainsi *ferme* est un nom dans « la ferme de mon oncle », un adjectif dans « une voix ferme » et un verbe dans « il ferme la porte ». De même, *leur* est un déterminant possessif dans « leur chien » mais un pronom personnel dans « je leur parle ». Pour identifier une classe, il faut donc observer le contexte (devant un nom ? devant un verbe ?) et procéder par substitution : si l'on peut remplacer *leur* par *lui*, c'est un pronom ; si l'on peut le mettre au pluriel avec le nom, c'est un déterminant.`
    }
  ]
});
