OB.add({
  id: "es-phrase",
  subject: "espagnol",
  theme: "Grammaire",
  title: "Construire la phrase",
  order: 4,
  weight: 2,
  summary: `
## L'essentiel

Une phrase espagnole correcte repose sur des accords justes (genre et nombre), sur quelques petits mots très fréquents (articles, possessifs, démonstratifs, pronoms) et sur des constructions qui diffèrent du français : la préposition **a** devant un complément de personne, le choix entre **por** et **para**, l'apocope.

## Articles, genre et nombre

| | Défini | Indéfini |
|---|---|---|
| Masculin | **el** libro, **los** libros | **un** libro, **unos** libros |
| Féminin | **la** casa, **las** casas | **una** casa, **unas** casas |

- Contractions obligatoires : **a + el = al**, **de + el = del** (*Voy al cine. Vengo del instituto.*).
- Pas d'article partitif : *Como pan y bebo agua.* (Je mange du pain et je bois de l'eau.)
- Genre : en général *-o* masculin, *-a* féminin. Exceptions à connaître : *el día, el mapa, el problema, el idioma, la mano, la foto, la moto*.
- Pluriel : voyelle + **-s** (*libros*), consonne + **-es** (*profesores*), **-z → -ces** (*lápiz → lápices*).

## Possessifs et démonstratifs

Possessifs : **mi(s), tu(s), su(s), nuestro/a(s), vuestro/a(s), su(s)**. *Su* signifie « son, sa, leur » et aussi « votre » (avec *usted*).

| Démonstratif | Masculin | Féminin | Distance |
|---|---|---|---|
| ce...-ci | este, estos | esta, estas | près de moi (*aquí*) |
| ce...-là | ese, esos | esa, esas | près de toi (*ahí*) |
| ce...-là-bas | aquel, aquellos | aquella, aquellas | loin (*allí*), ou éloigné dans le temps |

## Négation, interrogation et ponctuation

- Négation : **no** devant le verbe. Avec *nunca* (jamais), *nada* (rien), *nadie* (personne), *tampoco* (non plus), deux constructions : ***No** viene **nunca*** ou ***Nunca** viene*.
- Les mots interrogatifs portent toujours un **accent écrit** : *¿qué?, ¿quién?, ¿cómo?, ¿cuándo?, ¿dónde?, ¿por qué?, ¿cuál?, ¿cuánto/a/os/as?*
- Toute question commence par **¿** et toute exclamation par **¡** : *¿Cómo te llamas? ¡Qué bien!*
- *¿Por qué?* (pourquoi) en deux mots avec accent ; *porque* (parce que) en un mot sans accent.

## Comparatifs et superlatifs

> **más** + adjectif + **que** (plus... que) — **menos** + adjectif + **que** (moins... que)
> **tan** + adjectif + **como** (aussi... que) — **tanto/a/os/as** + nom + **como** (autant de... que)

- Irréguliers : *mejor* (meilleur), *peor* (pire), *mayor* (plus âgé, plus grand), *menor* (plus jeune).
- Superlatif : *el / la **más**... **de*** (*Es la ciudad más grande de España.*) ; superlatif absolu en **-ísimo** : *grandísimo, facilísimo*.

## Por et para

| PARA | POR |
|---|---|
| but : *Estudio para aprobar.* | cause : *Gracias por tu ayuda.* |
| destinataire : *Es para ti.* | lieu traversé : *Paseo por el parque.* |
| destination : *Salgo para Madrid.* | moyen : *Hablamos por teléfono.* |
| date limite : *Es para el lunes.* | moment de la journée : *por la mañana* |
| point de vue : *Para mí, es fácil.* | échange, prix : *Lo compré por diez euros.* |

## La préposition a devant un COD de personne

> Quand le complément d'objet direct est une **personne déterminée**, il est introduit par **a**.
> *Veo **a** mi amigo.* (Je vois mon ami.) mais *Veo la tele.* (Je regarde la télé.)

## Les pronoms compléments

- COD : **me, te, lo, la, nos, os, los, las** — COI : **me, te, le, nos, os, les**.
- Place : **avant** le verbe conjugué (*Lo veo.* = Je le vois.) ; **soudés après** l'infinitif, le gérondif et l'impératif affirmatif (*Quiero verlo. Dime.*).
- Deux pronoms de 3e personne : *le* ou *les* devient **se** devant *lo, la, los, las* (*Se lo doy.* = Je le lui donne.).

## L'apocope

Certains mots perdent leur finale devant un nom.

- Devant un nom **masculin singulier** : *bueno → **buen**, malo → **mal**, primero → **primer**, tercero → **tercer**, uno → **un**, alguno → **algún**, ninguno → **ningún*** (*un buen amigo, el primer día*).
- *grande → **gran*** devant tout nom singulier (*una gran ciudad*) ; *ciento → **cien*** devant un nom (*cien euros*).

## Pièges classiques

- Écrire « a el » ou « de el » au lieu de *al*, *del*.
- Oublier *a* devant une personne : *Llamo **a** mi madre.*
- Dire « más bueno », « más malo » : les formes courantes sont *mejor*, *peor*.
- Confondre *tan* (devant adjectif) et *tanto* (devant nom).
- Oublier l'accent des interrogatifs et le signe **¿** initial.
`,
  cards: [
    { q: "Quelles sont les deux contractions obligatoires de l'article ?", a: "**a + el = al** ; **de + el = del**." },
    { q: "Cite cinq noms dont le genre est trompeur.", a: "*el día, el mapa, el problema, el idioma* (masculins) ; *la mano, la foto* (féminins)." },
    { q: "Comment forme-t-on le pluriel d'un nom terminé par une consonne ? par -z ?", a: "Consonne + **-es** (*ciudad → ciudades*) ; **-z → -ces** (*vez → veces*)." },
    { q: "Quels sont les trois démonstratifs (masculin singulier) et leur valeur ?", a: "*este* (ici, près de moi), *ese* (là, près de toi), *aquel* (là-bas, loin)." },
    { q: "Comment traduit-on « plus... que », « moins... que », « aussi... que » ?", a: "*más... que* ; *menos... que* ; *tan... como*." },
    { q: "Comment traduit-on « autant de... que » ?", a: "*tanto, tanta, tantos, tantas* + nom + *como* (accord avec le nom)." },
    { q: "Comparatifs irréguliers de *bueno, malo, grande* (âge), *pequeño* (âge) ?", a: "*mejor, peor, mayor, menor*." },
    { q: "Quand emploie-t-on *para* ?", a: "But, destinataire, destination, date limite, point de vue : *Es para ti. Estudio para aprender.*" },
    { q: "Quand emploie-t-on *por* ?", a: "Cause, lieu traversé, moyen, moment de la journée, échange : *Gracias por todo. Por la tarde.*" },
    { q: "Quand met-on *a* devant un COD ?", a: "Quand le COD est une personne déterminée : *Conozco a tu hermano.*" },
    { q: "Pronoms COD et COI de 3e personne ?", a: "COD : *lo, la, los, las* ; COI : *le, les* (qui deviennent *se* devant lo, la, los, las)." },
    { q: "Où se place le pronom complément ?", a: "Avant le verbe conjugué (*Lo sé*) ; soudé après l'infinitif, le gérondif, l'impératif affirmatif (*Dímelo*)." },
    { q: "Qu'est-ce que l'apocope ? Donne trois exemples.", a: "La chute de la finale devant un nom masculin singulier : *un buen libro, el primer año, ningún problema*. Aussi : *gran, cien*." },
    { q: "Différence entre *¿por qué?* et *porque* ?", a: "*¿por qué?* = pourquoi (deux mots, accent) ; *porque* = parce que (un mot, sans accent)." }
  ],
  qcm: [
    { q: "Vamos ___ parque después ___ instituto.", choices: ["a el / de el", "al / del", "al / de el", "a la / del"], answer: 1, explain: "Contractions obligatoires : *a + el = al*, *de + el = del*." },
    { q: "Quelle phrase est correcte ?", choices: ["Veo mi abuela los domingos.", "Veo de mi abuela los domingos.", "Veo a mi abuela los domingos.", "Veo a la tele los domingos."], answer: 2, explain: "COD de personne déterminée : préposition *a*. Pas de *a* devant une chose." },
    { q: "Mi hermano es ___ alto ___ yo.", choices: ["tan / que", "más / como", "tanto / como", "más / que"], answer: 3, explain: "Comparatif de supériorité : *más... que* (ou égalité : *tan... como*)." },
    { q: "Este regalo es ___ ti.", choices: ["para", "por", "a", "de para"], answer: 0, explain: "Destinataire : *para*." },
    { q: "Hoy es el ___ día de las vacaciones.", choices: ["primero", "primer", "primera", "uno"], answer: 1, explain: "Apocope de *primero* devant un nom masculin singulier : *primer día*." },
    { q: "« Je ne vois personne » se dit :", choices: ["No veo a nadie.", "Veo a nadie.", "No veo a nada.", "Nadie no veo."], answer: 0, explain: "*no* + verbe + *nadie* ; *nadie* désigne une personne, d'où le *a*." },
    { q: "¿Tienes el libro? — Sí, ___ tengo.", choices: ["le", "la", "se", "lo"], answer: 3, explain: "*el libro* est COD masculin singulier : pronom *lo*, placé avant le verbe." },
    { q: "Quel est le pluriel de *el lápiz* ?", choices: ["los lápizes", "los lápizs", "los lápices", "las lápices"], answer: 2, explain: "*-z* devient *-ces* au pluriel ; le mot est masculin." },
    { q: "Gracias ___ tu mensaje.", choices: ["para", "por", "de", "a"], answer: 1, explain: "On remercie *por* quelque chose (cause)." },
    { q: "Tengo ___ amigos ___ tú.", choices: ["tan / como", "tantos / que", "tantos / como", "tanto / como"], answer: 2, explain: "Devant un nom : *tanto* accordé (*tantos amigos*) + *como*." }
  ],
  exercises: [
    {
      title: "Accords et petits mots",
      level: 1,
      statement: `**A.** Mets au pluriel : *el profesor simpático ; la ciudad española ; este lápiz azul ; un día feliz*.

**B.** Complète avec *al, del, a la, de la*.

1. Vuelvo ___ biblioteca a las cinco.
2. El sábado vamos ___ cine.
3. La puerta ___ aula está cerrada.
4. Salimos ___ colegio a las cuatro.

**C.** Choisis la forme correcte.

1. Es un (bueno / buen) amigo.
2. Vive en el (tercer / tercero) piso.
3. Madrid es una (grande / gran) ciudad.
4. No tengo (ninguno / ningún) problema.`,
      hints: ["aula est un nom féminin qui prend l'article el au singulier : on dit donc del aula.", "Les adjectifs terminés par une consonne prennent -es au pluriel."],
      solution: `**A.** *los profesores simpáticos ; las ciudades españolas ; estos lápices azules ; unos días felices*.

**B.**

1. Vuelvo **de la** biblioteca a las cinco.
2. El sábado vamos **al** cine.
3. La puerta **del** aula está cerrada. (*aula* est féminin, mais il prend l'article *el* au singulier car il commence par un a tonique)
4. Salimos **del** colegio a las cuatro.

**C.**

1. un **buen** amigo
2. el **tercer** piso
3. una **gran** ciudad
4. **ningún** problema`
    },
    {
      title: "Por ou para ? A ou rien ?",
      level: 2,
      statement: `**A.** Complète avec *por* ou *para*.

1. Estos deberes son ___ mañana.
2. Me gusta pasear ___ la playa ___ la tarde.
3. Ahorro dinero ___ comprar una bici.
4. No salimos ___ la lluvia.
5. ___ mí, el español es más fácil que el alemán.

**B.** Ajoute la préposition *a* si elle est nécessaire.

1. Escucho ___ la profesora.
2. Escucho ___ música.
3. ¿Conoces ___ Pablo?
4. Busco ___ mis llaves.

**C.** Remplace les mots en gras par un pronom.

1. Compro **el pan**.
2. Llamo **a mis primas**.
3. Voy a escribir **a mi abuelo**.`,
      solution: `**A.**

1. Estos deberes son **para** mañana. (date limite)
2. Me gusta pasear **por** la playa **por** la tarde. (lieu parcouru, moment de la journée)
3. Ahorro dinero **para** comprar una bici. (but)
4. No salimos **por** la lluvia. (cause)
5. **Para** mí, el español es más fácil que el alemán. (point de vue)

**B.**

1. Escucho **a** la profesora. (personne)
2. Escucho música. (chose : pas de préposition)
3. ¿Conoces **a** Pablo? (personne)
4. Busco mis llaves. (chose)

**C.**

1. **Lo** compro.
2. **Las** llamo.
3. Voy a escribir**le**. (ou : **Le** voy a escribir.)`
    },
    {
      title: "Compréhension de l'écrit : Dos ciudades, dos estilos",
      level: 2,
      brevet: true,
      points: 10,
      statement: `*Texte rédigé pour l'exercice.*

> Me llamo Íker y vivo en Bilbao, en el norte de España. Mi prima Alba vive en Sevilla, en el sur. Cada verano discutimos: ¿cuál es la mejor ciudad?
>
> Para mí, Bilbao es más tranquila que Sevilla. Aquí llueve mucho, por eso todo es verde. Además, tenemos un gran museo, el Guggenheim, que es famosísimo. Por la tarde quedo con mis amigos y paseamos por la ría.
>
> Alba dice que su ciudad es más alegre que la mía. En Sevilla hace muchísimo calor en verano, pero a ella no le molesta. Según ella, no hay ninguna fiesta tan bonita como la Feria de Abril.
>
> Al final siempre decimos lo mismo: las dos ciudades son diferentes, pero ninguna es peor que la otra. Este año voy a visitarla para Semana Santa. ¡Será mi primer viaje solo!

**A. Contesta en español con frases completas.**

1. ¿Dónde viven Íker y Alba?
2. ¿Por qué todo es verde en Bilbao?
3. Según Alba, ¿cómo es Sevilla? Da dos elementos.
4. ¿Qué va a hacer Íker este año?

**B. Langue.**

1. Relève deux comparatifs de supériorité, un comparatif d'égalité et un comparatif irrégulier.
2. Relève un superlatif absolu et deux apocopes.
3. Justifie l'emploi de *para* dans « Para mí » et de *por* dans « paseamos por la ría ».
4. À qui renvoie le pronom dans « voy a visitarla » ?`,
      solution: `**A.**

1. Íker vive en Bilbao, en el norte de España, y Alba vive en Sevilla, en el sur.
2. Todo es verde porque llueve mucho.
3. Según Alba, Sevilla es más alegre que Bilbao y tiene una fiesta muy bonita, la Feria de Abril. (aussi accepté : hace muchísimo calor en verano)
4. Este año va a visitar a su prima para Semana Santa. Será su primer viaje solo.

**B.**

1. Supériorité : *más tranquila que*, *más alegre que*. Égalité : *tan bonita como*. Irréguliers : *la mejor ciudad*, *peor que*.
2. Superlatif absolu : *famosísimo* (aussi *muchísimo*). Apocopes : *un **gran** museo* (grande) et *mi **primer** viaje* (primero). En revanche, *ninguna fiesta* garde sa forme pleine car le nom est féminin.
3. *Para mí* : *para* exprime le point de vue. *Paseamos por la ría* : *por* exprime le lieu que l'on parcourt.
4. *la* renvoie à Alba, la cousine du narrateur : c'est un pronom COD féminin singulier, soudé à l'infinitif.`
    },
    {
      title: "Objectif mention : comparer et argumenter",
      level: 3,
      statement: `Sujet : *¿Prefieres vivir en una gran ciudad o en un pueblo? Compara y justifica.* (90 à 110 mots)

Contraintes pour montrer la maîtrise du chapitre :

- trois comparatifs différents (supériorité, infériorité, égalité) et un comparatif irrégulier ;
- un superlatif en *-ísimo* ;
- *por* et *para* employés chacun deux fois avec des valeurs différentes ;
- deux apocopes ;
- un COD de personne introduit par *a*.

Repère ensuite ces éléments dans ton texte.`,
      hints: ["Plan : avantages de la ville, avantages du village, choix personnel.", "el ruido = le bruit ; la contaminación = la pollution ; aburrido = ennuyeux."],
      solution: `**Proposition de corrigé (105 mots)**

Vivo en un pueblo pequeño y, para mí, es un buen lugar para crecer.

Es verdad que una gran ciudad es más animada que un pueblo: hay tantos cines como quieras y el transporte es facilísimo. Además, allí puedes ver a tus amigos cada día.

Sin embargo, el pueblo es menos ruidoso que la ciudad y el aire es mejor. Por la tarde paseo por el campo con mi perro y no tengo ningún problema de contaminación. La vida es tan interesante como en la ciudad si tienes imaginación.

Por eso prefiero mi pueblo. Más tarde, quizás viviré en Madrid por mis estudios, pero volveré.

**Repérage.**

- Comparatifs : *más animada que* (supériorité), *menos ruidoso que* (infériorité), *tan interesante como* et *tantos cines como* (égalité), *mejor* (irrégulier).
- Superlatif absolu : *facilísimo*.
- *para mí* (point de vue), *para crecer* (but) ; *por la tarde* (moment de la journée), *por el campo* (lieu parcouru), *por mis estudios* (cause).
- Apocopes : *un buen lugar, una gran ciudad, ningún problema*.
- COD de personne : *ver a tus amigos*.`
    }
  ]
});
