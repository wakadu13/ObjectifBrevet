OB.add({
  id: "es-passe",
  subject: "espagnol",
  theme: "Grammaire",
  title: "Les temps du passé",
  order: 2,
  weight: 3,
  summary: `
## L'essentiel

Pour raconter au passé, l'espagnol utilise trois temps qui correspondent à peu près au passé composé, au passé simple et à l'imparfait français. La grande différence : le **pretérito indefinido** (passé simple) est d'un emploi **très courant**, à l'oral comme à l'écrit, alors que le passé simple français est réservé au récit littéraire.

| Temps | Valeur | Exemple |
|---|---|---|
| **Pretérito perfecto** (passé composé) | action passée liée au présent, période non terminée | *Hoy he comido paella.* (Aujourd'hui, j'ai mangé de la paella.) |
| **Pretérito indefinido** (passé simple) | action terminée, datée, dans une période révolue | *Ayer comí paella.* (Hier, j'ai mangé de la paella.) |
| **Pretérito imperfecto** (imparfait) | description, habitude, action en cours dans le passé | *Antes comía paella todos los domingos.* (Avant, je mangeais de la paella tous les dimanches.) |

## Le pretérito perfecto

Formation : **haber** au présent (*he, has, ha, hemos, habéis, han*) + **participe passé** (*-ado* pour les verbes en -ar, *-ido* pour les verbes en -er et -ir).

- L'auxiliaire est toujours *haber* (jamais *ser*) et le participe reste **invariable** : *María ha llegado. Ellas han salido.*
- On ne sépare jamais l'auxiliaire du participe : *No he comido nada. Ya he terminado.*
- Participes irréguliers : *hacer → hecho, decir → dicho, ver → visto, escribir → escrito, poner → puesto, volver → vuelto, abrir → abierto, romper → roto.*

Marqueurs : *hoy, esta mañana, esta semana, este año, ya* (déjà), *todavía no* (pas encore), *alguna vez* (déjà, une fois), *nunca* (jamais).

## Le pretérito indefinido

| | hablar | comer / vivir |
|---|---|---|
| yo | habl**é** | com**í** |
| tú | habl**aste** | com**iste** |
| él, ella, usted | habl**ó** | com**ió** |
| nosotros | habl**amos** | com**imos** |
| vosotros | habl**asteis** | com**isteis** |
| ellos, ellas, ustedes | habl**aron** | com**ieron** |

> Irréguliers à savoir par cœur :
> **ser** et **ir** : fui, fuiste, fue, fuimos, fuisteis, fueron
> **tener** : tuve — **estar** : estuve — **poder** : pude — **poner** : puse — **saber** : supe
> **hacer** : hice, hiciste, **hizo** — **venir** : vine — **querer** : quise
> **decir** : dije, dijiste, dijo, dijimos, dijisteis, **dijeron**
> **dar** : di, diste, dio — **ver** : vi, viste, vio

Ces prétérits irréguliers prennent les terminaisons **-e, -iste, -o, -imos, -isteis, -ieron**, sans accent écrit : *tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron*.

Modifications orthographiques à la 1re personne : *llegar → llegué, buscar → busqué, empezar → empecé*.

Marqueurs : *ayer* (hier), *anoche* (hier soir), *la semana pasada, el año pasado, en 2020, hace dos días* (il y a deux jours), *de repente* (soudain).

## Le pretérito imperfecto

| | hablar | comer / vivir |
|---|---|---|
| yo | habl**aba** | com**ía** |
| tú | habl**abas** | com**ías** |
| él, ella, usted | habl**aba** | com**ía** |
| nosotros | habl**ábamos** | com**íamos** |
| vosotros | habl**abais** | com**íais** |
| ellos, ellas, ustedes | habl**aban** | com**ían** |

Trois irréguliers seulement : **ser** (*era, eras, era, éramos, erais, eran*), **ir** (*iba, ibas, iba, íbamos, ibais, iban*), **ver** (*veía, veías...*).

Marqueurs : *antes, cuando era pequeño, todos los días, siempre, a menudo, mientras* (pendant que).

## Choisir le bon temps dans un récit

- Le **décor**, les habitudes, ce qui était en cours : **imparfait**.
- Les **événements** qui font avancer l'histoire : **passé simple**.

> *Hacía sol y los niños jugaban en la playa cuando, de repente, llegó una tormenta.*
> (Il faisait beau et les enfants jouaient sur la plage quand, soudain, un orage est arrivé.)

## Pièges classiques

- Traduire tout passé composé français par le pretérito perfecto : avec *ayer, el año pasado, en 2019*, il faut le **passé simple**.
- Employer *ser* comme auxiliaire : « Je suis allé » = *He ido* ou *Fui*, jamais « soy ido ».
- Oublier les accents qui distinguent les personnes : *hablo* (je parle) / *habló* (il parla).
- Mettre un accent sur les irréguliers : on écrit *hizo, tuvo, dijo, fue*, sans accent.
- Écrire « dijieron » : la forme correcte est *dijeron*.
`,
  cards: [
    { q: "Comment forme-t-on le pretérito perfecto ?", a: "*haber* au présent (he, has, ha, hemos, habéis, han) + participe passé invariable (-ado, -ido)." },
    { q: "Participes passés irréguliers de : hacer, decir, ver, escribir.", a: "*hecho, dicho, visto, escrito*" },
    { q: "Participes passés irréguliers de : poner, volver, abrir, romper.", a: "*puesto, vuelto, abierto, roto*" },
    { q: "Terminaisons du pretérito indefinido des verbes en -ar ?", a: "**-é, -aste, -ó, -amos, -asteis, -aron**" },
    { q: "Terminaisons du pretérito indefinido des verbes en -er et -ir ?", a: "**-í, -iste, -ió, -imos, -isteis, -ieron**" },
    { q: "Conjugue *ser* et *ir* au pretérito indefinido.", a: "fui, fuiste, fue, fuimos, fuisteis, fueron (mêmes formes pour les deux verbes)" },
    { q: "1re personne du pretérito indefinido de : tener, estar, poder, poner.", a: "*tuve, estuve, pude, puse*" },
    { q: "Conjugue *hacer* au pretérito indefinido.", a: "hice, hiciste, **hizo**, hicimos, hicisteis, hicieron" },
    { q: "Conjugue *decir* au pretérito indefinido.", a: "dije, dijiste, dijo, dijimos, dijisteis, **dijeron**" },
    { q: "Terminaisons de l'imparfait ?", a: "-ar : **-aba, -abas, -aba, -ábamos, -abais, -aban** ; -er / -ir : **-ía, -ías, -ía, -íamos, -íais, -ían**" },
    { q: "Quels sont les trois verbes irréguliers à l'imparfait ?", a: "*ser* (era), *ir* (iba), *ver* (veía)." },
    { q: "Quels marqueurs appellent le pretérito indefinido ?", a: "*ayer, anoche, la semana pasada, el año pasado, en 2020, hace dos días*" },
    { q: "Quels marqueurs appellent le pretérito perfecto ?", a: "*hoy, esta semana, este año, ya, todavía no, alguna vez, nunca*" },
    { q: "Dans un récit, quel temps pour le décor et quel temps pour les événements ?", a: "Imparfait pour le décor et les habitudes ; passé simple pour les événements." }
  ],
  qcm: [
    { q: "Ayer mis padres ___ al cine.", choices: ["han ido", "iban", "fueron", "fuimos"], answer: 2, explain: "*ayer* appelle le passé simple ; *ir* à la 3e personne du pluriel : *fueron*." },
    { q: "Esta mañana no ___ .", choices: ["he desayunado", "soy desayunado", "desayunaba", "he desayunada"], answer: 0, explain: "*esta mañana* : période liée au présent, donc pretérito perfecto, avec *haber* et participe invariable." },
    { q: "Cuando era pequeño, ___ con mis primos todos los veranos.", choices: ["jugué", "he jugado", "juego", "jugaba"], answer: 3, explain: "Habitude dans le passé (*todos los veranos*) : imparfait." },
    { q: "Quelle forme est correcte pour « il a fait » (hier) ?", choices: ["hació", "hizo", "hice", "hacío"], answer: 1, explain: "*hacer* est irrégulier : *hice, hiciste, hizo*." },
    { q: "Participe passé de *escribir* ?", choices: ["escribido", "escrito", "escribiendo", "escribo"], answer: 1, explain: "Participe irrégulier : *escrito*." },
    { q: "___ sol y los turistas ___ por la calle cuando empezó a llover.", choices: ["Hizo / pasearon", "Hace / pasean", "Hacía / paseaban", "Ha hecho / han paseado"], answer: 2, explain: "Décor et actions en cours : imparfait ; l'événement (*empezó*) est au passé simple." },
    { q: "El año pasado nosotros ___ en Barcelona.", choices: ["estuvimos", "hemos estado", "estamos", "estuvieron"], answer: 0, explain: "*el año pasado* : passé simple ; *estar* → *estuvimos*." },
    { q: "Ellos me ___ la verdad.", choices: ["dijieron", "decieron", "dicieron", "dijeron"], answer: 3, explain: "*decir* : *dijeron*, sans i après le j." },
    { q: "¿Has estado ___ en México?", choices: ["ayer", "alguna vez", "hace dos años", "anoche"], answer: 1, explain: "*alguna vez* (déjà, une fois dans ta vie) s'emploie avec le pretérito perfecto." },
    { q: "Quelle est la différence entre *hablo* et *habló* ?", choices: ["Aucune.", "hablo = il parla ; habló = je parle.", "hablo = je parle ; habló = il parla.", "hablo = je parlais ; habló = il a parlé."], answer: 2, explain: "L'accent écrit distingue le présent (*hablo*) du passé simple à la 3e personne (*habló*)." }
  ],
  exercises: [
    {
      title: "Conjuguer aux trois temps du passé",
      level: 1,
      statement: `Conjugue le verbe au temps indiqué.

1. (hablar, yo) — pretérito indefinido
2. (comer, ellos) — pretérito indefinido
3. (vivir, nosotros) — imperfecto
4. (ser, tú) — imperfecto
5. (hacer, vosotros) — pretérito perfecto
6. (tener, ella) — pretérito indefinido
7. (ir, yo) — imperfecto
8. (ver, nosotros) — pretérito perfecto`,
      solution: `1. **hablé**
2. **comieron**
3. **vivíamos**
4. **eras**
5. **habéis hecho**
6. **tuvo**
7. **iba**
8. **hemos visto**`
    },
    {
      title: "Compréhension de l'écrit : Un viaje a Granada",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> El verano pasado fui a Granada con mis tíos. Era la primera vez que visitaba Andalucía y estaba muy ilusionado. Hacía muchísimo calor: ¡casi cuarenta grados!
>
> El primer día visitamos la Alhambra. Era un palacio enorme y precioso, con jardines llenos de flores. Mientras mi tía sacaba fotos, yo escuchaba al guía, que hablaba de la historia de la ciudad. Por la tarde paseamos por el barrio del Albaicín y comimos unas tapas riquísimas.
>
> El segundo día pasó algo divertido: mi tío perdió su sombrero en el autobús y tuvo que comprar otro. Por la noche vimos un espectáculo de flamenco.
>
> He viajado a otros lugares desde entonces, pero nunca he olvidado aquella ciudad.

**A. Contesta en español con frases completas.**

1. ¿Cuándo y con quién fue el narrador a Granada?
2. ¿Qué tiempo hacía?
3. ¿Qué hicieron el primer día? Da dos elementos.
4. ¿Qué le pasó al tío?
5. ¿Qué piensa el narrador de este viaje?

**B. Langue.**

1. Relève trois verbes au pretérito indefinido, trois à l'imperfecto et un au pretérito perfecto.
2. Explique en français pourquoi l'auteur écrit « mi tía sacaba fotos » mais « mi tío perdió su sombrero ».`,
      solution: `**A.**

1. El narrador fue a Granada el verano pasado con sus tíos.
2. Hacía muchísimo calor: casi cuarenta grados.
3. El primer día visitaron la Alhambra, pasearon por el barrio del Albaicín y comieron tapas. (deux éléments suffisent)
4. Su tío perdió su sombrero en el autobús y tuvo que comprar otro.
5. Le gustó mucho: dice que nunca ha olvidado aquella ciudad.

**B.**

1. Pretérito indefinido : *fui, visitamos, paseamos, comimos, pasó, perdió, tuvo, vimos*. Imperfecto : *era, visitaba, estaba, hacía, sacaba, escuchaba, hablaba*. Pretérito perfecto : *he viajado, he olvidado*.
2. *Sacaba* (imparfait) présente une action en cours, qui dure, servant de décor (*mientras* = pendant que). *Perdió* (passé simple) présente un événement ponctuel et terminé, qui fait avancer le récit.

*Rédaction attendue :* passage de la 1re à la 3e personne dans les réponses (*fui → fue, visitamos → visitaron*).`
    },
    {
      title: "Thème grammatical : traduire le passé composé",
      level: 2,
      statement: `Traduis en espagnol. Attention : le passé composé français ne se traduit pas toujours par le pretérito perfecto.

1. Hier, j'ai vu un film espagnol.
2. Cette semaine, nous avons eu deux contrôles.
3. Quand j'étais petit, j'allais à l'école à pied.
4. L'année dernière, ils sont allés au Pérou.
5. Tu as déjà fait tes devoirs ? — Non, pas encore.`,
      hints: ["Repère le marqueur de temps : il te donne le temps du verbe.", "un contrôle = un examen ; à pied = a pie."],
      solution: `1. *Ayer **vi** una película española.* (*ayer* → passé simple)
2. *Esta semana **hemos tenido** dos exámenes.* (période non terminée → pretérito perfecto)
3. *Cuando **era** pequeño, **iba** al colegio a pie.* (description et habitude → imparfait)
4. *El año pasado **fueron** a Perú.* (période révolue → passé simple)
5. *¿Ya **has hecho** tus deberes? — No, todavía no.*`
    },
    {
      title: "Objectif mention : raconter un souvenir",
      level: 3,
      statement: `Sujet : *Cuenta un recuerdo de tu infancia.* (90 à 110 mots)

Pour viser le haut du niveau A2 :

- plante le décor à l'imparfait (âge, lieu, habitudes) ;
- raconte un événement précis au passé simple, avec au moins trois verbes irréguliers ;
- termine par un bilan au pretérito perfecto ;
- utilise au moins quatre connecteurs temporels.`,
      hints: ["Connecteurs : un día, primero, de repente, entonces, luego, al final, desde entonces.", "Irréguliers utiles : fui, tuve, hice, dije, vi, pude, puse, vino."],
      solution: `**Proposition de corrigé (101 mots)**

Cuando tenía siete años, vivía en un pueblo pequeño cerca del mar. Todos los veranos iba a la playa con mis abuelos y me encantaba buscar conchas.

Un día, mi abuelo me dijo: «Hoy vamos a pescar». Primero fuimos al puerto y subimos a su barco. Yo estaba un poco nervioso porque no sabía nadar bien. De repente, vi algo enorme en el agua: ¡era un delfín! Entonces hice muchas fotos y no pude decir nada durante cinco minutos. Al final volvimos a casa sin peces, pero muy felices.

Desde entonces he visto otros delfines, pero nunca he olvidado aquel día.

**Analyse.**

- Décor et habitudes à l'imparfait : *tenía, vivía, iba, me encantaba, estaba, no sabía, era*.
- Événements au passé simple, dont des irréguliers : *dijo, fuimos, vi, hice, pude* ; réguliers : *subimos, volvimos*.
- Bilan au pretérito perfecto : *he visto, he olvidado*.
- Connecteurs : *un día, primero, de repente, entonces, al final, desde entonces*.`
    }
  ]
});
