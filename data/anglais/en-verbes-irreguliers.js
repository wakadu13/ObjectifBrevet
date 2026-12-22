OB.add({
  id: "en-verbes-irreguliers",
  subject: "anglais",
  theme: "Grammaire",
  title: "Les verbes irréguliers indispensables",
  order: 5,
  weight: 3,
  summary: `
## L'essentiel

Un verbe irrégulier ne forme pas son prétérit et son participe passé en **-ed**. Il a trois formes à connaître par cœur :

> **base verbale – prétérit – participe passé**
> *go – went – gone* (aller)

- Le **prétérit** (2e forme) sert au passé simple : *I **went** to London last year.*
- Le **participe passé** (3e forme) sert au present perfect (*I have **gone***) et à la voix passive (*It was **written** in 1850*).
- Après *did, didn't, to* et les modaux, on revient toujours à la **base verbale** : *Did you **see** it? I didn't **go**.*

La méthode efficace : apprendre les verbes **par familles de formes**, à voix haute, en récitant les trois formes d'un seul souffle.

## Famille 1 : trois formes identiques

*cut – cut – cut* (couper), *put* (mettre), *cost* (coûter), *hit* (frapper), *hurt* (blesser, faire mal), *let* (laisser), *shut* (fermer).

Cas particulier : *read – read – read* (lire) s'écrit pareil, mais le prétérit et le participe se prononcent comme *red*.

## Famille 2 : prétérit et participe identiques

| Modèle | Verbes |
|---|---|
| **-ought / -aught** | *buy – bought* (acheter), *bring – brought* (apporter), *think – thought* (penser), *fight – fought* (se battre), *catch – caught* (attraper), *teach – taught* (enseigner) |
| **voyelle raccourcie + t** | *keep – kept* (garder), *sleep – slept* (dormir), *feel – felt* (ressentir), *leave – left* (quitter, partir), *meet – met* (rencontrer), *mean – meant* (signifier), *lose – lost* (perdre) |
| **d devient t** | *send – sent* (envoyer), *spend – spent* (dépenser, passer du temps), *build – built* (construire), *lend – lent* (prêter) |
| **-old** | *tell – told* (dire, raconter), *sell – sold* (vendre) |
| **autres** | *have – had* (avoir), *make – made* (faire, fabriquer), *say – said* (dire), *pay – paid* (payer), *find – found* (trouver), *hear – heard* (entendre), *sit – sat* (s'asseoir), *stand – stood* (être debout), *understand – understood* (comprendre), *win – won* (gagner), *get – got* (obtenir), *hold – held* (tenir) |

## Famille 3 : base verbale et participe identiques

*come – came – come* (venir), *become – became – become* (devenir), *run – ran – run* (courir).

## Famille 4 : trois formes différentes

| Modèle | Verbes |
|---|---|
| **i – a – u** | *begin – began – begun* (commencer), *drink – drank – drunk* (boire), *sing – sang – sung* (chanter), *swim – swam – swum* (nager), *ring – rang – rung* (sonner) |
| **participe en -en** | *speak – spoke – spoken* (parler), *break – broke – broken* (casser), *choose – chose – chosen* (choisir), *steal – stole – stolen* (voler), *write – wrote – written* (écrire), *drive – drove – driven* (conduire), *ride – rode – ridden* (aller à vélo, à cheval), *eat – ate – eaten* (manger), *fall – fell – fallen* (tomber), *give – gave – given* (donner), *take – took – taken* (prendre), *forget – forgot – forgotten* (oublier), *see – saw – seen* (voir), *wake – woke – woken* (se réveiller) |
| **-ew – -own** | *know – knew – known* (savoir, connaître), *grow – grew – grown* (grandir, pousser), *throw – threw – thrown* (lancer), *fly – flew – flown* (voler dans les airs), *draw – drew – drawn* (dessiner) |
| **à part** | *be – was / were – been* (être), *do – did – done* (faire), *go – went – gone* (aller), *wear – wore – worn* (porter un vêtement) |

## Pièges classiques

- Inventer un prétérit en -ed : on écrit *bought, caught, went*, jamais « buyed », « catched », « goed ».
- Employer le participe à la place du prétérit : *I **saw** him* (et non « I seen him »), *I **did** it* (et non « I done it »).
- Employer le prétérit après *have* : *I have **eaten*** (et non « I have ate »).
- Confondre *fall – fell – fallen* (tomber) et *feel – felt – felt* (ressentir).
- Confondre *steal* (voler quelque chose) et *fly* (voler dans les airs).
- Confondre *say* et *tell* : on dit *say something* mais *tell **somebody** something*.
- Oublier que *bring* (apporter) donne *brought* et *buy* (acheter) donne *bought*.
`,
  cards: [
    { q: "be (être)", a: "*be – was / were – been*" },
    { q: "have (avoir) ; do (faire) ; go (aller)", a: "*have – had – had* ; *do – did – done* ; *go – went – gone*" },
    { q: "cut (couper) ; put (mettre) ; cost (coûter)", a: "Trois formes identiques : *cut – cut – cut* ; *put – put – put* ; *cost – cost – cost*" },
    { q: "hit (frapper) ; hurt (blesser) ; let (laisser) ; shut (fermer)", a: "Trois formes identiques : *hit, hurt, let, shut* ne changent pas." },
    { q: "read (lire) : formes et prononciation", a: "*read – read – read* ; le prétérit et le participe se prononcent comme *red*." },
    { q: "buy (acheter) ; bring (apporter) ; think (penser)", a: "*buy – bought – bought* ; *bring – brought – brought* ; *think – thought – thought*" },
    { q: "catch (attraper) ; teach (enseigner) ; fight (se battre)", a: "*catch – caught – caught* ; *teach – taught – taught* ; *fight – fought – fought*" },
    { q: "keep (garder) ; sleep (dormir) ; feel (ressentir)", a: "*keep – kept – kept* ; *sleep – slept – slept* ; *feel – felt – felt*" },
    { q: "leave (quitter, partir) ; meet (rencontrer) ; lose (perdre)", a: "*leave – left – left* ; *meet – met – met* ; *lose – lost – lost*" },
    { q: "send (envoyer) ; spend (dépenser, passer) ; build (construire)", a: "*send – sent – sent* ; *spend – spent – spent* ; *build – built – built*" },
    { q: "say (dire) ; tell (dire, raconter) ; sell (vendre)", a: "*say – said – said* ; *tell – told – told* ; *sell – sold – sold*" },
    { q: "make (faire, fabriquer) ; pay (payer) ; find (trouver)", a: "*make – made – made* ; *pay – paid – paid* ; *find – found – found*" },
    { q: "hear (entendre) ; sit (s'asseoir) ; stand (être debout)", a: "*hear – heard – heard* ; *sit – sat – sat* ; *stand – stood – stood*" },
    { q: "understand (comprendre) ; win (gagner) ; get (obtenir)", a: "*understand – understood – understood* ; *win – won – won* ; *get – got – got*" },
    { q: "come (venir) ; become (devenir) ; run (courir)", a: "*come – came – come* ; *become – became – become* ; *run – ran – run*" },
    { q: "begin (commencer) ; drink (boire) ; swim (nager)", a: "*begin – began – begun* ; *drink – drank – drunk* ; *swim – swam – swum*" },
    { q: "sing (chanter) ; ring (sonner)", a: "*sing – sang – sung* ; *ring – rang – rung*" },
    { q: "speak (parler) ; break (casser) ; choose (choisir)", a: "*speak – spoke – spoken* ; *break – broke – broken* ; *choose – chose – chosen*" },
    { q: "write (écrire) ; drive (conduire) ; ride (aller à vélo, à cheval)", a: "*write – wrote – written* ; *drive – drove – driven* ; *ride – rode – ridden*" },
    { q: "eat (manger) ; give (donner) ; fall (tomber)", a: "*eat – ate – eaten* ; *give – gave – given* ; *fall – fell – fallen*" },
    { q: "take (prendre) ; see (voir) ; forget (oublier)", a: "*take – took – taken* ; *see – saw – seen* ; *forget – forgot – forgotten*" },
    { q: "know (savoir, connaître) ; grow (grandir) ; throw (lancer)", a: "*know – knew – known* ; *grow – grew – grown* ; *throw – threw – thrown*" },
    { q: "fly (voler dans les airs) ; draw (dessiner) ; wear (porter un vêtement)", a: "*fly – flew – flown* ; *draw – drew – drawn* ; *wear – wore – worn*" },
    { q: "steal (voler, dérober) ; hold (tenir) ; mean (signifier)", a: "*steal – stole – stolen* ; *hold – held – held* ; *mean – meant – meant*" }
  ],
  qcm: [
    { q: "Prétérit de *buy* (acheter) ?", choices: ["buyed", "brought", "bought", "boght"], answer: 2, explain: "*buy – bought – bought*. Attention : *brought* est le prétérit de *bring* (apporter)." },
    { q: "Participe passé de *write* (écrire) ?", choices: ["written", "wrote", "writed", "writen"], answer: 0, explain: "*write – wrote – written*, avec deux t." },
    { q: "Yesterday, I ___ my keys on the bus.", choices: ["have lost", "losed", "lose", "lost"], answer: 3, explain: "*yesterday* impose le prétérit : *lose – lost – lost*." },
    { q: "Have you ever ___ a horse?", choices: ["rode", "ridden", "rided", "ride"], answer: 1, explain: "Present perfect : *have* + participe passé. *ride – rode – ridden*." },
    { q: "Quel verbe a trois formes identiques ?", choices: ["run", "sit", "put", "come"], answer: 2, explain: "*put – put – put*. Les autres changent : *ran, sat, came*." },
    { q: "She ___ me a secret last night.", choices: ["said", "told", "telled", "has told"], answer: 1, explain: "*tell somebody something* : *tell – told – told*. On dirait *She said something **to** me*." },
    { q: "Prétérit de *catch* (attraper) ?", choices: ["caught", "catched", "cought", "catch"], answer: 0, explain: "*catch – caught – caught*, comme *teach – taught*." },
    { q: "The window was ___ during the storm.", choices: ["broke", "breaked", "break", "broken"], answer: 3, explain: "Voix passive : *be* + participe passé. *break – broke – broken*." },
    { q: "He ___ on the ice and hurt his arm.", choices: ["felt", "fell", "fallen", "falled"], answer: 1, explain: "*fall – fell – fallen* (tomber). *felt* vient de *feel* (ressentir)." },
    { q: "Participe passé de *go* ?", choices: ["went", "goed", "gone", "going"], answer: 2, explain: "*go – went – gone*." },
    { q: "Did you ___ the film on TV last night?", choices: ["saw", "seen", "sees", "see"], answer: 3, explain: "Après *did*, toujours la base verbale." },
    { q: "Quelle série est correcte ?", choices: ["drink – drank – drunk", "drink – drunk – drank", "drink – drinked – drunk", "drink – drank – drank"], answer: 0, explain: "Modèle i – a – u : *drink – drank – drunk*, comme *begin, sing, swim*." },
    { q: "They have ___ in this house for ten years.", choices: ["live", "leaved", "lived", "left"], answer: 2, explain: "*live* (habiter) est régulier : *lived*. Ne pas confondre avec *leave – left – left* (quitter)." },
    { q: "Somebody has ___ my bike!", choices: ["flown", "stolen", "stole", "stealed"], answer: 1, explain: "*steal – stole – stolen* (dérober). *flown* vient de *fly* (voler dans les airs)." }
  ],
  exercises: [
    {
      title: "Compléter le tableau",
      level: 1,
      statement: `Recopie et complète chaque ligne (base verbale – prétérit – participe passé – traduction).

1. ___ – thought – ___ – ___
2. take – ___ – ___ – ___
3. ___ – ___ – known – ___
4. ___ – ___ – ___ – trouver
5. swim – ___ – ___ – ___
6. ___ – taught – ___ – ___
7. ___ – ___ – ___ – devenir
8. give – ___ – ___ – ___`,
      solution: `1. **think** – thought – **thought** – penser
2. take – **took** – **taken** – prendre
3. **know** – **knew** – known – savoir, connaître
4. **find** – **found** – **found** – trouver
5. swim – **swam** – **swum** – nager
6. **teach** – taught – **taught** – enseigner
7. **become** – **became** – **become** – devenir
8. give – **gave** – **given** – donner`
    },
    {
      title: "Prétérit ou participe passé ?",
      level: 2,
      statement: `Complète avec la bonne forme du verbe entre parenthèses, puis indique s'il s'agit d'un prétérit ou d'un participe passé.

1. We (eat) fish and chips in Brighton last summer.
2. I have never (fly) in a helicopter.
3. This song was (write) by a teenager.
4. She (not / understand) the question, so she (say) nothing.
5. Have you (do) your homework? — Yes, I (do) it an hour ago.
6. The match had already (begin) when we (get) to the stadium.`,
      hints: ["Après have, has, had ou be (passif) : participe passé.", "Après didn't : base verbale."],
      solution: `1. We **ate** fish and chips in Brighton last summer. (prétérit : *last summer*)
2. I have never **flown** in a helicopter. (participe passé : present perfect)
3. This song was **written** by a teenager. (participe passé : voix passive)
4. She **didn't understand** the question, so she **said** nothing. (base verbale après *didn't*, puis prétérit)
5. Have you **done** your homework? — Yes, I **did** it an hour ago. (participe passé après *have*, puis prétérit avec *ago*)
6. The match had already **begun** when we **got** to the stadium. (participe passé après *had*, puis prétérit)`
    },
    {
      title: "Compréhension de l'écrit : The lost wallet",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> Last Tuesday, Daniel left school at four o'clock and took the number 12 bus as usual. He sat at the back and read his book. When he got off, he saw something on the pavement: it was a brown wallet. He picked it up and found fifty pounds, a bank card and a photo of two children inside.
>
> Daniel thought about it for a minute. Then he ran to the police station and gave the wallet to an officer. He wrote his name and phone number on a form and went home.
>
> Two days later, the phone rang. An old lady spoke to Daniel's mother: she was the owner of the wallet. She came to their house, brought a huge chocolate cake and told Daniel that he was a very honest boy. He has never forgotten her smile.

**A. Answer in English with full sentences.**

1. What did Daniel do on the bus?
2. What did he find in the wallet?
3. Where did he take the wallet?
4. How did the old lady thank him?

**B. Langue.**

1. Relève dix prétérits irréguliers du texte et donne leur base verbale.
2. Relève un participe passé irrégulier et donne les trois formes du verbe.
3. Mets à la forme négative : *He gave the wallet to an officer.*
4. Pose la question dont la réponse est : *She brought a chocolate cake.*`,
      solution: `**A.**

1. He sat at the back (of the bus) and read his book.
2. He found fifty pounds, a bank card and a photo of two children.
3. He took it to the police station (and gave it to an officer).
4. She came to his house, brought a huge chocolate cake and told him (that) he was a very honest boy.

**B.**

1. Dix prétérits parmi : *left* (leave), *took* (take), *sat* (sit), *read* (read), *got* (get), *saw* (see), *was* (be), *found* (find), *thought* (think), *ran* (run), *gave* (give), *wrote* (write), *went* (go), *rang* (ring), *spoke* (speak), *came* (come), *brought* (bring), *told* (tell).
2. *forgotten* : *forget – forgot – forgotten*.
3. *He **didn't give** the wallet to an officer.*
4. *What **did she bring**?*

*Remarque :* *picked* est un prétérit régulier (pick + -ed). Dans les réponses A, le verbe de la question (*did ... do, did ... find*) redevient un prétérit dans la réponse (*sat, found*).`
    },
    {
      title: "Objectif mention : raconter à partir de mots imposés",
      level: 3,
      statement: `Rédige en anglais un récit au passé de 90 à 110 mots contenant obligatoirement les douze verbes suivants, tous conjugués au prétérit ou employés au participe passé :

*wake up, hear, think, take, run, see, fall, break, feel, come, tell, forget*

Souligne (ou mets en gras) les verbes imposés, puis vérifie chaque forme dans ta liste.`,
      hints: ["Commence par choisir une situation simple : un bruit dans la nuit, une chute à vélo, un retard.", "Varie : prétérit pour les actions, present perfect pour le bilan final."],
      solution: `**Proposition de corrigé (100 mots)**

Last Sunday, I **woke up** very early because I **heard** a strange noise in the garden. I **thought** it was a fox, so I **took** my torch and **ran** outside. Then I **saw** my little brother at the top of the apple tree! He wanted to pick an apple for breakfast.

Suddenly, a branch cracked and he **fell** on the grass. Luckily, he had not **broken** anything, but he **felt** dizzy for a few minutes. My mother **came** immediately and **told** him never to climb alone again.

I am sure he has not **forgotten** that morning, and I haven't either!

**Vérification des formes.** *wake – woke – woken* ; *hear – heard* ; *think – thought* ; *take – took* ; *run – ran* ; *see – saw* ; *fall – fell* ; *break – broke – broken* (ici participe, après *had*) ; *feel – felt* ; *come – came* ; *tell – told* ; *forget – forgot – forgotten* (participe, après *has*).

Le récit alterne le prétérit (actions successives et datées) et les temps composés avec participe passé (*had not broken, has not forgotten*), ce qui montre que tu sais employer les deux colonnes de la liste.`
    }
  ]
});
