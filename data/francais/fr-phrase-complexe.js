OB.add({
  id: "fr-phrase-complexe",
  subject: "francais",
  theme: "Grammaire",
  title: "Phrase simple et phrase complexe",
  order: 3,
  weight: 3,
  summary: `
## L'essentiel

Une **proposition** est un groupe de mots organisé autour d'un **verbe conjugué**. On compte donc les verbes conjugués pour compter les propositions.

- **Phrase simple** : un seul verbe conjugué, donc une seule proposition (dite *indépendante*).
- **Phrase complexe** : plusieurs verbes conjugués, donc plusieurs propositions.
- **Phrase non verbale** : aucun verbe conjugué (*Silence ! Quelle surprise !*).

> Autant de verbes conjugués, autant de propositions.

## Trois façons de relier des propositions

| Lien | Marque | Exemple |
|---|---|---|
| **Juxtaposition** | virgule, point-virgule, deux-points | *Le vent se lève, les volets claquent.* |
| **Coordination** | conjonction de coordination (*mais, ou, et, donc, or, ni, car*) ou adverbe de liaison (*puis, pourtant, cependant*) | *Il pleut, **mais** nous sortons.* |
| **Subordination** | mot subordonnant (pronom relatif, conjonction de subordination, mot interrogatif) | *Je sors **quand** il fait beau.* |

Les propositions juxtaposées ou coordonnées sont **indépendantes** : chacune pourrait former une phrase. La **subordonnée**, elle, dépend d'une proposition **principale** et ne peut pas exister seule.

## Les propositions subordonnées

### La relative
Introduite par un **pronom relatif** (*qui, que, dont, où, lequel…*), elle complète un nom, son **antécédent**. Fonction : complément de l'antécédent.
*Le village **où je suis né** est tout petit.*

### La conjonctive complétive
Introduite par **que** (conjonction), elle complète un verbe. Fonction : le plus souvent COD.
*Je sais **que tu réussiras**.* → Je sais *cela*.

### L'interrogative indirecte
Introduite par *si* ou un mot interrogatif (*qui, quand, où, pourquoi, comment, ce que*), elle suit un verbe comme *demander, savoir, ignorer*. Fonction : COD. Pas de point d'interrogation, pas d'inversion du sujet.
*Je me demande **si elle viendra**.*

### Les circonstancielles
Introduites par une **conjonction de subordination**, elles sont compléments circonstanciels du verbe principal.

| Circonstance | Conjonctions | Mode |
|---|---|---|
| Temps | *quand, lorsque, dès que, pendant que* ; *avant que, jusqu'à ce que* | indicatif ; subjonctif après *avant que, jusqu'à ce que* |
| Cause | *parce que, puisque, comme* | indicatif |
| Conséquence | *si bien que, de sorte que, si… que, tellement… que* | indicatif |
| But | *pour que, afin que* | subjonctif |
| Opposition, concession | *bien que, quoique* ; *alors que, tandis que* | subjonctif après *bien que, quoique* ; indicatif après *alors que* |
| Condition | *si* ; *à condition que, pourvu que* | indicatif après *si* ; subjonctif après *à condition que* |
| Comparaison | *comme, ainsi que, de même que* | indicatif |

## Méthode d'analyse (rédaction attendue)

1. **Souligner** les verbes conjugués : on obtient le nombre de propositions.
2. **Délimiter** chaque proposition avec des crochets.
3. **Entourer** le mot qui relie.
4. Nommer : « [qui rentraient au port] est une proposition subordonnée relative, introduite par le pronom relatif *qui*, complément de l'antécédent *marins*. »

## Pièges classiques

- **que** relatif (il a un antécédent : *le livre que je lis*) ou **que** conjonction (après un verbe : *je crois que…*).
- **si** de condition (*Si tu viens, je reste*) ou **si** d'interrogation indirecte (*Je me demande si tu viens*).
- **comme** : cause (*Comme il pleuvait, …*), temps (*Comme il sortait, …*) ou comparaison (*Il chante comme il respire*).
- Un infinitif ou un participe ne forme pas une proposition à lui seul dans ce décompte : *Je veux partir* est une phrase simple.
- Un verbe à un temps composé (*a mangé*) ne compte que pour **un** verbe.
- Pas de « futur » après *si* de condition : *Si tu viens* (et non *si tu viendras*).
`,
  cards: [
    { q: "Qu'est-ce qu'une proposition ?", a: "Un groupe de mots organisé autour d'un verbe conjugué. Autant de verbes conjugués, autant de propositions." },
    { q: "Différence entre phrase simple et phrase complexe ?", a: "Phrase simple : un seul verbe conjugué. Phrase complexe : au moins deux verbes conjugués, donc plusieurs propositions." },
    { q: "Qu'est-ce que la juxtaposition ?", a: "Deux propositions indépendantes séparées par un signe de ponctuation (virgule, point-virgule, deux-points)." },
    { q: "Qu'est-ce que la coordination ?", a: "Deux propositions reliées par une conjonction de coordination (*mais, ou, et, donc, or, ni, car*) ou un adverbe de liaison (*puis, pourtant*)." },
    { q: "Qu'est-ce que la subordination ?", a: "Une proposition subordonnée dépend d'une proposition principale, à laquelle elle est reliée par un mot subordonnant." },
    { q: "Comment reconnaître une subordonnée relative ?", a: "Elle est introduite par un pronom relatif (*qui, que, dont, où, lequel*) et complète un nom, son antécédent." },
    { q: "Comment reconnaître une subordonnée conjonctive complétive ?", a: "Elle est introduite par *que*, suit un verbe et peut être remplacée par *cela*. Elle est le plus souvent COD." },
    { q: "Comment reconnaître une interrogative indirecte ?", a: "Elle suit un verbe comme *demander, savoir, ignorer* et commence par *si* ou un mot interrogatif. Pas de point d'interrogation." },
    { q: "Quelle est la fonction d'une subordonnée circonstancielle ?", a: "Complément circonstanciel (de temps, cause, but, conséquence, opposition, condition, comparaison) du verbe de la principale." },
    { q: "Cite trois conjonctions qui expriment la cause.", a: "*Parce que, puisque, comme*." },
    { q: "Cite deux conjonctions qui expriment le but. Quel mode ?", a: "*Pour que, afin que*, suivies du **subjonctif**." },
    { q: "Quel mode après *bien que* et *quoique* ?", a: "Le **subjonctif** : *bien qu'il soit tard*." },
    { q: "Cite deux locutions qui expriment la conséquence.", a: "*Si bien que, de sorte que* ; ou les corrélations *si… que, tellement… que, tant… que*." },
    { q: "« Je veux partir » : phrase simple ou complexe ?", a: "Phrase simple : un seul verbe conjugué (*veux*). *Partir* est à l'infinitif." }
  ],
  qcm: [
    { q: "Combien de propositions dans : « Quand la cloche a sonné, les élèves se sont levés et ils ont rangé leurs affaires » ?", choices: ["deux", "trois", "quatre", "six"], answer: 1, explain: "Trois verbes conjugués : *a sonné*, *se sont levés*, *ont rangé*. Un temps composé ne compte que pour un verbe." },
    { q: "« Le ciel se couvre : l'orage approche. » Les deux propositions sont :", choices: ["juxtaposées", "coordonnées", "principale et subordonnée", "une seule proposition"], answer: 0, explain: "Elles sont séparées par un signe de ponctuation, sans mot de liaison." },
    { q: "« J'ignore pourquoi il est parti. » La subordonnée est :", choices: ["relative", "circonstancielle de cause", "conjonctive complétive", "interrogative indirecte"], answer: 3, explain: "Elle suit le verbe *ignore* et commence par le mot interrogatif *pourquoi* ; elle correspond à la question « Pourquoi est-il parti ? »." },
    { q: "« Bien qu'il soit fatigué, il continue. » La subordonnée exprime :", choices: ["la cause", "la conséquence", "la concession", "le but"], answer: 2, explain: "*Bien que* + subjonctif exprime la concession : la fatigue devrait l'arrêter, mais elle ne l'empêche pas de continuer." },
    { q: "« La ville dont tu parles est en Italie. » *dont tu parles* est :", choices: ["une subordonnée conjonctive", "une subordonnée relative", "une proposition indépendante", "une interrogative indirecte"], answer: 1, explain: "*Dont* est un pronom relatif qui reprend l'antécédent *ville*." },
    { q: "« Il a tellement couru qu'il est essoufflé. » La subordonnée exprime :", choices: ["la conséquence", "la cause", "la comparaison", "le temps"], answer: 0, explain: "*Tellement… que* introduit le résultat de l'action : la conséquence." },
    { q: "Quelle phrase est une phrase simple ?", choices: ["Il sort car il fait beau.", "Je crois qu'il viendra.", "Il espère pouvoir terminer avant midi.", "Il parle, elle écoute."], answer: 2, explain: "Un seul verbe conjugué (*espère*) ; *pouvoir* et *terminer* sont des infinitifs." },
    { q: "« Je me demande si elle a compris. » Le mot *si* introduit :", choices: ["une subordonnée de condition", "une subordonnée de conséquence", "une subordonnée relative", "une interrogative indirecte"], answer: 3, explain: "Après *se demander*, *si* introduit une interrogative indirecte (question directe : « A-t-elle compris ? »)." },
    { q: "« Comme il neigeait, la route fut fermée. » *Comme* exprime ici :", choices: ["la comparaison", "la cause", "le but", "la condition"], answer: 1, explain: "On peut remplacer par *puisque* ou *parce que* : la neige explique la fermeture." },
    { q: "Quel mode trouve-t-on après *pour que* ?", choices: ["le subjonctif", "l'indicatif", "le conditionnel", "l'infinitif"], answer: 0, explain: "Le but est visé, pas encore réalisé : *pour que* est suivi du subjonctif (*pour qu'il vienne*)." }
  ],
  exercises: [
    {
      title: "Compter et relier les propositions",
      level: 1,
      statement: `Pour chaque phrase, indique le nombre de propositions et précise comment elles sont reliées (juxtaposition, coordination ou subordination).

1. Le train entra en gare, les voyageurs se pressèrent sur le quai.
2. Elle voulait répondre, mais sa voix tremblait.
3. Nous partirons dès que tu seras prêt.
4. Il aime lire des romans policiers le soir.
5. Le chat dort, le chien veille et la maison est calme.`,
      solution: `1. Deux propositions (*entra*, *se pressèrent*), **juxtaposées** (virgule).
2. Deux propositions (*voulait*, *tremblait*), **coordonnées** par *mais*.
3. Deux propositions (*partirons*, *seras*) : une principale et une **subordonnée** introduite par *dès que*.
4. Une seule proposition (*aime*) : phrase simple. *Lire* est un infinitif.
5. Trois propositions (*dort*, *veille*, *est*) : les deux premières sont **juxtaposées**, la troisième est **coordonnée** par *et*.`
    },
    {
      title: "Identifier les subordonnées",
      level: 2,
      statement: `Relève la proposition subordonnée de chaque phrase, puis donne sa nature précise et sa fonction.

1. Je connais la personne qui a écrit cette lettre.
2. Il affirme que personne ne l'a prévenu.
3. Puisque tu insistes, je t'accompagnerai.
4. Dis-moi où tu as rangé les clés.
5. Elle parle doucement afin que le bébé ne se réveille pas.
6. Il était si ému qu'il ne put prononcer un mot.`,
      solution: `1. *qui a écrit cette lettre* : subordonnée **relative**, complément de l'antécédent *personne*.
2. *que personne ne l'a prévenu* : subordonnée **conjonctive complétive**, COD du verbe *affirme*.
3. *Puisque tu insistes* : subordonnée **circonstancielle de cause**, complément circonstanciel de cause du verbe *accompagnerai*.
4. *où tu as rangé les clés* : subordonnée **interrogative indirecte**, COD du verbe *dis*.
5. *afin que le bébé ne se réveille pas* : subordonnée **circonstancielle de but** (verbe au subjonctif), complément circonstanciel de but du verbe *parle*.
6. *qu'il ne put prononcer un mot* : subordonnée **circonstancielle de conséquence** (annoncée par *si*), complément circonstanciel de conséquence.`
    },
    {
      title: "Type brevet : analyser et transformer une phrase complexe",
      level: 2,
      brevet: true,
      points: 6,
      statement: `*Texte rédigé pour l'exercice.*

« Lorsque le rideau se leva, Camille comprit qu'elle avait oublié la première phrase du texte qu'elle répétait depuis des semaines. »

1. Relève les verbes conjugués de cette phrase. Combien compte-t-elle de propositions ? *(1 point)*
2. Délimite la proposition principale. *(1 point)*
3. Donne la nature et la fonction de chacune des trois propositions subordonnées. *(3 points)*
4. Réécris le début de la phrase en remplaçant la première subordonnée par un groupe nominal de même fonction. *(1 point)*`,
      hints: ["Attention aux deux *que* : l'un a un antécédent, l'autre non."],
      solution: `**1.** Verbes conjugués : *se leva*, *comprit*, *avait oublié*, *répétait*. La phrase compte donc **quatre propositions**.

**2.** Proposition principale : « Camille comprit ».

**3.**
- « Lorsque le rideau se leva » : subordonnée **circonstancielle de temps**, introduite par la conjonction *lorsque* ; complément circonstanciel de temps du verbe *comprit*.
- « qu'elle avait oublié la première phrase du texte » : subordonnée **conjonctive complétive**, introduite par la conjonction *que* ; COD du verbe *comprit*.
- « qu'elle répétait depuis des semaines » : subordonnée **relative**, introduite par le pronom relatif *que* ; complément de l'antécédent *texte*.

**4.** « **Au lever du rideau**, Camille comprit… » (groupe nominal prépositionnel, complément circonstanciel de temps).`
    },
    {
      title: "Objectif mention : exprimer une même relation logique de trois façons",
      level: 3,
      statement: `Voici deux faits : *La tempête a redoublé. Le bateau est resté au port.*

1. Relie ces deux faits en une seule phrase de trois manières différentes : par juxtaposition, par coordination, par subordination, en exprimant chaque fois une relation de **cause**.
2. Réécris la phrase subordonnée de façon à exprimer cette fois la **conséquence**.
3. On modifie le second fait : *Le bateau a quitté le port.* Relie les deux faits par une subordonnée de **concession**. Quel mode as-tu employé ?
4. Explique en quelques lignes ce que la subordination apporte par rapport à la juxtaposition.`,
      solution: `**1.**
- Juxtaposition : « Le bateau est resté au port : la tempête avait redoublé. »
- Coordination : « Le bateau est resté au port, **car** la tempête avait redoublé. »
- Subordination : « Le bateau est resté au port **parce que** la tempête avait redoublé. » (ou : « **Comme** la tempête avait redoublé, le bateau est resté au port. »)

**2.** « La tempête a redoublé, **si bien que** le bateau est resté au port. » On peut aussi écrire : « La tempête a redoublé **avec une telle violence que** le bateau est resté au port. » La subordonnée exprime désormais le résultat, et non plus la raison.

**3.** « **Bien que** la tempête **ait redoublé**, le bateau a quitté le port. » Après *bien que*, le verbe est au **subjonctif** (ici au subjonctif passé).

**4.** Dans la juxtaposition, le lien logique reste **implicite** : c'est au lecteur de comprendre que le second fait explique le premier. La subordination rend ce lien **explicite** grâce à la conjonction (*parce que*, *si bien que*, *bien que*) et elle **hiérarchise** les informations : la principale porte le fait essentiel, la subordonnée la circonstance. La juxtaposition produit un effet de rapidité ou de sécheresse ; la subordination convient mieux à un raisonnement ou à une explication précise.`
    }
  ]
});
