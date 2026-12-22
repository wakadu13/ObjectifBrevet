OB.add({
  id: "fr-types-formes-phrase",
  subject: "francais",
  theme: "Grammaire",
  title: "Types et formes de phrases, voix active et passive",
  order: 4,
  weight: 2,
  summary: `
## L'essentiel

Toute phrase a **un type et un seul**, qui dépend de l'intention de celui qui parle. Elle peut en plus prendre une ou plusieurs **formes** : négative, passive, emphatique, exclamative.

## Les trois types de phrases

| Type | Intention | Marques | Exemple |
|---|---|---|---|
| **Déclaratif** | donner une information | point | *Le train part à midi.* |
| **Interrogatif** | poser une question | point d'interrogation, inversion du sujet, *est-ce que*, mot interrogatif | *Le train part-il à midi ?* |
| **Injonctif** (impératif) | donner un ordre, un conseil, une interdiction | impératif, subjonctif, infinitif | *Partez. Qu'il parte ! Ne pas fumer.* |

L'interrogation est **totale** quand on peut y répondre par *oui* ou *non* (*Viens-tu ?*), **partielle** quand elle porte sur un élément (*Quand viens-tu ?*).

> Beaucoup de grammaires scolaires comptent l'**exclamation** comme un quatrième type. Dans la terminologie officielle actuelle, c'est une **forme** qui s'ajoute à un type (*Comme il est tard !*). Au brevet, les deux présentations sont acceptées.

## Les formes de phrases

### Forme affirmative ou négative
La négation comporte **deux éléments** : *ne… pas, ne… plus, ne… jamais, ne… rien, ne… personne, ne… guère, ne… point, ni… ni*.

- Négation **totale** : elle porte sur toute la phrase (*Il ne vient pas*).
- Négation **partielle** : elle porte sur un élément (*Il ne voit personne. Il ne vient jamais*).
- **Ne… que** n'est pas une négation mais une **restriction** : *Il ne lit que des romans* = il lit seulement des romans.

À l'écrit, le *ne* est obligatoire : *On n'a rien vu* (et non *on a rien vu*).

### Forme emphatique
Elle met un élément en relief.

- **Présentatif** : *c'est… qui, c'est… que*. *C'est Léa qui a gagné.*
- **Détachement** avec reprise par un pronom : *Ce film, je l'ai adoré.*

## Voix active et voix passive

À la voix active, le sujet **fait** l'action. À la voix passive, le sujet la **subit**.

> Voix passive = auxiliaire **être** (conjugué au temps du verbe actif) + **participe passé**, accordé avec le sujet.

### Méthode de transformation

*Le vent arrache les tuiles.* → *Les tuiles sont arrachées par le vent.*

1. Le **COD** de la phrase active devient le **sujet** de la phrase passive.
2. Le verbe prend l'auxiliaire *être* **au même temps** que le verbe actif, suivi du participe passé accordé.
3. Le **sujet** actif devient **complément d'agent**, introduit par *par* (parfois *de*).

| Actif | Passif |
|---|---|
| *Le jury félicite la candidate.* (présent) | *La candidate est félicitée par le jury.* |
| *Le jury félicitait la candidate.* (imparfait) | *La candidate était félicitée par le jury.* |
| *Le jury a félicité la candidate.* (passé composé) | *La candidate a été félicitée par le jury.* |
| *Le jury félicitera la candidate.* (futur) | *La candidate sera félicitée par le jury.* |

Seuls les verbes qui ont un **COD** peuvent se mettre au passif. Si le sujet actif est *on*, la phrase passive n'a pas de complément d'agent : *On a fermé le musée.* → *Le musée a été fermé.*

## Intérêt du passif (question d'interprétation)

Le passif met en avant **celui qui subit** l'action et permet de **taire** celui qui l'accomplit (agent inconnu, évident ou volontairement caché).

## Pièges classiques

- Confondre **passif** et **passé composé avec être** : *Il est arrivé* est un passé composé actif (pas de transformation possible) ; *Il est applaudi* est un présent passif (*on l'applaudit*).
- Se tromper de temps : le temps du passif est celui de l'auxiliaire *être*. *Est construit* = présent ; *a été construit* = passé composé.
- Oublier l'accord du participe passé avec le sujet au passif.
- Prendre tout groupe en *par* pour un complément d'agent : *Il est passé par Lyon* contient un complément de lieu.
`,
  cards: [
    { q: "Quels sont les trois types de phrases ?", a: "Déclaratif, interrogatif, injonctif (ou impératif). L'exclamation est une forme qui peut s'ajouter à chacun." },
    { q: "Différence entre interrogation totale et partielle ?", a: "Totale : on y répond par *oui* ou *non*. Partielle : elle porte sur un élément et commence par un mot interrogatif." },
    { q: "Quelles formes une phrase peut-elle prendre ?", a: "Affirmative ou négative, active ou passive, neutre ou emphatique, et exclamative." },
    { q: "Que marque *ne… que* ?", a: "Une **restriction**, pas une négation : *ne… que* signifie *seulement*." },
    { q: "Différence entre négation totale et négation partielle ?", a: "Totale : elle porte sur toute la phrase (*ne… pas*). Partielle : elle porte sur un élément (*ne… rien, ne… personne, ne… jamais*)." },
    { q: "Quels sont les deux procédés de la forme emphatique ?", a: "Le présentatif *c'est… qui / que* et le détachement avec reprise par un pronom (*Ce livre, je l'ai lu*)." },
    { q: "Comment se forme la voix passive ?", a: "Auxiliaire *être* conjugué au temps du verbe actif + participe passé accordé avec le sujet." },
    { q: "Que devient le COD de la phrase active dans la phrase passive ?", a: "Il devient le **sujet** du verbe passif." },
    { q: "Qu'est-ce que le complément d'agent ?", a: "Le complément qui indique qui fait l'action dans une phrase passive. Il est introduit par *par* ou *de* et correspond au sujet de la phrase active." },
    { q: "Quels verbes peuvent se mettre à la voix passive ?", a: "Uniquement ceux qui se construisent avec un COD (verbes transitifs directs)." },
    { q: "Comment trouver le temps d'un verbe au passif ?", a: "On regarde le temps de l'auxiliaire *être* : *est vu* = présent, *était vu* = imparfait, *a été vu* = passé composé." },
    { q: "Comment distinguer *il est arrivé* et *il est applaudi* ?", a: "*Il est arrivé* : passé composé actif (aucun agent possible). *Il est applaudi* : présent passif (= *on l'applaudit*)." },
    { q: "Comment met-on au passif une phrase dont le sujet est *on* ?", a: "Sans complément d'agent : *On a volé le tableau.* → *Le tableau a été volé.*" },
    { q: "Quel est l'intérêt de la voix passive dans un texte ?", a: "Mettre en avant celui qui subit l'action et, souvent, passer sous silence celui qui l'accomplit." }
  ],
  qcm: [
    { q: "« Sortez immédiatement. » Cette phrase est de type :", choices: ["déclaratif", "interrogatif", "injonctif", "passif"], answer: 2, explain: "Elle exprime un ordre, avec un verbe à l'impératif : type injonctif." },
    { q: "« Pourquoi ris-tu ? » Il s'agit d'une interrogation :", choices: ["partielle", "totale", "indirecte", "négative"], answer: 0, explain: "On ne peut pas répondre par *oui* ou *non* : la question porte sur la cause." },
    { q: "« Il ne boit que de l'eau. » Cette phrase exprime :", choices: ["une négation totale", "une négation partielle", "une interdiction", "une restriction"], answer: 3, explain: "*Ne… que* équivaut à *seulement* : il boit de l'eau, et rien d'autre." },
    { q: "Quelle phrase est à la voix passive ?", choices: ["Elle est partie hier soir.", "Le pont a été détruit par la crue.", "Ils sont tombés dans l'escalier.", "Nous sommes revenus à pied."], answer: 1, explain: "On peut retrouver l'actif : *La crue a détruit le pont*. Les autres verbes sont des verbes actifs conjugués avec *être*." },
    { q: "« Les candidats seront convoqués par le rectorat. » Le verbe est :", choices: ["au futur passif", "au futur antérieur actif", "au présent passif", "au passé composé passif"], answer: 0, explain: "L'auxiliaire *être* est au futur (*seront*) : c'est un futur simple à la voix passive." },
    { q: "Forme passive de « Les pompiers avaient éteint l'incendie » :", choices: ["L'incendie a été éteint par les pompiers.", "L'incendie était éteint par les pompiers.", "L'incendie avait été éteint par les pompiers.", "L'incendie fut éteint par les pompiers."], answer: 2, explain: "Le verbe actif est au plus-que-parfait : l'auxiliaire *être* se met au plus-que-parfait (*avait été*)." },
    { q: "« C'est mon frère qui a préparé le repas. » Cette phrase est de forme :", choices: ["passive", "emphatique", "négative", "interrogative"], answer: 1, explain: "Le présentatif *c'est… qui* met en relief *mon frère*." },
    { q: "Dans « La salle fut envahie par la foule », *par la foule* est :", choices: ["un COD", "un CC de lieu", "un sujet", "un complément d'agent"], answer: 3, explain: "À l'actif : *La foule envahit la salle*. Le groupe introduit par *par* désigne celui qui fait l'action." },
    { q: "Quelle phrase ne peut pas être mise à la voix passive ?", choices: ["Le chat a renversé le vase.", "Un inconnu a écrit cette lettre.", "Les enfants obéissent à leurs parents.", "On a repeint la façade."], answer: 2, explain: "*Obéir à* se construit avec un COI ; sans COD, la transformation passive ordinaire est impossible." },
    { q: "« Personne n'a répondu. » Cette phrase est :", choices: ["déclarative et négative", "injonctive et négative", "déclarative et affirmative", "interrogative et négative"], answer: 0, explain: "Elle donne une information (type déclaratif) et contient la négation *personne… ne* (forme négative)." }
  ],
  exercises: [
    {
      title: "Type et formes",
      level: 1,
      statement: `Donne le type de chaque phrase, puis sa ou ses formes particulières (négative, passive, emphatique, exclamative) s'il y en a.

1. Le musée n'ouvre jamais le mardi.
2. As-tu été prévenu par tes parents ?
3. Ne touchez pas à ce tableau !
4. Ce gâteau, c'est ma sœur qui l'a préparé.
5. Comme cette histoire est étrange !`,
      solution: `1. Type **déclaratif** ; forme **négative** (*ne… jamais*).
2. Type **interrogatif** (interrogation totale) ; forme **passive** (*as été prévenu*, complément d'agent *par tes parents*).
3. Type **injonctif** ; formes **négative** et **exclamative**.
4. Type **déclaratif** ; forme **emphatique** (détachement de *ce gâteau* repris par *l'*, et présentatif *c'est… qui*).
5. Type **déclaratif** ; forme **exclamative**.`
    },
    {
      title: "De l'actif au passif, du passif à l'actif",
      level: 2,
      statement: `**A.** Mets ces phrases à la voix passive en conservant le temps.

1. Un jeune architecte dessine les plans.
2. La tempête a arraché plusieurs arbres.
3. Le maire inaugurera la nouvelle bibliothèque.
4. On avait oublié les clés sur la porte.

**B.** Mets ces phrases à la voix active.

5. Les blessés furent secourus par des passants.
6. La décision sera annoncée demain.`,
      hints: ["Repère d'abord le COD : c'est lui qui devient sujet.", "Phrase 6 : il n'y a pas de complément d'agent. Quel sujet choisir à l'actif ?"],
      solution: `**A.**
1. Les plans **sont dessinés** par un jeune architecte. (présent)
2. Plusieurs arbres **ont été arrachés** par la tempête. (passé composé)
3. La nouvelle bibliothèque **sera inaugurée** par le maire. (futur)
4. Les clés **avaient été oubliées** sur la porte. (plus-que-parfait ; pas de complément d'agent, car le sujet actif est *on*)

**B.**
5. Des passants **secoururent** les blessés. (passé simple)
6. **On annoncera** la décision demain. (futur ; en l'absence de complément d'agent, on emploie le sujet *on*)`
    },
    {
      title: "Type brevet : voix passive et négation dans un texte",
      level: 2,
      brevet: true,
      points: 6,
      statement: `*Texte rédigé pour l'exercice.*

« Le village avait été abandonné depuis des années. Les toits étaient crevés par les pluies, et l'on n'entendait plus que le vent dans les ruelles. Qui aurait pu vivre encore ici ? »

1. « Le village avait été abandonné » : à quels temps et voix le verbe est-il conjugué ? *(1 point)*
2. « Les toits étaient crevés par les pluies. » Réécris cette phrase à la voix active. Quelle était la fonction du groupe *par les pluies* ? *(2 points)*
3. Pourquoi la première phrase ne comporte-t-elle pas de complément d'agent ? Quel effet cela produit-il ? *(1,5 point)*
4. « l'on n'entendait plus que le vent » : explique la construction *ne… plus que* et reformule la phrase. *(1,5 point)*`,
      solution: `**1.** Le verbe *abandonner* est conjugué au **plus-que-parfait** de l'indicatif, à la **voix passive** (auxiliaire *être* au plus-que-parfait, *avait été*, suivi du participe passé).

**2.** Voix active : « Les pluies **crevaient** les toits. » (imparfait, comme l'auxiliaire *étaient*). Le groupe *par les pluies* était **complément d'agent** du verbe *étaient crevés*.

**3.** La phrase ne dit pas **qui** a abandonné le village : l'agent est inconnu ou sans importance (à l'actif, on dirait « On avait abandonné le village »). L'attention se porte ainsi entièrement sur le village, présenté comme une victime, ce qui renforce l'impression de solitude et de désolation.

**4.** La construction associe la négation *ne… plus* (ce qui existait a cessé) et la restriction *ne… que* (seulement). Reformulation : « Désormais, on entendait seulement le vent dans les ruelles », ce qui sous-entend qu'autrefois on y entendait d'autres bruits.`
    },
    {
      title: "Objectif mention : le passif, un choix d'écriture",
      level: 3,
      statement: `Voici deux titres de presse rédigés pour l'exercice, à propos du même fait :

- Titre A : « Des promoteurs détruisent une forêt centenaire »
- Titre B : « Une forêt centenaire a été détruite »

1. Analyse grammaticalement chacun des deux titres (voix, temps, fonctions des groupes).
2. Explique en un paragraphe argumenté l'effet produit par chacun sur le lecteur.
3. Rédige un titre C, à la forme emphatique, qui insiste sur les responsables.
4. La phrase « La forêt est détruite » peut se comprendre de deux manières. Lesquelles ?`,
      solution: `**1.**
- Titre A : voix **active**, présent de l'indicatif. *Des promoteurs* est sujet du verbe *détruisent* ; *une forêt centenaire* est COD.
- Titre B : voix **passive**, passé composé (auxiliaire *être* au passé composé : *a été*). *Une forêt centenaire* est sujet ; il n'y a **pas de complément d'agent**.

**2.** Le titre A place les responsables en tête de phrase, en position de sujet : le lecteur sait immédiatement qui agit, et le présent donne l'impression que l'action se déroule sous ses yeux. Le titre est accusateur. Le titre B, au contraire, met en avant la forêt, qui subit l'action ; l'absence de complément d'agent efface les responsables. Le fait est présenté comme un constat, presque comme une fatalité : le lecteur est invité à déplorer la perte plutôt qu'à chercher un coupable. Le choix de la voix n'est donc pas neutre : il oriente le regard du lecteur.

**3.** « Ce sont des promoteurs qui ont détruit une forêt centenaire. » Le présentatif *ce sont… qui* met en relief le groupe sujet.

**4.**
- Lecture **passive** (action en cours) : quelqu'un est en train de la détruire ; on peut ajouter un complément d'agent (« La forêt est détruite par des engins »).
- Lecture **résultative** (état) : la destruction est achevée et l'on constate le résultat ; *détruite* fonctionne alors comme un adjectif attribut du sujet, comme dans « La forêt est dévastée, méconnaissable ».`
    }
  ]
});
