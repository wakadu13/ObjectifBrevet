OB.add({
  id: "svt-systeme-nerveux",
  subject: "svt",
  theme: "Le corps humain et la santé",
  title: "Système nerveux et comportements responsables",
  order: 6,
  weight: 2,
  summary: `
## L'essentiel

Le système nerveux permet de **percevoir** l'environnement et d'y **répondre** par des mouvements adaptés. Son fonctionnement repose sur des cellules spécialisées, les **neurones**. Il peut être perturbé par la fatigue, certaines substances ou des stimulations trop fortes : d'où l'importance de comportements responsables.

## Du stimulus au mouvement

| Étape | Organe | Rôle |
|---|---|---|
| 1 | **Récepteur sensoriel** (œil, oreille, peau…) | capte le **stimulus** et le transforme en message nerveux |
| 2 | **Nerf sensitif** | conduit le message nerveux sensitif vers les centres nerveux |
| 3 | **Centres nerveux** (cerveau, moelle épinière) | analysent les messages et élaborent une réponse |
| 4 | **Nerf moteur** | conduit le message nerveux moteur vers le muscle |
| 5 | **Effecteur** (muscle) | se contracte : c'est le mouvement |

> Stimulus → récepteur → nerf sensitif → centre nerveux → nerf moteur → muscle.

Dans le cerveau, les messages sont traités par des zones spécialisées du cortex, les **aires cérébrales** (aire visuelle, aire motrice…), qui communiquent entre elles. La perception se fait donc dans le **cerveau** : l'œil capte, le cerveau « voit ».

## Le neurone et la synapse

Un **neurone** comprend un corps cellulaire (avec le noyau), des prolongements courts, les dendrites, et un prolongement long, l'**axone**. Les nerfs sont des faisceaux d'axones. Chaque neurone est connecté à de très nombreux autres : ils forment des **réseaux**.

Le long d'un neurone, le message nerveux est de nature **électrique**. Entre deux neurones, il n'y a pas de contact : la zone de communication s'appelle une **synapse**.

> À la synapse, le message est transmis par des **messagers chimiques** (neurotransmetteurs), libérés par le premier neurone et captés par des récepteurs du second. Le message ne passe que dans **un seul sens**.

## Ce qui perturbe le système nerveux

- **Alcool, cannabis et autres drogues** : ces substances agissent au niveau des **synapses**, en modifiant la transmission des messages. Conséquences : perception faussée, **temps de réaction allongé**, coordination diminuée, et pour certaines une dépendance.
- **Fatigue et manque de sommeil** : baisse de l'attention et de la mémoire. Pendant le sommeil, le cerveau consolide les apprentissages ; un adolescent a besoin d'environ **9 heures** de sommeil par nuit.
- **Écrans le soir** : leur lumière retarde l'endormissement.
- **Sons trop intenses ou trop prolongés** : ils détruisent des cellules réceptrices de l'oreille interne, qui **ne se renouvellent pas** ; la perte d'audition est définitive.

## Méthode : exploiter une mesure de temps de réaction

1. Comparer les valeurs avec et sans le facteur étudié (calculer un écart ou un pourcentage).
2. Relier le résultat au trajet du message nerveux : si le temps augmente, c'est que le traitement ou la transmission des messages est ralenti.
3. Conclure sur le comportement à adopter.

## Pièges classiques

- Confondre nerf sensitif (du récepteur **vers** le centre nerveux) et nerf moteur (du centre nerveux **vers** le muscle).
- Écrire que le message « saute » ou que l'électricité traverse la synapse : la transmission y est **chimique**.
- Oublier la moelle épinière : c'est un centre nerveux, comme le cerveau.
`,
  cards: [
    { q: "Qu'est-ce qu'un stimulus ?", a: "Un élément de l'environnement (lumière, son, pression, chaleur…) capable d'exciter un récepteur sensoriel." },
    { q: "Quel est le rôle d'un récepteur sensoriel ?", a: "Capter un stimulus et le transformer en message nerveux sensitif." },
    { q: "Quels sont les deux centres nerveux ?", a: "Le cerveau (plus largement l'encéphale) et la moelle épinière." },
    { q: "Dans quel sens circule un message nerveux sensitif ?", a: "Du récepteur sensoriel vers les centres nerveux, par un nerf sensitif." },
    { q: "Dans quel sens circule un message nerveux moteur ?", a: "Des centres nerveux vers les muscles, par un nerf moteur." },
    { q: "Donne le trajet complet du message nerveux lors d'un mouvement en réponse à un stimulus.", a: "Stimulus → récepteur → nerf sensitif → centre nerveux → nerf moteur → muscle (effecteur)." },
    { q: "De quoi est constitué un neurone ?", a: "D'un corps cellulaire contenant le noyau, de dendrites et d'un long prolongement, l'axone." },
    { q: "Qu'est-ce qu'une synapse ?", a: "La zone de communication entre deux neurones (ou entre un neurone et une cellule musculaire)." },
    { q: "Comment le message nerveux franchit-il la synapse ?", a: "Grâce à des messagers chimiques, les neurotransmetteurs, libérés par un neurone et captés par le suivant." },
    { q: "Quelle est la nature du message nerveux le long d'un neurone ?", a: "Électrique." },
    { q: "Où agissent les drogues et l'alcool dans le système nerveux ?", a: "Au niveau des synapses : ils perturbent la transmission des messages nerveux." },
    { q: "Qu'est-ce qu'une aire cérébrale ?", a: "Une zone du cortex spécialisée dans une fonction (vision, audition, motricité…)." },
    { q: "Pourquoi une perte d'audition due au bruit est-elle définitive ?", a: "Les cellules réceptrices de l'oreille interne détruites ne se renouvellent pas." },
    { q: "Quel est le besoin de sommeil d'un adolescent ?", a: "Environ 9 heures par nuit ; le sommeil permet notamment de consolider la mémoire." }
  ],
  qcm: [
    { q: "L'organe qui transforme un stimulus en message nerveux est :", choices: ["le muscle", "le nerf moteur", "le récepteur sensoriel", "la moelle épinière"], answer: 2, explain: "L'œil, l'oreille ou la peau contiennent des récepteurs qui créent le message nerveux sensitif." },
    { q: "Un nerf moteur conduit les messages :", choices: ["des centres nerveux vers les muscles", "des récepteurs vers le cerveau", "d'un muscle à un autre", "de l'œil vers la moelle épinière"], answer: 0, explain: "Le message moteur part du centre nerveux et commande la contraction du muscle." },
    { q: "Au niveau d'une synapse, le message est transmis par :", choices: ["un courant électrique continu", "un contact direct entre les neurones", "le sang", "des messagers chimiques"], answer: 3, explain: "Les neurotransmetteurs libérés par le premier neurone se fixent sur des récepteurs du second." },
    { q: "Après une section accidentelle du nerf moteur d'un doigt, la personne :", choices: ["ne sent plus rien dans ce doigt mais peut le bouger", "ne peut plus bouger ce doigt", "ne voit plus son doigt", "bouge son doigt plus vite"], answer: 1, explain: "Le message moteur ne parvient plus au muscle ; la sensibilité dépend du nerf sensitif." },
    { q: "L'alcool augmente le temps de réaction car il :", choices: ["détruit les muscles", "accélère le message nerveux", "perturbe la transmission des messages nerveux au niveau des synapses", "bloque la circulation du sang"], answer: 2, explain: "Le traitement de l'information par le cerveau est ralenti : la réponse arrive plus tard." },
    { q: "La perception visuelle a lieu :", choices: ["dans l'œil", "dans le cerveau, au niveau de l'aire visuelle", "dans le nerf optique", "dans la moelle épinière"], answer: 1, explain: "L'œil capte la lumière ; c'est le cerveau qui analyse les messages et construit l'image perçue." },
    { q: "Un nerf est constitué :", choices: ["d'un faisceau d'axones de neurones", "de fibres musculaires", "de vaisseaux sanguins", "d'un seul neurone géant"], answer: 0, explain: "Les axones de nombreux neurones sont regroupés en faisceaux pour former un nerf." },
    { q: "Écouter de la musique très fort au casque pendant des heures peut provoquer une surdité car :", choices: ["le tympan fond", "le nerf auditif s'allonge", "le cerveau s'habitue", "des cellules réceptrices de l'oreille interne sont détruites et ne se renouvellent pas"], answer: 3, explain: "Ces cellules sont en nombre limité : chaque destruction est définitive." },
    { q: "Une voiture roule à 90 km/h, soit 25 m/s. Pendant un temps de réaction de 1 s, elle parcourt :", choices: ["9 m", "90 m", "25 m", "2,5 m"], answer: 2, explain: "$d = v \\times t = 25 \\times 1 = 25$ m, parcourus avant même que le freinage commence." },
    { q: "Le manque de sommeil chez un collégien entraîne surtout :", choices: ["une augmentation de la force musculaire", "une baisse de l'attention et de la mémorisation", "une meilleure audition", "une accélération du message nerveux"], answer: 1, explain: "Le sommeil est nécessaire à la récupération du cerveau et à la consolidation des apprentissages." }
  ],
  exercises: [
    {
      title: "Attraper une balle",
      level: 1,
      statement: `Un gardien de but voit le ballon arriver et tend les bras pour l'arrêter.

1. Quel est le stimulus ? Quel est l'organe récepteur ?
2. Quel organe est l'effecteur de ce mouvement ?
3. Reconstituer dans l'ordre le trajet du message nerveux à l'aide des mots suivants : nerf moteur, cerveau, muscles des bras, œil, nerf sensitif (nerf optique).
4. Préciser la nature du message qui circule dans chacun des deux nerfs.`,
      solution: `**1.** Le stimulus est la **lumière** renvoyée par le ballon (l'image du ballon). Le récepteur est l'**œil** (sa rétine).

**2.** Les effecteurs sont les **muscles des bras**.

**3.** Œil → nerf sensitif (nerf optique) → cerveau → nerf moteur → muscles des bras. (Le message moteur passe par la moelle épinière avant d'atteindre les nerfs des bras.)

**4.** Dans le nerf optique circule un message nerveux **sensitif** ; dans le nerf moteur, un message nerveux **moteur**.`
    },
    {
      title: "Alcool et temps de réaction",
      level: 2,
      brevet: true,
      points: 13,
      statement: `**Document 1 — Un test de temps de réaction (résultats rédigés pour l'exercice).** Des volontaires adultes doivent appuyer sur un bouton dès qu'un signal lumineux s'allume. On mesure le temps écoulé entre le signal et l'appui, avant puis après consommation d'alcool.

| Alcoolémie (g d'alcool par litre de sang) | 0 | 0,5 | 0,8 | 1,2 |
|---|---|---|---|---|
| Temps de réaction moyen (s) | 1,0 | 1,5 | 1,8 | 2,4 |

**Document 2 — L'action de l'alcool.** L'alcool passe rapidement dans le sang et atteint le cerveau. Il modifie le fonctionnement de certaines synapses : la transmission des messages entre neurones est ralentie.

**Document 3 — Sur la route.** Une voiture roule à 72 km/h, soit 20 m/s. La distance d'arrêt est la somme de la distance parcourue pendant le temps de réaction et de la distance de freinage. À cette vitesse, sur route sèche, la distance de freinage est d'environ 26 m.

1. Décrire l'évolution du temps de réaction en fonction de l'alcoolémie. (2 points)
2. À l'aide du document 2 et de tes connaissances, expliquer cette évolution. (4 points)
3. Calculer la distance d'arrêt de la voiture pour une alcoolémie nulle, puis pour une alcoolémie de 0,8 g/L. (4 points)
4. Un piéton surgit à 50 m devant la voiture. Conclure dans chacun des deux cas. (3 points)`,
      hints: ["Distance parcourue pendant le temps de réaction = vitesse × temps de réaction."],
      solution: `**1.** Plus l'alcoolémie est élevée, plus le temps de réaction est long : il passe de 1,0 s sans alcool à 2,4 s pour 1,2 g/L. Il est multiplié par 1,5 dès 0,5 g/L.

**2.** Pour appuyer sur le bouton, le message nerveux suit le trajet : œil → nerf optique → cerveau → nerf moteur → muscles de la main. Dans le cerveau, le message passe par de nombreux neurones, donc par de nombreuses **synapses**. L'alcool ralentit la transmission à ce niveau (document 2) : l'analyse du signal et l'élaboration de la commande prennent plus de temps, et la réponse motrice est retardée.

**3.** Distance parcourue pendant le temps de réaction : $d = v \\times t$.

- Sans alcool : $20 \\times 1{,}0 = 20$ m ; distance d'arrêt : $20 + 26 = 46$ m.
- À 0,8 g/L : $20 \\times 1{,}8 = 36$ m ; distance d'arrêt : $36 + 26 = 62$ m.

**4.** Sans alcool, la voiture s'arrête en 46 m : le piéton, situé à 50 m, **est évité**. Avec 0,8 g/L, il faut 62 m : la voiture **percute le piéton**. L'alcool, en allongeant le temps de réaction de 0,8 s, ajoute ici 16 m à la distance d'arrêt. Conduire après avoir bu met donc en danger soi-même et les autres.`
    },
    {
      title: "Le sommeil des collégiens",
      level: 2,
      brevet: true,
      points: 12,
      statement: `**Document 1 — Une enquête dans un collège (données rédigées pour l'exercice).** On a demandé à 120 élèves de 3e leur durée moyenne de sommeil les nuits précédant un jour de classe, puis on leur a fait passer un test de mémorisation d'une liste de 20 mots.

| Durée de sommeil | Moins de 7 h | Entre 7 h et 8 h 30 | Plus de 8 h 30 |
|---|---|---|---|
| Nombre d'élèves | 30 | 54 | 36 |
| Nombre moyen de mots retenus | 9 | 12 | 15 |

**Document 2 — Écrans et endormissement.** Parmi les 30 élèves dormant moins de 7 h, 24 déclarent utiliser un écran au lit. La lumière des écrans retarde la production de mélatonine, une hormone qui favorise l'endormissement.

**Document 3 — Sommeil et mémoire.** Pendant le sommeil, les connexions entre neurones sollicitées dans la journée sont renforcées.

1. Calculer le pourcentage d'élèves qui dorment moins de 7 h. (2 points)
2. Décrire le lien entre durée de sommeil et résultats au test. (3 points)
3. Expliquer ce lien à l'aide du document 3. (3 points)
4. Calculer le pourcentage d'utilisateurs d'écran au lit parmi les petits dormeurs, puis proposer deux conseils argumentés à ces élèves. (4 points)`,
      solution: `**1.** $\\dfrac{30}{120} \\times 100 = 25$ : **25 %** des élèves, soit un sur quatre, dorment moins de 7 h.

**2.** Plus les élèves dorment longtemps, mieux ils mémorisent : 9 mots retenus en moyenne pour ceux qui dorment moins de 7 h, 12 mots entre 7 h et 8 h 30, 15 mots au-delà de 8 h 30. Les grands dormeurs retiennent 6 mots de plus que les petits dormeurs.

**3.** Mémoriser repose sur des réseaux de neurones connectés par des synapses. Pendant le sommeil, les connexions utilisées dans la journée sont renforcées (document 3) : c'est à ce moment que les apprentissages sont consolidés. Un sommeil trop court ne laisse pas assez de temps à ce renforcement, et la fatigue diminue l'attention : la mémorisation est moins bonne.

**4.** $\\dfrac{24}{30} \\times 100 = 80$ : **80 %** des petits dormeurs utilisent un écran au lit.

Conseils :

- éteindre les écrans au moins une heure avant le coucher, car leur lumière retarde la production de mélatonine et donc l'endormissement (document 2) ;
- se coucher à heure régulière et assez tôt pour dormir environ 9 heures, afin de laisser au cerveau le temps de consolider les apprentissages.

*Remarque : l'enquête montre un lien entre sommeil et mémorisation ; ce sont les connaissances sur le rôle du sommeil (document 3) qui permettent de l'expliquer.*`
    },
    {
      title: "Localiser une lésion",
      level: 2,
      statement: `Trois patients sont examinés après un accident. Le médecin pique légèrement la main droite de chacun et lui demande de la retirer.

| Patient | Sent la piqûre ? | Peut bouger la main ? |
|---|---|---|
| 1 | non | oui, sur demande orale |
| 2 | oui | non |
| 3 | non | non |

On sait que le cerveau, les récepteurs de la peau et les muscles de la main des trois patients sont intacts.

1. Pour le patient 1, quelle partie du trajet du message nerveux est lésée ? Justifier.
2. Même question pour le patient 2.
3. Proposer une hypothèse pour le patient 3, dont la blessure se situe dans le dos, au niveau de la colonne vertébrale.`,
      solution: `**1.** Le patient 1 ne sent pas la piqûre mais peut bouger : le message moteur circule normalement, c'est le message **sensitif** qui ne parvient pas au cerveau. Le **nerf sensitif** de la main (ou des fibres sensitives) est lésé.

**2.** Le patient 2 sent la piqûre : le message sensitif arrive au cerveau. Mais il ne peut pas bouger : le message **moteur** n'atteint pas les muscles. Le **nerf moteur** (ou les fibres motrices) est lésé.

**3.** Chez le patient 3, ni le message sensitif ni le message moteur ne passent. La blessure se situant au niveau de la colonne vertébrale, c'est la **moelle épinière** qui est lésée : elle relie le cerveau aux nerfs des membres, et sa lésion interrompt la communication dans les deux sens.`
    },
    {
      title: "Objectif mention : à quelle vitesse circule le message nerveux ?",
      level: 3,
      statement: `**Expérience (valeurs rédigées pour l'exercice).** On stimule électriquement le nerf moteur de l'avant-bras d'un adulte en deux points, et on enregistre le moment où le muscle du pouce commence à se contracter.

- Stimulation au niveau du coude, à 30 cm du muscle : la contraction débute 8,0 ms après la stimulation.
- Stimulation au niveau du poignet, à 6 cm du muscle : la contraction débute 4,0 ms après la stimulation.

1. Un élève calcule la vitesse en divisant 30 cm par 8,0 ms. Effectuer ce calcul (résultat en m/s).
2. Expliquer pourquoi ce calcul sous-estime la vitesse du message dans le nerf, sachant qu'entre le nerf et le muscle se trouve une synapse.
3. En utilisant les deux mesures, calculer la vitesse du message nerveux le long du nerf.
4. En déduire le temps perdu au niveau de la synapse et de la mise en route du muscle.
5. Un conducteur pose le pied sur le frein en 1 s après avoir vu un obstacle. Le trajet total des messages nerveux mesure environ 1,5 m. Calculer la durée de la seule conduction le long des nerfs, et conclure sur ce qui détermine réellement le temps de réaction.`,
      hints: ["Entre le coude et le poignet, il n'y a que du nerf : utilise la différence des distances et la différence des temps.", "Convertis les cm en m et les ms en s."],
      solution: `**1.** $v = \\dfrac{0{,}30}{0{,}0080} = 37{,}5$ m/s.

**2.** La durée de 8,0 ms comprend le trajet dans le nerf, mais aussi le franchissement de la **synapse** entre le nerf et le muscle (transmission chimique, plus lente) et le délai de mise en route du muscle. Le temps de conduction réel est donc plus court que 8,0 ms, et la vitesse réelle plus grande.

**3.** Entre les deux points de stimulation, le message ne parcourt que du nerf, et le reste du trajet est identique dans les deux mesures :

- distance : $30 - 6 = 24$ cm $= 0{,}24$ m ;
- durée : $8{,}0 - 4{,}0 = 4{,}0$ ms $= 0{,}0040$ s.

$$v = \\dfrac{0{,}24}{0{,}0040} = 60 \\text{ m/s}$$

**4.** Depuis le poignet, le message parcourt 6 cm à 60 m/s : $t = \\dfrac{0{,}06}{60} = 0{,}001$ s $= 1{,}0$ ms. Or la contraction débute après 4,0 ms : le franchissement de la synapse et la mise en route du muscle prennent donc $4{,}0 - 1{,}0 = 3{,}0$ ms.

Vérification depuis le coude : $\\dfrac{0{,}30}{60} = 5{,}0$ ms de conduction, plus 3,0 ms, soit bien 8,0 ms.

**5.** Conduction le long des nerfs : $t = \\dfrac{1{,}5}{60} = 0{,}025$ s. Cela ne représente que 2,5 % du temps de réaction (1 s). L'essentiel du temps de réaction est donc consacré au **traitement de l'information dans le cerveau**, où le message franchit de très nombreuses synapses. C'est pourquoi les substances qui agissent sur les synapses (alcool, drogues) ou la fatigue allongent autant le temps de réaction.`
    }
  ]
});
