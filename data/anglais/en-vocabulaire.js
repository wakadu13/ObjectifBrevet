OB.add({
  id: "en-vocabulaire",
  subject: "anglais",
  theme: "Lexique et culture",
  title: "Vocabulaire essentiel par thèmes",
  order: 6,
  weight: 2,
  summary: `
## L'essentiel

Sans vocabulaire, pas de compréhension ni d'expression. En fin de 3e, tu dois pouvoir parler de ta vie quotidienne et donner ton avis sur des sujets de société simples. Apprends les mots **par thèmes**, toujours avec un exemple, et révise-les dans les deux sens (français vers anglais et anglais vers français).

## L'école et la famille

| School | Family |
|---|---|
| *a subject* (une matière), *a timetable* (un emploi du temps) | *parents* (les parents : père et mère), *relatives* (la famille au sens large) |
| *a pupil / a student* (un élève), *a teacher* (un professeur) | *a husband* (un mari), *a wife* (une épouse) |
| *a mark* (une note), *a test / an exam* | *a son* (un fils), *a daughter* (une fille) |
| *to pass an exam* (réussir), *to fail* (échouer) | *an uncle, an aunt, a cousin* |
| *homework* (les devoirs), *break* (la récréation) | *a nephew* (un neveu), *a niece* (une nièce) |
| *secondary school* (le collège-lycée), *the head teacher* (le chef d'établissement) | *an only child* (un enfant unique), *twins* (des jumeaux) |

## Loisirs et voyages

- *to play football / the guitar* ; *to go swimming, to go shopping* ; *to hang out with friends* (traîner avec des amis) ; *to be keen on / to be fond of* (être passionné de).
- *a hobby, a team* (une équipe), *a match, a competition, a band* (un groupe de musique).
- *to travel* (voyager), *a journey* (un trajet), *a trip* (un voyage, une excursion), *abroad* (à l'étranger).
- *a flight* (un vol), *luggage* (les bagages), *a ticket, a passport, a map* (une carte, un plan).
- *to book* (réserver), *to stay* (séjourner), *sightseeing* (le tourisme, les visites), *a landscape* (un paysage).

## Environnement, technologies et réseaux sociaux

- *the environment, global warming* (le réchauffement climatique), *climate change, pollution*.
- *to recycle, to waste* (gaspiller), *waste / rubbish* (les déchets), *to save energy* (économiser l'énergie).
- *renewable energy* (énergie renouvelable), *endangered species* (espèces menacées), *to protect, to damage* (abîmer).
- *a smartphone, a screen* (un écran), *a password* (un mot de passe), *to download* (télécharger), *to upload* (mettre en ligne).
- *social media / social networks* (les réseaux sociaux), *to post, to share* (partager), *a follower, to text* (envoyer un SMS).
- *cyberbullying* (le cyberharcèlement), *fake news, privacy* (la vie privée), *addicted to* (accro à).

## Sentiments et opinions

- *happy, glad* (content), *proud* (fier), *excited* (enthousiaste), *relieved* (soulagé).
- *sad, upset* (bouleversé), *angry* (en colère), *worried* (inquiet), *scared / afraid* (effrayé), *bored* (qui s'ennuie), *disappointed* (déçu), *lonely* (seul).
- *I think / I believe that...* ; *in my opinion* ; *I agree / I disagree with...* ; *I enjoy + V-ing* ; *I can't stand + V-ing* (je ne supporte pas) ; *I'd rather + base verbale* (je préférerais).

> **-ed** décrit ce que l'on ressent, **-ing** ce qui provoque le sentiment : *I am **bored*** (je m'ennuie) / *The film is **boring*** (le film est ennuyeux).

## Les faux amis à connaître

| Mot anglais | Vrai sens | Le mot français se dit |
|---|---|---|
| *actually* | en fait | actuellement = *currently, at the moment* |
| *a library* | une bibliothèque | une librairie = *a bookshop* |
| *sensible* | raisonnable | sensible = *sensitive* |
| *to attend* | assister à | attendre = *to wait for* |
| *a journey* | un trajet, un voyage | une journée = *a day* |
| *eventually* | finalement | éventuellement = *possibly* |
| *to rest* | se reposer | rester = *to stay* |
| *a coin* | une pièce de monnaie | un coin = *a corner* |
| *a location* | un lieu | une location = *a rental* |
| *sympathetic* | compatissant | sympathique = *nice, friendly* |
| *a lecture* | une conférence, un cours magistral | la lecture = *reading* |
| *to pretend* | faire semblant | prétendre = *to claim* |

## Pièges classiques

- *parents* ne désigne que le père et la mère ; le reste de la famille, ce sont les *relatives*.
- *to pass an exam* signifie le **réussir** ; passer un examen se dit *to take / to sit an exam*.
- *homework, luggage, information, advice* sont indénombrables : jamais de -s.
- *to play **the** piano* (instrument avec *the*) mais *to play tennis* (sport sans article).
`,
  cards: [
    { q: "une matière scolaire ; un emploi du temps", a: "*a subject* ; *a timetable*" },
    { q: "réussir un examen ; échouer ; passer un examen", a: "*to pass an exam* ; *to fail* ; *to take (to sit) an exam*" },
    { q: "une note ; les devoirs ; la récréation", a: "*a mark* ; *homework* (indénombrable) ; *break*" },
    { q: "un mari ; une épouse ; un fils ; une fille", a: "*a husband* ; *a wife* ; *a son* ; *a daughter*" },
    { q: "un neveu ; une nièce ; un enfant unique", a: "*a nephew* ; *a niece* ; *an only child*" },
    { q: "Différence entre *parents* et *relatives* ?", a: "*parents* = le père et la mère ; *relatives* = les membres de la famille au sens large." },
    { q: "être passionné de ; traîner avec des amis", a: "*to be keen on / to be fond of* ; *to hang out with friends*" },
    { q: "une équipe ; un groupe de musique", a: "*a team* ; *a band*" },
    { q: "à l'étranger ; les bagages ; un vol", a: "*abroad* ; *luggage* (indénombrable) ; *a flight*" },
    { q: "réserver ; séjourner ; un paysage", a: "*to book* ; *to stay* ; *a landscape*" },
    { q: "le réchauffement climatique ; les déchets ; gaspiller", a: "*global warming* ; *waste / rubbish* ; *to waste*" },
    { q: "économiser l'énergie ; énergie renouvelable ; espèces menacées", a: "*to save energy* ; *renewable energy* ; *endangered species*" },
    { q: "un écran ; un mot de passe ; télécharger", a: "*a screen* ; *a password* ; *to download*" },
    { q: "les réseaux sociaux ; partager ; le cyberharcèlement", a: "*social media / social networks* ; *to share* ; *cyberbullying*" },
    { q: "la vie privée ; accro à", a: "*privacy* ; *addicted to*" },
    { q: "fier ; soulagé ; déçu", a: "*proud* ; *relieved* ; *disappointed*" },
    { q: "inquiet ; en colère ; effrayé", a: "*worried* ; *angry* ; *scared / afraid*" },
    { q: "Différence entre *bored* et *boring* ?", a: "*bored* = qui s'ennuie (*I am bored*) ; *boring* = ennuyeux (*The lesson is boring*)." },
    { q: "Je ne supporte pas de... ; Je préférerais...", a: "*I can't stand* + V-ing ; *I'd rather* + base verbale" },
    { q: "Faux ami : *actually*. Et « actuellement » ?", a: "*actually* = en fait ; actuellement = *currently, at the moment*." },
    { q: "Faux ami : *a library*. Et « une librairie » ?", a: "*a library* = une bibliothèque ; une librairie = *a bookshop*." },
    { q: "Faux ami : *sensible*. Et « sensible » ?", a: "*sensible* = raisonnable ; sensible = *sensitive*." },
    { q: "Faux amis : *to attend* ; *to rest*", a: "*to attend* = assister à (attendre = *to wait for*) ; *to rest* = se reposer (rester = *to stay*)." },
    { q: "Faux amis : *eventually* ; *a journey*", a: "*eventually* = finalement (éventuellement = *possibly*) ; *a journey* = un trajet (une journée = *a day*)." }
  ],
  qcm: [
    { q: "« J'ai réussi mon examen » se dit :", choices: ["I passed my exam.", "I took my exam.", "I succeeded my exam.", "I failed my exam."], answer: 0, explain: "*to pass* = réussir. *to take an exam* = passer (se présenter à) un examen." },
    { q: "*She is very sensible* signifie :", choices: ["Elle est très sensible.", "Elle est très sensée, raisonnable.", "Elle est très susceptible.", "Elle est très émotive."], answer: 1, explain: "Faux ami : *sensible* = raisonnable ; sensible = *sensitive*." },
    { q: "My mother's brother is my ___.", choices: ["nephew", "cousin", "uncle", "husband"], answer: 2, explain: "Le frère de ma mère est mon oncle : *uncle*." },
    { q: "This documentary is really ___ . I'm falling asleep!", choices: ["bored", "interested", "exciting", "boring"], answer: 3, explain: "Le documentaire provoque l'ennui : adjectif en *-ing*." },
    { q: "Où achète-t-on un livre ?", choices: ["in a library", "in a bookshop", "in a lecture", "in a location"], answer: 1, explain: "*a bookshop* = une librairie ; *a library* = une bibliothèque (on y emprunte)." },
    { q: "We must stop ___ water.", choices: ["wasting", "saving", "recycling", "sharing"], answer: 0, explain: "*to waste* = gaspiller. Après *stop*, le verbe est en -ing." },
    { q: "Quelle phrase est correcte ?", choices: ["I have a lot of homeworks.", "I play the football.", "I play the guitar.", "I have two luggages."], answer: 2, explain: "Instrument avec *the* ; sport sans article ; *homework* et *luggage* sont indénombrables." },
    { q: "*Actually, I don't like it* signifie :", choices: ["Actuellement, je ne l'aime pas.", "Activement, je ne l'aime pas.", "Avant, je ne l'aimais pas.", "En fait, je ne l'aime pas."], answer: 3, explain: "Faux ami : *actually* = en fait." },
    { q: "She felt ___ when she heard that her dog was safe.", choices: ["disappointed", "relieved", "lonely", "upset"], answer: 1, explain: "*relieved* = soulagée : le chien est sain et sauf." },
    { q: "« Voyager à l'étranger » se dit :", choices: ["to travel at the stranger", "to travel outside", "to travel abroad", "to journey foreign"], answer: 2, explain: "*abroad* = à l'étranger (sans préposition devant)." }
  ],
  exercises: [
    {
      title: "Le bon mot au bon endroit",
      level: 1,
      statement: `Complète chaque phrase avec un mot de la liste : *timetable, abroad, password, proud, waste, twins, flight, share*.

1. Never give your ___ to anybody.
2. Our ___ to New York leaves at 9 am.
3. On Mondays, my ___ is terrible: maths, then physics, then maths again!
4. Emma and Zoe were born on the same day: they are ___.
5. He won the race and his parents are very ___ of him.
6. I would love to study ___, maybe in Australia.
7. Turn off the lights: don't ___ energy.
8. Think before you ___ a photo online.`,
      solution: `1. Never give your **password** to anybody. (mot de passe)
2. Our **flight** to New York leaves at 9 am. (vol)
3. On Mondays, my **timetable** is terrible. (emploi du temps)
4. They are **twins**. (jumelles)
5. His parents are very **proud** of him. (fiers)
6. I would love to study **abroad**. (à l'étranger)
7. Don't **waste** energy. (gaspiller)
8. Think before you **share** a photo online. (partager)`
    },
    {
      title: "Traquer les faux amis",
      level: 2,
      statement: `**A.** Traduis en français.

1. Actually, I have never been to a lecture.
2. He pretended to be asleep.
3. We eventually found a nice location for the picnic.

**B.** Traduis en anglais.

1. Je t'attends devant la librairie.
2. Ma sœur est très sensible.
3. Je reste à la maison aujourd'hui pour me reposer.`,
      hints: ["Méfie-toi des mots qui ressemblent trop au français.", "attendre = to wait for ; rester = to stay."],
      solution: `**A.**

1. En fait, je n'ai jamais assisté à une conférence.
2. Il a fait semblant de dormir.
3. Nous avons finalement trouvé un endroit agréable pour le pique-nique.

**B.**

1. I am waiting for you in front of the bookshop.
2. My sister is very sensitive.
3. I am staying at home today to rest.`
    },
    {
      title: "Compréhension de l'écrit : Teens and screens",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> **A week without social media**
>
> Last month, a class of fourteen-year-olds in Manchester accepted a challenge from their teacher: no social networks for seven days. Most pupils were worried at first. "I thought I would be bored and lonely," says Hannah.
>
> The first two days were hard. Some pupils felt upset because they couldn't share photos or text their friends in the evening. But things changed quickly. Hannah started reading again, and her friend Omar spent more time with his relatives. "We actually talked during dinner," he says.
>
> At the end of the week, the pupils were proud of themselves. Many of them said they slept better. However, nobody wants to delete their accounts. "Social media is useful," Hannah explains, "but I don't want to be addicted to my screen."

**A. Answer in English with full sentences.**

1. What was the challenge?
2. How did the pupils feel at the beginning? Quote two adjectives.
3. Give two positive effects of the experience.
4. Did the pupils decide to stop using social media for ever? Justify.

**B. Vocabulaire.**

1. Trouve dans le texte l'équivalent anglais de : un défi, inquiets, partager, supprimer, utile.
2. Traduis la phrase d'Omar : *We actually talked during dinner.*
3. Relève un adjectif en *-ed* exprimant un sentiment et donne l'adjectif en *-ing* correspondant.`,
      solution: `**A.**

1. The challenge was to stop using social networks (social media) for seven days (a week).
2. They felt worried at first. Hannah thought she would be "bored" and "lonely". (*worried* et *upset* sont aussi acceptés.)
3. Hannah started reading again, Omar spent more time with his family, and many pupils slept better. (deux éléments suffisent)
4. No, they didn't: "nobody wants to delete their accounts". They think social media is useful.

**B.**

1. un défi = *a challenge* ; inquiets = *worried* ; partager = *to share* ; supprimer = *to delete* ; utile = *useful*.
2. « En fait, nous avons discuté pendant le dîner. » (*actually* est un faux ami : il ne signifie pas « actuellement »)
3. *bored* → *boring* (ou *worried* → *worrying*).

*Rédaction attendue :* réponses au prétérit, avec citation entre guillemets quand la consigne demande de justifier.`
    },
    {
      title: "Objectif mention : donner son avis sur un sujet de société",
      level: 3,
      statement: `Sujet : *Should mobile phones be banned at school? Give your opinion.* (90 à 110 mots)

Pour viser le niveau B1 :

- présente deux arguments opposés avant de conclure ;
- utilise au moins huit mots ou expressions du chapitre (technologies, sentiments, opinions) ;
- emploie *I can't stand* ou *I'd rather*.`,
      hints: ["Plan : introduction, on the one hand, on the other hand, conclusion.", "to ban = interdire ; a ban = une interdiction."],
      solution: `**Proposition de corrigé (109 mots)**

In French middle schools, pupils are not allowed to use mobile phones. Is it a good idea?

On the one hand, smartphones can be useful: pupils can look for information quickly. Many teenagers feel worried when they can't text their parents.

On the other hand, screens are a problem. Some pupils are addicted to social media and can't concentrate. Phones can also be used for cyberbullying, and nobody wants photos shared without permission: privacy matters.

In my opinion, the ban is sensible. I can't stand seeing friends looking at a screen during break: I'd rather talk with them. Actually, school is a place where we should hang out together.

**Mots du chapitre réinvestis :** *smartphones, to text, worried, screens, addicted to, social media, cyberbullying, shared, privacy, in my opinion, sensible, I can't stand, break, I'd rather, actually, hang out*.

Le texte présente les deux points de vue (*on the one hand / on the other hand*), puis une conclusion personnelle : c'est la structure attendue pour un texte argumentatif.`
    }
  ]
});
