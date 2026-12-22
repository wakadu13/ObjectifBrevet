OB.add({
  id: "en-passe",
  subject: "anglais",
  theme: "Grammaire",
  title: "Le passé : prétérit simple, prétérit BE + -ING, present perfect",
  order: 2,
  weight: 3,
  summary: `
## L'essentiel

Pour parler du passé, l'anglais dispose de trois outils principaux :

- le **prétérit simple** : action terminée, datée, coupée du présent ;
- le **prétérit BE + -ING** : action qui était en cours à un moment du passé ;
- le **present perfect** : lien entre le passé et le présent (bilan, expérience, action qui dure encore).

Attention : le passé composé français se traduit **le plus souvent par le prétérit**, pas par le present perfect.

## Le prétérit simple

| Forme | Verbe régulier | Verbe irrégulier |
|---|---|---|
| Affirmative | I **visited** London. | I **went** to London. |
| Négative | I **didn't visit** London. | I **didn't go** to London. |
| Interrogative | **Did** you **visit** London? | **Did** you **go** to London? |

- Verbes réguliers : base verbale + **-ed** (*play → played, like → liked, study → studied, stop → stopped*).
- Verbes irréguliers : forme à apprendre par cœur (2e colonne de la liste).
- Avec **did / didn't**, le verbe revient à la base verbale : *She didn't see him* (et non « didn't saw »).
- **BE** : *I / he / she / it **was***, *you / we / they **were*** ; pas de *did* : *Were you at home? He wasn't there.*

Marqueurs : *yesterday, last week, in 2019, two days **ago**, when I was a child.*

> **ago** se place après la durée : *three years ago* = il y a trois ans.

## Le prétérit BE + -ING

Formation : **was / were + verbe en -ING**. Il décrit une action en cours dans le passé, souvent interrompue par une action brève au prétérit simple.

> *I **was doing** my homework **when** the phone **rang**.* (Je faisais mes devoirs quand le téléphone a sonné.)
> *While she **was sleeping**, somebody **stole** her bike.* (Pendant qu'elle dormait, quelqu'un a volé son vélo.)

## Le present perfect

Formation : **have / has + participe passé** (3e colonne des verbes irréguliers, ou -ed).

*I have finished. / She hasn't arrived. / Have you seen this film?*

Emplois :

1. **Expérience**, sans date précise : *Have you **ever** been to Ireland?* (Es-tu déjà allé en Irlande ?) — *I have **never** eaten sushi.*
2. **Résultat présent** : *I have lost my keys.* (Je ne les ai toujours pas.)
3. **Action commencée dans le passé et qui dure encore**, avec *for* ou *since* : *I have lived here for ten years.* (J'habite ici depuis dix ans.)

Petits mots clés :

- **just** (venir de) : *He has just left.*
- **already** (déjà) : *I have already done it.*
- **yet** (encore, déjà), en fin de phrase négative ou interrogative : *I haven't finished yet. Have you eaten yet?*

> **for + durée** : *for two hours, for a long time*.
> **since + point de départ** : *since Monday, since 2020, since I was six*.

## Choisir le bon temps

| Indice | Temps |
|---|---|
| Date ou moment passé précis (*yesterday, last year, in 2015, ago, When...?*) | prétérit simple |
| Action en cours à un moment du passé (*while, at 8 pm yesterday*) | prétérit BE + -ING |
| Pas de date, bilan, *ever, never, just, already, yet, for, since* | present perfect |

## Pièges classiques

- Écrire « I have seen him yesterday » : avec une date passée, c'est le prétérit : *I **saw** him yesterday.*
- Écrire « I live here since 2020 » : « depuis » avec un présent français se rend par le present perfect : *I **have lived** here since 2020.*
- Écrire « Did you went? » : après *did*, toujours la base verbale.
- Confondre *for* (durée) et *since* (point de départ).
`,
  cards: [
    { q: "Comment forme-t-on le prétérit simple d'un verbe régulier ?", a: "Base verbale + **-ed** : *play → played, study → studied, stop → stopped*." },
    { q: "Comment forme-t-on la négation et la question au prétérit simple ?", a: "**didn't** + base verbale ; **Did** + sujet + base verbale : *I didn't go. Did you go?*" },
    { q: "Prétérit de BE ?", a: "*I / he / she / it **was*** ; *you / we / they **were***." },
    { q: "Comment forme-t-on le prétérit BE + -ING ?", a: "**was / were** + verbe en -ING : *I was reading.*" },
    { q: "Comment forme-t-on le present perfect ?", a: "**have / has** + participe passé : *She has finished.*" },
    { q: "Quand emploie-t-on le prétérit simple ?", a: "Pour une action terminée, datée ou coupée du présent : *I saw her last week.*" },
    { q: "Quand emploie-t-on le present perfect ?", a: "Pour un bilan, une expérience sans date, ou une action qui dure encore (avec *for / since*)." },
    { q: "Différence entre *for* et *since* ?", a: "*for* + durée (*for three days*) ; *since* + point de départ (*since Monday*)." },
    { q: "Comment dit-on « il y a deux ans » ?", a: "*two years ago* (avec le prétérit)" },
    { q: "Comment dit-on « Il vient de partir » ?", a: "*He has just left.*" },
    { q: "Où place-t-on *yet* et que signifie-t-il ?", a: "En fin de phrase négative ou interrogative : *I haven't finished yet* (pas encore), *Have you finished yet?* (déjà)." },
    { q: "Comment dit-on « Es-tu déjà allé à Londres ? »", a: "*Have you ever been to London?*" },
    { q: "Traduis : « J'habite ici depuis 2020. »", a: "*I have lived here since 2020.* (present perfect, pas présent)" },
    { q: "Traduis : « Je regardais la télé quand tu as appelé. »", a: "*I was watching TV when you called.*" }
  ],
  qcm: [
    { q: "We ___ to Scotland last summer.", choices: ["have gone", "went", "go", "were going"], answer: 1, explain: "*last summer* date l'action dans le passé : prétérit simple." },
    { q: "Quelle phrase est correcte ?", choices: ["Did you saw the match?", "Did you seen the match?", "Did you see the match?", "Have you saw the match?"], answer: 2, explain: "Après *did*, le verbe est à la base verbale." },
    { q: "I ___ here since 2021.", choices: ["have lived", "live", "lived", "am living"], answer: 0, explain: "Action commencée dans le passé et qui dure encore, avec *since* : present perfect." },
    { q: "She has played the violin ___ five years.", choices: ["since", "ago", "during", "for"], answer: 3, explain: "*five years* est une durée : *for*." },
    { q: "While I ___ dinner, the lights went out.", choices: ["cooked", "have cooked", "was cooking", "cook"], answer: 2, explain: "Action en cours (*while*) interrompue par une action brève : prétérit BE + -ING." },
    { q: "« Je n'ai pas encore fini. » se dit :", choices: ["I didn't finish already.", "I haven't finished yet.", "I haven't yet finish.", "I don't have finished yet."], answer: 1, explain: "Present perfect négatif + *yet* en fin de phrase." },
    { q: "When ___ your phone?", choices: ["did you buy", "have you bought", "you bought", "did you bought"], answer: 0, explain: "Une question en *When* porte sur un moment précis du passé : prétérit." },
    { q: "Have you ___ eaten Indian food?", choices: ["never", "yet", "ago", "ever"], answer: 3, explain: "*ever* = déjà (une fois dans ta vie), dans une question au present perfect." },
    { q: "They ___ at home yesterday evening.", choices: ["wasn't", "didn't be", "weren't", "haven't been"], answer: 2, explain: "BE au prétérit avec *they* : *were / weren't*, sans *did*." },
    { q: "My grandparents got married fifty years ___.", choices: ["since", "ago", "for", "before"], answer: 1, explain: "« Il y a cinquante ans » : *fifty years ago*." }
  ],
  exercises: [
    {
      title: "Conjuguer au bon temps du passé",
      level: 1,
      statement: `Conjugue le verbe entre parenthèses au prétérit simple, au prétérit BE + -ING ou au present perfect.

1. Yesterday, I (meet) my cousin at the station.
2. She (not / come) to school last Monday.
3. I (never / see) a kangaroo.
4. What (you / do) at nine o'clock last night? — I (watch) a film.
5. We (know) each other since primary school.
6. He (just / score) a goal!`,
      hints: ["Y a-t-il une date précise ? un mot comme never, just, since ?"],
      solution: `1. Yesterday, I **met** my cousin at the station. (date précise : prétérit)
2. She **didn't come** to school last Monday.
3. I **have never seen** a kangaroo. (expérience, sans date)
4. What **were you doing** at nine o'clock last night? — I **was watching** a film. (action en cours à un moment du passé)
5. We **have known** each other since primary school. (dure encore, avec *since*)
6. He **has just scored** a goal! (*just* : action très récente)`
    },
    {
      title: "Compréhension de l'écrit : A night to remember",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> Last Saturday, something strange happened to me. My parents were at a wedding, so I was alone at home with my little sister, Ruby. At about ten o'clock, we were watching a film in the living room when we heard a loud noise upstairs. Ruby screamed and hid behind the sofa.
>
> I took my phone and went up the stairs very slowly. My heart was beating fast. The noise came from my parents' bedroom. I opened the door... and I saw our cat, Pepper. He was sitting on the floor next to a broken lamp. He looked at me as if nothing was wrong!
>
> I have never been so scared in my life. Since that night, Ruby has refused to watch horror films, and Pepper hasn't entered my parents' bedroom again.

**A. Answer in English with full sentences.**

1. When did the story take place?
2. Why were the two children alone?
3. What were they doing when they heard the noise?
4. How did Ruby react?
5. What did the narrator find in the bedroom?

**B. Pick out from the text:**

1. a sentence showing that the narrator was afraid on the stairs;
2. two consequences of that night.

**C. Langue.** Explique en français pourquoi l'auteur écrit *we were watching* puis *we heard* dans la même phrase.`,
      solution: `**A.**

1. The story took place last Saturday, at about ten o'clock (in the evening).
2. They were alone because their parents were at a wedding.
3. They were watching a film in the living room.
4. She screamed and hid behind the sofa.
5. He / She found the cat, Pepper, sitting on the floor next to a broken lamp.

**B.**

1. "My heart was beating fast." (ou : "went up the stairs very slowly")
2. "Since that night, Ruby has refused to watch horror films, and Pepper hasn't entered my parents' bedroom again."

**C.** *We were watching* (prétérit BE + -ING) présente l'action qui était en cours, le décor. *We heard* (prétérit simple) présente l'événement bref qui vient interrompre cette action. C'est le schéma classique : action longue en BE + -ING, action soudaine au prétérit simple, reliées par *when*.

*Rédaction attendue :* les réponses reprennent le temps de la question (*did ... take place* → *took place*) et transforment *my / we* en *their / they*.`
    },
    {
      title: "Thème grammatical : le passé composé français",
      level: 2,
      statement: `Traduis en anglais, en choisissant bien entre prétérit et present perfect.

1. J'ai vu ce film la semaine dernière.
2. J'ai déjà vu ce film.
3. Elle est arrivée il y a dix minutes.
4. Nous sommes amis depuis trois ans.
5. Tu as fini tes devoirs ? — Non, pas encore.`,
      solution: `1. I **saw** this film last week. (date : prétérit)
2. I **have already seen** this film. (pas de date, bilan)
3. She **arrived** ten minutes **ago**. (*ago* impose le prétérit)
4. We **have been** friends **for** three years. (dure encore ; *three years* est une durée)
5. **Have** you **finished** your homework? — No, **not yet**. (ou : *No, I haven't finished yet.*)`
    },
    {
      title: "Objectif mention : raconter un souvenir",
      level: 3,
      statement: `Sujet d'expression écrite : *Write about a day you will never forget.* (80 à 100 mots)

Consignes de réussite pour viser le niveau B1 :

- employer les trois temps étudiés (prétérit simple, prétérit BE + -ING, present perfect) ;
- utiliser au moins trois mots de liaison chronologiques ;
- terminer par un bilan qui relie ce souvenir au présent.`,
      hints: ["Plan simple : situation (quand, où, avec qui), événement, conséquence aujourd'hui.", "Mots de liaison : first, then, suddenly, finally, after that."],
      solution: `**Proposition de corrigé (97 mots)**

Two years ago, I went to London with my class. It was my first trip abroad and I was very excited. First, we visited the Tower of London, then we walked along the Thames. While we were crossing Tower Bridge, it suddenly started to rain, and we all ran to a small café. There, I ordered a hot chocolate in English for the first time, and the waiter understood me! Finally, we took the train back home.

I have never forgotten that day. Since then, I have worked harder in English because I want to go back.

**Pourquoi ce corrigé répond aux consignes.**

- Prétérit simple pour les actions successives et datées (*went, visited, walked, started, ran, ordered*).
- Prétérit BE + -ING pour l'action en cours interrompue (*while we were crossing*).
- Present perfect pour le bilan relié au présent (*I have never forgotten, since then I have worked*).
- Mots de liaison : *first, then, suddenly, finally, since then*.`
    }
  ]
});
