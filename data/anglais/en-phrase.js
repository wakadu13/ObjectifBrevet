OB.add({
  id: "en-phrase",
  subject: "anglais",
  theme: "Grammaire",
  title: "Construire la phrase : questions, négation, comparatifs, quantifieurs, relatives, passif",
  order: 4,
  weight: 2,
  summary: `
## L'essentiel

Une phrase anglaise suit un ordre strict : **sujet + verbe + complément**. Pour interroger ou nier, tout passe par un **auxiliaire** (*be, do, have* ou un modal). Ce chapitre rassemble les outils qui permettent de construire des phrases variées et correctes.

## Questions et négation

> Ordre de la question : **(mot interrogatif) + auxiliaire + sujet + verbe**.
> *Where **do you** live? / What **is she** doing? / When **did they** arrive? / **Can you** help me?*

| Mot interrogatif | Sens | Mot interrogatif | Sens |
|---|---|---|---|
| *What* | quoi, quel | *How* | comment |
| *Who* | qui | *How much* + indénombrable | combien |
| *Where* | où | *How many* + pluriel | combien |
| *When* | quand | *How often* | à quelle fréquence |
| *Why* | pourquoi | *How long* | combien de temps |
| *Which* | lequel (choix limité) | *How old* | quel âge |
| *Whose* | à qui | *What time* | à quelle heure |

- Quand *who* ou *what* est **sujet**, pas de *do* : *Who **lives** here?* (Qui habite ici ?)
- Négation : auxiliaire + **not** (*isn't, don't, didn't, can't, won't*). Une seule négation par phrase : *I **don't** know **anything*** ou *I know **nothing***.
- **Question tag** (« n'est-ce pas ? ») : on reprend l'auxiliaire en inversant la polarité. *You are French, **aren't you**? / She doesn't smoke, **does she**? / He plays well, **doesn't he**?*

## Comparatif et superlatif

| Adjectif | Comparatif de supériorité | Superlatif |
|---|---|---|
| court (1 syllabe, ou 2 en -y) : *tall, happy* | *tall**er** than, happ**ier** than* | *the tall**est**, the happ**iest*** |
| long (2 syllabes et plus) : *expensive* | ***more** expensive than* | ***the most** expensive* |
| irréguliers | *good → **better**, bad → **worse**, far → **further*** | *the **best**, the **worst**, the **furthest*** |

- Égalité : ***as** tall **as*** ; infériorité : ***less** expensive **than***, *not as tall as*.
- Orthographe : *big → bigger, hot → hotter* (consonne doublée).

## Les quantifieurs

- **some** dans les phrases affirmatives et les offres (*I have some friends. Would you like some tea?*) ; **any** dans les phrases négatives et interrogatives (*I haven't got any money. Are there any shops?*).
- **much** + indénombrable (*much time, much water*), **many** + dénombrable pluriel (*many books*) : surtout dans les questions et les négations.
- **a lot of** (ou *lots of*) convient partout dans les phrases affirmatives : *a lot of people, a lot of work*.
- **a few** + dénombrable (quelques), **a little** + indénombrable (un peu de).

Attention aux indénombrables anglais : *information, advice, luggage, furniture, homework, news* ne prennent **pas** de -s.

## Les relatives

- **who** : antécédent humain. *The girl **who** lives next door is Irish.*
- **which** : chose ou animal. *The book **which** is on the table is mine.*
- **that** peut remplacer les deux. Quand le relatif est complément, on peut l'omettre : *The film (that) I saw was great.*
- **whose** = dont (possession) : *The boy **whose** father is a pilot.*

## Le génitif

Possesseur + **'s** + chose possédée, sans article : *Tom**'s** bike* (le vélo de Tom), *my parents**'** car* (pluriel en -s : apostrophe seule), *the children**'s** room*.

## La voix passive

> **BE** (conjugué au temps voulu) + **participe passé** (+ *by* + agent).
> *This castle **was built** in 1750. / English **is spoken** all over the world. / The winner **will be chosen** tomorrow.*

On l'emploie quand l'auteur de l'action est inconnu ou sans importance. Il traduit souvent le « on » français : *On m'a dit que...* → *I **was told** that...*

## Pièges classiques

- Écrire « Where you live? » : il manque l'auxiliaire (*Where **do** you live?*).
- Écrire « more big », « the most tall » : adjectif court, donc *bigger, the tallest*.
- Écrire « the car of my father » : pour une personne, préférer le génitif (*my father's car*).
- Écrire « informations », « advices » : indénombrables.
`,
  cards: [
    { q: "Quel est l'ordre des mots dans une question anglaise ?", a: "(Mot interrogatif) + **auxiliaire + sujet + verbe** : *Where do you live?*" },
    { q: "Différence entre *How much* et *How many* ?", a: "*How much* + indénombrable (*How much money?*) ; *How many* + dénombrable pluriel (*How many pupils?*)." },
    { q: "Traduis : *How often...?* / *How long...?* / *Whose...?*", a: "À quelle fréquence ? / Combien de temps ? / À qui ?" },
    { q: "Comment forme-t-on le comparatif d'un adjectif court ? d'un adjectif long ?", a: "Court : adjectif + **-er than** (*taller than*). Long : **more** + adjectif + **than** (*more interesting than*)." },
    { q: "Comment forme-t-on le superlatif ?", a: "Court : **the** + adjectif + **-est** (*the tallest*). Long : **the most** + adjectif (*the most beautiful*)." },
    { q: "Comparatif et superlatif de *good* et de *bad* ?", a: "*good → better → the best* ; *bad → worse → the worst*." },
    { q: "Comment exprime-t-on l'égalité (« aussi... que ») ?", a: "**as** + adjectif + **as** : *She is as tall as her brother.*" },
    { q: "Quand emploie-t-on *some* et *any* ?", a: "*some* : phrases affirmatives et offres. *any* : phrases négatives et interrogatives." },
    { q: "Quand emploie-t-on *who* et *which* dans une relative ?", a: "*who* pour une personne, *which* pour une chose ou un animal (*that* convient pour les deux)." },
    { q: "Comment forme-t-on le génitif ?", a: "Possesseur + **'s** + chose possédée : *Emma's phone*. Pluriel en -s : apostrophe seule (*my friends' house*)." },
    { q: "Comment forme-t-on la voix passive ?", a: "**BE** conjugué + **participe passé** (+ *by*...) : *The letter was written by Tom.*" },
    { q: "Comment former un question tag ?", a: "Auxiliaire de la phrase + polarité inversée + pronom : *It's cold, isn't it? You don't know, do you?*" },
    { q: "Cite quatre noms indénombrables qui ne prennent jamais de -s.", a: "*information, advice, homework, luggage* (aussi : *furniture, news*)." },
    { q: "Traduis : « Qui habite ici ? »", a: "*Who lives here?* (*who* est sujet : pas de *do*)" }
  ],
  qcm: [
    { q: "Quelle question est correcte ?", choices: ["Where you went yesterday?", "Where did you went yesterday?", "Where did you go yesterday?", "Where went you yesterday?"], answer: 2, explain: "Mot interrogatif + *did* + sujet + base verbale." },
    { q: "___ brothers and sisters have you got?", choices: ["How many", "How much", "How often", "How long"], answer: 0, explain: "*brothers and sisters* est un pluriel dénombrable : *How many*." },
    { q: "This exercise is ___ the last one.", choices: ["more easy than", "easier that", "more easier than", "easier than"], answer: 3, explain: "*easy* (2 syllabes en -y) est un adjectif court : *easier than*." },
    { q: "It's ___ film I have ever seen.", choices: ["the baddest", "the worst", "the worse", "the most bad"], answer: 1, explain: "Superlatif irrégulier de *bad* : *the worst*." },
    { q: "There isn't ___ milk in the fridge.", choices: ["some", "many", "any", "a few"], answer: 2, explain: "Phrase négative : *any*. *milk* est indénombrable, donc ni *many* ni *a few*." },
    { q: "The woman ___ works in this shop is my aunt.", choices: ["which", "who", "whose", "what"], answer: 1, explain: "Antécédent humain et relatif sujet : *who*." },
    { q: "« Le vélo de mon frère » se dit :", choices: ["my brother's bike", "the bike of my brother's", "my brother bike", "my brothers bike"], answer: 0, explain: "Génitif : possesseur + 's + objet, sans article devant l'objet." },
    { q: "The Eiffel Tower ___ in 1889.", choices: ["completed", "has completed", "was completing", "was completed"], answer: 3, explain: "La tour subit l'action : voix passive au prétérit, *was* + participe passé." },
    { q: "You like pizza, ___?", choices: ["do you", "aren't you", "don't you", "isn't it"], answer: 2, explain: "Phrase affirmative au present simple : tag négatif avec *do* (*don't you?*)." },
    { q: "Quelle phrase est correcte ?", choices: ["I need some informations.", "I need some information.", "I need an information.", "I need many information."], answer: 1, explain: "*information* est indénombrable : pas de -s, pas de *an*, pas de *many*." }
  ],
  exercises: [
    {
      title: "Poser la question qui correspond à la réponse",
      level: 1,
      statement: `Écris la question qui porte sur les mots en gras.

1. She lives **in Dublin**.
2. They arrived **at midnight**.
3. I go swimming **twice a week**.
4. He is crying **because he lost his dog**.
5. This is **Jack's** bag.
6. There are **twenty-eight** pupils in my class.`,
      hints: ["Repère le temps de la phrase pour choisir l'auxiliaire : does, did, do, is, are."],
      solution: `1. **Where does** she live?
2. **When** (ou **What time**) **did** they arrive?
3. **How often do** you go swimming?
4. **Why is** he crying?
5. **Whose** bag **is** this?
6. **How many** pupils **are there** in your class?`
    },
    {
      title: "Comparer trois villes",
      level: 2,
      statement: `Voici des données approximatives rédigées pour l'exercice.

| | Greenport | Oldbridge | Lakeside |
|---|---|---|---|
| Population | 50 000 | 200 000 | 12 000 |
| Average temperature in July | 24 °C | 19 °C | 21 °C |
| Price of a cinema ticket | 9 pounds | 12 pounds | 9 pounds |

Écris six phrases en anglais : deux comparatifs de supériorité, un comparatif d'égalité, un comparatif d'infériorité et deux superlatifs. Utilise *big, small, hot, cold, expensive, cheap*.`,
      solution: `Exemples de phrases correctes :

1. Oldbridge is **bigger than** Greenport. (supériorité)
2. Greenport is **hotter than** Lakeside in July. (supériorité)
3. A cinema ticket in Greenport is **as expensive as** in Lakeside. (égalité : 9 pounds dans les deux villes)
4. Greenport is **less expensive than** Oldbridge. (infériorité ; on peut aussi dire *cheaper than*)
5. Lakeside is **the smallest** town. (superlatif)
6. Oldbridge is **the coldest** and **the most expensive** of the three. (superlatifs)

Points de vigilance : consonne doublée dans *bigger* et *hotter* ; *more* et *the most* avec l'adjectif long *expensive*.`
    },
    {
      title: "Compréhension de l'écrit et transformation : School news",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> **A new library for Hillside School**
>
> Last Friday, the new school library was opened by the head teacher, Mrs Grant. The old library was too small and it didn't have any computers. The new one is much bigger and brighter. More than 5,000 books were moved by the pupils themselves during the holidays!
>
> The library is open every day, and it is used by about 200 pupils a week. Leo, who is in Year 9, says it is the quietest place in the school. His friend Priya, whose favourite books are detective stories, thinks the comic section is not as big as it should be. A reading club will be created next month.

**A. Answer in English with full sentences.**

1. Who opened the new library, and when?
2. Give two problems of the old library.
3. How many pupils use the library?
4. What does Priya think of the comic section?

**B. Langue.**

1. Relève deux comparatifs et un superlatif.
2. Relève trois formes passives à trois temps différents.
3. Mets à la voix active : *More than 5,000 books were moved by the pupils.*
4. Mets à la voix passive : *The head teacher opened the library.*`,
      solution: `**A.**

1. Mrs Grant, the head teacher, opened the new library last Friday.
2. The old library was too small and it didn't have any computers.
3. About 200 pupils use the library every week.
4. She thinks (that) the comic section is not as big as it should be. (ou : *She thinks it is too small.*)

**B.**

1. Comparatifs : *much bigger and brighter* ; *not as big as* (comparatif d'égalité à la forme négative). Superlatif : *the quietest place*.
2. Prétérit : *was opened* (ou *were moved*) ; présent : *is used* ; futur : *will be created*.
3. *The pupils moved more than 5,000 books.*
4. *The library was opened by the head teacher.*

*Méthode pour passer d'une voix à l'autre :* le complément d'objet devient sujet, BE prend le temps du verbe de départ, le verbe se met au participe passé, l'ancien sujet est introduit par *by*.`
    },
    {
      title: "Objectif mention : enrichir un texte trop simple",
      level: 3,
      statement: `Voici un texte d'élève correct mais très pauvre.

> I have a friend. His name is Sam. He lives in Bristol. Bristol is a city. It is in England. Sam has a sister. Her name is Lily. Lily is 17. Sam is 14. Sam plays football. People invented football in England.

Réécris-le en 60 à 80 mots pour atteindre un niveau B1. Tu dois utiliser au moins : deux relatives (*who, which, whose*), un génitif, un comparatif ou un superlatif, une voix passive et un question tag à la fin.

Explique ensuite en français deux de tes choix.`,
      hints: ["Fusionne les phrases deux par deux grâce aux relatives.", "« People invented football » : qui a fait l'action n'a pas d'importance, c'est un bon candidat pour le passif."],
      solution: `**Proposition de corrigé (66 mots)**

I have a friend whose name is Sam. He lives in Bristol, which is a city in England. Sam's sister, Lily, is seventeen, so she is three years older than him. Sam, who is fourteen, plays football every weekend. He is the best player in his team! Football was invented in England, and it is played all over the world. It's a great sport, isn't it?

**Explication de deux choix.**

- *whose name is Sam* : la relative avec *whose* fusionne deux phrases (« j'ai un ami » et « son nom est Sam ») et évite la répétition.
- *Football was invented in England* : la voix passive met en avant le football, sujet du texte, alors que l'auteur de l'action (*people*) n'apporte aucune information.

On pouvait aussi justifier *three years older than him* (comparatif avec mesure de l'écart) ou *Sam's sister* (génitif, plus naturel que « the sister of Sam »).`
    }
  ]
});
