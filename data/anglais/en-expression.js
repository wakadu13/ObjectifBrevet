OB.add({
  id: "en-expression",
  subject: "anglais",
  theme: "Lexique et culture",
  title: "S'exprimer à l'écrit et à l'oral",
  order: 7,
  weight: 3,
  summary: `
## L'essentiel

En fin de 3e, on attend de toi un texte ou une prise de parole **organisés** : des phrases reliées entre elles, un avis justifié, un récit situé dans le temps. Ce chapitre rassemble la « boîte à outils » qui fait passer une production du niveau A2 au niveau B1.

> Trois réflexes : **relier** (mots de liaison), **justifier** (*because, so, that's why*), **nuancer** (*however, although, on the other hand*).

## Les mots de liaison

| Fonction | Connecteurs |
|---|---|
| Ordonner | *first (of all), then, after that, next, finally* |
| Ajouter | *and, also, besides, moreover, in addition* |
| Opposer | *but, however, although, whereas, on the one hand... on the other hand* |
| Expliquer la cause | *because, as, since, because of + nom, thanks to + nom* |
| Exprimer la conséquence | *so, that's why, therefore, as a result* |
| Donner un exemple | *for example, for instance, such as* |
| Exprimer le but | *to / in order to + base verbale* |
| Conclure | *to conclude, in conclusion, all in all, to sum up* |

## Donner son avis

- *I think (that)... / I believe (that)... / In my opinion,... / As far as I'm concerned,... / It seems to me that...*
- Accord et désaccord : *I agree with... / I disagree with... / I'm not sure that... / You're right. / I don't think so.*
- Goûts : *I love / enjoy / don't mind / hate + V-ing* ; préférence : *I prefer... to... / I'd rather + base verbale.*
- Justifier : *because it is..., that's why..., the main reason is that...*

## Raconter

1. Situer : *Last summer, / Two years ago, / One day, / When I was ten,...*
2. Enchaîner : *first, then, suddenly, a few minutes later, meanwhile, in the end.*
3. Utiliser le **prétérit** pour les actions, le **prétérit BE + -ING** pour le décor (*It was raining*).
4. Terminer par un sentiment ou un bilan : *It was the best day of my life. I will never forget it.*

## Décrire une image

- Présenter : *This document is a photo / a painting / a poster / a cartoon. It shows... / It was taken in...*
- Situer : *in the foreground* (au premier plan), *in the background* (à l'arrière-plan), *in the middle, on the left, on the right, at the top, at the bottom, in the top left-hand corner.*
- Décrire avec **BE + -ING** et *there is / there are* : *There are two men. They are shaking hands.*
- Interpréter : *I suppose that... / He looks tired. / She seems to be... / Maybe... / It must be... / It makes me think of...*
- Donner le but : *The aim of this poster is to... / The artist wants to denounce...*

## Écrire un e-mail ou une lettre

| | À un ami | À un adulte, à un organisme |
|---|---|---|
| Début | *Hi Tom, / Dear Tom,* | *Dear Mr Brown, / Dear Mrs Smith, / Dear Sir or Madam,* |
| Entrée en matière | *Thanks for your message. How are you?* | *I am writing to ask for information about...* |
| Demander | *Can you...? / What about + V-ing?* | *Could you please...? / I would like to...* |
| Fin | *Write soon! / Take care, / Love, / Best wishes,* | *I look forward to hearing from you. / Yours sincerely, / Kind regards,* |

Après *I look forward to*, le verbe est en **-ing** : *I look forward to seeing you.*

## Parler de soi et présenter un projet à l'oral

- Se présenter : *My name is... I'm fourteen (years old). I live in... I'm in Year 10* (équivalent de la 3e). *I'm keen on... Later, I'd like to be...*
- Annoncer le plan : *I'm going to talk about... First, I will present..., then I will explain..., finally I will give my opinion.*
- Avancer : *Let's move on to... / As you can see,... / What I mean is...*
- Conclure : *To conclude,... / Thank you for listening. Do you have any questions?*
- Gagner du temps : *Well,... / Let me think. / Could you repeat, please? / How do you say... in English?*

## Pièges classiques

- « I am agree » est faux : on dit *I agree*.
- *because* + phrase, mais *because of* + nom : *because it rained / because of the rain*.
- « According to me » est à éviter : on dit *In my opinion*.
- *On the picture* pour ce qui est représenté est faux : on dit ***in** the picture*.
- Écrire une suite de phrases sans aucun connecteur : le texte paraît alors d'un niveau inférieur à ce que tu sais faire.
`,
  cards: [
    { q: "Quatre connecteurs pour ordonner un récit ou un exposé ?", a: "*first, then, after that, finally*" },
    { q: "Trois connecteurs pour opposer deux idées ?", a: "*but, however, although* (aussi : *whereas, on the other hand*)" },
    { q: "Trois façons d'exprimer la conséquence ?", a: "*so, that's why, therefore* (aussi : *as a result*)" },
    { q: "Différence entre *because* et *because of* ?", a: "*because* + phrase (*because it was late*) ; *because of* + nom (*because of the noise*)." },
    { q: "Trois expressions pour donner son avis ?", a: "*I think that..., In my opinion,..., As far as I'm concerned,...*" },
    { q: "Comment dit-on « au premier plan » et « à l'arrière-plan » ?", a: "*in the foreground* ; *in the background*" },
    { q: "Comment présenter un document iconographique ?", a: "*This document is a photo / a poster / a painting. It shows...*" },
    { q: "Quel temps pour décrire ce que font les personnages d'une image ?", a: "Le present BE + -ING : *A woman is reading.*" },
    { q: "Comment commencer et finir un e-mail formel ?", a: "*Dear Mr / Mrs + nom,* ... *I look forward to hearing from you. Yours sincerely,*" },
    { q: "Comment finir un message à un ami ?", a: "*Write soon! / Take care, / Best wishes, / Love,*" },
    { q: "Comment annoncer le plan d'un exposé ?", a: "*First, I will present..., then I will explain..., finally I will give my opinion.*" },
    { q: "Comment conclure un exposé oral ?", a: "*To conclude,... Thank you for listening. Do you have any questions?*" },
    { q: "Comment exprimer le but ?", a: "*to* ou *in order to* + base verbale : *I went there (in order) to learn English.*" },
    { q: "Deux phrases pour gagner du temps ou faire répéter à l'oral ?", a: "*Let me think.* / *Could you repeat, please?*" }
  ],
  qcm: [
    { q: "I was tired, ___ I went to bed early.", choices: ["because", "although", "so", "whereas"], answer: 2, explain: "Le coucher est la conséquence de la fatigue : *so*." },
    { q: "Quelle phrase est correcte ?", choices: ["In my opinion, this film is great.", "I am agree with you.", "According to me, this film is great.", "For me think, this film is great."], answer: 0, explain: "*In my opinion* est la tournure naturelle ; *agree* est un verbe (*I agree*)." },
    { q: "The match was cancelled ___ the rain.", choices: ["because", "thanks to", "so", "because of"], answer: 3, explain: "Devant un nom : *because of*. *thanks to* s'emploie pour une cause positive." },
    { q: "Pour dire « à l'arrière-plan, on voit des montagnes » :", choices: ["In the foreground, we can see mountains.", "In the background, we can see mountains.", "On the back, we can see mountains.", "At the bottom, we can see mountains."], answer: 1, explain: "*in the background* = à l'arrière-plan ; *foreground* = premier plan." },
    { q: "Quelle formule convient pour terminer un e-mail à un directeur d'école ?", choices: ["Love,", "See you!", "Yours sincerely,", "Take care,"], answer: 2, explain: "*Yours sincerely* est la formule de politesse formelle ; les autres sont amicales." },
    { q: "I look forward to ___ you soon.", choices: ["see", "seeing", "saw", "will see"], answer: 1, explain: "Après *look forward to*, le verbe est en -ing." },
    { q: "___ it was cold, we went swimming.", choices: ["Although", "Because", "So", "Therefore"], answer: 0, explain: "*Although* = bien que : opposition entre le froid et la baignade." },
    { q: "Pour décrire une photo, on dit :", choices: ["On the picture, a boy runs.", "In the picture, a boy run.", "On the picture, a boy is run.", "In the picture, a boy is running."], answer: 3, explain: "*in the picture* et present BE + -ING pour l'action représentée." },
    { q: "Quel connecteur sert à ajouter un argument ?", choices: ["however", "moreover", "whereas", "therefore"], answer: 1, explain: "*moreover* = de plus. *however* oppose, *therefore* conclut." },
    { q: "I enjoy ___ to music in the evening.", choices: ["listen", "to listening", "listening", "listened"], answer: 2, explain: "*enjoy* est suivi d'un verbe en -ing." }
  ],
  exercises: [
    {
      title: "Relier les phrases",
      level: 1,
      statement: `Complète avec le connecteur qui convient : *because, so, however, first, for example, although, finally, in order to*.

1. I love team sports, ___ football and basketball.
2. She studies hard ___ become a doctor.
3. ___ he is only ten, he speaks three languages.
4. We missed the bus, ___ we walked to school.
5. I can't come ___ I have a test tomorrow.
6. ___, we visited the museum. Then we had lunch. ___, we went shopping.
7. The hotel was nice. ___, the food was terrible.`,
      solution: `1. I love team sports, **for example** football and basketball.
2. She studies hard **in order to** become a doctor. (but)
3. **Although** he is only ten, he speaks three languages. (opposition)
4. We missed the bus, **so** we walked to school. (conséquence)
5. I can't come **because** I have a test tomorrow. (cause)
6. **First**, we visited the museum. Then we had lunch. **Finally**, we went shopping.
7. The hotel was nice. **However**, the food was terrible. (opposition, en début de phrase et suivi d'une virgule)`
    },
    {
      title: "Expression écrite : an e-mail to your penfriend",
      level: 2,
      brevet: true,
      points: 10,
      statement: `You have received this message from Alex, your English penfriend:

> Hi! I'm coming to France in July with my family. Can you tell me about your town? What can we do there? And what did you do last weekend? Write soon! Alex

*(Message rédigé pour l'exercice.)*

Write your answer (80 to 100 words). You must:

- thank Alex and react to the news;
- describe your town and suggest two activities;
- say what you did last weekend;
- end your e-mail correctly.`,
      hints: ["Suggérer : You could..., We can..., What about + V-ing?", "N'oublie pas de changer de temps : présent pour la ville, prétérit pour le week-end dernier."],
      solution: `**Proposition de corrigé (97 mots)**

Hi Alex,

Thanks for your message. I'm so happy that you are coming to France!

I live in Annecy, a small town in the Alps. It is famous for its beautiful lake and its old streets. In July, we could go swimming, or we could rent bikes and ride around the lake. What about having a picnic in the mountains, too?

Last weekend, I played handball with my team on Saturday. On Sunday, it was raining, so I stayed at home and watched a film with my sister.

I look forward to seeing you!

Take care,

Camille

**Ce que le correcteur attend.**

- Les codes de l'e-mail amical : salutation, remerciement, formule finale, signature.
- Les quatre points de la consigne traités, dans des paragraphes distincts.
- Des temps variés et justes : présent (description), *could* et *What about + V-ing* (suggestions), prétérit (week-end dernier).
- Des connecteurs : *or, too, so, and*.`
    },
    {
      title: "Décrire et interpréter une affiche",
      level: 2,
      statement: `Tu dois présenter à l'oral l'affiche suivante (décrite ici pour l'exercice) :

*Une affiche de campagne. Au premier plan, une tortue de mer nage au milieu de sacs en plastique. À l'arrière-plan, on distingue une plage couverte de déchets. En haut, en grandes lettres : « Their home is not a bin ». En bas à droite, le logo d'une association de protection des océans.*

Rédige en anglais une présentation de 70 à 90 mots : nature du document, description organisée, message, avis personnel.`,
      hints: ["a sea turtle, plastic bags, rubbish, a slogan, a bin (une poubelle).", "Plan : présenter, décrire, interpréter, donner son avis."],
      solution: `**Proposition de corrigé (90 mots)**

This document is a poster made by an organisation which protects the oceans. In the foreground, a sea turtle is swimming among plastic bags. In the background, we can see a beach covered with rubbish. At the top, there is a slogan: "Their home is not a bin".

The aim of this poster is to make people think about pollution. It wants us to stop throwing plastic away. In my opinion, it is very effective because the turtle looks sad and lonely. It makes me want to use less plastic.

**Structure à retenir :** nature et auteur du document, description du premier plan vers l'arrière-plan (BE + -ING, *there is, we can see*), message (*the aim is to...*), opinion justifiée (*In my opinion... because...*).`
    },
    {
      title: "Objectif mention : présenter un projet à l'oral",
      level: 3,
      statement: `Tu présentes en anglais, pendant environ une minute trente, un projet mené au collège (ici : un potager créé par ta classe avec le professeur de SVT). C'est le type de prise de parole que tu peux aussi faire en langue vivante pendant l'épreuve orale du brevet.

Rédige le texte de ta présentation (120 à 140 mots) avec :

- une phrase d'accroche et l'annonce du plan ;
- trois parties clairement signalées (le projet, les difficultés, ce que tu as appris) ;
- au moins six connecteurs différents ;
- une conclusion avec ton avis et une phrase pour passer la parole au jury.`,
      hints: ["a vegetable garden (un potager), to grow vegetables, seeds (graines), to water (arroser).", "Annonce chaque partie : First of all... / Now let's move on to... / Finally..."],
      solution: `**Proposition de corrigé (139 mots)**

Good morning. Have you ever eaten a tomato that you grew yourself? I am going to talk about our school garden. First, I will present the project, then I will explain our difficulties, and finally I will tell you what I learnt.

First of all, the project started last September. With our science teacher, my class created a vegetable garden behind the canteen in order to understand how plants grow.

Now let's move on to the difficulties. Nothing grew because of the cold weather. Moreover, we often forgot to water the seeds. However, we did not give up.

Finally, I learnt a lot. Thanks to this project, I know how to work in a team, and I am more patient.

To conclude, I think every school should have a garden. Thank you for listening. Do you have any questions?

**Pourquoi ce texte atteint le niveau visé.**

- Plan annoncé puis respecté, avec des transitions explicites (*First of all, Now let's move on to, Finally, To conclude*).
- Connecteurs variés : *first, then, in order to, because of, moreover, however, thanks to*.
- Temps maîtrisés : futur pour l'annonce, prétérit pour le récit du projet, présent et *should* pour le bilan et l'avis.
- Une accroche sous forme de question et une phrase finale qui ouvre l'échange.`
    }
  ]
});
