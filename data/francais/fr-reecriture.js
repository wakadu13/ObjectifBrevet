OB.add({
  id: "fr-reecriture",
  subject: "francais",
  theme: "Orthographe",
  title: "L'exercice de réécriture",
  order: 9,
  weight: 3,
  summary: `
## L'essentiel

La réécriture consiste à **transformer un court passage du texte** en suivant une consigne : changer la personne, le nombre, le genre ou le temps, parfois deux de ces éléments à la fois. C'est un exercice de **rigueur** : toutes les modifications découlent mécaniquement de la consigne, et chaque oubli coûte des points. C'est donc l'un des exercices où l'on peut viser la totalité des points avec de la méthode.

> Deux règles d'or : modifier **tout** ce que la consigne entraîne, et **rien d'autre**. Le reste du texte doit être recopié sans la moindre faute.

## Ce qui est évalué

- Chaque **modification attendue** (terminaison verbale, pronom, déterminant, accord) rapporte une fraction des points.
- Les **erreurs de copie** sur les mots qui ne devaient pas changer sont pénalisées elles aussi : oublier un accent ou une majuscule fait perdre des points pour rien.

## La méthode en quatre temps

1. **Lire la consigne deux fois** et entourer le ou les changements demandés (« Remplacez *il* par *elles* et mettez le passage à l'imparfait »).
2. **Préparer le texte** au brouillon ou sur le sujet : souligner tous les **verbes conjugués**, entourer les **pronoms** et les **déterminants possessifs**, repérer les **adjectifs** et les **participes passés**.
3. **Réécrire phrase par phrase**, en suivant la chaîne d'accords à partir du mot modifié.
4. **Relire deux fois** : une fois en comparant mot à mot avec le texte d'origine (copie), une fois en vérifiant chaque accord (sujet → verbe → attribut ou participe).

## Les réactions en chaîne à connaître

### Changer de personne ou de nombre
| Élément | Exemple (*il* → *elles*) |
|---|---|
| pronom sujet | *il* → *elles* |
| verbe | *il arrive* → *elles arrivent* |
| pronoms compléments | *le, lui, se* → *les, leur, se* |
| déterminants et pronoms possessifs | *son, sa, ses* → *leur, leur, leurs* ; *le sien* → *le leur* |
| adjectifs, attributs, participes | *fatigué* → *fatiguées* ; *il est parti* → *elles sont parties* |

Passage de *je* à *nous* : *mon, ma, mes* → *notre, notre, nos* ; *me* → *nous* ; *moi* → *nous*.
Passage de *je* à *il* : *mon* → *son* ; *me* → *le, lui* ou *se* selon le sens.

### Changer de genre
Sont touchés : les déterminants, les adjectifs, les participes passés (avec *être*, sans auxiliaire, ou avec *avoir* si le COD est placé avant) et les pronoms de reprise.

### Changer de temps
- Du présent au passé : **passé simple** pour les actions de premier plan, **imparfait** pour le décor et les actions en cours (ou le temps qu'impose la consigne).
- Les temps composés suivent : le passé composé devient **plus-que-parfait** ; le futur devient **conditionnel** (futur dans le passé).
- Le participe passé ne change pas quand on change de temps, mais son accord demeure.

### Passer au discours indirect
Personnes, temps et indicateurs changent ensemble : *demain* → *le lendemain*, *hier* → *la veille*, *ici* → *là*.

## Les oublis les plus fréquents

- Un **déterminant possessif** loin du sujet (*ses* → *leurs*).
- Un **participe passé** ou un **adjectif** séparé du nom par plusieurs mots.
- Le **pronom réfléchi** : *je me lève* → *nous **nous** levons*.
- Un verbe dont le sujet n'est **pas** concerné par la consigne et qu'on modifie à tort.
- *Leur* devant un verbe, qui ne prend jamais de *-s*.
- Les verbes du 3e groupe au passé simple (*il vit, ils prirent, elles vinrent*).

## Un doute sur le nombre ?

Avec un possesseur pluriel, on écrit *leur sac* si chacun n'en a qu'un, *leurs sacs* si l'on considère l'ensemble : les deux sont en général acceptés quand le sens le permet. En revanche, *leurs pensées*, *leurs yeux* sont nécessairement au pluriel.
`,
  cards: [
    { q: "En quoi consiste l'exercice de réécriture ?", a: "Transformer un passage selon une consigne (personne, nombre, genre, temps) en effectuant toutes les modifications qui en découlent, sans rien changer d'autre." },
    { q: "Quelles sont les deux règles d'or de la réécriture ?", a: "Modifier **tout** ce que la consigne entraîne, et **rien d'autre** ; recopier le reste sans faute." },
    { q: "Quels mots faut-il repérer avant de réécrire ?", a: "Les verbes conjugués, les pronoms, les déterminants possessifs, les adjectifs et les participes passés." },
    { q: "Les fautes de copie comptent-elles dans la réécriture ?", a: "Oui : une erreur sur un mot qui ne devait pas changer (accent, majuscule, lettre) est pénalisée." },
    { q: "*Il* → *ils* : que deviennent *son, sa, ses* ?", a: "*Leur, leur, leurs*." },
    { q: "*Je* → *nous* : que deviennent *mon, ma, mes, me* ?", a: "*Notre, notre, nos, nous*." },
    { q: "*Je me souviens* → avec *nous* ?", a: "*Nous **nous** souvenons* : le pronom réfléchi change aussi." },
    { q: "Du présent au passé : que devient un passé composé ?", a: "Un **plus-que-parfait** : *il a vu* → *il avait vu*." },
    { q: "Du présent au passé : que devient un futur ?", a: "Un **conditionnel présent** (futur dans le passé) : *il viendra* → *il viendrait*." },
    { q: "Quels mots sont touchés par un changement de genre ?", a: "Déterminants, adjectifs, participes passés accordés et pronoms de reprise (*il* → *elle*, *le* → *la*)." },
    { q: "Comment relire une réécriture ?", a: "Deux fois : une lecture mot à mot face au texte d'origine (copie), une lecture accord par accord (sujet → verbe → participe ou attribut)." },
    { q: "Passé simple de *voir, prendre, venir, être* à la 3e personne du pluriel ?", a: "*Ils virent, ils prirent, ils vinrent, ils furent*." },
    { q: "*Il lui parle* : que devient *lui* si l'on parle à plusieurs personnes ?", a: "*Il **leur** parle* : *leur* pronom, sans *-s*." }
  ],
  qcm: [
    { q: "« Il range ses affaires. » Avec le sujet *ils*, on écrit :", choices: ["Ils rangent ses affaires.", "Ils rangent leur affaires.", "Ils rangent leurs affaires.", "Ils range leurs affaires."], answer: 2, explain: "Le verbe passe au pluriel et le possessif *ses* devient *leurs* (plusieurs possesseurs, nom pluriel)." },
    { q: "« Je me suis réveillé tôt. » Avec le sujet *elles*, on écrit :", choices: ["Elles se sont réveillées tôt.", "Elles se sont réveillé tôt.", "Elles me sont réveillées tôt.", "Elles se sont réveillés tôt."], answer: 0, explain: "Le pronom réfléchi devient *se*, l'auxiliaire *sont*, et le participe s'accorde au féminin pluriel." },
    { q: "« Il prend son manteau et sort. » Au passé simple :", choices: ["Il prenait son manteau et sortait.", "Il prit son manteau et sortit.", "Il prena son manteau et sorta.", "Il a pris son manteau et est sorti."], answer: 1, explain: "*Prendre* et *sortir* font *il prit*, *il sortit* au passé simple." },
    { q: "« Le garçon est content : on l'a choisi. » En remplaçant *le garçon* par *les filles* :", choices: ["Les filles sont contentes : on les a choisi.", "Les filles sont contentes : on les ont choisies.", "Les filles sont content : on les a choisies.", "Les filles sont contentes : on les a choisies."], answer: 3, explain: "L'attribut s'accorde avec le sujet ; le participe s'accorde avec le COD *les*, placé avant. Le sujet *on* ne change pas : *a* reste au singulier." },
    { q: "« Je pense qu'il viendra. » En mettant le premier verbe à l'imparfait :", choices: ["Je pensais qu'il viendra.", "Je pensais qu'il venait.", "Je pensais qu'il viendrait.", "Je pensais qu'il vint."], answer: 2, explain: "Le futur devient un conditionnel présent : c'est un futur dans le passé." },
    { q: "« Tu oublies ton livre. » Avec le sujet *vous* :", choices: ["Vous oubliez votre livre.", "Vous oubliez ton livre.", "Vous oublier votre livre.", "Vous oubliez vos livre."], answer: 0, explain: "Le verbe prend la terminaison *-ez* et le possessif *ton* devient *votre*." },
    { q: "Quel mot ne doit pas être modifié quand on remplace *il* par *elles* dans : « Il regardait le chien qui courait vers lui » ?", choices: ["regardait", "courait", "lui", "Il"], answer: 1, explain: "Le sujet de *courait* est *qui*, mis pour *le chien* : ce verbe n'est pas concerné. On obtient : *Elles regardaient le chien qui courait vers elles*." },
    { q: "« Nous avons fini notre travail et nous sommes sortis. » Avec le sujet *je* (une fille parle) :", choices: ["J'ai fini mon travail et je suis sorti.", "J'ai finie mon travail et je suis sortie.", "J'ai fini notre travail et je suis sortie.", "J'ai fini mon travail et je suis sortie."], answer: 3, explain: "Avec *avoir*, pas d'accord avec le sujet (*fini*) ; avec *être*, accord au féminin (*sortie*) ; *notre* devient *mon*." },
    { q: "Elle dit : « Je partirai demain. » Au discours indirect, avec *Elle dit* au passé simple :", choices: ["Elle dit qu'elle partira demain.", "Elle dit qu'elle partirait le lendemain.", "Elle dit qu'elle partait le lendemain.", "Elle dit que je partirais demain."], answer: 1, explain: "Futur → conditionnel, *je* → *elle*, *demain* → *le lendemain*." }
  ],
  exercises: [
    {
      title: "Changer de personne",
      level: 1,
      statement: `*Texte rédigé pour l'exercice.*

« Je marche le long du canal. Je regarde passer les péniches et je pense à mon enfance. Je me souviens de mes premières promenades avec mon grand-père. »

Réécris ce passage en remplaçant « je » par « nous ». Tu feras toutes les modifications nécessaires.`,
      hints: ["Il y a quatre verbes, un pronom réfléchi et trois déterminants possessifs à modifier."],
      solution: `« **Nous marchons** le long du canal. **Nous regardons** passer les péniches et **nous pensons** à **notre** enfance. **Nous nous souvenons** de **nos** premières promenades avec **notre** grand-père. »

Modifications : quatre verbes (*marchons, regardons, pensons, souvenons*), le pronom réfléchi (*me* → *nous*), trois déterminants possessifs (*mon* → *notre*, *mes* → *nos*, *mon* → *notre*). L'infinitif *passer* ne change pas.`
    },
    {
      title: "Type brevet : changement de genre et de nombre",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

« Le voyageur était arrivé tard dans la soirée. Fatigué, il posa son manteau sur une chaise, s'assit près du feu et resta longtemps silencieux. Personne ne l'avait remarqué ; il semblait perdu dans ses pensées. »

Réécris ce passage en remplaçant « Le voyageur » par « Les voyageuses ». Tu feras toutes les modifications nécessaires.`,
      hints: ["Souligne les verbes dont le sujet est le voyageur : attention, l'un des verbes a pour sujet *Personne*.", "Cinq adjectifs ou participes passés sont à accorder."],
      solution: `« **Les voyageuses étaient arrivées** tard dans la soirée. **Fatiguées**, **elles posèrent leur manteau** sur une chaise, **s'assirent** près du feu et **restèrent** longtemps **silencieuses**. Personne ne **les** avait **remarquées** ; **elles semblaient perdues** dans **leurs** pensées. »

Points de vigilance :
- *étaient arrivées* : auxiliaire *être*, accord avec le sujet.
- *Fatiguées*, *silencieuses*, *perdues* : adjectif apposé et attributs, au féminin pluriel.
- *posèrent, s'assirent, restèrent* : passé simple, 3e personne du pluriel.
- *leur manteau* (un chacun ; *leurs manteaux* est accepté) et *leurs pensées*.
- *ne les avait remarquées* : le sujet *Personne* ne change pas, donc *avait* reste au singulier ; mais le COD *les*, placé avant, entraîne l'accord du participe au féminin pluriel.`
    },
    {
      title: "Type brevet : changement de personne et de temps",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

« Chaque soir, je monte sur la colline. Je m'assieds sur une pierre plate et je regarde le soleil disparaître. Quand je suis seul, je me sens libre et je n'ai plus peur de rien. »

Réécris ce passage en remplaçant « je » par « elles » et en conjuguant les verbes à l'imparfait de l'indicatif. Tu feras toutes les modifications nécessaires.`,
      solution: `« Chaque soir, **elles montaient** sur la colline. **Elles s'asseyaient** sur une pierre plate et **elles regardaient** le soleil disparaître. Quand **elles étaient seules**, **elles se sentaient libres** et **elles n'avaient** plus peur de rien. »

Points de vigilance :
- Six verbes à l'imparfait, 3e personne du pluriel : *-aient*.
- *s'asseyaient* (la forme *s'assoyaient* est également correcte) ; le pronom réfléchi *m'* devient *s'*, *me* devient *se*.
- Les attributs *seules* et *libres* s'accordent au féminin pluriel.
- L'infinitif *disparaître* ne change pas.`
    },
    {
      title: "Du présent aux temps du passé",
      level: 2,
      statement: `*Texte rédigé pour l'exercice.*

« Le renard sort du bois. Il avance prudemment, car il sent une odeur inconnue. Soudain, il aperçoit le piège, fait un bond et disparaît dans les fourrés que la brume a envahis. »

Réécris ce passage au passé, en employant le passé simple et l'imparfait selon ce qui convient. Tu feras toutes les modifications nécessaires.`,
      hints: ["Le dernier verbe est au passé composé : que devient-il dans un récit au passé ?"],
      solution: `« Le renard **sortit** du bois. Il **avançait** prudemment, car il **sentait** une odeur inconnue. Soudain, il **aperçut** le piège, **fit** un bond et **disparut** dans les fourrés que la brume **avait envahis**. »

- Passé simple pour les actions de premier plan, brèves et successives : *sortit, aperçut, fit, disparut*.
- Imparfait pour l'action en cours et la sensation qui dure : *avançait, sentait* (*avança* est acceptable si l'on y voit une action de premier plan).
- Le passé composé *a envahis* devient un plus-que-parfait, *avait envahis* : l'action est antérieure. Le participe reste accordé avec le COD *que* (= les fourrés), placé avant.`
    },
    {
      title: "Objectif mention : double transformation avec discours indirect",
      level: 3,
      statement: `*Texte rédigé pour l'exercice.*

« Je suis arrivée hier dans cette ville que je ne connais pas. Mes parents m'ont confié une lettre et je la remettrai demain à mon oncle, si je le trouve. »

1. Réécris ces paroles au discours indirect en commençant par : « La jeune fille expliqua qu'… »
2. Réécris ensuite ta réponse en remplaçant « La jeune fille » par « Les deux frères ».
3. Dresse la liste des types de modifications que tu as effectuées à la question 1.`,
      hints: ["Répète *que* devant chaque proposition qui dépend de *expliqua*.", "N'oublie pas *hier* et *demain*."],
      solution: `**1.** « La jeune fille expliqua qu'**elle était arrivée la veille** dans cette ville qu'**elle** ne **connaissait** pas, que **ses** parents **lui avaient confié** une lettre et qu'**elle** la **remettrait le lendemain** à **son** oncle, si **elle** le **trouvait**. »

**2.** « **Les deux frères expliquèrent** qu'**ils étaient arrivés** la veille dans cette ville qu'**ils** ne **connaissaient** pas, que **leurs** parents **leur** avaient confié une lettre et qu'**ils** la **remettraient** le lendemain à **leur** oncle, s'**ils** le **trouvaient**. »

**3.** Types de modifications de la question 1 :
- **Personnes** : *je* → *elle* ; *mes, mon* → *ses, son* ; *m'* → *lui*.
- **Temps**, parce que le verbe introducteur est au passé : passé composé → plus-que-parfait (*suis arrivée* → *était arrivée* ; *ont confié* → *avaient confié*) ; présent → imparfait (*connais* → *connaissait* ; *trouve* → *trouvait*) ; futur → conditionnel présent (*remettrai* → *remettrait*).
- **Indicateurs de temps** : *hier* → *la veille* ; *demain* → *le lendemain*.
- **Construction** : les paroles deviennent des subordonnées introduites par *que*, répété devant chacune.

Remarque : le démonstratif *cette ville* peut être conservé ; *avaient confié* ne s'accorde pas, car le COD *une lettre* est placé après le verbe.`
    }
  ]
});
