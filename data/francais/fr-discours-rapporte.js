OB.add({
  id: "fr-discours-rapporte",
  subject: "francais",
  theme: "Grammaire",
  title: "Les paroles rapportées",
  order: 5,
  weight: 2,
  summary: `
## L'essentiel

Dans un récit, le narrateur peut rapporter les paroles ou les pensées d'un personnage de trois façons : au **discours direct**, au **discours indirect** ou au **discours indirect libre**. Savoir les reconnaître et passer de l'un à l'autre est un classique des questions de grammaire et de la réécriture.

## Le discours direct

Les paroles sont citées **telles qu'elles ont été prononcées**.

- Marques : deux-points, guillemets, tirets à chaque changement d'interlocuteur.
- Un **verbe de parole** (*dire, répondre, s'écrier, murmurer*) les introduit ; il peut être placé dans une **proposition incise**, avec sujet inversé : *« J'arrive », répondit-il.*
- On y trouve les marques de l'oral : 1re et 2e personnes, présent, ponctuation expressive, apostrophes, interjections.

Effet : vivacité, impression de réel, caractérisation du personnage par sa façon de parler.

## Le discours indirect

Les paroles sont **intégrées au récit** dans une proposition subordonnée, après un verbe de parole.

- Plus de guillemets ni de ponctuation expressive.
- Subordonnant : **que** (déclaration), **si** (question totale), mot interrogatif ou **ce que / ce qui** (question partielle), **de + infinitif** (ordre).

| Discours direct | Discours indirect |
|---|---|
| *Il dit : « Je suis prêt. »* | *Il dit qu'il est prêt.* |
| *Il demanda : « Viens-tu ? »* | *Il demanda si je venais.* |
| *Il demanda : « Que fais-tu ? »* | *Il demanda ce que je faisais.* |
| *Il ordonna : « Sortez ! »* | *Il ordonna de sortir.* |

## Les transformations (du direct à l'indirect)

**1. Les personnes** : pronoms et déterminants s'adaptent à celui qui rapporte (*je* → *il / elle*, *mon* → *son*).

**2. Les temps**, si le verbe introducteur est **au passé** :

> Présent → **imparfait**. Passé composé → **plus-que-parfait**. Futur → **conditionnel présent** (futur dans le passé). L'imparfait reste à l'imparfait.

Si le verbe introducteur est au présent ou au futur, les temps ne changent pas.

**3. Les indicateurs de temps et de lieu** :

| Direct | Indirect (récit au passé) |
|---|---|
| aujourd'hui | ce jour-là |
| hier | la veille |
| demain | le lendemain |
| maintenant | alors, à ce moment-là |
| ici | là |
| la semaine prochaine | la semaine suivante |
| il y a trois jours | trois jours plus tôt |

Exemple complet : *Elle annonça : « Je partirai demain avec mon frère. »* → *Elle annonça qu'elle partirait le lendemain avec son frère.*

## Le discours indirect libre

Il mêle les deux précédents : les paroles ou pensées sont glissées **dans le récit**, sans guillemets, **sans verbe introducteur ni subordonnant**, mais avec les personnes et les temps du discours indirect (3e personne, imparfait, conditionnel). Il conserve en revanche l'**expressivité** du direct (exclamations, questions, interjections).

*Il regarda sa montre. Quoi ! déjà minuit ! Jamais il n'arriverait à temps.*

Effet : le lecteur entre dans les pensées du personnage sans que le récit s'interrompe ; la voix du narrateur et celle du personnage se confondent.

## Le discours narrativisé

Le narrateur résume les paroles sans les rapporter : *Il raconta longuement son voyage.*

## Pièges classiques

- Garder l'inversion du sujet ou le point d'interrogation dans l'interrogative indirecte : on écrit *Il demanda où elle allait.* (et non *où allait-elle ?*).
- Écrire *qu'est-ce que* au discours indirect : *Qu'est-ce que tu veux ?* → *Il demanda **ce que** je voulais.*
- Oublier un changement de personne dans les déterminants possessifs.
- Oublier les indicateurs de temps : *demain* devient *le lendemain*.
- Confondre futur et conditionnel : *-rai / -ras / -ra* (futur) devient *-rais / -rais / -rait*.
`,
  cards: [
    { q: "Quelles sont les trois principales façons de rapporter des paroles ?", a: "Le discours direct, le discours indirect et le discours indirect libre." },
    { q: "Quelles sont les marques du discours direct ?", a: "Deux-points, guillemets, tirets, verbe de parole (souvent en incise), 1re et 2e personnes, ponctuation expressive." },
    { q: "Qu'est-ce qu'une proposition incise ?", a: "Une courte proposition insérée dans les paroles ou placée après elles, avec sujet inversé : *dit-il, répondit-elle*." },
    { q: "Comment reconnaître le discours indirect ?", a: "Les paroles sont dans une subordonnée (introduite par *que, si, ce que*…) après un verbe de parole, sans guillemets." },
    { q: "Verbe introducteur au passé : que devient le présent au discours indirect ?", a: "Il devient un **imparfait** : *« Je suis là »* → *Il dit qu'il était là.*" },
    { q: "Verbe introducteur au passé : que devient le passé composé ?", a: "Il devient un **plus-que-parfait** : *« J'ai fini »* → *Il dit qu'il avait fini.*" },
    { q: "Verbe introducteur au passé : que devient le futur ?", a: "Il devient un **conditionnel présent** (futur dans le passé) : *« Je viendrai »* → *Il dit qu'il viendrait.*" },
    { q: "Que deviennent *hier, aujourd'hui, demain* dans un récit au passé ?", a: "*La veille, ce jour-là, le lendemain*." },
    { q: "Comment rapporte-t-on une question totale au discours indirect ?", a: "Avec **si**, sans inversion ni point d'interrogation : *Il demanda si elle venait.*" },
    { q: "Que deviennent *que* et *qu'est-ce que* au discours indirect ?", a: "**Ce que** : *« Que veux-tu ? »* → *Il demanda ce que je voulais.*" },
    { q: "Comment rapporte-t-on un ordre au discours indirect ?", a: "Avec **de + infinitif** (ou *que* + subjonctif) : *« Tais-toi ! »* → *Il lui ordonna de se taire.*" },
    { q: "Comment reconnaître le discours indirect libre ?", a: "Pas de guillemets, pas de verbe introducteur ni de *que* ; 3e personne et imparfait, mais ponctuation expressive conservée." },
    { q: "Quel est l'effet du discours indirect libre ?", a: "Il fait entendre les pensées du personnage sans interrompre le récit : voix du narrateur et du personnage se mêlent." },
    { q: "Qu'est-ce que le discours narrativisé ?", a: "Le narrateur résume les paroles sans les rapporter : *Ils discutèrent du projet toute la soirée.*" }
  ],
  qcm: [
    { q: "« Il m'a promis qu'il reviendrait. » Les paroles sont rapportées au discours :", choices: ["direct", "indirect", "indirect libre", "narrativisé"], answer: 1, explain: "Les paroles sont dans une subordonnée introduite par *que*, après le verbe de parole *a promis*." },
    { q: "Transposition correcte de : Elle déclara : « Je suis fatiguée. »", choices: ["Elle déclara qu'elle était fatiguée.", "Elle déclara qu'elle est fatiguée.", "Elle déclara que je suis fatiguée.", "Elle déclara qu'elle serait fatiguée."], answer: 0, explain: "Verbe introducteur au passé : le présent devient un imparfait, et *je* devient *elle*." },
    { q: "Transposition correcte de : Il annonça : « Nous partirons demain. »", choices: ["Il annonça qu'ils partiront demain.", "Il annonça qu'ils partaient le lendemain.", "Il annonça qu'ils partiraient demain.", "Il annonça qu'ils partiraient le lendemain."], answer: 3, explain: "Le futur devient un conditionnel présent et *demain* devient *le lendemain*." },
    { q: "Transposition correcte de : Elle demanda : « Qu'est-ce que tu lis ? »", choices: ["Elle demanda qu'est-ce que je lisais.", "Elle demanda que lisais-je.", "Elle demanda ce que je lisais.", "Elle demanda si je lisais."], answer: 2, explain: "*Qu'est-ce que* devient *ce que* dans l'interrogative indirecte, sans inversion ni point d'interrogation." },
    { q: "« Elle hésitait. Fallait-il vraiment tout avouer ? Non, on ne la croirait jamais ! » Les deux dernières phrases sont au discours :", choices: ["direct", "indirect", "indirect libre", "narrativisé"], answer: 2, explain: "Pas de guillemets ni de verbe introducteur, 3e personne, imparfait et conditionnel, mais ponctuation expressive : discours indirect libre." },
    { q: "Dans « — Tais-toi, murmura-t-elle », *murmura-t-elle* est :", choices: ["une proposition subordonnée", "une proposition incise", "une interrogative indirecte", "une proposition relative"], answer: 1, explain: "Proposition insérée après les paroles, avec verbe de parole et sujet inversé." },
    { q: "Transposition correcte de : Il affirma : « J'ai rencontré ton frère hier. »", choices: ["Il affirma qu'il avait rencontré mon frère la veille.", "Il affirma qu'il a rencontré mon frère hier.", "Il affirma qu'il rencontrait mon frère la veille.", "Il affirma qu'il avait rencontré ton frère hier."], answer: 0, explain: "Passé composé → plus-que-parfait ; *ton* → *mon* (celui qui rapporte est l'interlocuteur) ; *hier* → *la veille*." },
    { q: "Transposition correcte de : Le guide ordonna : « Restez groupés ! »", choices: ["Le guide ordonna qu'ils restaient groupés.", "Le guide ordonna si nous restions groupés.", "Le guide ordonna : restez groupés.", "Le guide ordonna de rester groupés."], answer: 3, explain: "L'impératif se transpose par *de* + infinitif." },
    { q: "Dans quel cas les temps ne changent-ils pas au discours indirect ?", choices: ["quand le verbe introducteur est au passé simple", "quand le verbe introducteur est au présent", "quand les paroles sont une question", "quand le verbe introducteur est à l'imparfait"], answer: 1, explain: "Avec un verbe introducteur au présent ou au futur, on garde les temps : *Il dit qu'il est prêt.*" },
    { q: "Quel effet produit surtout le discours direct dans un récit ?", choices: ["il rend la scène plus vivante", "il résume les paroles", "il accélère le récit", "il efface le personnage"], answer: 0, explain: "Le lecteur entend les paroles exactes du personnage, comme s'il assistait à la scène." }
  ],
  exercises: [
    {
      title: "Du discours direct au discours indirect",
      level: 1,
      statement: `Transpose ces phrases au discours indirect.

1. Lucas dit : « Je ne comprends pas cette consigne. »
2. Sa mère lui demanda : « As-tu rangé ta chambre ? »
3. Le professeur annonça : « Vous rendrez votre devoir lundi. »
4. Elle me demanda : « Où vas-tu ? »
5. L'arbitre cria aux joueurs : « Reculez ! »`,
      hints: ["Regarde d'abord le temps du verbe introducteur : présent ou passé ?"],
      solution: `1. Lucas dit **qu'il ne comprend pas** cette consigne. (verbe introducteur au présent : le temps ne change pas ; si l'on lit *dit* comme un passé simple, on écrit *qu'il ne comprenait pas*.)
2. Sa mère lui demanda **s'il avait rangé sa chambre**.
3. Le professeur annonça **qu'ils rendraient leur devoir** lundi. (ou : *que nous rendrions notre devoir*, si le narrateur fait partie de la classe)
4. Elle me demanda **où j'allais**.
5. L'arbitre cria aux joueurs **de reculer**.`
    },
    {
      title: "Du discours indirect au discours direct",
      level: 2,
      statement: `Transpose ces phrases au discours direct, en soignant la ponctuation.

1. Le médecin assura à Paul qu'il serait guéri la semaine suivante.
2. Julie demanda à son frère ce qu'il avait fait la veille.
3. Le gardien nous répondit que le parc fermait à ce moment-là et qu'il fallait revenir le lendemain.
4. Elle se demandait si elle avait bien fermé la porte.`,
      solution: `1. Le médecin assura à Paul : « Vous serez guéri la semaine prochaine. » (*Tu seras guéri* est également correct.)
2. Julie demanda à son frère : « Qu'as-tu fait hier ? » (ou : « Qu'est-ce que tu as fait hier ? »)
3. Le gardien nous répondit : « Le parc ferme maintenant, il faut revenir demain. »
4. Elle se demandait : « Ai-je bien fermé la porte ? » (ou : « Est-ce que j'ai bien fermé la porte ? »)

À retenir : le conditionnel redevient un futur, l'imparfait un présent, le plus-que-parfait un passé composé ; *la semaine suivante, la veille, à ce moment-là, le lendemain* redeviennent *la semaine prochaine, hier, maintenant, demain*.`
    },
    {
      title: "Type brevet : repérer et transposer des paroles rapportées",
      level: 2,
      brevet: true,
      points: 7,
      statement: `*Texte rédigé pour l'exercice.*

« Le vieux pêcheur regarda le ciel et déclara que la tempête arriverait avant la nuit. Thomas haussa les épaules.
— Je sortirai quand même, dit-il. J'ai promis à mon père de rapporter du poisson aujourd'hui.
Le vieil homme se tut. À quoi bon insister ? Ce garçon n'écouterait personne, il était aussi têtu que son grand-père ! »

1. Relève dans le texte un passage au discours indirect et un passage au discours direct. Justifie chaque réponse par deux indices. *(3 points)*
2. À quel type de discours rapporté appartiennent les deux dernières phrases ? Justifie et précise à qui il faut attribuer ces pensées. *(2 points)*
3. Réécris les paroles de Thomas au discours indirect, en commençant par : « Thomas répondit que… » *(2 points)*`,
      solution: `**1.**
- **Discours indirect** : « (il) déclara que la tempête arriverait avant la nuit ». Indices : les paroles sont dans une subordonnée introduite par *que*, après le verbe de parole *déclara* ; le verbe est au conditionnel (futur dans le passé) ; il n'y a pas de guillemets.
- **Discours direct** : « — Je sortirai quand même, dit-il. J'ai promis à mon père de rapporter du poisson aujourd'hui. » Indices : tiret de dialogue, proposition incise *dit-il*, 1re personne (*je, mon*), futur et passé composé, indicateur *aujourd'hui*.

**2.** Il s'agit du **discours indirect libre**. Il n'y a ni guillemets ni verbe introducteur ni subordonnant ; les verbes sont à la 3e personne, à l'imparfait et au conditionnel (*n'écouterait, était*), comme au discours indirect ; mais la ponctuation expressive (question, exclamation) est conservée, comme au discours direct. Ces pensées sont celles du **vieux pêcheur**, qui renonce à convaincre Thomas.

**3.** « Thomas répondit qu'**il sortirait** quand même et qu'**il avait promis** à **son** père de rapporter du poisson **ce jour-là**. »

(Futur → conditionnel ; passé composé → plus-que-parfait ; *je* → *il* ; *mon* → *son* ; *aujourd'hui* → *ce jour-là*.)`
    },
    {
      title: "Objectif mention : écrire au discours indirect libre et commenter l'effet",
      level: 3,
      statement: `Voici un court passage au discours direct, rédigé pour l'exercice :

« Inès regarda le sujet et pensa : "Je ne sais rien ! Pourquoi n'ai-je pas révisé ce chapitre hier ? Mes parents seront furieux." »

1. Réécris ce passage au discours indirect.
2. Réécris-le au discours indirect libre.
3. Compare les trois versions : quel effet chacune produit-elle sur le lecteur ? Laquelle choisirais-tu pour faire partager l'angoisse du personnage ? Réponds en un paragraphe argumenté.`,
      hints: ["Au discours indirect libre, garde les points d'exclamation et d'interrogation, mais passe à la 3e personne et aux temps du passé."],
      solution: `**1. Discours indirect** : « Inès regarda le sujet et pensa qu'elle ne savait rien. Elle se demanda pourquoi elle n'avait pas révisé ce chapitre la veille et se dit que ses parents seraient furieux. »

**2. Discours indirect libre** : « Inès regarda le sujet. Elle ne savait rien ! Pourquoi n'avait-elle pas révisé ce chapitre la veille ? Ses parents seraient furieux. »

**3.** Le **discours direct** fait entendre la voix même d'Inès : le lecteur lit ses mots exacts, ce qui donne de la vivacité, mais le verbe *pensa* et les guillemets marquent une frontière nette entre le récit et la pensée. Le **discours indirect** fond les pensées dans le récit ; il oblige cependant à ajouter des verbes introducteurs (*pensa que, se demanda pourquoi, se dit que*) qui alourdissent la phrase, et il fait disparaître l'exclamation et l'interrogation : l'émotion est expliquée plutôt que ressentie, et le narrateur garde ses distances. Le **discours indirect libre** réunit les avantages des deux : le récit n'est pas interrompu, mais la ponctuation expressive est conservée, si bien que le lecteur passe sans s'en apercevoir du regard du narrateur à l'intérieur de la conscience d'Inès. C'est donc cette troisième version que je choisirais pour faire partager son angoisse : le lecteur éprouve la panique en même temps que le personnage, comme si la question « Pourquoi n'avait-elle pas révisé ? » était aussi la sienne.`
    }
  ]
});
