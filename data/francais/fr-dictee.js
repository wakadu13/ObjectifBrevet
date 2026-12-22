OB.add({
  id: "fr-dictee",
  subject: "francais",
  theme: "Orthographe",
  title: "Réussir la dictée",
  order: 10,
  weight: 3,
  summary: `
## L'essentiel

La dictée du brevet est un texte court, lu plusieurs fois, dans lequel chaque erreur retire des points. La plupart des fautes ne viennent pas de mots rares : ce sont des **accords** oubliés, des **terminaisons verbales** confondues et des **homophones**. Une dictée se gagne donc surtout **à la relecture**, à condition de relire avec une méthode.

## Pendant la dictée

- **Première lecture** (sans écrire) : comprendre le texte, repérer **qui parle**, de **qui** on parle (un homme ? une femme ? plusieurs personnes ?) et à **quel temps** le récit est mené. Ces informations commandent tous les accords.
- **Pendant qu'on écrit** : sauter des lignes, écrire lisiblement, et marquer d'un point au crayon les mots sur lesquels on hésite, sans s'y attarder.
- Les **liaisons** entendues sont des indices : « ils_ont », « les_enfants », « elles_arrivent ».
- Les mots difficiles ou les noms propres sont en général écrits au tableau : il faut les recopier sans erreur.

## La relecture en quatre passes

> Une passe = une seule question. Relire « en général » ne permet de rien trouver.

**Passe 1 — Le sens et la ponctuation.** Chaque phrase a-t-elle un sens ? Aucun mot oublié ? Majuscule au début, point à la fin, virgules dictées présentes ?

**Passe 2 — Les verbes.** Pour **chaque verbe conjugué**, trouver son sujet (*c'est… qui*) et vérifier la terminaison. Puis trancher :
- *-é* ou *-er* ? On remplace par *vendu / vendre*.
- *-ai* ou *-ais* ? On change de personne : *il chanta* (passé simple) / *il chantait* (imparfait) ; *il chantera* (futur) / *il chanterait* (conditionnel).
- Participe passé : avec *être*, accord avec le sujet ; avec *avoir*, chercher le COD **placé avant**.

**Passe 3 — Les groupes nominaux.** Partir de chaque **nom** : déterminant, adjectifs et participes employés comme adjectifs portent-ils les mêmes marques de genre et de nombre ? Attention aux adjectifs **éloignés** ou **apposés**.

**Passe 4 — Les homophones et les mots délicats.** Vérifier un à un *a / à, et / est, on / ont, son / sont, ou / où, ce / se, ces / ses, c'est / s'est, la / là / l'a, leur / leurs, quel / qu'elle, peu / peut, plutôt / plus tôt*, puis les accents, les consonnes doubles et les mots invariables.

## Les erreurs les plus fréquentes

| Erreur | Exemple correct |
|---|---|
| accord du verbe avec un mot proche qui n'est pas le sujet | *Il les regard**e**.* |
| sujet inversé non repéré | *Sur la mer gliss**aient** des voiliers.* |
| participe passé en *-er* | *Il a march**é**.* |
| participe passé avec *avoir* accordé avec le sujet | *Elles ont chant**é**.* |
| accord oublié avec *que* | *les fleurs qu'il a cueilli**es*** |
| adjectif éloigné non accordé | *Les maisons, au loin, paraissaient minuscule**s**.* |
| *leur* pronom écrit avec *-s* | *Je **leur** parle.* |

## Mots invariables à savoir écrire

> *aujourd'hui, autrefois, auparavant, aussitôt, bientôt, beaucoup, cependant, certes, d'abord, davantage, dehors, désormais, ensuite, hormis, jamais, longtemps, lorsque, malgré, néanmoins, parfois, parmi, pendant, plusieurs, pourtant, puisque, quelquefois, soudain, toujours, toutefois, vers, volontiers ; peut-être, tout à coup, tout à fait, parce que, quand même.*

À noter : *parmi* et *malgré* ne prennent pas de *-s* ; *toujours, jamais, ailleurs, volontiers, certes, dehors, hormis* en prennent toujours un.

## Difficultés lexicales courantes

- **Adverbes en *-ment*** : adjectif en *-ent* → *-emment* (*prudent → prudemment*) ; adjectif en *-ant* → *-amment* (*courant → couramment*). Les deux se prononcent de la même façon.
- **Lettre finale muette** : on cherche un mot de la même famille (*chant → chanter ; long → longue ; début → débuter*).
- **Noms féminins en *-té* et *-tié*** : pas de *-e* final (*la beauté, la liberté, l'amitié*), sauf *la dictée, la montée, la portée, la jetée, la pâtée* et les noms de contenu (*une assiettée*).
- **Consonnes doubles** : *appeler, apercevoir* (un seul *p*), *accueillir, développer, intéresser, professeur, nourrir, courir* (un seul *r*, mais *je courrai* au futur).
- **Accents** : *déjà, voilà, là, où* ; *sûr* (certain) / *sur* ; *dû* (participe de *devoir*) / *du*.
- **Nombres** : *vingt* et *cent* prennent un *-s* quand ils sont multipliés et terminent le nombre (*quatre-vingts, deux cents*, mais *quatre-vingt-trois, deux cent dix*) ; *mille* est invariable.
`,
  cards: [
    { q: "Quelles sont les quatre passes de relecture d'une dictée ?", a: "1. Sens et ponctuation. 2. Verbes (sujet, terminaison, participe). 3. Groupes nominaux (accords). 4. Homophones et mots délicats." },
    { q: "Que faut-il repérer pendant la première lecture d'une dictée ?", a: "Qui parle, de qui l'on parle (genre et nombre) et le temps du récit : ces informations commandent les accords." },
    { q: "Comment vérifier la terminaison d'un verbe conjugué ?", a: "On cherche son sujet avec *c'est… qui*, puis on accorde en personne et en nombre." },
    { q: "Comment choisir entre *-ai* et *-ais* à la 1re personne ?", a: "On passe à la 3e personne : *il chanta / il chantait* ; *il chantera / il chanterait*." },
    { q: "Comment trouver la lettre finale muette d'un mot ?", a: "On cherche un mot de la même famille ou le féminin : *chant → chanter ; grand → grande*." },
    { q: "Comment écrire l'adverbe formé sur un adjectif en *-ent* ? en *-ant* ?", a: "*-ent → -emment* (*évident → évidemment*) ; *-ant → -amment* (*bruyant → bruyamment*)." },
    { q: "Les noms féminins en *-té* prennent-ils un *-e* ?", a: "Non (*la beauté, la bonté*), sauf *dictée, montée, portée, jetée, pâtée* et les noms de contenu." },
    { q: "Parmi ces mots, lesquels ne prennent jamais de *-s* : *parmi, toujours, malgré, volontiers* ?", a: "*Parmi* et *malgré*. À l'inverse, *toujours* et *volontiers* se terminent toujours par un *-s*." },
    { q: "Comment distinguer *plutôt* et *plus tôt* ?", a: "*Plus tôt* est le contraire de *plus tard* ; *plutôt* signifie *de préférence* ou *assez*." },
    { q: "Comment distinguer *peu*, *peut* et *peux* ?", a: "*Peu* = pas beaucoup. *Peut* et *peux* sont le verbe *pouvoir* (on peut dire *pouvait*) : *il peut, je peux, tu peux*." },
    { q: "Quand *vingt* et *cent* prennent-ils un *-s* ?", a: "Quand ils sont multipliés et terminent le nombre : *quatre-vingts, trois cents*, mais *quatre-vingt-deux, trois cent dix*." },
    { q: "Comment s'écrivent *apercevoir, appeler, accueillir, courir* ?", a: "*Apercevoir* : un seul *p*. *Appeler* : deux *p*. *Accueillir* : *-cueil-*. *Courir* : un seul *r* (deux au futur : *je courrai*)." },
    { q: "Orthographe de : *aujourd'hui, davantage, quelquefois, peut-être* ?", a: "*Aujourd'hui* (apostrophe), *davantage* (en un mot), *quelquefois* (en un mot), *peut-être* (trait d'union)." },
    { q: "Quel est l'accord le plus souvent oublié avec l'auxiliaire *avoir* ?", a: "L'accord avec le COD placé avant, surtout le pronom relatif *que* : *les lettres qu'il a écrites*." }
  ],
  qcm: [
    { q: "Quelle est la première chose à vérifier pour chaque verbe conjugué ?", choices: ["sa longueur", "son sujet", "son COD", "son infinitif"], answer: 1, explain: "C'est le sujet qui commande la terminaison du verbe : on le cherche avec *c'est… qui*." },
    { q: "Quelle phrase est correctement orthographiée ?", choices: ["Il les regardent passer.", "Il les regarde passé.", "Il les regarde passer.", "Ils les regarde passer."], answer: 2, explain: "Sujet *il* : *regarde*. Après un verbe conjugué, le second verbe est à l'infinitif (*il les regarde vendre*)." },
    { q: "Quel adverbe est correctement écrit ?", choices: ["patiemment", "patiamment", "patientement", "patienment"], answer: 0, explain: "*Patient* se termine par *-ent* : l'adverbe est en *-emment*." },
    { q: "Quelle liste ne contient aucune faute ?", choices: ["parmis, malgré, toujours", "parmi, malgrés, toujours", "parmi, malgré, toujour", "parmi, malgré, toujours"], answer: 3, explain: "*Parmi* et *malgré* s'écrivent sans *-s* ; *toujours* en prend toujours un." },
    { q: "Complète : « Il est arrivé ___ que prévu. »", choices: ["plutôt", "plus tôt", "plutot", "plus tot"], answer: 1, explain: "On peut dire *plus tard que prévu* : il s'agit de *plus tôt*, en deux mots." },
    { q: "Complète : « Sur la plage ___ des centaines de coquillages. »", choices: ["brillait", "brillais", "brillaient", "brillés"], answer: 2, explain: "Le sujet est inversé : ce sont *des centaines de coquillages* qui brillaient." },
    { q: "Quel mot est correctement orthographié ?", choices: ["la liberté", "la libertée", "la beautée", "l'amitiée"], answer: 0, explain: "Les noms féminins en *-té* et *-tié* ne prennent pas de *-e* final, sauf quelques exceptions comme *dictée*." },
    { q: "Complète : « J'ai parcouru quatre-___ kilomètres. »", choices: ["vingt", "vingts", "vingt-s", "vint"], answer: 1, explain: "*Vingt* est multiplié par quatre et termine le nombre : il prend un *-s*." },
    { q: "Complète : « Les erreurs que j'ai ___ étaient évitables. »", choices: ["commis", "commit", "commise", "commises"], answer: 3, explain: "Le COD *que* (= les erreurs, féminin pluriel) est placé avant l'auxiliaire *avoir* : *commises*." },
    { q: "Dans quelle passe de relecture vérifie-t-on *ces / ses* et *ou / où* ?", choices: ["la passe des verbes", "la passe du sens", "la passe des groupes nominaux", "la passe des homophones"], answer: 3, explain: "Les homophones grammaticaux se contrôlent à part, un par un, à l'aide des tests de substitution." }
  ],
  exercises: [
    {
      title: "Compléter les terminaisons",
      level: 1,
      statement: `*Texte rédigé pour l'exercice.*

Complète chaque mot par la terminaison qui convient : *-é, -ée, -és, -ées, -er, -ait, -aient, -ez*.

« Les enfants jou… dans la cour quand la cloche a sonn… . Il fallait rentr… sans tard… . La maîtresse, fatigu… par la chaleur, leur a demand… de se rang… .
— Vous av… bien travaill…, a-t-elle déclar…, vous pourr… sortir plus tôt. »`,
      hints: ["Pour choisir entre *-é* et *-er*, remplace par *vendu* ou *vendre*."],
      solution: `« Les enfants **jouaient** dans la cour quand la cloche a **sonné**. Il fallait **rentrer** sans **tarder**. La maîtresse, **fatiguée** par la chaleur, leur a **demandé** de se **ranger**.
— Vous **avez** bien **travaillé**, a-t-elle **déclaré**, vous **pourrez** sortir plus tôt. »

- *jouaient* : imparfait, sujet *les enfants* (3e personne du pluriel).
- *a sonné, a demandé, avez travaillé, a déclaré* : participes passés avec *avoir* (on dirait *vendu*), sans COD placé avant.
- *rentrer, tarder, ranger* : infinitifs après un verbe conjugué (*fallait*) ou une préposition (*sans, de*).
- *fatiguée* : participe sans auxiliaire, accordé avec *la maîtresse*.
- *avez, pourrez* : 2e personne du pluriel.`
    },
    {
      title: "Chasse aux erreurs",
      level: 2,
      statement: `*Texte rédigé pour l'exercice.* Ce texte contient **dix erreurs**. Retrouve-les, corrige-les et justifie chaque correction.

« Hier, mes cousins sont arrivé à la gare plutôt que prévu. Ils avait emporté leur valises et ces fameux gâteaux que ma tante a préparé. Mon père les attendaient sur le quai, mais il ne les a pas reconnu tout de suite. Ont a ri de bon cœur, puis nous sommes rentrer à la maison, ou un bon repas nous attendait. »`,
      hints: ["Applique les quatre passes : verbes, groupes nominaux, homophones.", "Attention : *ces fameux gâteaux* est correct."],
      solution: `« Hier, mes cousins sont **arrivés** à la gare **plus tôt** que prévu. Ils **avaient** emporté **leurs** valises et ces fameux gâteaux que ma tante a **préparés**. Mon père les **attendait** sur le quai, mais il ne les a pas **reconnus** tout de suite. **On** a ri de bon cœur, puis nous sommes **rentrés** à la maison, **où** un bon repas nous attendait. »

1. **arrivés** : participe avec *être*, accord avec le sujet *mes cousins*.
2. **plus tôt** : contraire de *plus tard*.
3. **avaient** : sujet *ils*, 3e personne du pluriel.
4. **leurs** : déterminant devant un nom pluriel.
5. **préparés** : COD *que* (= les gâteaux) placé avant l'auxiliaire *avoir*.
6. **attendait** : le sujet est *mon père* ; *les* est un pronom COD.
7. **reconnus** : COD *les* (= mes cousins) placé avant l'auxiliaire *avoir*.
8. **On** : pronom sujet (*il a ri*), et non le verbe *avoir*.
9. **rentrés** : participe avec *être* (on dirait *vendus*), accord avec *nous*.
10. **où** : pronom relatif de lieu, avec accent.`
    },
    {
      title: "Type brevet : dictée préparée",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

**Étape 1.** Lis attentivement le texte ci-dessous et repère les difficultés. **Étape 2.** Fais-toi dicter le texte (ou enregistre-toi, puis écris en écoutant). **Étape 3.** Relis ta copie en quatre passes, puis corrige-toi (pour t'évaluer, tu peux par exemple retirer un demi-point par erreur).

« Quand nous sommes arrivés au sommet, le soleil se levait à peine. Les montagnes, encore plongées dans l'ombre, semblaient immobiles et silencieuses. Nous avions marché toute la nuit, guidés par un vieux berger qui connaissait chaque sentier. Personne ne parlait : chacun regardait, ému, les premières lueurs qui éclairaient peu à peu la vallée. Je n'oublierai jamais cette heure-là. Malgré la fatigue que nous avions accumulée, nous étions heureux d'avoir atteint le but que nous nous étions fixé. »

**Étape 4.** Justifie l'orthographe des mots suivants : *arrivés, plongées, guidés, ému, éclairaient, oublierai, accumulée, fixé*.`,
      solution: `- **arrivés** : participe passé employé avec *être*, accordé avec le sujet *nous* (masculin pluriel ; *arrivées* si le groupe n'est composé que de filles).
- **plongées** : participe passé employé sans auxiliaire, apposé au nom *montagnes* (féminin pluriel). De même, *immobiles* et *silencieuses* sont attributs du sujet *les montagnes*.
- **guidés** : participe passé sans auxiliaire, qui se rapporte au sujet *nous* ; à ne pas confondre avec *marché*, employé avec *avoir* et invariable ici.
- **ému** : adjectif apposé au pronom *chacun*, masculin singulier, bien que le sens évoque plusieurs personnes. Pour la même raison, *parlait* et *regardait* sont au singulier (sujets *personne* et *chacun*).
- **éclairaient** : le sujet est *qui*, dont l'antécédent est *les premières lueurs* : 3e personne du pluriel.
- **oublierai** : futur simple (on dirait *il oubliera*), et non conditionnel ; ne pas oublier le *e* muet du verbe en *-er* (*oublier + ai*).
- **accumulée** : participe employé avec *avoir* ; le COD *que*, mis pour *la fatigue* (féminin singulier), est placé avant.
- **fixé** : verbe pronominal ; on raisonne comme avec *avoir* : nous avions fixé quoi ? *que*, mis pour *le but* (masculin singulier), placé avant : accord au masculin singulier. Le pronom *nous* est ici COI (fixer un but *à soi-même*).

Autres points à surveiller : *à peine* (préposition *à*), *peu à peu*, *Malgré* (sans *-s*), *heure-là* (trait d'union et accent), *atteint* (participe de *atteindre*, avec un *t* final : on dit *atteinte* au féminin).`
    },
    {
      title: "Objectif mention : les difficultés qui font la différence",
      level: 3,
      statement: `1. Choisis la bonne forme et justifie.
   - a) Elles étaient (tout / toute / toutes) émues et (tout / toute / toutes) honteuses.
   - b) Il y avait (quelque / quelques) trois cents spectateurs et (quelque / quelques) journalistes.
   - c) Ce livre compte (quatre-vingt / quatre-vingts) pages ; celui-là en compte deux (cent / cents) dix.
   - d) (Quoique / Quoi que) tu décides, je te soutiendrai, (quoique / quoi que) je sois inquiet.
   - e) C'est un travail (fatigant / fatiguant). En se (fatigant / fatiguant) ainsi, il tombera malade.
   - f) Il est parti il y a une (demi / demie)-heure ; il reviendra dans une heure et (demi / demie).
   - g) Quels efforts il a (fallu / fallus) pour y arriver !
2. Forme les adverbes en *-ment* correspondant aux adjectifs : *prudent, courant, évident, bruyant, violent, élégant*. Énonce la règle.`,
      hints: ["a) Le mot *honteuses* commence par un h aspiré : on dit *la honte*, sans liaison ni élision.", "e) Distingue l'adjectif et le participe présent du verbe."],
      solution: `**1.**
- a) **tout** émues, **toutes** honteuses. *Tout* est ici adverbe (= entièrement), donc invariable ; mais devant un adjectif féminin commençant par une **consonne ou un h aspiré**, il prend les marques de genre et de nombre de cet adjectif.
- b) **quelque** trois cents spectateurs : devant un nombre, *quelque* signifie *environ* ; c'est un adverbe, invariable. **quelques** journalistes : déterminant indéfini, accordé avec le nom.
- c) **quatre-vingts** pages : *vingt* est multiplié et termine le nombre. Deux **cent** dix : *cent* est multiplié mais suivi d'un autre nombre, il reste invariable.
- d) **Quoi que** tu décides (en deux mots : *quelle que soit la chose que*) ; **quoique** je sois inquiet (en un mot : *bien que*).
- e) Un travail **fatigant** : adjectif verbal, sans *u* (on peut dire *une tâche fatigante*). En se **fatiguant** : participe présent du verbe *fatiguer*, qui garde le radical du verbe et reste invariable.
- f) Une **demi**-heure : placé devant le nom, *demi* est invariable et suivi d'un trait d'union. Une heure et **demie** : placé après le nom, il s'accorde en genre avec lui (et reste au singulier).
- g) il a **fallu** : le participe passé d'un verbe impersonnel est toujours invariable.

**2.** *prudemment, couramment, évidemment, bruyamment, violemment, élégamment*.

Règle : un adjectif en **-ent** donne un adverbe en **-emment** ; un adjectif en **-ant** donne un adverbe en **-amment**. Les deux terminaisons se prononcent de la même manière : c'est donc l'adjectif d'origine qu'il faut retrouver pour choisir entre *e* et *a*.`
    }
  ]
});
