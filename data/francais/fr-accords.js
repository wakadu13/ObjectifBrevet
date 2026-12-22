OB.add({
  id: "fr-accords",
  subject: "francais",
  theme: "Orthographe",
  title: "Les accords et l'orthographe grammaticale",
  order: 8,
  weight: 3,
  summary: `
## L'essentiel

L'orthographe grammaticale repose sur des **chaînes d'accord** : un mot « donneur » (le nom, le sujet) impose ses marques à des mots « receveurs » (déterminant, adjectif, verbe, participe). En dictée comme en réécriture, la plupart des points perdus le sont sur ces accords.

## L'accord dans le groupe nominal

Le déterminant et les adjectifs s'accordent en **genre** et en **nombre** avec le nom. *De grand**es** maison**s** blanch**es**.*

- Un adjectif qui qualifie plusieurs noms se met au pluriel ; si l'un est masculin, l'accord se fait au **masculin pluriel** : *une veste et un pantalon noirs*.
- Adjectifs de couleur : accord normal (*des robes vertes*), sauf s'ils viennent d'un nom (*des yeux marron, des rideaux orange*) ou s'ils sont composés (*des robes bleu clair*). Exceptions qui s'accordent : *rose, mauve, fauve, écarlate, pourpre*.

## L'accord sujet-verbe

> Le verbe s'accorde en personne et en nombre avec son **sujet**, où qu'il soit placé.

Les cas qui piègent :
- sujet **inversé** : *Dans le ciel brill**ent** les étoiles.*
- sujet **éloigné** ou suivi d'un complément : *Le chien des voisins aboi**e**.*
- **pronom écran** entre le sujet et le verbe : *Il les regard**e**. Je vous écout**e**.*
- sujet **qui** : le verbe s'accorde avec l'antécédent. *C'est moi qui **ai** raison. Les élèves qui travaill**ent**…*
- plusieurs sujets : pluriel. *Paul et Léa arriv**ent**.*
- *on, chacun, personne, tout le monde* : singulier. *Tout le monde **est** là.*

## L'accord du participe passé

| Emploi | Règle | Exemple |
|---|---|---|
| **Sans auxiliaire** | s'accorde avec le nom, comme un adjectif | *des portes fermé**es*** |
| Avec **être** | s'accorde avec le **sujet** | *Elles sont parti**es**.* |
| Avec **avoir** | ne s'accorde **jamais avec le sujet** ; s'accorde avec le **COD si celui-ci est placé avant** le verbe | *Elle a cueilli des fleurs. Les fleurs qu'elle a cueilli**es**.* |

Le COD est placé avant dans trois cas : pronom personnel (*je **les** ai vus*), pronom relatif **que** (*la lettre **que** j'ai écrite*), question ou exclamation (*Quelle route as-tu prise ?*). Pas d'accord avec **en**, ni avec un COI : *Elle leur a parlé. Des fraises, j'en ai mangé.*

**Verbes pronominaux** (cas simples) : auxiliaire *être*, accord avec le sujet dans les cas courants (*Elle s'est levée. Ils se sont battus*). Mais pas d'accord si le verbe est suivi d'un COD (*Elle s'est lav**é** les mains*) ou si le pronom est un COI (*Elles se sont parl**é***, *ils se sont succéd**é***).

## Participe passé ou infinitif ? (*-é* ou *-er*)

On remplace par un verbe du 3e groupe : *vendu* → **-é** ; *vendre* → **-er**. *Il a mangé (vendu). Il va manger (vendre).* Après une préposition (*à, de, pour, sans*) ou un autre verbe conjugué (sauf *être* et *avoir*) : infinitif.

## Les homophones grammaticaux

| Homophones | Test |
|---|---|
| **a / à** | *a* = *avait* ; *à* est une préposition |
| **et / est** | *est* = *était* ; *et* = *et puis* |
| **on / ont** | *on* = *il* ; *ont* = *avaient* |
| **son / sont** | *son* = *mon* ; *sont* = *étaient* |
| **ou / où** | *ou* = *ou bien* ; *où* indique le lieu ou le temps |
| **ce / se** | *se* devant un verbe pronominal (= *me*) ; *ce* devant un nom ou *qui, que* |
| **ces / ses** | *ces* = *ceux-là* (démonstratif) ; *ses* = *les siens* (possessif) |
| **c'est / s'est** | *s'est* + participe d'un verbe pronominal (= *me suis*) ; *c'est* = *cela est* |
| **la / l'a / là** | *l'a* = *l'avait* ; *là* = *ici* ; *la* article ou pronom |
| **leur / leurs** | devant un verbe : *leur* invariable (= *lui*) ; devant un nom pluriel : *leurs* |
| **quel(le) / qu'elle** | *qu'elle* = *qu'il* |
| **sans / s'en** | *sans* = le contraire d'*avec* ; *s'en* = *m'en* |
| **quand / quant / qu'en** | *quant à* = en ce qui concerne ; *qu'en* = *que… en* |

## Pièges classiques

- Accorder le verbe avec le nom le plus proche au lieu du sujet : *Le bruit des vagues me berc**e**.*
- Accorder le participe avec le sujet après *avoir* : *Elles ont chant**é***.
- Oublier l'accord avec *que* : *les efforts qu'il a fourni**s***.
- *Tout, même, quelque* : variables comme déterminants, invariables comme adverbes.
`,
  cards: [
    { q: "Avec quoi s'accorde le verbe ?", a: "Avec son sujet, en personne et en nombre, même si le sujet est inversé ou éloigné." },
    { q: "Comment s'accorde le verbe dont le sujet est *qui* ?", a: "Avec l'antécédent de *qui* : *C'est toi qui **as** gagné ; les enfants qui **jouent***." },
    { q: "Règle d'accord du participe passé employé avec *être* ?", a: "Il s'accorde en genre et en nombre avec le **sujet** : *Elles sont arrivées*." },
    { q: "Règle d'accord du participe passé employé avec *avoir* ?", a: "Jamais avec le sujet. Il s'accorde avec le **COD** seulement si celui-ci est placé **avant** le verbe." },
    { q: "Dans quels cas le COD est-il placé avant le verbe ?", a: "Quand c'est un pronom personnel (*l', les, m', nous*), le pronom relatif *que*, ou dans une question ou une exclamation (*Quels livres as-tu lus ?*)." },
    { q: "Comment s'accorde un participe passé employé sans auxiliaire ?", a: "Comme un adjectif, avec le nom qu'il qualifie : *une lettre oubliée*." },
    { q: "Comment choisir entre *-é* et *-er* ?", a: "On remplace par *vendu* (→ *-é*) ou *vendre* (→ *-er*)." },
    { q: "*Elle s'est lavée* / *Elle s'est lavé les mains* : pourquoi cette différence ?", a: "Dans la seconde phrase, le COD (*les mains*) est placé après le verbe : pas d'accord." },
    { q: "Comment distinguer *ces* et *ses* ?", a: "*Ces* montre (singulier *ce, cette*) ; *ses* indique la possession (singulier *son, sa*)." },
    { q: "Comment distinguer *c'est* et *s'est* ?", a: "*S'est* précède le participe d'un verbe pronominal (*il s'est levé* → *je me suis levé*) ; *c'est* = *cela est*." },
    { q: "Comment distinguer *leur* et *leurs* ?", a: "Devant un verbe : *leur*, invariable (= *lui*). Devant un nom : *leur* au singulier, *leurs* au pluriel." },
    { q: "Comment s'accorde un adjectif de couleur issu d'un nom (*marron, orange*) ?", a: "Il reste invariable : *des chaussures marron*. Exceptions : *rose, mauve, fauve, écarlate, pourpre*." },
    { q: "Un adjectif qualifie un nom masculin et un nom féminin : quel accord ?", a: "Masculin pluriel : *un frère et une sœur attentifs*." },
    { q: "Accord du participe avec *en* COD : *Des erreurs, j'en ai (faire)*.", a: "Pas d'accord : *j'en ai fait*." }
  ],
  qcm: [
    { q: "Quelle phrase est correctement orthographiée ?", choices: ["Les fleurs que j'ai cueilli sont fanées.", "Les fleurs que j'ai cueillies sont fanées.", "Les fleurs que j'ai cueillis sont fanées.", "Les fleurs que j'ai cueillie sont fanées."], answer: 1, explain: "Le COD *que* (= les fleurs, féminin pluriel) est placé avant l'auxiliaire *avoir* : accord en *-ies*." },
    { q: "Complète : « Le professeur les ___ attentivement. »", choices: ["écoutent", "écoutes", "écoute", "écoutés"], answer: 2, explain: "Le sujet est *le professeur* (3e personne du singulier). *Les* est un pronom COD, pas le sujet." },
    { q: "Complète : « Elles ont ___ toute la nuit. »", choices: ["dansé", "dansées", "dansés", "danser"], answer: 0, explain: "Avec *avoir*, pas d'accord avec le sujet ; il n'y a pas de COD placé avant." },
    { q: "Complète : « C'est moi qui ___ fermé la porte. »", choices: ["a", "as", "est", "ai"], answer: 3, explain: "L'antécédent de *qui* est *moi* : 1re personne du singulier, *ai*." },
    { q: "Quelle phrase est correcte ?", choices: ["Il c'est trompé de salle.", "Il s'est trompé de salle.", "Il s'est tromper de salle.", "Il sait trompé de salle."], answer: 1, explain: "Verbe pronominal *se tromper* : *s'est* (= *je me suis trompé*) suivi du participe passé en *-é*." },
    { q: "Complète : « Elle s'est ___ les cheveux. »", choices: ["coupée", "coupés", "coupé", "couper"], answer: 2, explain: "Le COD *les cheveux* est placé après le verbe : le participe ne s'accorde pas." },
    { q: "Complète : « Dans la cour ___ des cris joyeux. »", choices: ["résonnaient", "résonnait", "résonnais", "résonnés"], answer: 0, explain: "Le sujet inversé est *des cris joyeux*, 3e personne du pluriel." },
    { q: "Complète : « Je ___ ai rendu ___ livres. »", choices: ["leurs / leur", "leurs / leurs", "leur / leur", "leur / leurs"], answer: 3, explain: "Devant le verbe, *leur* est un pronom invariable ; devant le nom pluriel *livres*, le déterminant prend un *-s*." },
    { q: "Complète : « Elle a acheté des gants ___ . »", choices: ["marrons", "marron", "marrones", "marronne"], answer: 1, explain: "*Marron* est un nom employé comme adjectif de couleur : il est invariable." },
    { q: "Complète : « Il faut ___ ces exercices avant de ___ . »", choices: ["terminé / sortir", "terminer / sorti", "terminer / sortir", "terminé / sorti"], answer: 2, explain: "Après *il faut* et après la préposition *de*, le verbe est à l'infinitif (*il faut vendre… avant de vendre*)." }
  ],
  exercises: [
    {
      title: "Accorder les participes passés",
      level: 1,
      statement: `Écris correctement le participe passé des verbes entre parenthèses.

1. Les hirondelles sont (revenir) ce matin.
2. Nous avons (ranger) la salle.
3. La chanson qu'il a (composer) est magnifique.
4. (Épuiser) par la course, les deux sœurs se sont (asseoir).
5. Ces livres, je les ai (lire) pendant les vacances.
6. Quelle décision avez-vous (prendre) ?
7. Elles ont (rire) pendant tout le film.`,
      solution: `1. **revenues** : auxiliaire *être*, accord avec le sujet *les hirondelles* (féminin pluriel).
2. **rangé** : auxiliaire *avoir*, COD (*la salle*) placé après : pas d'accord.
3. **composée** : auxiliaire *avoir*, COD *qu'* (= la chanson) placé avant : féminin singulier.
4. **Épuisées** : participe sans auxiliaire, accordé avec *les deux sœurs*. **assises** : verbe pronominal, accord avec le sujet.
5. **lus** : COD *les* (= ces livres) placé avant : masculin pluriel.
6. **prise** : COD *quelle décision* placé avant : féminin singulier.
7. **ri** : auxiliaire *avoir*, pas de COD : invariable.`
    },
    {
      title: "Homophones grammaticaux",
      level: 2,
      statement: `Recopie le texte en choisissant la bonne forme.

« (Ces / Ses / C'est / S'est) en rentrant chez lui (qu'il / qui) (c'est / s'est) aperçu de (son / sont) erreur : il avait laissé (ces / ses) clés (a / à) la bibliothèque, (la / là / l'a) (ou / où) il avait (passé / passer) l'après-midi. (On / Ont) lui (a / à) dit que les employés (on / ont) l'habitude de (rangé / ranger) (leur / leurs) trouvailles dans un tiroir. (Quand / Quant / Qu'en) à (ce / se) qu'il fera demain, il n'(en / an) sait rien. »`,
      solution: `« **C'est** en rentrant chez lui **qu'il** **s'est** aperçu de **son** erreur : il avait laissé **ses** clés **à** la bibliothèque, **là** **où** il avait **passé** l'après-midi. **On** lui **a** dit que les employés **ont** l'habitude de **ranger** **leurs** trouvailles dans un tiroir. **Quant** à **ce** qu'il fera demain, il n'**en** sait rien. »

Justifications principales :
- *C'est… qu'il* : présentatif (*cela est*) ; *s'est aperçu* : verbe pronominal (*je me suis aperçu*).
- *ses clés* : les siennes (possessif) ; *à la bibliothèque* : préposition (on ne peut pas dire *avait*).
- *là où* : adverbe de lieu suivi du pronom relatif de lieu.
- *avait passé* : participe passé après l'auxiliaire (*avait vendu*) ; *de ranger* : infinitif après une préposition (*de vendre*).
- *On lui a dit* : *il lui avait dit* ; *les employés ont* : *avaient*.
- *leurs trouvailles* : déterminant devant un nom pluriel.
- *Quant à* : en ce qui concerne.`
    },
    {
      title: "Type brevet : justifier des accords dans un texte",
      level: 2,
      brevet: true,
      points: 6,
      statement: `*Texte rédigé pour l'exercice.*

« Les lettres que ma grand-mère avait conservées dormaient dans une boîte oubliée au grenier. Jaunies par le temps, elles racontaient une histoire que personne ne nous avait jamais confiée. Ma sœur et moi les avons lues toute la nuit. »

1. « conservées » : justifie la terminaison de ce participe passé. *(1,5 point)*
2. « dormaient » : quel est le sujet de ce verbe ? Explique pourquoi l'accord demande de l'attention. *(1,5 point)*
3. « oubliée » et « Jaunies » : avec quels mots ces participes s'accordent-ils ? Quelle règle s'applique ? *(1,5 point)*
4. « Ma sœur et moi les avons lues » : justifie la terminaison du verbe conjugué *avons* et celle du participe *lues*. *(1,5 point)*`,
      solution: `**1.** *conservées* est employé avec l'auxiliaire *avoir* (*avait conservées*). Son COD est le pronom relatif *que*, qui reprend *les lettres* (féminin pluriel) et qui est placé **avant** le verbe : le participe s'accorde donc au féminin pluriel.

**2.** Le sujet de *dormaient* est le groupe nominal *Les lettres que ma grand-mère avait conservées*, dont le noyau est *lettres* : 3e personne du pluriel, d'où *-aient*. L'accord est délicat parce que le noyau du sujet est **éloigné** du verbe : une proposition relative les sépare, et le mot le plus proche du verbe n'est pas le sujet.

**3.** Ce sont des participes passés employés **sans auxiliaire** : ils s'accordent comme des adjectifs avec le nom ou le pronom auquel ils se rapportent. *oubliée* s'accorde avec *boîte* (féminin singulier) ; *Jaunies*, apposé, s'accorde avec le pronom *elles*, qui reprend *les lettres* (féminin pluriel).

**4.** *avons* : le sujet est *Ma sœur et moi*, qui équivaut à *nous* (une 3e personne et une 1re personne donnent la 1re personne du pluriel). *lues* : participe employé avec *avoir* ; le COD est le pronom *les*, mis pour *les lettres* (féminin pluriel) et placé avant le verbe : accord au féminin pluriel.`
    },
    {
      title: "Objectif mention : les accords qui résistent",
      level: 3,
      statement: `1. Accorde les participes passés et justifie chaque réponse par une analyse précise.
   - a) Elles se sont (rencontrer) à Lyon, puis elles se sont (écrire) pendant des années.
   - b) Les lettres qu'elles se sont (écrire) ont été (retrouver).
   - c) Les rois qui se sont (succéder) ont agrandi le château.
   - d) Des romans, j'en ai (lire) beaucoup cet été.
2. Explique pourquoi on écrit « Elle s'est coupée » mais « Elle s'est coupé le doigt ».
3. Rédige une phrase dans laquelle un participe passé employé avec *avoir* s'accorde au féminin pluriel, et une autre où le même participe reste invariable.`,
      hints: ["Pour un verbe pronominal, demande-toi si le pronom *se* est COD (rencontrer quelqu'un) ou COI (écrire à quelqu'un)."],
      solution: `**1.**
- a) *se sont **rencontrées*** : on rencontre quelqu'un ; le pronom *se* est COD, placé avant, et il renvoie à *elles* : accord au féminin pluriel. *se sont **écrit*** : on écrit **à** quelqu'un ; *se* est COI et il n'y a pas de COD : pas d'accord.
- b) *se sont **écrites*** : cette fois, le verbe a un COD, le pronom relatif *qu'* (= les lettres), placé avant : accord au féminin pluriel. *ont été **retrouvées*** : voix passive, auxiliaire *être*, accord avec le sujet *les lettres*.
- c) *se sont **succédé*** : on succède **à** quelqu'un ; *se* est COI : participe invariable.
- d) *j'en ai **lu*** : le pronom *en* n'entraîne pas l'accord du participe.

**2.** Dans « Elle s'est coupée », le pronom *s'* est COD (elle a coupé elle-même) et il est placé avant le verbe : le participe s'accorde au féminin. Dans « Elle s'est coupé le doigt », le COD est *le doigt*, placé **après** le verbe ; *s'* est alors COI (elle a coupé le doigt *à elle-même*) : le participe ne s'accorde pas. Pour raisonner, on remplace mentalement *être* par *avoir* et l'on cherche le COD : « elle a coupé qui ? quoi ? ».

**3.** Exemple : « Les photos que tu as **prises** sont superbes. » (COD *que*, mis pour *les photos*, placé avant) et « Tu as **pris** de superbes photos. » (COD placé après : pas d'accord).`
    }
  ]
});
