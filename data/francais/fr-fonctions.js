OB.add({
  id: "fr-fonctions",
  subject: "francais",
  theme: "Grammaire",
  title: "Les fonctions dans la phrase",
  order: 2,
  weight: 3,
  summary: `
## L'essentiel

La **fonction** d'un mot ou d'un groupe de mots est le rôle qu'il joue dans la phrase. Elle se donne toujours **par rapport à un autre mot** : « sujet du verbe *arrive* », « épithète du nom *maison* ». Pour la trouver, on utilise des **manipulations** : supprimer, déplacer, remplacer par un pronom, encadrer.

## Autour du verbe

| Fonction | Comment la reconnaître | Exemple |
|---|---|---|
| **Sujet** | commande l'accord du verbe ; s'encadre par *c'est… qui* | ***Les oiseaux** chantent.* |
| **COD** | complète le verbe **sans préposition** ; remplaçable par *le, la, les, l'* | *Elle lit **un roman**. → Elle **le** lit.* |
| **COI** | complète le verbe **avec une préposition** (*à, de*) ; remplaçable par *lui, leur, en, y* | *Il parle **à son frère**. → Il **lui** parle.* |
| **Attribut du sujet** | suit un verbe d'état et caractérise le sujet | *Le ciel semble **menaçant**.* |

> Verbes d'état (ou attributifs) : *être, paraître, sembler, devenir, demeurer, rester, avoir l'air, passer pour*.

COD et COI sont des **compléments essentiels** : on ne peut ni les supprimer ni les déplacer librement. Pour distinguer COD et attribut, on vérifie le verbe et le sens : l'attribut désigne **la même réalité** que le sujet (*Paul est médecin* : Paul = médecin), le COD une réalité différente (*Paul appelle un médecin*).

## Les compléments circonstanciels (CC)

Ils précisent les circonstances de l'action. Ils sont le plus souvent **supprimables et déplaçables**.

| Circonstance | Question | Exemple |
|---|---|---|
| Temps | quand ? | ***Dès l'aube**, il partit.* |
| Lieu | où ? | *Il vit **à Lyon**.* |
| Manière | comment ? | *Elle répond **avec calme**.* |
| Moyen | au moyen de quoi ? | *Il écrit **au stylo**.* |
| Cause | pourquoi ? | *Il tremble **de froid**.* |
| But | dans quel but ? | *Il révise **pour réussir**.* |
| Conséquence | avec quel résultat ? | *Il a tant plu **que la rivière a débordé**.* |
| Opposition, concession | malgré quoi ? | ***Malgré la pluie**, il sort.* |
| Condition | à quelle condition ? | ***Si tu veux**, je viendrai.* |

## Dans le groupe nominal : les expansions du nom

Les expansions enrichissent un nom ; elles sont supprimables.

- **Épithète** : adjectif (ou participe) lié directement au nom. *Une **vieille** maison **abandonnée**.*
- **Complément du nom** : groupe introduit par une préposition. *La maison **de mon oncle**, une tasse **à café**.*
- **Apposition** : mot ou groupe détaché par une virgule, qui désigne la même réalité que le nom. *Paris, **capitale de la France**, attire les touristes.*
- **Proposition subordonnée relative** : complément de l'antécédent. *La maison **que tu vois** est à vendre.*

## Méthode et rédaction attendue

1. Repérer le **verbe conjugué**, puis son **sujet** (*c'est… qui*).
2. Tester la suppression et le déplacement : essentiel ou circonstanciel ?
3. Tester la pronominalisation : *le / la / les* (COD), *lui / leur / en / y* (COI).
4. Répondre par une formule complète : « *à son frère* est COI du verbe *parle* », « *de froid* est complément circonstanciel de cause du verbe *tremble* ».

## Pièges classiques

- Le sujet peut être **inversé** : *Dans la cour jouaient **des enfants**.*
- *Il mange **la nuit*** : « la nuit » répond à *quand ?* → CC de temps, pas COD (on ne dit pas *il la mange*).
- *Il va **à Paris*** : complément de lieu **essentiel**, non supprimable ; ne pas l'appeler COI.
- Ne pas confondre l'**attribut** (relié au sujet par un verbe d'état) et l'**épithète** (dans le groupe nominal) : *Cette maison est **vieille*** / *une **vieille** maison*.
- Le pronom relatif a lui aussi une fonction dans la relative : *qui* est sujet, *que* est COD, *dont* est complément introduit par *de*.
`,
  cards: [
    { q: "Comment repérer le sujet d'un verbe ?", a: "On l'encadre par *c'est… qui* (ou *ce sont… qui*). Il commande l'accord du verbe." },
    { q: "Comment reconnaître un COD ?", a: "Il complète le verbe **sans préposition**, n'est ni supprimable ni déplaçable, et se remplace par *le, la, les, l'*." },
    { q: "Comment reconnaître un COI ?", a: "Il complète le verbe **avec une préposition** (*à, de*) et se remplace par *lui, leur, en, y*." },
    { q: "Qu'est-ce qu'un attribut du sujet ?", a: "Un mot ou groupe qui caractérise le sujet par l'intermédiaire d'un **verbe d'état** : *Elle paraît fatiguée*." },
    { q: "Cite les principaux verbes d'état.", a: "*Être, paraître, sembler, devenir, demeurer, rester, avoir l'air, passer pour*." },
    { q: "Quelles sont les deux propriétés habituelles d'un complément circonstanciel ?", a: "Il est le plus souvent **supprimable** et **déplaçable** dans la phrase." },
    { q: "Cite au moins six circonstances exprimées par un CC.", a: "Temps, lieu, manière, moyen, cause, but, conséquence, opposition (ou concession), condition." },
    { q: "Quelles sont les quatre expansions du nom ?", a: "L'épithète, le complément du nom, l'apposition, la proposition subordonnée relative." },
    { q: "Qu'est-ce qu'une épithète ?", a: "Un adjectif directement lié au nom, sans verbe : *une **longue** route*." },
    { q: "Qu'est-ce qu'un complément du nom ?", a: "Un groupe introduit par une préposition, qui complète un nom : *le chien **du voisin***." },
    { q: "Qu'est-ce qu'une apposition ?", a: "Un mot ou groupe détaché (souvent par des virgules) qui désigne la même réalité que le nom : *Hugo, **poète romantique**, …*" },
    { q: "Comment distinguer COD et attribut du sujet ?", a: "L'attribut suit un verbe d'état et désigne la **même** réalité que le sujet ; le COD suit un verbe d'action et désigne une réalité **différente**." },
    { q: "Quelle est la fonction des pronoms relatifs *qui* et *que* dans la relative ?", a: "*Qui* est sujet du verbe de la relative ; *que* en est le COD." },
    { q: "Comment formuler une fonction dans une copie ?", a: "Toujours par rapport à un mot : « COD du verbe *lit* », « épithète du nom *maison* »." }
  ],
  qcm: [
    { q: "« Au fond du vallon coulait une rivière. » Quel est le sujet de *coulait* ?", choices: ["au fond du vallon", "du vallon", "une rivière", "il n'y a pas de sujet"], answer: 2, explain: "C'est *une rivière* qui coulait : le sujet est inversé. *Au fond du vallon* est un CC de lieu." },
    { q: "« Mon voisin est devenu pompier. » Quelle est la fonction de *pompier* ?", choices: ["attribut du sujet", "COD", "apposition", "complément du nom"], answer: 0, explain: "*Devenir* est un verbe d'état et *pompier* désigne la même personne que le sujet *mon voisin*." },
    { q: "« Elle pense souvent à ses vacances. » Quelle est la fonction de *à ses vacances* ?", choices: ["CC de temps", "COI", "COD", "complément du nom"], answer: 1, explain: "Complément essentiel introduit par la préposition *à* ; on peut dire *elle y pense*." },
    { q: "« Il travaille la nuit. » Quelle est la fonction de *la nuit* ?", choices: ["COD", "sujet", "attribut du sujet", "CC de temps"], answer: 3, explain: "*La nuit* répond à la question *quand ?*, se déplace (*La nuit, il travaille*) et ne se remplace pas par *la*." },
    { q: "« Le chien de la voisine aboie. » Quelle est la fonction de *de la voisine* ?", choices: ["COI", "complément du nom *chien*", "CC de lieu", "épithète"], answer: 1, explain: "Groupe prépositionnel qui complète le nom *chien* : c'est un complément du nom." },
    { q: "« Épuisé, le coureur s'effondra. » Quelle est la fonction de *Épuisé* ?", choices: ["attribut du sujet", "CC de manière", "apposition au nom *coureur*", "COD"], answer: 2, explain: "L'adjectif est détaché du nom par une virgule : il est apposé (on dit aussi épithète détachée)." },
    { q: "« Il a réussi grâce à son travail. » *grâce à son travail* est un CC de :", choices: ["cause", "but", "conséquence", "manière"], answer: 0, explain: "Le travail est la raison de la réussite. *Grâce à* introduit une cause jugée positive." },
    { q: "« Le livre que j'ai acheté est abîmé. » Quelle est la fonction du pronom *que* ?", choices: ["sujet de *ai acheté*", "complément du nom *livre*", "COI de *ai acheté*", "COD de *ai acheté*"], answer: 3, explain: "*Que* reprend *livre* : j'ai acheté *le livre*. Il est COD du verbe de la relative." },
    { q: "Dans quelle phrase le groupe en italique est-il COD ?", choices: ["Il habite *une grande ville*.", "Elle reste *une amie fidèle*.", "Il viendra *la semaine prochaine*.", "Elle semble *une élève sérieuse*."], answer: 0, explain: "*Habiter une ville* : complément direct, pronominalisable (*il l'habite*). Les autres sont des attributs du sujet (*reste, semble*) ou un CC de temps." },
    { q: "« Il révise afin d'obtenir une mention. » *afin d'obtenir une mention* est un CC de :", choices: ["cause", "but", "conséquence", "condition"], answer: 1, explain: "*Afin de* exprime l'objectif visé : c'est le but." }
  ],
  exercises: [
    {
      title: "Sujet, COD, COI, attribut",
      level: 1,
      statement: `Donne la fonction précise des groupes en gras.

1. **Les spectateurs** applaudissent **les comédiens**.
2. Cette décision paraît **injuste**.
3. Le professeur a parlé **aux parents**.
4. Sur la place se dressait **une statue de bronze**.
5. Je **vous** remercie.`,
      solution: `1. *Les spectateurs* : sujet du verbe *applaudissent*. *Les comédiens* : COD du verbe *applaudissent* (ils **les** applaudissent).
2. *injuste* : attribut du sujet *cette décision* (verbe d'état *paraît*).
3. *aux parents* : COI du verbe *a parlé* (il **leur** a parlé).
4. *une statue de bronze* : sujet inversé du verbe *se dressait* (c'est une statue de bronze qui se dressait).
5. *vous* : COD du verbe *remercie* (remercier quelqu'un : construction directe).`
    },
    {
      title: "Les expansions du nom",
      level: 2,
      statement: `Dans la phrase suivante, relève toutes les expansions du nom, puis donne pour chacune sa classe grammaticale et sa fonction.

*Le vieux phare de l'île, sentinelle solitaire, guidait les marins qui rentraient au port.*`,
      hints: ["Il y a cinq expansions : deux adjectifs, un groupe prépositionnel, un groupe nominal détaché et une proposition."],
      solution: `- **vieux** : adjectif qualificatif, épithète du nom *phare*.
- **de l'île** : groupe nominal prépositionnel, complément du nom *phare*.
- **sentinelle solitaire** : groupe nominal détaché par des virgules, apposé au nom *phare*.
- **solitaire** : adjectif qualificatif, épithète du nom *sentinelle*.
- **qui rentraient au port** : proposition subordonnée relative, complément de l'antécédent *marins*.`
    },
    {
      title: "Type brevet : fonctions et manipulations",
      level: 2,
      brevet: true,
      points: 6,
      statement: `*Texte rédigé pour l'exercice.*

« Ce matin-là, la ville semblait endormie. Un marchand installait lentement ses cageots sur le trottoir humide. Il adressa un signe à la boulangère, puis il reprit son travail en sifflotant. »

1. « la ville semblait endormie » : donne la classe grammaticale et la fonction de *endormie*. Justifie. *(1,5 point)*
2. Relève dans la deuxième phrase deux compléments circonstanciels et précise la circonstance exprimée. *(1,5 point)*
3. « Il adressa un signe à la boulangère » : donne la fonction de *un signe* et de *à la boulangère*, puis réécris la phrase en remplaçant ces deux groupes par des pronoms. *(2 points)*
4. « sur le trottoir humide » : quelle est la fonction de *humide* ? *(1 point)*`,
      solution: `**1.** *endormie* est un adjectif qualificatif (participe passé employé comme adjectif). Il est **attribut du sujet** *la ville* : il est relié au sujet par le verbe d'état *semblait* et s'accorde avec lui au féminin singulier.

**2.** *lentement* : complément circonstanciel de **manière**. *sur le trottoir humide* : complément circonstanciel de **lieu**. Tous deux sont supprimables.

**3.** *un signe* : COD du verbe *adressa*. *à la boulangère* : COI du verbe *adressa* (on parle aussi de complément d'objet second). Avec des pronoms : « Il **le lui** adressa. »

**4.** *humide* est épithète du nom *trottoir*.`
    },
    {
      title: "Objectif mention : même groupe, fonctions différentes",
      level: 3,
      statement: `1. Explique, à l'aide de manipulations, la différence de fonction du groupe « le soir » dans ces deux phrases :
   - a) *Le soir tombait sur la plaine.*
   - b) *Le soir, il relisait ses notes.*
2. Même question pour « un grand écrivain » :
   - a) *Elle admire un grand écrivain.*
   - b) *Il est devenu un grand écrivain.*
   - c) *Victor Hugo, un grand écrivain, a aussi été député.*
3. La phrase « J'ai vu le voisin de ma fenêtre » est ambiguë. Explique pourquoi en donnant les deux analyses possibles du groupe « de ma fenêtre ».`,
      solution: `**1.**
- a) *Le soir* est **sujet** du verbe *tombait* : on peut dire « C'est le soir qui tombait » ; le groupe ne peut pas être supprimé.
- b) *Le soir* est **complément circonstanciel de temps** : il est supprimable (« Il relisait ses notes ») et déplaçable (« Il relisait ses notes le soir ») ; le sujet du verbe est *il*.

**2.**
- a) **COD** du verbe *admire* : verbe d'action, construction directe, pronominalisation possible (« Elle l'admire ») ; l'écrivain et *elle* sont deux personnes différentes.
- b) **Attribut du sujet** *il* : *devenir* est un verbe d'état ; *il* et *un grand écrivain* désignent la même personne.
- c) **Apposition** au nom *Victor Hugo* : le groupe est détaché par des virgules, supprimable, et désigne la même personne que le nom qu'il complète.

**3.** Le groupe « de ma fenêtre » peut être rattaché à deux mots différents.
- S'il complète le verbe, il est **complément circonstanciel de lieu** du verbe *ai vu* : c'est depuis ma fenêtre que j'ai vu le voisin. Le groupe est alors déplaçable : « De ma fenêtre, j'ai vu le voisin. »
- S'il complète le nom, il est **complément du nom** *voisin* : j'ai vu celui qui habite en face de ma fenêtre. Le groupe est alors solidaire du nom et se pronominalise avec lui : « Je l'ai vu. »

L'ambiguïté vient du fait qu'un groupe prépositionnel placé après un nom peut dépendre soit de ce nom, soit du verbe. Le déplacement en tête de phrase permet de lever le doute.`
    }
  ]
});
