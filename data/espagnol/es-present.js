OB.add({
  id: "es-present",
  subject: "espagnol",
  theme: "Grammaire",
  title: "Le présent de l'indicatif, ser et estar, gustar",
  order: 1,
  weight: 3,
  summary: `
## L'essentiel

Le présent de l'indicatif est le temps de base : il sert à se présenter, décrire, parler de ses habitudes et de ses goûts. En espagnol, la terminaison suffit à indiquer la personne : on **n'écrit pas le pronom sujet**, sauf pour insister (*Hablo español* = Je parle espagnol).

## Les verbes réguliers

| | hablar (parler) | comer (manger) | vivir (vivre) |
|---|---|---|---|
| yo | habl**o** | com**o** | viv**o** |
| tú | habl**as** | com**es** | viv**es** |
| él, ella, usted | habl**a** | com**e** | viv**e** |
| nosotros | habl**amos** | com**emos** | viv**imos** |
| vosotros | habl**áis** | com**éis** | viv**ís** |
| ellos, ellas, ustedes | habl**an** | com**en** | viv**en** |

Le vouvoiement se fait avec **usted** (une personne) et **ustedes** (plusieurs), suivis de la **3e personne** : *¿Cómo está usted?* (Comment allez-vous ?)

## Les verbes à modification du radical

La voyelle du radical change aux personnes où elle porte l'accent tonique, c'est-à-dire partout **sauf à nosotros et vosotros**.

| Type | Modèle | Autres verbes |
|---|---|---|
| **e → ie** (diphtongue) | querer : qu**ie**ro, qu**ie**res, qu**ie**re, queremos, queréis, qu**ie**ren | pensar, empezar, entender, preferir, cerrar |
| **o → ue** (diphtongue) | poder : p**ue**do, p**ue**des, p**ue**de, podemos, podéis, p**ue**den | volver, dormir, contar, encontrar, recordar ; jugar (j**ue**go) |
| **e → i** (affaiblissement) | pedir : p**i**do, p**i**des, p**i**de, pedimos, pedís, p**i**den | repetir, seguir, servir, vestirse |

## Les irréguliers courants

- **ser** : soy, eres, es, somos, sois, son — **estar** : estoy, estás, está, estamos, estáis, están
- **ir** : voy, vas, va, vamos, vais, van — **tener** : tengo, tienes, tiene, tenemos, tenéis, tienen
- **decir** : digo, dices, dice, decimos, decís, dicen — **venir** : vengo, vienes, viene, venimos, venís, vienen
- Irréguliers seulement à la 1re personne : *hacer → hago, poner → pongo, salir → salgo, saber → sé, conocer → conozco, dar → doy, ver → veo*.

## Ser ou estar ?

> **SER** : ce qui définit (identité, nationalité, profession, caractère, matière, heure, date).
> **ESTAR** : ce qui situe ou décrit un état (lieu, état passager, résultat) et l'action en cours.

| Ser | Estar |
|---|---|
| *Soy francés.* (Je suis français.) | *Estoy en Madrid.* (Je suis à Madrid.) |
| *Es profesora.* (Elle est professeure.) | *Está cansada.* (Elle est fatiguée.) |
| *Son las tres.* (Il est trois heures.) | *La puerta está abierta.* (La porte est ouverte.) |

Certains adjectifs changent de sens : *ser listo* (être intelligent) / *estar listo* (être prêt) ; *ser malo* (être méchant) / *estar malo* (être malade).

**Estar + gérondif** exprime l'action en cours : *Estoy estudiando* (Je suis en train d'étudier). Gérondif : **-ando** (verbes en -ar), **-iendo** (verbes en -er et -ir) ; irréguliers : *leyendo, durmiendo, diciendo, pidiendo*.

## Gustar et les verbes du même type

Le verbe s'accorde avec **ce qui plaît**, pas avec la personne.

> *Me gust**a** el fútbol.* (J'aime le football.) — *Me gust**a** bailar.* (J'aime danser.)
> *Me gust**an** los gatos.* (J'aime les chats.)

Pronoms : **me, te, le, nos, os, les**. Pour insister ou préciser : *A mí me gusta..., A ti te gusta..., A Pablo le gusta..., A mis padres les gusta...*

Même construction : *encantar* (adorer), *interesar* (intéresser), *doler* (faire mal : *Me duele la cabeza*), *apetecer* (avoir envie de), *molestar* (déranger).

## Pièges classiques

- Faire diphtonguer *nosotros* : on écrit *queremos*, *podemos*, jamais « quieremos ».
- Écrire « yo gusto el deporte » : la construction est *me gusta el deporte*.
- Employer *ser* pour le lieu : *Estoy en casa*, pas « soy en casa ».
- Oublier l'accent de *estás, está, están* ou de *habláis, coméis, vivís*.
- Oublier le point d'interrogation ou d'exclamation inversé en début de phrase : *¿Qué haces?*
`,
  cards: [
    { q: "Terminaisons du présent des verbes en -ar ?", a: "**-o, -as, -a, -amos, -áis, -an** (hablo, hablas, habla, hablamos, habláis, hablan)" },
    { q: "Terminaisons du présent des verbes en -er et en -ir ?", a: "-er : **-o, -es, -e, -emos, -éis, -en** ; -ir : **-o, -es, -e, -imos, -ís, -en**" },
    { q: "Conjugue *ser* au présent.", a: "soy, eres, es, somos, sois, son" },
    { q: "Conjugue *estar* au présent.", a: "estoy, estás, está, estamos, estáis, están" },
    { q: "Conjugue *ir* et *tener* au présent.", a: "voy, vas, va, vamos, vais, van ; tengo, tienes, tiene, tenemos, tenéis, tienen" },
    { q: "À quelles personnes un verbe à diphtongue ne change-t-il pas ?", a: "À **nosotros** et **vosotros** : *queremos, queréis ; podemos, podéis*." },
    { q: "Conjugue *querer* (e → ie) et *poder* (o → ue) à la 1re personne du singulier et du pluriel.", a: "*quiero / queremos* ; *puedo / podemos*" },
    { q: "Conjugue *pedir* (e → i) au présent.", a: "pido, pides, pide, pedimos, pedís, piden" },
    { q: "1re personne du singulier de : hacer, poner, salir, saber, conocer, dar.", a: "hago, pongo, salgo, sé, conozco, doy" },
    { q: "Quand emploie-t-on *ser* ?", a: "Identité, nationalité, profession, caractère, heure, date : *Soy alumno. Son las dos.*" },
    { q: "Quand emploie-t-on *estar* ?", a: "Lieu, état passager, action en cours : *Estoy en clase. Estoy cansado. Estoy leyendo.*" },
    { q: "Comment traduit-on « J'aime la musique » et « J'aime les films » ?", a: "*Me gusta la música.* / *Me gustan las películas.* (accord avec ce qui plaît)" },
    { q: "Comment forme-t-on le gérondif ?", a: "**-ando** (verbes en -ar), **-iendo** (verbes en -er, -ir) : *hablando, comiendo, viviendo*." },
    { q: "Différence entre *ser listo* et *estar listo* ?", a: "*ser listo* = être intelligent ; *estar listo* = être prêt." }
  ],
  qcm: [
    { q: "Nosotros ___ en Toulouse.", choices: ["vivimos", "vivemos", "viven", "vivís"], answer: 0, explain: "Verbe en -ir à la 1re personne du pluriel : *-imos*." },
    { q: "Mi hermana ___ médica y ahora ___ en el hospital.", choices: ["está / es", "es / es", "es / está", "está / está"], answer: 2, explain: "Profession : *ser*. Lieu : *estar*." },
    { q: "Quelle forme est correcte ?", choices: ["nosotros quieremos", "nosotros queremos", "nosotros quieramos", "nosotros querimos"], answer: 1, explain: "Pas de diphtongue à *nosotros* : *queremos*." },
    { q: "A mis amigos ___ los videojuegos.", choices: ["le gusta", "les gusta", "se gustan", "les gustan"], answer: 3, explain: "*mis amigos* → *les* ; *los videojuegos* est pluriel → *gustan*." },
    { q: "« Je sors à huit heures » se dit :", choices: ["Salo a las ocho.", "Salgo a las ocho.", "Sale a las ocho.", "Salgo a los ocho."], answer: 1, explain: "*salir* est irrégulier à la 1re personne : *salgo* ; l'heure s'exprime avec *las*." },
    { q: "¿Qué ___ haciendo los niños?", choices: ["están", "son", "estáis", "hay"], answer: 0, explain: "Action en cours : *estar* + gérondif ; sujet *los niños* → *están*." },
    { q: "Yo no ___ dormir con ruido.", choices: ["podo", "puede", "puedo", "puedes"], answer: 2, explain: "*poder* diphtongue en *ue* : *puedo*." },
    { q: "Hoy Marta ___ muy contenta porque ___ su cumpleaños.", choices: ["es / está", "es / es", "está / está", "está / es"], answer: 3, explain: "État passager : *estar contenta*. Date, événement : *ser*." },
    { q: "Me ___ la cabeza.", choices: ["duelo", "duele", "duelen", "dolo"], answer: 1, explain: "*doler* se construit comme *gustar* : *la cabeza* est singulier → *duele* (o → ue)." },
    { q: "¿Cómo ___ usted?", choices: ["estás", "estáis", "está", "eres"], answer: 2, explain: "*usted* se conjugue à la 3e personne du singulier." }
  ],
  exercises: [
    {
      title: "Conjuguer au présent",
      level: 1,
      statement: `Conjugue les verbes entre parenthèses au présent de l'indicatif.

1. Yo (levantarse) a las siete y (desayunar) con mi padre.
2. ¿A qué hora (empezar) las clases?
3. Mis abuelos (vivir) en Sevilla y (tener) un perro.
4. Nosotros no (entender) la pregunta.
5. Tú siempre (pedir) lo mismo en el restaurante.
6. Yo (hacer) los deberes y luego (salir) con mis amigos.
7. ¿Vosotros (jugar) al baloncesto los miércoles?`,
      hints: ["Repère les verbes à diphtongue : empezar, entender, jugar.", "hacer et salir sont irréguliers à la 1re personne."],
      solution: `1. Yo **me levanto** a las siete y **desayuno** con mi padre.
2. ¿A qué hora **empiezan** las clases? (e → ie)
3. Mis abuelos **viven** en Sevilla y **tienen** un perro.
4. Nosotros no **entendemos** la pregunta. (pas de diphtongue à *nosotros*)
5. Tú siempre **pides** lo mismo en el restaurante. (e → i)
6. Yo **hago** los deberes y luego **salgo** con mis amigos.
7. ¿Vosotros **jugáis** al baloncesto los miércoles? (pas de diphtongue à *vosotros*)`
    },
    {
      title: "Ser, estar ou gustar",
      level: 2,
      statement: `**A.** Complète avec *ser* ou *estar* au présent.

1. Madrid ___ la capital de España. ___ en el centro del país.
2. Hoy ___ martes y nosotros ___ en el instituto.
3. Mi primo ___ alto y simpático, pero hoy ___ enfermo.
4. ¿De dónde ___ (tú)? — ___ de Lyon.

**B.** Traduis en espagnol.

1. J'aime beaucoup les langues.
2. Mon frère n'aime pas se lever tôt.
3. Nous adorons la plage.`,
      solution: `**A.**

1. Madrid **es** la capital de España. **Está** en el centro del país. (définition, puis lieu)
2. Hoy **es** martes y nosotros **estamos** en el instituto. (date, puis lieu)
3. Mi primo **es** alto y simpático, pero hoy **está** enfermo. (caractéristiques, puis état passager)
4. ¿De dónde **eres**? — **Soy** de Lyon. (origine)

**B.**

1. *Me gustan mucho los idiomas.* (pluriel → *gustan*)
2. *A mi hermano no le gusta levantarse temprano.* (infinitif → *gusta*)
3. *Nos encanta la playa.*`
    },
    {
      title: "Compréhension de l'écrit : Un día en la vida de Lucía",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> Me llamo Lucía, tengo catorce años y vivo en Valencia con mi madre y mi hermano menor. Soy una chica tranquila y bastante deportista.
>
> Entre semana me levanto a las siete. No desayuno mucho porque nunca tengo hambre por la mañana. Las clases empiezan a las ocho y cuarto y terminan a las dos y media. Después vuelvo a casa y como con mi familia.
>
> Me encantan las ciencias, pero no me gusta nada la educación física cuando hace frío. Por la tarde hago los deberes y, los martes y los jueves, juego al voleibol en un club.
>
> Ahora estoy en mi habitación. Estoy escribiendo este texto para mi clase de francés y mi hermano está viendo la tele en el salón. ¡Estoy un poco cansada!

**A. Contesta en español con frases completas.**

1. ¿Dónde vive Lucía y con quién?
2. ¿A qué hora empiezan y terminan sus clases?
3. ¿Qué asignatura le gusta? ¿Cuál no le gusta?
4. ¿Qué deporte practica y cuándo?
5. ¿Qué está haciendo su hermano ahora?

**B. Langue.**

1. Relève deux verbes à diphtongue conjugués dans le texte et donne leur infinitif.
2. Justifie en français l'emploi de *ser* dans « Soy una chica tranquila » et de *estar* dans « Estoy un poco cansada ».`,
      solution: `**A.**

1. Lucía vive en Valencia con su madre y su hermano menor.
2. Sus clases empiezan a las ocho y cuarto y terminan a las dos y media.
3. Le gustan (le encantan) las ciencias. No le gusta la educación física cuando hace frío.
4. Juega al voleibol en un club los martes y los jueves.
5. Su hermano está viendo la tele en el salón.

**B.**

1. Deux verbes parmi : *empiezan* (empezar, e → ie), *vuelvo* (volver, o → ue), *juego* (jugar, u → ue). Attention : *tengo* ne convient pas, car *tener* ne diphtongue pas à la 1re personne.
2. *Soy una chica tranquila* : *ser* exprime une caractéristique qui définit la personne (son caractère). *Estoy un poco cansada* : *estar* exprime un état passager, lié au moment présent.

*Rédaction attendue :* passage de la 1re à la 3e personne (*vivo → vive, juego → juega*) et des possessifs (*mi → su*), *me gusta → le gusta*.`
    },
    {
      title: "Objectif mention : se présenter de façon riche",
      level: 3,
      statement: `Rédige en espagnol une présentation de toi (ou d'un personnage inventé) de 90 à 110 mots, destinée à un correspondant.

Contraintes :

- au moins deux verbes à diphtongue et un verbe à affaiblissement ;
- *ser* et *estar* employés chacun au moins deux fois, avec des valeurs différentes ;
- deux verbes de type *gustar* (dont un au pluriel) ;
- une action en cours avec *estar* + gérondif.

Indique ensuite, en français, la valeur de chacun de tes emplois de *ser* et *estar*.`,
      hints: ["Plan : identité, caractère, habitudes, goûts, ce que tu fais en ce moment.", "Verbes utiles : preferir, soler (avoir l'habitude de), dormir, repetir, vestirse."],
      solution: `**Proposition de corrigé (101 mots)**

¡Hola! Me llamo Hugo y tengo catorce años. Soy francés y vivo en Nantes, una ciudad que está en el oeste de Francia. Soy bastante tímido, pero muy curioso.

Entre semana me visto rápido y voy al instituto en bici. Prefiero las matemáticas, aunque a veces no entiendo todo. Los sábados suelo jugar al tenis con mi prima.

Me encanta la música y me interesan mucho los idiomas. No me gusta nada madrugar.

Ahora estoy en mi habitación y estoy escribiendo este mensaje. Estoy muy contento porque pronto voy a tener un amigo español.

¿Y tú? ¿Cómo eres?

Un abrazo,

Hugo

**Valeurs de ser et estar.**

- *Soy francés* : nationalité (ser). *Soy bastante tímido* : caractère (ser). *¿Cómo eres?* : caractère (ser).
- *Está en el oeste de Francia* et *estoy en mi habitación* : lieu (estar). *Estoy escribiendo* : action en cours (estar + gérondif). *Estoy muy contento* : état passager (estar).

Verbes à modification du radical : *me visto* (vestirse, e → i), *prefiero* (e → ie), *entiendo* (e → ie), *suelo* (soler, o → ue).`
    }
  ]
});
