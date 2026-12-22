OB.add({
  id: "fr-conjugaison-indicatif",
  subject: "francais",
  theme: "Conjugaison",
  title: "Les temps de l'indicatif et leurs valeurs",
  order: 6,
  weight: 3,
  summary: `
## L'essentiel

L'indicatif est le mode du **réel** : il situe une action dans le passé, le présent ou le futur. Il compte quatre temps simples et quatre temps composés. Au brevet, il faut savoir **identifier** un temps, le **conjuguer** sans faute (réécriture, dictée) et expliquer sa **valeur** dans le texte.

## Temps simples, temps composés

> Temps composé = auxiliaire *être* ou *avoir* au temps simple correspondant + participe passé.

| Temps simple | Exemple | Temps composé | Exemple |
|---|---|---|---|
| Présent | *il chante* | Passé composé | *il a chanté* |
| Imparfait | *il chantait* | Plus-que-parfait | *il avait chanté* |
| Passé simple | *il chanta* | Passé antérieur | *il eut chanté* |
| Futur simple | *il chantera* | Futur antérieur | *il aura chanté* |

Un temps composé exprime une action **antérieure** à celle du temps simple correspondant, ou une action **accomplie**.

## Les terminaisons à connaître par cœur

- **Imparfait** (tous les verbes) : *-ais, -ais, -ait, -ions, -iez, -aient*. Attention : *nous criions, vous payiez*.
- **Futur** : *-rai, -ras, -ra, -rons, -rez, -ront*. Pour les verbes en *-er*, on garde l'infinitif entier : *je crierai, il jouera*. Radicaux irréguliers : *je serai, j'aurai, j'irai, je ferai, je verrai, je viendrai, je pourrai, je saurai, je courrai, il faudra*.
- **Passé simple** :

| Type | Terminaisons | Exemples |
|---|---|---|
| verbes en *-er* | *-ai, -as, -a, -âmes, -âtes, -èrent* | *je chantai, ils chantèrent* |
| en *-i-* | *-is, -is, -it, -îmes, -îtes, -irent* | *je finis, il prit, ils firent, ils virent* |
| en *-u-* | *-us, -us, -ut, -ûmes, -ûtes, -urent* | *je voulus, il put, ils eurent, ils furent* |
| en *-in-* | *-ins, -ins, -int, -înmes, -întes, -inrent* | *je vins, il tint, ils vinrent* |

- **Présent** : *-e, -es, -e* (verbes en *-er*) ; *-s, -s, -t* (la plupart des autres : *je finis, il voit*) ; *-ds, -ds, -d* pour les verbes en *-dre* (*je prends, il répond*), sauf ceux en *-indre* et *-soudre* (*il peint, il résout*) ; *-x, -x, -t* pour *pouvoir, vouloir, valoir*.

## Les valeurs des temps

### Le présent
- **d'énonciation** : l'action a lieu au moment où l'on parle (*Je t'écoute*).
- **de vérité générale** : toujours vrai (*L'eau bout à 100 °C*).
- **d'habitude** (*Il se lève tôt chaque matin*).
- **de narration** : dans un récit au passé, il rend l'action plus vivante.
- passé ou futur **proche** (*Il sort à l'instant. Je reviens demain*).

### Imparfait et passé simple dans le récit
| Imparfait : l'arrière-plan | Passé simple : le premier plan |
|---|---|
| description, portrait, décor | actions qui font avancer le récit |
| action en cours, sans limites précises | action ponctuelle, délimitée, achevée |
| habitude, répétition | actions successives |

*La pluie **tombait** (cadre) quand un cri **retentit** (événement).*

### Les autres temps
- **Passé composé** : action achevée, liée au moment où l'on parle ; il remplace le passé simple à l'oral et dans les récits familiers.
- **Plus-que-parfait** : antériorité par rapport à un autre fait passé (*Il retrouva la lettre qu'il avait perdue*).
- **Futur** : action à venir, mais aussi ordre atténué (*Vous rendrez ce devoir lundi*).
- **Futur antérieur** : antériorité dans le futur (*Quand tu auras fini, tu sortiras*).

## Rédaction attendue

« *Tombait* est à l'imparfait de l'indicatif : il a une valeur de description, il installe le décor. *Retentit* est au passé simple : il exprime une action soudaine, de premier plan. »

## Pièges classiques

- *Je chantai* (passé simple) et *je chantais* (imparfait) ; *je chanterai* (futur) et *je chanterais* (conditionnel).
- *Il finit, il dit* : présent ou passé simple ? Le contexte décide (remplacer par *il prit / il prend*).
- Pas d'accent circonflexe à la 3e personne du singulier du passé simple : *il fut, il eut, il fit*.
- Au futur, ne pas oublier le *e* muet des verbes en *-er* : *il jouera, nous étudierons, je remercierai*.
`,
  cards: [
    { q: "Cite les huit temps de l'indicatif.", a: "Présent, imparfait, passé simple, futur simple ; passé composé, plus-que-parfait, passé antérieur, futur antérieur." },
    { q: "Comment se forme un temps composé ?", a: "Auxiliaire *être* ou *avoir* conjugué au temps simple correspondant + participe passé." },
    { q: "Terminaisons de l'imparfait ?", a: "*-ais, -ais, -ait, -ions, -iez, -aient*, pour tous les verbes." },
    { q: "Terminaisons du futur simple ?", a: "*-rai, -ras, -ra, -rons, -rez, -ront*." },
    { q: "Terminaisons du passé simple des verbes en *-er* ?", a: "*-ai, -as, -a, -âmes, -âtes, -èrent*." },
    { q: "Passé simple de *faire*, *voir*, *prendre* à la 3e personne (singulier et pluriel) ?", a: "*Il fit, ils firent ; il vit, ils virent ; il prit, ils prirent*." },
    { q: "Passé simple de *être* et *avoir* à la 3e personne ?", a: "*Il fut, ils furent ; il eut, ils eurent* (sans accent circonflexe)." },
    { q: "Passé simple de *venir* et *tenir* à la 3e personne ?", a: "*Il vint, ils vinrent ; il tint, ils tinrent*." },
    { q: "Quelles sont les principales valeurs du présent ?", a: "Présent d'énonciation, de vérité générale, d'habitude, de narration ; passé ou futur proche." },
    { q: "Quelles sont les valeurs de l'imparfait dans un récit ?", a: "Description (arrière-plan), action en cours ou de durée indéterminée, habitude ou répétition." },
    { q: "Quelle est la valeur du passé simple dans un récit ?", a: "Action de premier plan, ponctuelle et achevée ; succession d'actions qui font avancer l'histoire." },
    { q: "Quelle est la valeur du plus-que-parfait ?", a: "Une action antérieure à une autre action passée : *Il mangea le gâteau qu'elle avait préparé*." },
    { q: "Comment distinguer *je chanterai* et *je chanterais* ?", a: "On change de personne : *tu chanteras* (futur) / *tu chanterais* (conditionnel)." },
    { q: "Futur de *voir, courir, pouvoir, envoyer* à la 1re personne ?", a: "*Je verrai, je courrai, je pourrai, j'enverrai* (deux *r*)." }
  ],
  qcm: [
    { q: "« Ils eurent terminé avant midi. » Le verbe est conjugué :", choices: ["au passé simple", "au passé antérieur", "au plus-que-parfait", "au passé composé"], answer: 1, explain: "Auxiliaire *avoir* au passé simple (*eurent*) + participe passé : passé antérieur." },
    { q: "Quelle forme est un passé simple ?", choices: ["ils prirent", "ils prenaient", "ils prendront", "ils ont pris"], answer: 0, explain: "*Prendre* fait *il prit, ils prirent* au passé simple." },
    { q: "« La Terre tourne autour du Soleil. » Le présent a une valeur :", choices: ["d'énonciation", "de narration", "de vérité générale", "d'habitude"], answer: 2, explain: "Le fait est vrai en tout temps : présent de vérité générale." },
    { q: "« Chaque été, nous allions chez nos grands-parents. » L'imparfait exprime :", choices: ["une action soudaine", "une description", "une action antérieure", "une habitude"], answer: 3, explain: "*Chaque été* indique la répétition : imparfait d'habitude." },
    { q: "Quelle est la forme correcte du verbe *envoyer* au futur ?", choices: ["j'envoierai", "j'enverrai", "j'envoyerai", "j'enverai"], answer: 1, explain: "*Envoyer* a un radical irrégulier au futur : *enverr-*, comme *voir* (*verr-*)." },
    { q: "« Il dormait profondément quand le téléphone sonna. » Le passé simple exprime :", choices: ["une action ponctuelle de premier plan", "une action en cours", "une habitude", "une vérité générale"], answer: 0, explain: "La sonnerie est un événement soudain qui interrompt l'action d'arrière-plan à l'imparfait." },
    { q: "Complète : « Hier, nous ___ longtemps. » (crier, imparfait)", choices: ["crions", "crîons", "criions", "crièrent"], answer: 2, explain: "Radical *cri-* + terminaison *-ions* : deux *i* à l'imparfait." },
    { q: "« Quand tu auras lu ce livre, tu me le prêteras. » *auras lu* est :", choices: ["un futur simple", "un passé composé", "un conditionnel passé", "un futur antérieur"], answer: 3, explain: "Auxiliaire *avoir* au futur + participe passé : futur antérieur, action antérieure à une autre action future." },
    { q: "Quelle forme est correctement orthographiée ?", choices: ["il fût (passé simple)", "il résoud", "il peint", "je prend"], answer: 2, explain: "Les verbes en *-indre* perdent le *d* : *il peint*. On écrit *il fut*, *il résout*, *je prends*." },
    { q: "« En 1492, Christophe Colomb atteint l'Amérique. » Le présent est ici un présent :", choices: ["d'énonciation", "de narration", "d'habitude", "de vérité générale"], answer: 1, explain: "Le fait est passé, mais raconté au présent pour le rendre plus vivant : présent de narration (ou présent historique)." }
  ],
  exercises: [
    {
      title: "Identifier et conjuguer",
      level: 1,
      statement: `**A.** Donne l'infinitif, le temps et la personne de chaque forme verbale.

1. nous avions couru — 2. ils vinrent — 3. tu enverras — 4. elle a été — 5. vous faisiez — 6. j'eus compris

**B.** Conjugue au temps et à la personne demandés.

7. *voir*, passé simple, 3e personne du pluriel
8. *payer*, imparfait, 1re personne du pluriel
9. *courir*, futur simple, 3e personne du singulier
10. *partir*, plus-que-parfait, 3e personne du féminin pluriel
11. *répondre*, présent, 3e personne du singulier`,
      solution: `**A.**
1. *courir*, plus-que-parfait, 1re personne du pluriel.
2. *venir*, passé simple, 3e personne du pluriel.
3. *envoyer*, futur simple, 2e personne du singulier.
4. *être*, passé composé, 3e personne du singulier.
5. *faire*, imparfait, 2e personne du pluriel.
6. *comprendre*, passé antérieur, 1re personne du singulier.

**B.**
7. ils **virent**
8. nous **payions**
9. il **courra**
10. elles **étaient parties**
11. il **répond**`
    },
    {
      title: "Imparfait ou passé simple ?",
      level: 2,
      statement: `Conjugue les verbes entre parenthèses à l'imparfait ou au passé simple, puis justifie ton choix pour les verbes 1, 3 et 5.

« La neige (1. recouvrir) la vallée et un silence profond (2. régner) sur le hameau. Soudain, une porte (3. claquer). Un homme (4. sortir), (5. regarder) autour de lui, puis (6. se diriger) vers la grange. Il (7. porter) un manteau sombre qui lui (8. descendre) jusqu'aux chevilles. »`,
      hints: ["Demande-toi pour chaque verbe : décor et description, ou action qui fait avancer le récit ?"],
      solution: `« La neige **recouvrait** la vallée et un silence profond **régnait** sur le hameau. Soudain, une porte **claqua**. Un homme **sortit**, **regarda** autour de lui, puis **se dirigea** vers la grange. Il **portait** un manteau sombre qui lui **descendait** jusqu'aux chevilles. »

- **recouvrait** (1) : imparfait de description ; il installe le décor, l'arrière-plan du récit.
- **claqua** (3) : passé simple ; action soudaine et brève (annoncée par *Soudain*) qui déclenche les événements.
- **regarda** (5) : passé simple ; il fait partie d'une série d'actions successives de premier plan (*sortit, regarda, se dirigea*).

Les verbes 7 et 8 reviennent à l'imparfait : le récit s'interrompt pour décrire le personnage.`
    },
    {
      title: "Type brevet : les temps dans un récit",
      level: 2,
      brevet: true,
      points: 7,
      statement: `*Texte rédigé pour l'exercice.*

« Depuis trois jours, le navire avançait dans le brouillard. Les marins, qui avaient épuisé leurs vivres, ne parlaient plus. Un matin, le mousse grimpe au mât, scrute l'horizon et pousse un cri : une côte apparaît ! Le capitaine fit aussitôt virer de bord. "Demain, nous serons à terre", annonça-t-il. »

1. Relève un verbe à l'imparfait et donne sa valeur. *(1 point)*
2. « qui avaient épuisé leurs vivres » : identifie le temps du verbe et explique son emploi. *(1,5 point)*
3. Quel est le temps dominant de la troisième phrase ? Pourquoi le narrateur l'emploie-t-il alors que le récit est au passé ? *(2 points)*
4. « fit » : donne l'infinitif, le temps et la valeur de ce verbe. *(1,5 point)*
5. « nous serons » : identifie le temps et justifie son emploi. *(1 point)*`,
      solution: `**1.** *avançait* (ou *parlaient*) : imparfait de l'indicatif. Il présente une action **en cours, qui dure** (« depuis trois jours ») et constitue l'arrière-plan du récit.

**2.** *avaient épuisé* : **plus-que-parfait** de l'indicatif (auxiliaire *avoir* à l'imparfait + participe passé). Il exprime une action **antérieure** à celle de la principale : les vivres ont été épuisés avant le moment où les marins se taisent, et cela explique leur silence.

**3.** Le temps dominant est le **présent** de l'indicatif (*grimpe, scrute, pousse, apparaît*). C'est un **présent de narration** : au moment décisif, le narrateur abandonne les temps du passé pour rendre la scène plus vivante et donner au lecteur l'impression d'y assister.

**4.** *fit* : verbe *faire*, **passé simple** de l'indicatif, 3e personne du singulier. Il exprime une action de **premier plan**, brève et achevée (soulignée par *aussitôt*), qui fait avancer le récit.

**5.** *serons* : **futur simple** de l'indicatif. Le capitaine parle au discours direct ; par rapport au moment où il parle, l'arrivée à terre est à venir (« Demain »).`
    },
    {
      title: "Objectif mention : changer de système de temps",
      level: 3,
      statement: `Voici un court récit rédigé pour l'exercice, écrit au présent :

« Marie ouvre la lettre qu'elle a reçue la veille. Elle la lit lentement, puis elle comprend que son frère ne reviendra pas avant l'hiver. Dehors, il pleut et les passants se hâtent. »

1. Réécris ce passage en prenant le **passé simple** comme temps de base du récit. Tu effectueras toutes les modifications nécessaires.
2. Justifie le temps choisi pour chacun des verbes suivants dans ta réécriture : *a reçue*, *reviendra*, *pleut*.
3. Explique pourquoi on ne peut pas mettre tous les verbes du texte au passé simple.`,
      hints: ["Tous les présents ne deviennent pas des passés simples : distingue les actions de premier plan et le décor.", "Que devient un futur quand le récit passe au passé ?"],
      solution: `**1.** « Marie **ouvrit** la lettre qu'elle **avait reçue** la veille. Elle la **lut** lentement, puis elle **comprit** que son frère ne **reviendrait** pas avant l'hiver. Dehors, il **pleuvait** et les passants **se hâtaient**. »

**2.**
- *a reçue* → **avait reçue** (plus-que-parfait) : la réception de la lettre est antérieure à son ouverture. Le passé composé, qui marquait l'antériorité par rapport au présent, devient un plus-que-parfait, qui marque l'antériorité par rapport au passé simple. Le participe reste accordé avec le COD *qu'* (la lettre), placé avant.
- *reviendra* → **reviendrait** (conditionnel présent) : c'est un **futur dans le passé**. Le retour est à venir par rapport au moment, passé, où Marie lit la lettre.
- *pleut* → **pleuvait** (imparfait) : la pluie n'est pas un événement du récit ; elle constitue le décor, l'arrière-plan.

**3.** Le passé simple présente des actions délimitées, achevées, qui se succèdent : il convient aux trois actions de Marie (*ouvrit, lut, comprit*). Mais un récit au passé repose sur un **système** de temps : l'imparfait pour l'arrière-plan et les actions en cours, le plus-que-parfait pour ce qui précède, le conditionnel pour ce qui suit. Écrire « il plut et les passants se hâtèrent » transformerait le décor en événements successifs, qui commenceraient après la lecture : le sens du texte serait modifié.`
    }
  ]
});
