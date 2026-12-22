OB.add({
  id: "en-futur-modaux",
  subject: "anglais",
  theme: "Grammaire",
  title: "Futur, conditionnel et modaux",
  order: 3,
  weight: 2,
  summary: `
## L'essentiel

L'anglais n'a pas de terminaison de futur ou de conditionnel : il utilise des **auxiliaires** placés devant la base verbale. Les **modaux** (*will, would, can, could, must, should, may, might*) permettent en plus de donner son point de vue : capacité, obligation, conseil, probabilité.

> Un modal est **invariable** (jamais de -s), suivi de la **base verbale sans to**, et il porte lui-même la négation et la question.
> *She **can swim**. / She **can't swim**. / **Can** she **swim**?*

## Exprimer le futur

| Forme | Emploi | Exemple |
|---|---|---|
| **will** + base verbale | prédiction, décision prise sur le moment, promesse | *It will be sunny tomorrow. I'll help you!* |
| **be going to** + base verbale | intention, projet déjà décidé ; prédiction fondée sur un indice | *I'm going to study medicine. Look at the clouds: it's going to rain.* |
| **present BE + -ING** | rendez-vous, projet déjà organisé | *We are meeting at six tonight.* |

- Forme contractée : *I'll, she'll* ; négation : **won't** (= will not).
- Après **when, as soon as, if**, pas de *will* : *When I **am** older, I will travel.* (Quand je serai grand, je voyagerai.)

## Le conditionnel et les hypothèses

**would** + base verbale = conditionnel français : *I would like...* (j'aimerais), *It would be great* (ce serait génial). Contraction : *I'd* ; négation : *wouldn't*.

> **Hypothèse réalisable** : *If* + présent → *will*.
> *If it rains, we **will stay** at home.* (S'il pleut, nous resterons à la maison.)
>
> **Hypothèse imaginaire** : *If* + prétérit → *would*.
> *If I **had** more time, I **would learn** Japanese.* (Si j'avais plus de temps, j'apprendrais le japonais.)

À l'écrit soigné, on dit *If I **were** you, I would...* (À ta place, je...).

## Les modaux

| Sens | Modal | Exemple |
|---|---|---|
| Capacité, permission | **can** / **can't** | *I can speak Spanish.* |
| Capacité passée, demande polie | **could** | *I could read at five. Could you help me?* |
| Obligation | **must** / **have to** | *You must wear a helmet. I have to go.* |
| Interdiction | **mustn't** | *You mustn't use your phone in class.* |
| Absence d'obligation | **don't have to** | *You don't have to come.* |
| Conseil | **should** / **shouldn't** | *You should sleep more.* |
| Éventualité | **may** / **might** | *It may snow tonight. She might be late.* |

- *must* n'existe qu'au présent : au passé et au futur, on emploie *have to* (*I **had to** wait. You **will have to** work.*).
- *can* au futur : **will be able to** (*I will be able to drive next year.*).
- *may* et *might* se traduisent souvent par « peut-être » : *He might come* = Il viendra peut-être.

## Pièges classiques

- Écrire « He cans », « she musts » : pas de -s à un modal.
- Écrire « I must to go », « I will to go » : jamais *to* après un modal.
- Confondre **mustn't** (interdit) et **don't have to** (pas obligé).
- Écrire « If it will rain », « If I would have » : ni *will* ni *would* dans la proposition en *if*.
- Écrire « I want that you come » : on dit *I want you **to** come.*
`,
  cards: [
    { q: "Quelles sont les trois règles communes à tous les modaux ?", a: "Invariables (pas de -s), suivis de la base verbale **sans to**, pas d'auxiliaire *do* pour la négation ou la question." },
    { q: "*will* ou *be going to* pour une décision prise sur le moment ?", a: "**will** : *The phone is ringing. — I'll answer it!*" },
    { q: "*will* ou *be going to* pour un projet déjà décidé ?", a: "**be going to** : *I'm going to visit my grandparents this weekend.*" },
    { q: "Forme négative contractée de *will* ?", a: "**won't** : *I won't be late.*" },
    { q: "Structure de l'hypothèse réalisable ?", a: "*If* + **présent**, **will** + base verbale : *If you work, you will succeed.*" },
    { q: "Structure de l'hypothèse imaginaire ?", a: "*If* + **prétérit**, **would** + base verbale : *If I won the lottery, I would travel.*" },
    { q: "Comment dit-on « À ta place, je... » ?", a: "*If I were you, I would...*" },
    { q: "Différence entre *mustn't* et *don't have to* ?", a: "*mustn't* = interdiction ; *don't have to* = ce n'est pas obligatoire." },
    { q: "Quel modal sert à donner un conseil ?", a: "**should** / **shouldn't** : *You should see a doctor.*" },
    { q: "Quels modaux expriment une éventualité (« peut-être ») ?", a: "**may** et **might** : *It might rain.*" },
    { q: "Passé et futur de *must* (obligation) ?", a: "*had to* (passé) ; *will have to* (futur)." },
    { q: "Comment dit-on « Je pourrai » (futur de *can*) ?", a: "*I will be able to...*" },
    { q: "Traduis : « Quand j'aurai dix-huit ans, je passerai mon permis. »", a: "*When I **am** eighteen, I will take my driving test.* (pas de *will* après *when*)" },
    { q: "Traduis : « J'aimerais » et « Pourriez-vous... ? »", a: "*I would like (I'd like)* ; *Could you...?*" }
  ],
  qcm: [
    { q: "Look at those black clouds! It ___ rain.", choices: ["will", "is going to", "would", "must to"], answer: 1, explain: "Prédiction fondée sur un indice visible : *be going to*." },
    { q: "Quelle phrase est correcte ?", choices: ["She cans swim very well.", "She can to swim very well.", "She can swims very well.", "She can swim very well."], answer: 3, explain: "Modal invariable + base verbale sans *to*." },
    { q: "If I ___ rich, I would buy a boat.", choices: ["were", "am", "would be", "will be"], answer: 0, explain: "Hypothèse imaginaire : *if* + prétérit (*were*), puis *would*." },
    { q: "You ___ run in the corridors: it's forbidden.", choices: ["don't have to", "shouldn't to", "mustn't", "might not"], answer: 2, explain: "Interdiction : *mustn't*." },
    { q: "Tomorrow is Sunday, so I ___ get up early.", choices: ["mustn't", "don't have to", "can't", "shouldn't have"], answer: 1, explain: "Absence d'obligation : *don't have to* (je ne suis pas obligé)." },
    { q: "If you heat ice, it ___ . / If it rains tomorrow, we ___ at home.", choices: ["melts / would stay", "will melt / stayed", "melt / will stay", "melts / will stay"], answer: 3, explain: "Hypothèse réalisable : *if* + présent, puis *will* (ou présent pour une vérité générale : *it melts*)." },
    { q: "You look tired. You ___ go to bed earlier.", choices: ["should", "may", "will be able to", "would"], answer: 0, explain: "Conseil : *should*." },
    { q: "When I ___ older, I will live in Canada.", choices: ["will be", "would be", "am", "was"], answer: 2, explain: "Pas de *will* après *when* : présent à valeur de futur." },
    { q: "Yesterday, we ___ wait for two hours.", choices: ["must", "had to", "musted", "have to"], answer: 1, explain: "*must* n'a pas de passé : on emploie *had to*." },
    { q: "« Elle viendra peut-être. » se dit :", choices: ["She must come.", "She should come.", "She might come.", "She can to come."], answer: 2, explain: "*might* exprime l'éventualité." }
  ],
  exercises: [
    {
      title: "Choisir le bon modal",
      level: 1,
      statement: `Complète avec : *can't, must, mustn't, should, might, don't have to* (chaque mot une seule fois).

1. You ___ touch this: it's very hot!
2. I'm not sure, but I ___ go to the party on Friday.
3. You ___ pay: the museum is free on Sundays.
4. He ___ come to the phone: he is in the shower.
5. Students ___ arrive on time: it's a school rule.
6. You've got a headache? You ___ drink some water.`,
      solution: `1. You **mustn't** touch this: it's very hot! (interdiction)
2. I'm not sure, but I **might** go to the party on Friday. (éventualité)
3. You **don't have to** pay: the museum is free on Sundays. (pas d'obligation)
4. He **can't** come to the phone: he is in the shower. (impossibilité)
5. Students **must** arrive on time: it's a school rule. (obligation)
6. You've got a headache? You **should** drink some water. (conseil)`
    },
    {
      title: "Hypothèses : if + présent ou if + prétérit",
      level: 2,
      statement: `**A.** Conjugue les verbes entre parenthèses.

1. If you (not / hurry), you (miss) the train.
2. If I (have) a dog, I (walk) it every day. (mais je n'ai pas de chien)
3. What (you / do) if you (see) a ghost?
4. As soon as she (arrive), we (start) the meeting.

**B.** Traduis : « À ta place, je parlerais au professeur. »`,
      hints: ["Hypothèse réalisable : présent + will. Hypothèse imaginaire : prétérit + would."],
      solution: `**A.**

1. If you **don't hurry**, you **will miss** the train. (réalisable)
2. If I **had** a dog, I **would walk** it every day. (imaginaire)
3. What **would you do** if you **saw** a ghost? (imaginaire)
4. As soon as she **arrives**, we **will start** the meeting. (pas de *will* après *as soon as*)

**B.** *If I were you, I would talk (speak) to the teacher.*`
    },
    {
      title: "Expression écrite : My life in twenty years",
      level: 2,
      brevet: true,
      points: 10,
      statement: `Your English teacher asks the class: *What will your life be like in twenty years?*

Write a text of 80 to 100 words. You must:

- say where you will live and what job you will do;
- mention one plan you have already decided (*be going to*);
- say what you might do, without being sure;
- imagine what you would do if you had a lot of money.`,
      hints: ["Annonce chaque idée par un connecteur : first, also, however, finally.", "Varie les formes : will, won't, be going to, might, would."],
      solution: `**Proposition de corrigé (98 mots)**

In twenty years, I will be thirty-four. I think I will live in a big city, perhaps Lyon or Montreal, and I will work as a vet because I love animals. I won't have a car: I will ride my bike everywhere.

First, I am going to study science at high school: I have already decided. I might also spend a year abroad, but I am not sure yet.

If I had a lot of money, I would buy a farm and I would look after old horses. Finally, I hope I will still see my best friends!

**Ce que le correcteur attend.**

- Le futur avec *will / won't* pour les prédictions, *be going to* pour le projet décidé.
- *might* pour l'incertitude, *if* + prétérit + *would* pour l'hypothèse imaginaire.
- Un texte organisé, avec des connecteurs, sans *to* après les modaux.`
    },
    {
      title: "Objectif mention : rédiger le règlement et les conseils d'un séjour",
      level: 3,
      statement: `Ton collège accueille des correspondants britanniques. Tu rédiges pour eux une courte fiche en anglais (90 à 110 mots) intitulée *Welcome to our school!*

Elle doit contenir :

- deux obligations et deux interdictions ;
- une chose qui n'est pas obligatoire ;
- deux conseils ;
- une activité possible mais pas certaine ;
- une phrase au futur et une hypothèse.

Sous ton texte, justifie en français le choix entre *mustn't* et *don't have to*.`,
      solution: `**Proposition de corrigé (106 mots)**

**Welcome to our school!**

Lessons start at eight, so you must arrive on time. You also have to carry your student card every day. You mustn't use your phone in the classrooms, and you mustn't leave the school at lunchtime.

Good news: you don't have to wear a uniform in France!

You should try the canteen on Thursdays: the food is delicious. You shouldn't be shy: everybody will be happy to speak English with you.

On Friday, we might go to the lake, but it depends on the weather. If it rains, we will visit the museum instead. We are sure you will love your stay!

**Justification.** *You mustn't use your phone* exprime une **interdiction** (c'est défendu par le règlement). *You don't have to wear a uniform* exprime une **absence d'obligation** : on a le droit d'en porter un, mais ce n'est pas nécessaire. Les deux formes ne sont donc pas interchangeables, alors qu'à la forme affirmative *must* et *have to* sont proches.`
    }
  ]
});
