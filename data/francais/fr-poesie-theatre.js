OB.add({
  id: "fr-poesie-theatre",
  subject: "francais",
  theme: "Analyse littéraire",
  title: "Poésie et théâtre : les outils d'analyse",
  order: 15,
  weight: 2,
  summary: `
## L'essentiel

Poème ou scène de théâtre peuvent tomber au brevet. Chaque genre a son vocabulaire technique : il faut le connaître, mais surtout s'en servir pour **interpréter**. Relever « des rimes croisées » sans dire ce qu'elles apportent ne rapporte presque rien.

## La poésie : le vers

On compte les **syllabes** d'un vers. Les mètres les plus courants :

| Vers | Nombre de syllabes |
|---|---|
| **Alexandrin** | 12 (coupé en deux **hémistiches** de 6 par la **césure**) |
| **Décasyllabe** | 10 |
| **Octosyllabe** | 8 |

> Règle du **e muet** : à l'intérieur du vers, le *e* en fin de mot **se prononce devant une consonne** et **ne se prononce pas devant une voyelle** ; il ne compte jamais à la fin du vers.

Exemple (Hugo) : « Tris/te, et/ le/ jour/ pour/ moi/ se/ra/ com/me/ la/ nuit » : le *e* de « Triste » s'élide devant « et », celui de « comme » se prononce devant « la ». Total : 12 syllabes.

## Strophes, rimes, rythme

- **Strophes** : distique (2 vers), tercet (3), **quatrain** (4), quintil (5), sizain (6).
- **Disposition des rimes** : **plates** ou suivies (AABB), **croisées** (ABAB), **embrassées** (ABBA).
- **Qualité** : rime pauvre (un son commun), suffisante (deux), riche (trois ou plus).
- Une rime **féminine** se termine par un *e* muet ; les autres sont **masculines**.
- **Enjambement** : la phrase déborde sur le vers suivant. **Rejet** : un mot bref est rejeté au début du vers suivant, ce qui le met fortement en valeur.
- Les sonorités (**allitérations**, **assonances**) et les coupes créent la musique du poème.

## Les formes

- **Sonnet** : forme fixe de **14 vers**, deux quatrains puis deux tercets ; le dernier vers, la **chute**, est souvent le plus frappant.
- **Vers libre** : vers de longueur variable, sans rime obligatoire (poésie moderne).
- **Poème en prose** : pas de vers, mais des images et un rythme travaillés.
- **Calligramme** : la disposition des mots dessine l'objet évoqué.

## Le théâtre : un texte fait pour être joué

| Terme | Définition |
|---|---|
| **Réplique** | Prise de parole d'un personnage |
| **Tirade** | Longue réplique adressée à un autre personnage |
| **Monologue** | Discours d'un personnage **seul en scène** |
| **Aparté** | Paroles dites « à part », que les autres personnages sont censés ne pas entendre |
| **Stichomythie** | Échange rapide de répliques très brèves (dispute, tension) |
| **Didascalie** | Indication de mise en scène (gestes, ton, décor), qui n'est pas prononcée |
| **Quiproquo** | Malentendu : un personnage prend une personne ou une chose pour une autre |

> **Double énonciation** : au théâtre, un personnage parle à un autre personnage **et**, à travers lui, l'auteur s'adresse au public. Le spectateur en sait donc parfois plus que les personnages.

Une pièce est découpée en **actes** et en **scènes**. Son action suit trois temps : l'**exposition** (présentation des personnages et de la situation), le **nœud** (conflit et péripéties), le **dénouement**.

Formes du comique : comique **de mots**, **de gestes**, **de situation**, **de caractère**, **de répétition**.

## Rédaction attendue au brevet

« Le rejet de "Dort" au début du vers 7 isole le verbe et le met en relief : le poète insiste sur le sommeil du soldat, que la fin du poème nous obligera à relire comme un euphémisme de la mort. » On **cite**, on **nomme**, on **interprète**.

## Pièges classiques

- Parler de « phrases » ou de « lignes » pour des **vers**, de « paragraphes » pour des **strophes**.
- Compter les syllabes sans appliquer la règle du *e* muet.
- Confondre **monologue** (seul en scène) et **tirade** (longue réplique devant d'autres personnages).
- Oublier que les **didascalies** sont précieuses : elles indiquent gestes, tons et émotions.
- Analyser une scène de théâtre comme un roman, sans penser au **spectateur**.
`,
  cards: [
    { q: "Combien de syllabes compte un alexandrin ? un décasyllabe ? un octosyllabe ?", a: "Alexandrin : **12**. Décasyllabe : **10**. Octosyllabe : **8**." },
    { q: "Énonce la règle du e muet dans le décompte des syllabes.", a: "Le *e* final d'un mot se prononce **devant une consonne**, s'élide **devant une voyelle** et ne compte jamais **en fin de vers**." },
    { q: "Quels sont les trois schémas de rimes ?", a: "Rimes **plates** ou suivies (AABB), **croisées** (ABAB), **embrassées** (ABBA)." },
    { q: "Comment nomme-t-on une strophe de 2, 3, 4 et 6 vers ?", a: "Distique (2), tercet (3), quatrain (4), sizain (6)." },
    { q: "Quelle est la structure d'un sonnet ?", a: "**14 vers** : deux quatrains suivis de deux tercets. Le dernier vers est souvent une **chute**." },
    { q: "Qu'est-ce qu'un rejet ?", a: "Un élément bref de la phrase placé **au début du vers suivant** : il est fortement mis en relief." },
    { q: "Que sont l'hémistiche et la césure ?", a: "La **césure** est la coupe au milieu de l'alexandrin ; elle le partage en deux **hémistiches** de six syllabes." },
    { q: "Qu'est-ce qu'une didascalie ?", a: "Une **indication de mise en scène** donnée par l'auteur (gestes, ton, décor, déplacements). Elle n'est pas prononcée par les comédiens." },
    { q: "Quelle différence entre tirade et monologue ?", a: "La **tirade** est une longue réplique adressée à d'autres personnages ; le **monologue** est prononcé par un personnage **seul en scène**." },
    { q: "Qu'est-ce qu'un aparté ?", a: "Une parole qu'un personnage dit « à part » : les autres personnages ne l'entendent pas, mais le public si." },
    { q: "Qu'est-ce que la double énonciation au théâtre ?", a: "Les paroles d'un personnage s'adressent à la fois à un **autre personnage** et au **public**, à qui parle l'auteur." },
    { q: "Quelles sont les trois étapes de l'action d'une pièce ?", a: "L'**exposition**, le **nœud** (conflit et péripéties) et le **dénouement**." },
    { q: "Cite les cinq formes du comique au théâtre.", a: "Comique de **mots**, de **gestes**, de **situation**, de **caractère** et de **répétition**." },
    { q: "Qu'est-ce qu'un quiproquo ?", a: "Un **malentendu** : un personnage prend une personne ou une chose pour une autre. C'est un ressort du comique de situation." }
  ],
  qcm: [
    { q: "Combien de syllabes compte le vers « J'irai par la forêt, j'irai par la montagne » (Hugo) ?", choices: ["10", "11", "12", "13"], answer: 2, explain: "J'i/rai/ par/ la/ fo/rêt,/ j'i/rai/ par/ la/ mon/tagne : 12 syllabes (le e final de « montagne » ne compte pas). C'est un alexandrin." },
    { q: "Des rimes disposées selon le schéma ABBA sont :", choices: ["embrassées", "croisées", "plates", "libres"], answer: 0, explain: "Dans ABBA, la rime A « embrasse » la rime B. ABAB : croisées ; AABB : plates." },
    { q: "Un sonnet comporte :", choices: ["trois quatrains", "quatre tercets", "deux quatrains et un sizain libre de douze vers", "deux quatrains et deux tercets"], answer: 3, explain: "Le sonnet compte 14 vers répartis en deux quatrains puis deux tercets." },
    { q: "Dans « Le vent se lève et la mer gronde », le e de « lève » :", choices: ["se prononce car il est suivi d'une consonne", "ne se prononce pas car il est suivi d'une voyelle", "compte pour deux syllabes", "se prononce car il est accentué"], answer: 1, explain: "« lève » est suivi de « et », qui commence par une voyelle : le e s'élide (lè/v'et)." },
    { q: "Harpagon, seul sur scène, crie qu'on lui a volé son argent. Cette prise de parole est :", choices: ["un aparté", "une tirade", "un monologue", "une stichomythie"], answer: 2, explain: "Le personnage est seul en scène : c'est un monologue." },
    { q: "« (Il se prend lui-même le bras.) » Dans un texte de théâtre, cette indication est :", choices: ["une réplique", "une didascalie", "un aparté", "un vers"], answer: 1, explain: "C'est une indication de jeu donnée par l'auteur, non prononcée : une didascalie." },
    { q: "La double énonciation signifie que :", choices: ["deux personnages parlent en même temps", "chaque réplique est dite deux fois", "l'auteur joue dans sa propre pièce", "les paroles s'adressent à un personnage et, en même temps, au public"], answer: 3, explain: "Au théâtre, tout discours a deux destinataires : le personnage présent sur scène et le spectateur." },
    { q: "Un mot bref placé au début d'un vers alors qu'il termine la phrase commencée au vers précédent constitue :", choices: ["un rejet", "une césure", "une rime riche", "un hémistiche"], answer: 0, explain: "Le rejet isole un mot en tête de vers et le met en valeur." },
    { q: "Un personnage en prend un autre pour le médecin alors que c'est le jardinier, et toute la scène repose sur cette erreur. C'est :", choices: ["un aparté", "une tirade", "un quiproquo", "un dénouement"], answer: 2, explain: "Le quiproquo est un malentendu sur l'identité d'une personne ou d'un objet ; il crée un comique de situation." },
    { q: "La première scène d'une pièce, qui présente personnages et situation, appartient à :", choices: ["le dénouement", "l'exposition", "le nœud", "l'aparté"], answer: 1, explain: "L'exposition donne au spectateur les informations nécessaires pour comprendre l'action." }
  ],
  exercises: [
    {
      title: "Compter les syllabes et nommer les rimes",
      level: 1,
      statement: `Lire cette strophe.

> Demain, dès l'aube, à l'heure où blanchit la campagne,
> Je partirai. Vois-tu, je sais que tu m'attends.
> J'irai par la forêt, j'irai par la montagne.
> Je ne puis demeurer loin de toi plus longtemps.

Victor Hugo, *Les Contemplations*, 1856.

1. Comment appelle-t-on une strophe de quatre vers ?
2. Découper le premier vers en syllabes. Quel est le nom de ce vers ?
3. Quelle est la disposition des rimes ?
4. Les rimes « campagne / montagne » et « attends / longtemps » sont-elles féminines ou masculines ?`,
      hints: ["Applique la règle du e muet à « aube » et à « heure »."],
      solution: `**1.** Une strophe de quatre vers est un **quatrain**.

**2.** De/main,/ dès/ l'au/be, à/ l'heu/re où/ blan/chit/ la/ cam/pagne.

Le *e* de « aube » s'élide devant « à », celui de « heure » devant « où », et le *e* final de « campagne » ne compte pas. Le vers a **12 syllabes** : c'est un **alexandrin**.

**3.** campagne (A) / attends (B) / montagne (A) / longtemps (B) : les rimes sont **croisées** (ABAB).

**4.** « campagne / montagne » se terminent par un *e* muet : rime **féminine**. « attends / longtemps » : rime **masculine**.`
    },
    {
      title: "Le monologue d'Harpagon",
      level: 2,
      statement: `Harpagon, un vieil avare, vient de découvrir qu'on lui a volé la cassette pleine d'or qu'il avait enterrée dans son jardin. Il entre en scène, seul.

> HARPAGON. — Au voleur ! au voleur ! à l'assassin ! au meurtrier ! Justice, juste Ciel ! je suis perdu, je suis assassiné, on m'a coupé la gorge, on m'a dérobé mon argent. Qui peut-ce être ? Qu'est-il devenu ? Où est-il ? Où se cache-t-il ? Que ferai-je pour le trouver ? Où courir ? Où ne pas courir ? N'est-il point là ? N'est-il point ici ? Qui est-ce ? Arrête. Rends-moi mon argent, coquin… (*Il se prend lui-même le bras.*) Ah ! c'est moi.

Molière, *L'Avare*, acte IV, scène 7, 1668.

1. Comment appelle-t-on cette prise de parole ? Justifier.
2. Quels types de phrases dominent ? Que révèlent-ils de l'état d'Harpagon ?
3. « je suis assassiné, on m'a coupé la gorge » : quelle figure de style reconnaissez-vous ? Que montre-t-elle du rapport d'Harpagon à son argent ?
4. Relever la didascalie. Quelle forme de comique crée-t-elle ?`,
      solution: `**1.** C'est un **monologue** : Harpagon est seul en scène et parle longuement, sans interlocuteur.

**2.** Les phrases **exclamatives** (« Au voleur ! ») et **interrogatives** (« Où est-il ? Où se cache-t-il ? ») dominent ; elles sont très courtes et s'enchaînent sans réponse. Elles traduisent la panique d'Harpagon, qui a perdu tout contrôle de lui-même et court en tous sens (« Où courir ? Où ne pas courir ? »).

**3.** C'est une **hyperbole** : Harpagon parle du vol comme d'un meurtre. Pour lui, perdre son argent, c'est perdre la vie : l'or compte plus que tout, plus que sa propre personne. Cette exagération révèle son obsession et le rend ridicule : c'est un comique **de caractère**.

**4.** La didascalie est « *Il se prend lui-même le bras.* ». Harpagon croit attraper son voleur et s'aperçoit qu'il s'est saisi lui-même (« Ah ! c'est moi. ») : c'est un comique **de gestes**. Il montre que l'avarice l'a rendu fou, au point de se soupçonner lui-même.`
    },
    {
      title: "« Le Dormeur du val »",
      level: 2,
      brevet: true,
      points: 10,
      statement: `Arthur Rimbaud, encore adolescent, écrit ce poème en 1870, pendant la guerre entre la France et la Prusse.

> C'est un trou de verdure où chante une rivière
> Accrochant follement aux herbes des haillons
> D'argent ; où le soleil, de la montagne fière,
> Luit : c'est un petit val qui mousse de rayons.
>
> Un soldat jeune, bouche ouverte, tête nue,
> Et la nuque baignant dans le frais cresson bleu,
> Dort ; il est étendu dans l'herbe, sous la nue,
> Pâle dans son lit vert où la lumière pleut.
>
> Les pieds dans les glaïeuls, il dort. Souriant comme
> Sourirait un enfant malade, il fait un somme :
> Nature, berce-le chaudement : il a froid.
>
> Les parfums ne font pas frissonner sa narine ;
> Il dort dans le soleil, la main sur sa poitrine
> Tranquille. Il a deux trous rouges au côté droit.

Arthur Rimbaud, « Le Dormeur du val », 1870.

1. Quelle est la forme de ce poème ? Justifiez votre réponse. (2 points)
2. Première strophe : montrez, en analysant deux procédés, que la nature est présentée comme un lieu vivant et accueillant. (2 points)
3. Vers 4 et 7 : quels verbes sont placés en tête de vers ? Comment nomme-t-on ce procédé et quel est son effet ? (2 points)
4. Relevez dans les strophes 2, 3 et 4 trois indices qui, dès avant le dernier vers, peuvent inquiéter le lecteur. (2 points)
5. Expliquez le dernier vers. En quoi oblige-t-il à relire tout le poème, et que cherche à dénoncer Rimbaud ? (2 points)`,
      hints: ["Question 1 : compte les vers et observe les strophes.", "Question 4 : pense aux couleurs, à la température, à l'immobilité."],
      solution: `**1.** Ce poème est un **sonnet** : il compte quatorze vers, des alexandrins, répartis en deux quatrains suivis de deux tercets.

**2.** La nature est **personnifiée** : la rivière « chante » et accroche « follement » des haillons d'argent, la montagne est « fière ». Les **images de lumière** abondent : les reflets de l'eau sont des « haillons d'argent » (métaphore), le soleil « luit », le val « mousse de rayons ». Le champ lexical de la nature (« verdure », « rivière », « herbes », « soleil », « val ») compose un décor gai, lumineux, plein de vie.

**3.** Les verbes « Luit » (vers 4) et « Dort » (vers 7) sont placés en tête de vers alors qu'ils achèvent la phrase commencée auparavant : ce sont des **rejets**. Ils mettent en relief, d'une part, la lumière qui inonde le paysage, d'autre part le sommeil du soldat, sur lequel le poète insiste en le répétant (« il dort », « il fait un somme », « Il dort »). Cette insistance finit par éveiller le soupçon.

**4.** Plusieurs indices inquiètent (trois attendus) : le soldat est « Pâle » ; il a la « bouche ouverte » ; il est comparé à « un enfant malade » ; « il a froid » alors qu'il est en plein soleil ; « Les parfums ne font pas frissonner sa narine » : il ne respire pas ; il est totalement immobile ; les « glaïeuls » sont des fleurs que l'on dépose sur les tombes.

**5.** Les « deux trous rouges au côté droit » sont deux blessures par balle : le soldat ne dort pas, il est **mort**. Cette **chute** oblige à relire le poème : le sommeil était un euphémisme, le « lit vert » un lit de mort, et le « trou de verdure » du premier vers annonçait les « trous rouges » du dernier. Le rouge du sang s'oppose brutalement au vert et au bleu du décor. En plaçant le cadavre d'un soldat « jeune », semblable à « un enfant », au cœur d'une nature pleine de vie, Rimbaud dénonce l'**absurdité et l'horreur de la guerre**, qui tue la jeunesse.`
    },
    {
      title: "Objectif mention : du texte à la scène",
      level: 3,
      statement: `Relire le monologue d'Harpagon (exercice « Le monologue d'Harpagon »).

1. Harpagon est seul en scène. À qui parle-t-il successivement ? Expliquer en quoi ce passage illustre la **double énonciation**.
2. Le spectateur rit, mais Harpagon souffre réellement. Montrer que la scène mêle deux registres.
3. Vous êtes metteur en scène. Rédiger une **note d'intention** d'une dizaine de lignes à l'intention du comédien : déplacements, voix, gestes, rapport au public. Justifier chaque choix par un élément précis du texte.`,
      hints: ["Question 1 : à qui s'adresse « Rends-moi mon argent, coquin » ?", "Question 3 : appuie-toi sur la ponctuation, les questions sur les lieux, la didascalie."],
      solution: `**1.** Harpagon crie d'abord à la cantonade pour appeler du secours (« Au voleur ! »), puis il invoque la justice et le Ciel (« Justice, juste Ciel ! »), s'interroge lui-même (« Que ferai-je pour le trouver ? ») et finit par s'adresser à un voleur imaginaire (« Rends-moi mon argent, coquin »), qui n'est autre que lui. Aucun personnage ne l'écoute : le véritable destinataire de ces paroles est le **public**. C'est le principe de la double énonciation : à travers le discours du personnage, Molière montre au spectateur les ravages de l'avarice. Le spectateur, qui voit qu'il n'y a personne, en sait plus qu'Harpagon et peut rire de son aveuglement.

**2.** La scène est **comique** : hyperboles ridicules (« on m'a coupé la gorge »), questions absurdes (« Où ne pas courir ? »), geste burlesque du bras. Mais elle emprunte aussi son vocabulaire au registre **tragique** ou pathétique : « je suis perdu », « assassiné », appel au « Ciel ». Harpagon se lamente comme un héros de tragédie qui aurait perdu un être cher. C'est une **parodie** : le décalage entre la grandeur des mots et la bassesse de l'objet (une cassette) fait rire, tout en révélant une vraie folie, presque inquiétante.

**3. Note d'intention (exemple)**

Tu entres en courant, côté jardin, puisque c'est de là que vient la cassette, et tes quatre premiers cris sont lancés chacun dans une direction différente : la ponctuation exclamative découpe le texte en appels brefs. Sur « Justice, juste Ciel ! », lève les bras, comme un héros de tragédie : le public doit entendre la parodie. La série de questions (« Où est-il ? Où se cache-t-il ? ») se joue en mouvement : tu regardes sous la table, derrière le rideau, et « Où courir ? Où ne pas courir ? » te fait partir à droite puis revenir à gauche, sur place, affolé. Le débit s'accélère jusqu'à « Qui est-ce ? ». Sur « Arrête », silence, immobilité : tu as senti une présence. Tu saisis ton propre bras, comme l'indique la didascalie, en regardant ailleurs ; puis tu découvres lentement ta main. « Ah ! c'est moi » se dit à mi-voix, face au public, accablé : après le rire, je veux une seconde de pitié pour cet homme que son argent a rendu fou.

**Ce qui fait la différence pour la mention** : traiter le texte de théâtre comme une partition à jouer, justifier chaque choix scénique par le texte, et percevoir le mélange des registres.`
    }
  ]
});
