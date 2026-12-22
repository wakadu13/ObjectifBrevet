OB.add({
  id: "fr-conjugaison-modes",
  subject: "francais",
  theme: "Conjugaison",
  title: "Subjonctif, conditionnel, impératif et modes non personnels",
  order: 7,
  weight: 2,
  summary: `
## L'essentiel

Le **mode** indique la manière dont celui qui parle envisage l'action. Trois modes sont **personnels** (ils se conjuguent) en plus de l'indicatif : le subjonctif, l'impératif et le conditionnel (que la grammaire actuelle range parmi les temps de l'indicatif, mais qu'on étudie à part). Trois modes sont **non personnels** : l'infinitif, le participe et le gérondif.

## Le subjonctif : le mode du possible, du souhaité, du douteux

**Formation du présent** : radical de la 3e personne du pluriel du présent de l'indicatif + *-e, -es, -e, -ions, -iez, -ent*.
*ils finissent → que je finisse ; ils prennent → que je prenne, que nous prenions.*

> À connaître par cœur : *que je sois, qu'il soit, que nous soyons* (être) ; *que j'aie, qu'il ait, que nous ayons* (avoir) ; *que j'aille* (aller) ; *que je fasse* (faire) ; *que je puisse* (pouvoir) ; *que je sache* (savoir) ; *que je veuille* (vouloir) ; *qu'il faille* (falloir).

**Emplois** :
- après un verbe de **volonté, souhait, sentiment, doute, nécessité** : *Je veux qu'il vienne. Je crains qu'il ne soit en retard. Il faut que tu saches.*
- après certaines conjonctions : *pour que, afin que, bien que, quoique, avant que, jusqu'à ce que, à condition que, sans que, pourvu que* ;
- en proposition indépendante, pour un ordre ou un souhait : *Qu'il entre !*

Le **subjonctif passé** (auxiliaire au subjonctif présent + participe passé) marque l'antériorité : *Je regrette qu'il soit parti.*

## Le conditionnel

**Formation du présent** : radical du **futur** + terminaisons de l'**imparfait** (*-rais, -rais, -rait, -rions, -riez, -raient*). *Je chanterais, il viendrait, nous serions.*

**Emplois** :
- **futur dans le passé** : *Il annonça qu'il viendrait.*
- **hypothèse** : fait soumis à une condition.
- **souhait** ou **demande polie** : *J'aimerais partir. Pourriez-vous m'aider ?*
- **information incertaine** : *Le suspect aurait quitté le pays.*

### Le système hypothétique avec *si*

| Subordonnée (*si*) | Principale | Sens |
|---|---|---|
| présent | futur | éventuel : *Si tu viens, nous irons au cinéma.* |
| imparfait | conditionnel présent | potentiel ou irréel du présent : *Si j'avais le temps, je lirais.* |
| plus-que-parfait | conditionnel passé | irréel du passé : *Si j'avais su, je serais venu.* |

> Jamais de futur ni de conditionnel après *si* de condition : « les *si* n'aiment pas les *-rais* ».

## L'impératif

Mode de l'**ordre**, du conseil, de la défense. Trois personnes seulement, **sans sujet exprimé** : *chante, chantons, chantez*.

- Verbes en *-er* (et *aller, ouvrir, offrir, cueillir*) : **pas de *-s*** à la 2e personne du singulier : *parle, va, ouvre*. On l'ajoute devant *en* et *y* : *parles-en, vas-y*.
- Autres verbes : *-s* (*finis, prends, viens*).
- Irréguliers : *sois, soyons, soyez ; aie, ayons, ayez ; sache ; veuillez*.
- Trait d'union avec les pronoms placés après : *donne-le-moi, lève-toi*.

## Les modes non personnels

| Mode | Formes | Exemple |
|---|---|---|
| **Infinitif** | présent *chanter*, passé *avoir chanté* | *Il veut partir.* |
| **Participe** | présent *chantant* (invariable), passé *chanté* | *Une élève parlant trois langues.* |
| **Gérondif** | *en* + participe présent | *Il siffle en travaillant.* |

Le gérondif est complément circonstanciel (temps, manière, cause, condition) ; son sujet sous-entendu doit être le **même** que celui du verbe principal.

## Pièges classiques

- Confondre indicatif et subjonctif quand les formes se ressemblent : *il voit / qu'il voie ; il a / qu'il ait ; il est / qu'il soit ; il croit / qu'il croie*. Astuce : remplacer par *faire* (*il fait / qu'il fasse*).
- *Après que* est suivi de l'**indicatif** ; *avant que* du subjonctif.
- *Que nous ayons, que vous soyez* : pas de *i* après le *y*.
- Participe présent (invariable : *des enfants obéissant à leurs parents*) et adjectif verbal (variable : *des enfants obéissants*).
- *Je ferai* (futur) / *je ferais* (conditionnel) : remplacer par *il fera / il ferait*.
`,
  cards: [
    { q: "Comment forme-t-on le subjonctif présent ?", a: "Radical de la 3e personne du pluriel du présent de l'indicatif + *-e, -es, -e, -ions, -iez, -ent*." },
    { q: "Subjonctif présent de *être* ?", a: "*Que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient*." },
    { q: "Subjonctif présent de *avoir* ?", a: "*Que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient*." },
    { q: "Subjonctif présent (1re personne) de *aller, faire, pouvoir, savoir, vouloir* ?", a: "*Que j'aille, que je fasse, que je puisse, que je sache, que je veuille*." },
    { q: "Après quels verbes emploie-t-on le subjonctif ?", a: "Les verbes de volonté, de souhait, de sentiment, de doute et de nécessité : *vouloir que, craindre que, douter que, il faut que*." },
    { q: "Cite cinq conjonctions suivies du subjonctif.", a: "*Pour que, afin que, bien que, quoique, avant que* (aussi *jusqu'à ce que, sans que, à condition que, pourvu que*)." },
    { q: "Comment forme-t-on le conditionnel présent ?", a: "Radical du futur + terminaisons de l'imparfait : *-rais, -rais, -rait, -rions, -riez, -raient*." },
    { q: "Quels sont les emplois du conditionnel ?", a: "Futur dans le passé, hypothèse, souhait ou demande polie, information incertaine." },
    { q: "Complète la règle : *si* + imparfait → …", a: "… conditionnel présent dans la principale : *Si j'étais riche, je voyagerais*." },
    { q: "Complète la règle : *si* + plus-que-parfait → …", a: "… conditionnel passé : *Si tu avais révisé, tu aurais réussi* (irréel du passé)." },
    { q: "Impératif, 2e personne du singulier des verbes en *-er* : *-s* ou pas ?", a: "Pas de *-s* : *chante, va*. Sauf devant *en* et *y* : *manges-en, vas-y*." },
    { q: "Impératif de *être*, *avoir*, *savoir* ?", a: "*Sois, soyons, soyez ; aie, ayons, ayez ; sache, sachons, sachez*." },
    { q: "Quels sont les trois modes non personnels ?", a: "L'infinitif, le participe (présent et passé) et le gérondif." },
    { q: "Comment se forme le gérondif et quelle est sa fonction ?", a: "*En* + participe présent (*en marchant*). Il est complément circonstanciel du verbe principal." }
  ],
  qcm: [
    { q: "Complète : « Il faut que tu ___ plus attentif. »", choices: ["es", "sois", "soit", "serais"], answer: 1, explain: "*Il faut que* impose le subjonctif ; à la 2e personne du singulier, *être* fait *que tu sois*." },
    { q: "Complète : « Si nous ___ plus tôt, nous verrions le lever du soleil. »", choices: ["partirions", "partons", "partions", "partirons"], answer: 2, explain: "Le conditionnel présent dans la principale appelle l'imparfait après *si* ; jamais de conditionnel après *si*." },
    { q: "« Selon les premiers témoins, l'incendie aurait pris dans la cuisine. » Le conditionnel exprime :", choices: ["une information incertaine", "un futur dans le passé", "une demande polie", "un souhait"], answer: 0, explain: "L'information n'est pas confirmée : celui qui parle la rapporte avec prudence." },
    { q: "Quelle phrase est correcte ?", choices: ["Vas chercher ton frère.", "Manges ta soupe.", "Ouvres la fenêtre.", "Vas-y sans moi."], answer: 3, explain: "À l'impératif, *aller* et les verbes en *-er* ne prennent pas de *-s*, sauf devant *en* et *y* : *vas-y*." },
    { q: "Complète : « Bien qu'il ___ malade, il est venu. »", choices: ["est", "soit", "serait", "était"], answer: 1, explain: "*Bien que* est toujours suivi du subjonctif." },
    { q: "« Elle a promis qu'elle écrirait. » Le conditionnel exprime :", choices: ["une hypothèse", "un doute", "un futur dans le passé", "un ordre atténué"], answer: 2, explain: "Au discours direct : « J'écrirai ». Le futur devient conditionnel après un verbe introducteur au passé." },
    { q: "« Il s'est blessé en tombant. » *en tombant* est :", choices: ["un gérondif", "un participe passé", "un infinitif", "un adjectif verbal"], answer: 0, explain: "*En* + participe présent : gérondif, complément circonstanciel du verbe *s'est blessé*." },
    { q: "Complète : « Si tu m'avais prévenu, je ___ . »", choices: ["viendrai", "viendrais", "venais", "serais venu"], answer: 3, explain: "*Si* + plus-que-parfait → conditionnel passé : irréel du passé." },
    { q: "Dans quelle phrase le verbe en italique est-il au subjonctif ?", choices: ["Je sais qu'il *voit* bien.", "Je crois qu'il *a* raison.", "Je doute qu'il *ait* raison.", "J'espère qu'il *viendra*."], answer: 2, explain: "*Douter que* est suivi du subjonctif (*ait*). *Savoir, croire, espérer* à la forme affirmative sont suivis de l'indicatif." },
    { q: "Quelle forme est correcte au subjonctif ?", choices: ["que nous ayons", "que nous ayions", "que nous avions", "que nous aillons"], answer: 0, explain: "*Avoir* : *que nous ayons*, sans *i* après le *y*." }
  ],
  exercises: [
    {
      title: "Conjuguer aux bons modes",
      level: 1,
      statement: `Conjugue le verbe entre parenthèses au mode et au temps qui conviennent.

1. Je souhaite que vous (réussir) votre examen.
2. Si j'(avoir) un jardin, je (planter) des cerisiers.
3. (Finir, 2e personne du singulier) ton travail avant de sortir.
4. Il parle bas pour que personne ne l'(entendre).
5. (Savoir, 2e personne du pluriel) que je vous soutiens.
6. Il est sorti avant que je (pouvoir) lui parler.
7. (Aller, 2e personne du singulier) voir qui sonne.`,
      solution: `1. que vous **réussissiez** (subjonctif présent, après un verbe de souhait).
2. Si j'**avais** (imparfait) un jardin, je **planterais** (conditionnel présent) des cerisiers.
3. **Finis** ton travail (impératif présent).
4. pour que personne ne l'**entende** (subjonctif présent, après *pour que*).
5. **Sachez** que je vous soutiens (impératif présent).
6. avant que je **puisse** lui parler (subjonctif présent, après *avant que*).
7. **Va** voir qui sonne (impératif présent, sans *-s*).`
    },
    {
      title: "Identifier le mode et justifier l'emploi",
      level: 2,
      statement: `Pour chaque verbe en gras, donne le mode et le temps, puis explique son emploi.

1. Pourvu qu'il **fasse** beau demain !
2. **Pourriez**-vous me prêter votre stylo ?
3. Le ministre **aurait démissionné** hier soir.
4. Je ne pense pas qu'elle **ait compris**.
5. **Ayant terminé** son repas, il quitta la table.
6. Elle savait qu'il **reviendrait**.`,
      solution: `1. **fasse** : subjonctif présent. Il exprime un **souhait** (*pourvu que*).
2. **Pourriez** : conditionnel présent. Il **atténue** la demande, par politesse.
3. **aurait démissionné** : conditionnel passé. L'information est **incertaine**, non confirmée.
4. **ait compris** : subjonctif passé. Il est appelé par le **doute** exprimé dans la principale (*je ne pense pas que*) ; le passé marque une action achevée.
5. **Ayant terminé** : participe passé (forme composée du participe). Il exprime une action **antérieure** à celle du verbe principal, avec une nuance de temps ou de cause.
6. **reviendrait** : conditionnel présent. C'est un **futur dans le passé** : le retour est à venir par rapport au moment passé où « elle savait ».`
    },
    {
      title: "Type brevet : modes et hypothèse dans un texte",
      level: 2,
      brevet: true,
      points: 7,
      statement: `*Texte rédigé pour l'exercice.*

« Écoute-moi bien, dit la vieille dame. Si tu traversais la forêt de nuit, tu te perdrais. Il faut que tu attendes l'aube. Prends cette lanterne et ne la lâche pas, quoi qu'il advienne. En suivant le ruisseau, tu atteindras le village. »

1. Relève les trois verbes conjugués à l'impératif et précise la valeur de ce mode dans le texte. *(1,5 point)*
2. « Si tu traversais la forêt de nuit, tu te perdrais. » Identifie le mode et le temps de chaque verbe. Que cherche à exprimer la vieille dame ? *(2 points)*
3. Réécris cette phrase en commençant par « Si tu avais traversé ». *(1 point)*
4. « Il faut que tu attendes l'aube. » À quel mode est le verbe *attendes* ? Justifie son emploi. *(1,5 point)*
5. « En suivant le ruisseau » : donne le mode de cette forme verbale et sa fonction. *(1 point)*`,
      solution: `**1.** *Écoute*, *Prends*, *(ne la) lâche (pas)*. L'impératif exprime ici l'**ordre** et le **conseil** pressant ; à la forme négative (*ne la lâche pas*), il exprime la **défense**.

**2.** *traversais* : indicatif **imparfait** ; *perdrais* : **conditionnel présent**. La vieille dame formule une **hypothèse** : elle imagine ce qui arriverait si le personnage partait de nuit, pour le mettre en garde et l'en dissuader. L'action est envisagée comme possible mais non réalisée (potentiel).

**3.** « Si tu **avais traversé** la forêt de nuit, tu **te serais perdu**. » (ou *perdue*, selon le personnage ; plus-que-parfait dans la subordonnée, conditionnel passé dans la principale.)

**4.** *attendes* est au **subjonctif présent** : il se trouve dans une subordonnée qui dépend de *il faut que*, tournure exprimant la **nécessité** (l'obligation), toujours suivie du subjonctif. La terminaison *-es* à la 2e personne le distingue de l'indicatif *tu attends*.

**5.** *En suivant* est un **gérondif** (*en* + participe présent). Il est **complément circonstanciel** de moyen (ou de condition : *si tu suis le ruisseau*) du verbe *atteindras*.`
    },
    {
      title: "Objectif mention : nuancer une hypothèse",
      level: 3,
      statement: `1. À partir des deux propositions « tu (travailler) régulièrement » et « tu (obtenir) la mention », rédige trois phrases hypothétiques avec *si* : la première présente la réussite comme **probable**, la deuxième comme **possible mais incertaine**, la troisième comme **manquée** (trop tard). Nomme les temps employés.
2. Explique pourquoi la phrase « Si j'aurais su, je serais venu » est incorrecte et corrige-la.
3. Voici deux phrases : a) « Je cherche un guide qui connaît la région. » b) « Je cherche un guide qui connaisse la région. » Identifie le mode du verbe de la relative dans chaque phrase et explique la différence de sens.`,
      hints: ["Question 3 : dans quel cas le guide existe-t-il déjà de façon certaine ?"],
      solution: `**1.**
- Probable : « Si tu **travailles** régulièrement, tu **obtiendras** la mention. » (*si* + présent, futur simple : la condition a toutes les chances d'être remplie.)
- Possible mais incertain : « Si tu **travaillais** régulièrement, tu **obtiendrais** la mention. » (*si* + imparfait, conditionnel présent : potentiel ; selon le contexte, cette tournure peut aussi sous-entendre que tu ne travailles pas, c'est l'irréel du présent.)
- Manqué : « Si tu **avais travaillé** régulièrement, tu **aurais obtenu** la mention. » (*si* + plus-que-parfait, conditionnel passé : irréel du passé ; la condition n'a pas été remplie.)

**2.** Dans une subordonnée de condition introduite par *si*, on n'emploie jamais le conditionnel : c'est la principale qui le porte. Ici, l'hypothèse concerne le passé et ne s'est pas réalisée : il faut le plus-que-parfait. Correction : « Si j'**avais su**, je serais venu. »

**3.**
- a) *connaît* est à l'**indicatif** présent. Le guide existe réellement : celui qui parle cherche une personne précise, dont il sait qu'elle connaît la région.
- b) *connaisse* est au **subjonctif** présent. L'existence d'un tel guide n'est pas certaine : celui qui parle formule une exigence, un souhait (« un guide, s'il y en a un, capable de… »).

L'indicatif pose le fait comme réel ; le subjonctif le présente comme seulement envisagé. Le choix du mode suffit donc à changer le sens de la phrase.`
    }
  ]
});
