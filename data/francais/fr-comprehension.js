OB.add({
  id: "fr-comprehension",
  subject: "francais",
  theme: "Méthode de l'épreuve",
  title: "Compréhension et interprétation : répondre aux questions sur le texte et l'image",
  order: 20,
  weight: 3,
  summary: `
## L'épreuve de français en bref

L'épreuve dure **3 heures** et repose sur un **texte littéraire**, parfois accompagné d'une **image**.

| Temps | Contenu |
|---|---|
| **Première partie** (1 h 10) | Questions de **grammaire et compétences linguistiques** (avec une réécriture) et questions de **compréhension et compétences d'interprétation** sur le texte et l'image |
| **Dictée** (20 min) | Un texte en lien avec celui de l'épreuve |
| **Seconde partie** (1 h 30) | **Rédaction** : sujet d'imagination ou sujet de réflexion, au choix |

Dans la répartition habituelle des points, les questions comptent pour environ la moitié de la note, la rédaction pour quatre dixièmes et la dictée pour un dixième. Le **barème** indiqué en face de chaque question dit la longueur attendue : une question à 1 point demande une phrase ou deux, une question à 4 ou 6 points demande un vrai paragraphe.

## Avant de répondre

1. Lis le **paratexte** : chapeau, auteur, titre, date, notes de vocabulaire. Il donne le genre, l'époque, la situation.
2. Lis le texte **deux fois**, crayon en main : qui ? où ? quand ? quoi ? quel ton ?
3. Lis **toutes** les questions avant de commencer : elles suivent en général l'ordre du texte et vont du plus simple (repérer) au plus difficile (interpréter, donner son avis).

## La méthode de réponse

> Une réponse complète = **une affirmation** qui reprend les mots de la question + **une citation** entre guillemets + **une explication** qui montre ce que la citation prouve.

Exemple. *Question : quel sentiment le personnage éprouve-t-il ?* « Le personnage éprouve de la peur : ses mains "tremblaient" et il "n'osait plus respirer". Ces réactions physiques montrent qu'il est paralysé par l'angoisse. »

Les types de questions :

| Consigne | Ce qu'on attend |
|---|---|
| **Relevez, citez** | Des mots du texte, entre guillemets, avec le numéro de ligne |
| **Expliquez, justifiez, montrez que** | Une idée prouvée par des citations **commentées** |
| **Comment… ? Par quels procédés… ?** | Des outils d'analyse nommés (figure, temps, type de phrase, champ lexical) et leur **effet** |
| **Selon vous, à votre avis** | Une réponse personnelle, mais **argumentée** à partir du texte |

Citer correctement : guillemets, citation **courte** et exacte, intégrée dans ta phrase ; coupe signalée par […].

## Lire l'implicite

Les meilleures copies comprennent ce que le texte **suggère sans le dire** : un geste qui trahit une émotion, un silence, une phrase ironique, un détail symbolique. Demande-toi toujours : *pourquoi l'auteur a-t-il écrit ce détail ?*

## Analyser l'image

| Étape | Questions à se poser |
|---|---|
| **Identifier** | Nature (peinture, photographie, affiche, dessin de presse, photogramme de film), auteur, date, titre |
| **Décrire** | Que voit-on au **premier plan**, au **second plan**, à l'**arrière-plan** ? Quelles lignes guident le regard ? |
| **Analyser** | **Cadrage** (plan d'ensemble, plan moyen, gros plan), **angle** (plongée : vue d'en haut ; contre-plongée : vue d'en bas), **couleurs** (chaudes, froides, contrastes), **lumière** |
| **Interpréter** | Quelle impression, quel message ? |
| **Relier au texte** | L'image **illustre**-t-elle le texte, le **complète**-t-elle, ou s'y **oppose**-t-elle ? Points communs **et** différences |

## Pièges classiques

- Répondre par un mot ou sans phrase verbale : toute réponse est **rédigée**.
- **Paraphraser** : redire le texte avec d'autres mots au lieu de l'expliquer.
- Citer sans commenter, ou commenter sans citer.
- Recopier trois lignes entières au lieu de choisir les mots utiles.
- Écrire « l'auteur dit que » quand c'est le narrateur ou un personnage qui parle.
- Passer trop de temps sur une question à 1 point et bâcler celle à 6 points.
- Pour l'image : se contenter de décrire, sans interpréter ni comparer avec le texte.
`,
  cards: [
    { q: "Combien de temps dure l'épreuve de français du brevet, et quelles sont ses parties ?", a: "**3 heures** : questions sur le texte et l'image (grammaire, compréhension) en 1 h 10, dictée de 20 min, puis rédaction en 1 h 30." },
    { q: "Quels sont les deux grands types de questions sur le texte ?", a: "« Grammaire et compétences linguistiques » (dont une réécriture) et « compréhension et compétences d'interprétation »." },
    { q: "Quelle est la structure d'une réponse complète à une question de compréhension ?", a: "**Affirmation** (qui reprend les mots de la question) + **citation** entre guillemets + **explication** de ce qu'elle prouve." },
    { q: "Qu'est-ce que le paratexte ?", a: "Tout ce qui entoure le texte : chapeau introductif, nom de l'auteur, titre, date, notes. À lire **en premier**." },
    { q: "Comment le barème aide-t-il à répondre ?", a: "Le nombre de points indique la **longueur** et le nombre d'éléments attendus : plus il y a de points, plus la réponse doit être développée." },
    { q: "Qu'est-ce que la paraphrase, et pourquoi faut-il l'éviter ?", a: "Redire le texte avec d'autres mots **sans l'expliquer**. Elle ne montre aucune compréhension et ne rapporte pas de points." },
    { q: "Comment présenter une citation ?", a: "Entre **guillemets**, courte, exacte, intégrée à la phrase, avec la ligne ; une coupe se signale par **[…]**." },
    { q: "Qu'est-ce que l'implicite d'un texte ?", a: "Ce que le texte **suggère sans le dire** explicitement : sentiments cachés, sous-entendus, ironie, symboles." },
    { q: "Quels sont les trois plans d'une image ?", a: "Le **premier plan** (le plus proche), le **second plan** et l'**arrière-plan** (le plus lointain)." },
    { q: "Quelle différence entre plongée et contre-plongée ?", a: "**Plongée** : sujet vu d'en haut (il paraît petit, écrasé). **Contre-plongée** : vu d'en bas (il paraît grand, puissant)." },
    { q: "Quelles sont les couleurs chaudes et les couleurs froides ?", a: "**Chaudes** : rouge, orange, jaune. **Froides** : bleu, vert, violet." },
    { q: "Quelles sont les étapes de l'analyse d'une image ?", a: "**Identifier** (nature, auteur, date), **décrire** (plans, lignes), **analyser** (cadrage, couleurs, lumière), **interpréter**, puis **relier au texte**." },
    { q: "Quels peuvent être les liens entre l'image et le texte ?", a: "L'image peut **illustrer** le texte, le **compléter** (elle ajoute un élément) ou s'y **opposer** (elle donne une autre vision)." },
    { q: "Comment répondre à une question commençant par « Selon vous » ?", a: "Par un avis personnel **argumenté** : on prend position et on justifie en s'appuyant sur le texte." }
  ],
  qcm: [
    { q: "Une question vaut 1 point et demande : « Où se déroule la scène ? » La meilleure réponse est :", choices: ["« Dans une cuisine. »", "« La scène se déroule dans une cuisine, comme l'indique la ligne 8 : “La cuisine sentait le café”. »", "Un paragraphe de dix lignes sur l'importance des lieux", "« Ligne 8. »"], answer: 1, explain: "Une phrase complète qui reprend la question et s'appuie sur une courte citation : c'est exactement la longueur attendue pour 1 point." },
    { q: "Lequel de ces éléments faut-il lire en premier ?", choices: ["La dernière question", "Le sujet de rédaction", "La dictée", "Le paratexte (chapeau, auteur, date)"], answer: 3, explain: "Le paratexte donne le genre, l'époque et la situation : il évite de nombreux contresens." },
    { q: "« Montrez que le personnage est inquiet. » Quelle réponse est une paraphrase à éviter ?", choices: ["« Le personnage regarde par la fenêtre puis il s'assoit et il se relève. »", "« L'inquiétude se lit dans ses gestes : il “se relève aussitôt”, incapable de rester en place. »", "« Les phrases courtes et les questions sans réponse traduisent son agitation. »", "« Le champ lexical de la peur (“trembler”, “pâle”) révèle son inquiétude. »"], answer: 0, explain: "La première réponse raconte le texte sans rien prouver. Les trois autres citent ou nomment un procédé et l'interprètent." },
    { q: "Dans une image, un personnage photographié d'en bas paraît imposant. L'angle de vue est :", choices: ["une plongée", "un gros plan", "une contre-plongée", "un plan d'ensemble"], answer: 2, explain: "La contre-plongée (vue d'en bas) grandit le sujet ; la plongée (vue d'en haut) l'écrase." },
    { q: "« Elle s'essuya longuement les mains, qui n'étaient pas mouillées. » Que suggère implicitement ce geste ?", choices: ["Elle est maniaque de la propreté", "Elle cherche à cacher son émotion en s'occupant les mains", "Elle a renversé de l'eau", "Elle a froid"], answer: 1, explain: "Le détail « qui n'étaient pas mouillées » montre que le geste est inutile : il sert à masquer un trouble. C'est de l'implicite." },
    { q: "Pour une question à 6 points commençant par « Selon vous », on attend :", choices: ["une seule phrase", "un simple « oui » ou « non »", "le résumé du texte", "un paragraphe organisé, avec un avis justifié par des éléments du texte"], answer: 3, explain: "Le nombre de points et la consigne appellent une réponse développée, personnelle et argumentée." },
    { q: "Le rouge, l'orange et le jaune sont des couleurs :", choices: ["chaudes", "froides", "neutres", "complémentaires entre elles"], answer: 0, explain: "Ce sont les couleurs chaudes ; bleu, vert et violet sont les couleurs froides." },
    { q: "Comment signale-t-on que l'on a coupé une citation ?", choices: ["Par des parenthèses vides", "Par trois points d'exclamation", "Par des points de suspension entre crochets […]", "On ne le signale pas"], answer: 2, explain: "Les crochets avec points de suspension indiquent qu'un passage a été retiré de la citation." },
    { q: "« Comparez l'image et le texte. » Une bonne réponse :", choices: ["décrit seulement l'image", "résume seulement le texte", "dit que l'image est jolie", "relève des points communs et des différences, puis en tire une interprétation"], answer: 3, explain: "Comparer, c'est confronter les deux documents : ressemblances, différences, et ce que l'image apporte au texte." },
    { q: "Dans l'épreuve de français, la rédaction dure :", choices: ["1 h 30", "20 minutes", "1 h 10", "3 heures"], answer: 0, explain: "La seconde partie de l'épreuve (rédaction) dure 1 h 30 ; l'ensemble de l'épreuve dure 3 heures." }
  ],
  exercises: [
    {
      title: "Améliorer des réponses",
      level: 1,
      statement: `**Texte rédigé pour l'exercice.**

> Le chien attendait devant la grille depuis le matin. Quand la voiture tourna enfin au bout du chemin, il se dressa, les oreilles droites, la queue battant l'air comme un fouet. Mais ce ne fut pas le garçon qui descendit. Le chien flaira l'homme, recula, et retourna se coucher devant la grille, le museau entre les pattes, les yeux tournés vers la route.

Un élève a donné les réponses suivantes. Dire ce qui ne va pas dans chacune, puis la récrire correctement.

1. *Question : Qui le chien attend-il ?* — Réponse de l'élève : « Le garçon. »
2. *Question : Montrez que le chien est d'abord plein d'espoir.* — Réponse de l'élève : « Le chien se lève quand la voiture arrive et il remue la queue. »
3. *Question : Quel sentiment le chien éprouve-t-il à la fin du texte ? Justifiez.* — Réponse de l'élève : « Il est triste, ça se voit. »`,
      hints: ["Rappelle-toi la structure : affirmation, citation, explication."],
      solution: `**1.** *Défaut* : la réponse n'est pas rédigée (pas de phrase) et n'est pas justifiée.

*Réponse corrigée* : « Le chien attend un garçon, sans doute son jeune maître : le narrateur précise en effet que "ce ne fut pas le garçon qui descendit", ce qui montre que c'était lui que l'animal espérait. »

**2.** *Défaut* : c'est une **paraphrase**. L'élève raconte le texte sans citer ni expliquer.

*Réponse corrigée* : « Le chien est d'abord plein d'espoir : à l'arrivée de la voiture, "il se dressa, les oreilles droites". Son corps tout entier est tendu vers celui qu'il attend. La comparaison "la queue battant l'air comme un fouet" traduit la vivacité de sa joie. L'adverbe "enfin" souligne en outre la longueur de l'attente. »

**3.** *Défaut* : la réponse est vague (« ça se voit »), sans citation, et emploie un langage familier.

*Réponse corrigée* : « À la fin du texte, le chien éprouve une profonde déception, mais il ne renonce pas. Il "retourna se coucher […], le museau entre les pattes" : cette posture abattue exprime sa tristesse. Cependant, ses "yeux tournés vers la route" montrent qu'il continue d'attendre : sa fidélité est plus forte que sa déception. »`
    },
    {
      title: "Le départ",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Texte rédigé pour l'exercice.** Maïa, seize ans, a toujours vécu sur une île avec sa grand-mère. Elle doit partir sur le continent pour entrer au lycée.

> À cinq heures, la sirène du bateau appela une première fois. Maïa ne bougea pas. Assise sur la dernière marche de l'escalier, sa valise entre les genoux, elle regardait sa grand-mère plier pour la troisième fois le même torchon.
>
> — Tu as pris ton écharpe ? demanda la vieille femme sans se retourner. Là-bas, il paraît qu'il fait froid dès septembre.
>
> — Oui, Mamé.
>
> — Et l'argent, tu l'as mis où je t'ai dit ?
>
> — Oui, Mamé.
>
> La cuisine sentait le café et le poisson séché, comme tous les matins depuis seize ans. Sur le mur, le calendrier des pêcheurs n'avait pas été tourné depuis juin. Maïa aurait voulu emporter cette odeur, ce calendrier en retard, et jusqu'au bruit de la mer contre la digue, qu'elle n'entendait plus à force de l'entendre.
>
> La sirène retentit une deuxième fois. Alors la grand-mère posa le torchon, s'essuya longuement les mains, qui n'étaient pas mouillées, et dit d'une voix un peu trop forte :
>
> — Eh bien, file. Tu vas le manquer, ton lycée.
>
> Elle n'ajouta rien. Mais quand Maïa, sur le pont, chercha la maison des yeux, elle vit qu'on avait accroché à la fenêtre de la cuisine, comme un drapeau, le torchon blanc.

1. Où et à quel moment la scène se déroule-t-elle ? Quel événement se prépare ? (2 points)
2. Relevez trois gestes ou attitudes de la grand-mère qui trahissent son émotion. Pourquoi, selon vous, ne l'exprime-t-elle pas directement ? (3 points)
3. Que remarquez-vous dans les répliques des deux personnages ? Que révèle ce dialogue sur ce qu'elles éprouvent ? (2 points)
4. « Maïa aurait voulu emporter cette odeur […] qu'elle n'entendait plus à force de l'entendre. » Quels sentiments Maïa éprouve-t-elle au moment de partir ? Expliquez l'expression « qu'elle n'entendait plus à force de l'entendre ». (2,5 points)
5. Comment comprenez-vous la dernière phrase ? Quel rôle le torchon joue-t-il dans l'ensemble du texte ? (2,5 points)`,
      hints: ["Question 2 : cherche les gestes inutiles ou répétés.", "Question 5 : le torchon apparaît trois fois. Compare ses trois apparitions."],
      solution: `**1.** La scène se déroule dans la **cuisine** d'une maison située sur une île, « à cinq heures » du matin (« comme tous les matins »), au moment où « la sirène du bateau » appelle les passagers. Il se prépare une **séparation** : Maïa va quitter sa grand-mère et son île pour entrer au lycée sur le continent (« Là-bas »).

**2.** Trois signes trahissent l'émotion de la grand-mère (trois attendus parmi) :

- elle plie « pour la troisième fois le même torchon » : ce geste répété et inutile lui occupe les mains ;
- elle parle « sans se retourner », pour ne pas montrer son visage ;
- elle « s'essuya longuement les mains, qui n'étaient pas mouillées » : encore un geste sans utilité, qui retarde le moment de l'adieu ;
- elle parle « d'une voix un peu trop forte », pour empêcher sa voix de trembler.

Elle ne dit pas sa peine par **pudeur**, et sans doute pour ne pas rendre le départ plus difficile à sa petite-fille : elle veut rester forte et la pousse même à partir (« Eh bien, file »).

**3.** La grand-mère ne pose que des questions **pratiques** (l'écharpe, l'argent) et Maïa répond deux fois par la même phrase très brève : « Oui, Mamé. » Aucune des deux ne parle de ce qui compte vraiment. Ce dialogue banal et répétitif montre qu'elles sont trop émues pour dire leur tristesse : les recommandations de la grand-mère sont sa manière d'exprimer son affection et son inquiétude, et les réponses minimales de Maïa révèlent une gorge nouée.

**4.** Maïa éprouve de la **tristesse** et déjà de la **nostalgie** : le conditionnel passé « aurait voulu emporter » exprime un souhait irréalisable. Elle est attachée aux détails les plus humbles de sa vie, que l'énumération rassemble : l'« odeur », le « calendrier en retard », le « bruit de la mer ». L'expression « qu'elle n'entendait plus à force de l'entendre » signifie que ce bruit lui était si habituel qu'elle n'y prêtait plus attention : c'est au moment de le perdre qu'elle en mesure la valeur. Le départ lui fait redécouvrir son quotidien.

**5.** La grand-mère a accroché le torchon à la fenêtre pour que Maïa le voie depuis le bateau : c'est un **signe d'adieu** et d'amour, le message qu'elle n'a pas su dire avec des mots (« Elle n'ajouta rien »). La comparaison « comme un drapeau » en fait un signal visible de loin, et sa couleur blanche évoque le mouchoir que l'on agite sur le quai. Le torchon traverse tout le texte : objet banal que la grand-mère plie nerveusement, puis qu'elle « posa » quand il faut se séparer, il devient à la fin un **symbole** de sa tendresse. Le connecteur « Mais » marque ce retournement : le silence n'était pas de l'indifférence.`
    },
    {
      title: "Du texte à l'image",
      level: 2,
      brevet: true,
      points: 6,
      statement: `On associe au texte « Le départ » (exercice précédent) le document suivant.

**Image décrite pour l'exercice.** Photographie en noir et blanc, prise depuis le pont arrière d'un bateau. Au premier plan, à droite, une adolescente vue de dos est accoudée au bastingage ; une valise est posée à ses pieds. Au second plan, la mer, traversée par la ligne blanche du sillage, qui part du bas de l'image et conduit le regard vers l'arrière-plan. À l'arrière-plan, au centre, une île très petite et sombre. Le ciel, clair et vide, occupe les deux tiers supérieurs de l'image.

1. Décrivez la composition de cette photographie en distinguant les plans. Quelle ligne guide le regard ? (2 points)
2. Quels effets produisent le choix de montrer le personnage de dos et la place accordée au ciel ? (2 points)
3. Cette image pourrait-elle illustrer le texte ? Relevez deux points communs et une différence. (2 points)`,
      solution: `**1.** La photographie est construite sur trois plans. Au **premier plan**, à droite, une adolescente de dos, accoudée au bastingage, avec sa valise. Au **second plan**, la mer. À l'**arrière-plan**, une île petite et sombre, sous un ciel immense. La **ligne blanche du sillage** relie le premier plan à l'arrière-plan : elle guide le regard du spectateur de la jeune fille vers l'île, et matérialise le chemin parcouru, la distance qui grandit.

**2.** Le personnage est vu **de dos** : on ne voit pas son visage, on doit donc deviner ses émotions, et l'on regarde dans la même direction que lui, ce qui favorise l'identification. Le **ciel vide**, qui occupe les deux tiers de l'image, rend l'île et la jeune fille toutes petites : il donne une impression de solitude et d'immensité, peut-être aussi d'avenir ouvert et inconnu. Le noir et blanc et le contraste entre l'île sombre et le ciel clair renforcent la mélancolie de la scène.

**3.** Oui, l'image pourrait illustrer la fin du texte. **Points communs** : une adolescente avec une valise sur le pont d'un bateau, comme Maïa ; elle regarde l'île qu'elle quitte, de même que Maïa « chercha la maison des yeux » ; dans les deux cas, l'émotion n'est pas montrée directement (pudeur du texte, personnage de dos). **Différence** : sur la photographie, l'île est si lointaine qu'on ne distingue ni maison ni fenêtre ; le torchon blanc, signe d'amour de la grand-mère, est absent. L'image insiste sur la solitude du départ, alors que le texte s'achève sur un lien maintenu.`
    },
    {
      title: "Objectif mention : la question d'interprétation développée",
      level: 3,
      statement: `Relire le texte « Le départ ».

Question : **comment ce texte parvient-il à émouvoir le lecteur alors que les personnages ne disent presque rien de leurs sentiments ?**

Rédiger une réponse organisée d'une quinzaine de lignes, comme on l'attend pour la question la plus importante de l'épreuve (4 à 6 points). Elle comportera une phrase d'introduction, deux ou trois idées appuyées sur des citations analysées, et une phrase de conclusion.`,
      hints: ["Cherche trois « porte-parole » des sentiments : les gestes, les objets, le dialogue.", "Nomme les procédés : énumération, répétition, comparaison, conditionnel, connecteur."],
      solution: `**Réponse rédigée (exemple)**

Ce texte raconte une séparation sans presque jamais nommer la tristesse : c'est précisément cette retenue qui le rend émouvant. Tout d'abord, les sentiments passent par les **gestes** plutôt que par les mots. La grand-mère plie « pour la troisième fois le même torchon » et s'essuie des mains « qui n'étaient pas mouillées » : ces gestes inutiles, que le narrateur souligne discrètement, trahissent un trouble qu'elle s'efforce de cacher, tout comme sa voix « un peu trop forte ». Ensuite, le **dialogue** dit autre chose que ce qu'il semble dire. Les questions sur l'écharpe et l'argent, auxquelles Maïa répond deux fois « Oui, Mamé », paraissent banales ; mais le lecteur comprend que ces recommandations sont la seule façon dont la vieille femme sait dire « je t'aime » et « j'ai peur pour toi ». Enfin, les **objets** portent l'émotion. L'énumération de ce que Maïa « aurait voulu emporter », au conditionnel du regret, transforme une odeur de café et un « calendrier en retard » en trésors. Surtout, le torchon, simple linge de cuisine au début, devient dans la dernière phrase, grâce à la comparaison « comme un drapeau », un signe d'adieu visible depuis la mer. Le connecteur « Mais » renverse alors le silence de la grand-mère en déclaration d'amour. Ainsi, parce que le texte ne dit pas les sentiments mais les laisse deviner, le lecteur accomplit lui-même le chemin vers l'émotion, et il est d'autant plus touché qu'il a compris sans qu'on lui explique.

**Ce qui fait la différence pour la mention**

- Une **idée directrice** (la retenue crée l'émotion) annoncée d'emblée et reprise en conclusion.
- Des idées **classées** (gestes, dialogue, objets) et reliées par des connecteurs.
- Des citations **courtes**, intégrées aux phrases, et des procédés **nommés** (énumération, conditionnel, comparaison, connecteur).
- La prise en compte de l'**implicite** et de l'effet sur le lecteur.`
    }
  ]
});
