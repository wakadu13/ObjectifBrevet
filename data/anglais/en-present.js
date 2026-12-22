OB.add({
  id: "en-present",
  subject: "anglais",
  theme: "Grammaire",
  title: "Le présent : present simple et present BE + -ING",
  order: 1,
  weight: 3,
  summary: `
## L'essentiel

L'anglais possède **deux présents** là où le français n'en a qu'un. Choisir le bon, c'est montrer au correcteur que tu maîtrises la base de la langue.

- **Present simple** : ce qui est vrai en général, les habitudes, les goûts.
- **Present BE + -ING** (présent continu) : ce qui est en train de se passer, une action en cours ou temporaire.

> *I play tennis on Saturdays.* (Je joue au tennis le samedi : habitude.)
> *I am playing tennis now.* (Je joue au tennis en ce moment : action en cours.)

## Le present simple

| Forme | I / you / we / they | he / she / it |
|---|---|---|
| Affirmative | I **work** | she **works** |
| Négative | I **don't** work | she **doesn't** work |
| Interrogative | **Do** you work? | **Does** she work? |

- À la 3e personne du singulier, on ajoute **-s** : *he likes, she lives*.
- Orthographe : **-es** après -s, -sh, -ch, -x, -o (*she watches, he goes*) ; consonne + y devient **-ies** (*study → she studies*), mais *play → he plays*.
- Avec **does / doesn't**, le verbe reprend sa base verbale : *She doesn't like fish* (et non « doesn't likes »).
- Réponses brèves : *Yes, I do. / No, she doesn't.*

**BE** et **HAVE GOT** se conjuguent sans *do* : *I am, you are, he is* ; *Are you French? She isn't tired. Have you got a pen?*

## Les adverbes de fréquence

*always* (toujours), *usually* (d'habitude), *often* (souvent), *sometimes* (parfois), *rarely / hardly ever* (rarement / presque jamais), *never* (jamais).

> L'adverbe se place **avant le verbe** mais **après BE** : *I often go to the cinema. She is always late.*

Les expressions longues vont en fin de phrase : *once a week* (une fois par semaine), *twice a month* (deux fois par mois), *every day* (tous les jours).

## Le present BE + -ING

Formation : **BE conjugué + verbe en -ING**.

- *I am reading.* (Je suis en train de lire.) / *She isn't listening.* / *What are you doing?*
- Orthographe : *make → making* (le e muet tombe), *run → running*, *swim → swimming* (consonne doublée après une voyelle brève accentuée), *lie → lying*.

Emplois :

1. action en cours au moment où l'on parle : *Look! It's raining.* (Regarde, il pleut.) ;
2. situation temporaire : *I'm staying with my aunt this week.* (Je loge chez ma tante cette semaine.) ;
3. description d'une image : *In this picture, a man is crossing the street.* ;
4. projet déjà organisé : *We are leaving tomorrow.* (Nous partons demain.)

Marqueurs : *now, at the moment, today, this week, Look!, Listen!*

## Les verbes d'état

Certains verbes n'expriment pas une action mais un état, un goût, une opinion : ils ne se mettent **pas** à la forme BE + -ING.

> *like, love, hate, want, need, know, understand, believe, remember, prefer, mean, seem.*

*I know the answer.* (et non « I am knowing ») / *She wants an ice cream.*

## Pièges classiques

- Oublier le **-s** de la 3e personne : *My brother plays*, pas « my brother play ».
- Oublier **BE** devant le verbe en -ING : *She is working*, pas « she working ».
- Traduire « je suis d'accord » par « I am agree » : *agree* est un verbe, on dit *I agree*.
- Exprimer l'âge avec *have* : on dit *I **am** fourteen*.
- Écrire « Do she like? » : à la 3e personne, c'est **Does**.
`,
  cards: [
    { q: "À quoi sert le present simple ?", a: "À parler d'une habitude, d'une vérité générale ou d'un goût : *I get up at seven every day.*" },
    { q: "À quoi sert le present BE + -ING ?", a: "À parler d'une action en cours ou temporaire : *She is doing her homework now.*" },
    { q: "Comment forme-t-on le present BE + -ING ?", a: "**BE** conjugué au présent (am / is / are) + verbe en **-ING** : *They are playing.*" },
    { q: "Que se passe-t-il à la 3e personne du singulier au present simple ?", a: "Le verbe prend **-s** (ou -es) : *he works, she watches, it goes*." },
    { q: "Quel auxiliaire sert à la négation et à la question au present simple ?", a: "**DO** (don't) et **DOES** (doesn't) à la 3e personne du singulier, suivis de la base verbale." },
    { q: "Mets à la forme négative : *She likes coffee.*", a: "*She **doesn't like** coffee.* (le -s passe sur l'auxiliaire)" },
    { q: "Où place-t-on l'adverbe de fréquence ?", a: "**Avant** le verbe (*I never eat meat*), mais **après BE** (*He is never late*)." },
    { q: "Classe du plus fréquent au moins fréquent : sometimes, never, always, often, usually.", a: "*always > usually > often > sometimes > never*" },
    { q: "Cite six verbes d'état qui ne se mettent pas à la forme en -ING.", a: "*like, love, hate, want, know, understand* (aussi : need, believe, remember, prefer)." },
    { q: "Comment dit-on « une fois par semaine » et « deux fois par mois » ?", a: "*once a week* ; *twice a month*" },
    { q: "Forme en -ING de : make, run, swim, study.", a: "*making, running, swimming, studying*" },
    { q: "3e personne du singulier de : go, watch, study, play.", a: "*goes, watches, studies, plays*" },
    { q: "Comment dit-on « J'ai quatorze ans » et « Je suis d'accord » ?", a: "*I am fourteen (years old).* / *I agree.*" },
    { q: "Quels marqueurs de temps annoncent le present BE + -ING ?", a: "*now, at the moment, today, this week, Look!, Listen!*" }
  ],
  qcm: [
    { q: "My sister ___ to school by bus every day.", choices: ["go", "is going", "goes", "going"], answer: 2, explain: "*every day* indique une habitude : present simple, avec -es à la 3e personne (*goes*)." },
    { q: "Be quiet! The baby ___.", choices: ["is sleeping", "sleeps", "sleep", "sleeping"], answer: 0, explain: "L'action est en cours au moment où l'on parle : BE + -ING." },
    { q: "Quelle phrase est correcte ?", choices: ["She don't like tea.", "She doesn't likes tea.", "She not like tea.", "She doesn't like tea."], answer: 3, explain: "À la 3e personne : *doesn't* + base verbale sans -s." },
    { q: "___ your parents speak English?", choices: ["Does", "Do", "Are", "Is"], answer: 1, explain: "*your parents* = they : auxiliaire *do*." },
    { q: "Où placer *always* ? « He is late. »", choices: ["Always he is late.", "He always is late.", "He is always late.", "He is late always."], answer: 2, explain: "L'adverbe de fréquence se place après BE." },
    { q: "Quelle phrase est correcte ?", choices: ["I am knowing the answer.", "I know the answer.", "I knowing the answer.", "I am know the answer."], answer: 1, explain: "*know* est un verbe d'état : pas de forme BE + -ING." },
    { q: "Listen! Somebody ___ the piano next door.", choices: ["plays", "play", "are playing", "is playing"], answer: 3, explain: "*Listen!* signale une action en cours ; *somebody* est singulier : *is playing*." },
    { q: "« Est-ce que tu es d'accord ? » se dit :", choices: ["Do you agree?", "Are you agree?", "Are you agreeing?", "Do you are agree?"], answer: 0, explain: "*agree* est un verbe : question avec *do*, sans BE." },
    { q: "What ___ at weekends?", choices: ["are you usually doing", "you usually do", "do you usually do", "does you usually do"], answer: 2, explain: "Habitude (*usually, at weekends*) : present simple, *do* + sujet + adverbe + base verbale." },
    { q: "This week, my cousin ___ with us because his parents are away.", choices: ["stays", "is staying", "stay", "does stay"], answer: 1, explain: "*This week* indique une situation temporaire : BE + -ING." }
  ],
  exercises: [
    {
      title: "Present simple ou BE + -ING ?",
      level: 1,
      statement: `Conjugue le verbe entre parenthèses au present simple ou au present BE + -ING.

1. Tom usually (walk) to school, but today he (take) the bus.
2. Look! The children (play) in the garden.
3. My mother (not / work) on Wednesdays.
4. (you / understand) this exercise?
5. What (your brother / do) at the moment?
6. Water (boil) at 100 degrees.`,
      hints: ["Repère les marqueurs : usually, today, Look!, on Wednesdays, at the moment.", "Attention aux verbes d'état."],
      solution: `1. Tom usually **walks** to school, but today he **is taking** the bus. (habitude, puis action exceptionnelle aujourd'hui)
2. Look! The children **are playing** in the garden. (action en cours)
3. My mother **doesn't work** on Wednesdays. (habitude)
4. **Do you understand** this exercise? (*understand* est un verbe d'état)
5. What **is your brother doing** at the moment? (action en cours)
6. Water **boils** at 100 degrees. (vérité générale)`
    },
    {
      title: "Compréhension de l'écrit : A day in Maya's life",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> My name is Maya and I am fourteen. I live in Leeds, in the north of England, with my dad and my two brothers. On school days, I get up at seven and I always have toast and orange juice for breakfast. School starts at ten to nine and finishes at half past three. I never take the bus: my school is only ten minutes away, so I walk there with my friend Aisha.
>
> I love science, but I don't like history very much because we have to learn too many dates. After school, I usually go to the drama club. This term we are preparing a musical, and I am learning three songs. It is hard work but I enjoy it!
>
> Right now I am sitting in the library. I am writing this text for my French penfriend. Outside, it is raining again, and my brothers are waiting for me.

**A. Answer in English with full sentences.**

1. Where does Maya live, and who does she live with?
2. How does she go to school? Why?
3. Which subject doesn't she like? Why?
4. What is the drama club doing this term?
5. What is Maya doing at the moment?

**B. Right or wrong? Justify by quoting the text.**

1. Maya sometimes takes the bus to school.
2. School finishes at 3.30 pm.

**C. Langue.** Relève dans le texte deux verbes au present simple et deux verbes au present BE + -ING, puis explique en français l'emploi de chaque temps.`,
      solution: `**A.**

1. She lives in Leeds, in the north of England, with her dad and her two brothers.
2. She walks to school (with her friend Aisha) because her school is only ten minutes away.
3. She doesn't like history (very much) because they have to learn too many dates.
4. This term, the drama club is preparing a musical.
5. At the moment, she is sitting in the library and (she is) writing a text for her French penfriend.

**B.**

1. Wrong: "I never take the bus."
2. Right: "School (...) finishes at half past three."

**C.** Present simple : *I live, I get up* (aussi : *starts, finishes, walk, love*). Il exprime des habitudes et des faits permanents de la vie de Maya.

Present BE + -ING : *we are preparing, I am sitting* (aussi : *am learning, am writing, is raining, are waiting*). Il exprime des actions en cours au moment où elle écrit (*right now*) ou une activité temporaire (*this term*).

*Rédaction attendue :* des phrases complètes, avec le -s de la 3e personne (*she lives, she walks*) et le passage de *my* à *her*.`
    },
    {
      title: "Thème grammatical",
      level: 2,
      statement: `Traduis en anglais.

1. Mon frère joue de la guitare tous les soirs.
2. Qu'est-ce que tu fais ? — Je cherche mes clés.
3. Elle ne regarde jamais la télévision.
4. Est-ce que tes amis aiment le rugby ?
5. Nous voulons une réponse maintenant.`,
      hints: ["« Chercher » = look for.", "Phrase 5 : « vouloir » est un verbe d'état, même avec « maintenant »."],
      solution: `1. My brother **plays** the guitar every evening.
2. What **are you doing**? — I **am looking for** my keys.
3. She **never watches** television. (*never* porte déjà la négation : pas de *doesn't*)
4. **Do** your friends **like** rugby?
5. We **want** an answer now. (verbe d'état : pas de forme en -ING, même avec *now*)`
    },
    {
      title: "Objectif mention : décrire et commenter une scène",
      level: 3,
      statement: `Tu présentes à l'oral une photographie : une famille dans une cuisine, un samedi matin. Le père cuisine, deux enfants mettent la table, la grand-mère lit le journal, un chien dort sous la table.

Rédige en anglais un paragraphe de 80 à 100 mots dans lequel :

- tu décris ce que font les personnages sur l'image ;
- tu imagines leurs habitudes du week-end ;
- tu emploies au moins un verbe d'état et deux adverbes de fréquence.

Explique ensuite en une phrase, en français, pourquoi tu as changé de temps.`,
      hints: ["Décrire l'image : BE + -ING. Parler des habitudes : present simple.", "Pour situer : in the foreground (au premier plan), in the background (à l'arrière-plan), on the left / on the right."],
      solution: `**Proposition de corrigé (96 mots)**

This picture shows a family in a kitchen on a Saturday morning. In the foreground, two children are laying the table. On the left, their father is cooking: I think he is making pancakes. In the background, the grandmother is reading the newspaper and a dog is sleeping under the table.

I imagine that they always have breakfast together at weekends. The father usually cooks because he loves it, and the children often help him. The grandmother never misses this moment: she knows that it is the best time of the week. They seem very happy.

**Justification.** J'emploie le present BE + -ING pour décrire ce qui se passe sur l'image (actions en cours : *are laying, is cooking, is reading*) et le present simple pour les habitudes de la famille (*always have, usually cooks, often help*) ainsi que pour les verbes d'état (*think, love, know, seem*).`
    }
  ]
});
