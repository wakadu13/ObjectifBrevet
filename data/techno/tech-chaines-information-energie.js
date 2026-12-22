OB.add({
  id: "tech-chaines-information-energie",
  subject: "techno",
  theme: "Technologie",
  title: "Chaîne d'information et chaîne d'énergie",
  order: 2,
  weight: 3,
  summary: `
## L'essentiel

Un système automatisé (portail, store, robot, serre connectée) s'analyse toujours de la même manière : une **chaîne d'information** qui capte, décide et informe, et une **chaîne d'énergie** qui agit. Savoir placer chaque composant dans la bonne case est la question la plus fréquente de l'épreuve de technologie.

## La chaîne d'information

Elle manipule des **informations** (signaux de faible énergie).

| Fonction | Rôle | Composants typiques |
|---|---|---|
| **Acquérir** | prélever une information sur le système ou son environnement | capteurs (lumière, température, présence, fin de course), boutons, télécommande |
| **Traiter** | analyser les informations et décider, selon le programme | carte programmable, microcontrôleur, automate |
| **Communiquer** | transmettre des informations à l'utilisateur ou à un autre système | voyant, écran, buzzer, module Wi-Fi ou Bluetooth |

La partie « traiter » envoie aussi des **ordres** à la chaîne d'énergie : c'est le lien entre les deux chaînes.

## La chaîne d'énergie

Elle fournit l'**énergie** nécessaire à l'action.

| Fonction | Rôle | Composants typiques |
|---|---|---|
| **Alimenter** | fournir l'énergie au système | pile, batterie, panneau solaire, prise secteur |
| **Distribuer** | laisser passer ou non l'énergie, sur ordre de la chaîne d'information | relais, transistor, interface de puissance, variateur |
| **Convertir** | transformer l'énergie en une autre forme utile | moteur (électrique → mécanique), DEL, résistance chauffante, vérin |
| **Transmettre** | adapter et amener le mouvement jusqu'à l'élément qui agit | engrenages, poulies et courroie, chaîne, crémaillère, vis sans fin |

> À retenir dans l'ordre. Information : **acquérir → traiter → communiquer**. Énergie : **alimenter → distribuer → convertir → transmettre**.

## Capteurs et actionneurs

- Un **capteur** transforme une grandeur physique (température, lumière, distance…) en un **signal électrique** exploitable par la carte. Il appartient à la fonction *acquérir*.
- Un **actionneur** transforme l'énergie reçue en une action (mouvement, lumière, chaleur). Il appartient à la fonction *convertir*.
- L'**interface** (ou préactionneur) est placée entre la carte et l'actionneur : la carte ne délivre qu'un courant très faible, insuffisant pour alimenter directement un moteur. C'est la fonction *distribuer*.

## Nature des signaux

| Signal | Caractéristique | Exemple |
|---|---|---|
| **Logique** (tout ou rien) | deux états seulement : 0 ou 1 | bouton, capteur de fin de course, détecteur de présence |
| **Analogique** | varie de façon continue, peut prendre une infinité de valeurs | capteur de température, de luminosité |
| **Numérique** | information codée par des nombres binaires | capteur communiquant, liaison sans fil |

Une carte programmable convertit un signal analogique en nombre grâce à un **convertisseur analogique-numérique**.

## Transmission du mouvement : le rapport de réduction

Pour un engrenage, avec $Z$ le nombre de dents :

$$\\dfrac{N_{\\text{sortie}}}{N_{\\text{entrée}}} = \\dfrac{Z_{\\text{menante}}}{Z_{\\text{menée}}}$$

Une petite roue qui entraîne une grande **réduit la vitesse** (et augmente l'effort disponible). Exemple : une roue de 12 dents tournant à 600 tr/min entraîne une roue de 48 dents, qui tourne à $600 \\times \\dfrac{12}{48} = 150$ tr/min.

## Méthode pour compléter une chaîne

1. Lire la description et souligner chaque composant.
2. Se demander : manipule-t-il une **information** ou de l'**énergie** ?
3. Trouver son verbe : il capte (acquérir), il décide (traiter), il affiche (communiquer), il fournit (alimenter), il commute (distribuer), il transforme (convertir), il adapte le mouvement (transmettre).

## Pièges classiques

- Placer le moteur dans « transmettre » : il **convertit** ; ce sont les engrenages qui transmettent.
- Placer la batterie dans « distribuer » : elle **alimente**.
- Confondre capteur (entrée) et actionneur (sortie).
- Oublier l'interface de puissance entre la carte et le moteur.
`,
  cards: [
    { q: "Quelles sont les trois fonctions de la chaîne d'information, dans l'ordre ?", a: "Acquérir, traiter, communiquer." },
    { q: "Quelles sont les quatre fonctions de la chaîne d'énergie, dans l'ordre ?", a: "Alimenter, distribuer, convertir, transmettre." },
    { q: "Qu'est-ce qu'un capteur ?", a: "Un composant qui transforme une grandeur physique (température, lumière, présence…) en signal électrique exploitable. Fonction : acquérir." },
    { q: "Qu'est-ce qu'un actionneur ?", a: "Un composant qui convertit l'énergie reçue en action utile : moteur, DEL, résistance chauffante, vérin. Fonction : convertir." },
    { q: "Quel composant assure la fonction « traiter » ?", a: "La carte programmable (microcontrôleur) : elle exécute le programme et envoie les ordres." },
    { q: "Quel est le rôle d'un relais ou d'une interface de puissance ?", a: "Distribuer l'énergie vers l'actionneur sur ordre de la carte, qui ne peut pas l'alimenter directement." },
    { q: "Cite trois composants de la fonction « alimenter ».", a: "Pile, batterie, panneau solaire (ou prise secteur)." },
    { q: "Cite trois composants de la fonction « transmettre ».", a: "Engrenages, poulies et courroie, chaîne (ou crémaillère, vis sans fin)." },
    { q: "Quelle conversion d'énergie réalise un moteur électrique ?", a: "Énergie électrique → énergie mécanique (mouvement), avec des pertes sous forme de chaleur." },
    { q: "Qu'est-ce qu'un signal logique ?", a: "Un signal qui ne prend que deux états : 0 ou 1 (tout ou rien)." },
    { q: "Qu'est-ce qu'un signal analogique ?", a: "Un signal qui varie de façon continue et peut prendre une infinité de valeurs." },
    { q: "Comment la chaîne d'information agit-elle sur la chaîne d'énergie ?", a: "La partie « traiter » envoie des ordres à la fonction « distribuer »." },
    { q: "Formule du rapport de transmission d'un engrenage ?", a: "$\\dfrac{N_{\\text{sortie}}}{N_{\\text{entrée}}} = \\dfrac{Z_{\\text{menante}}}{Z_{\\text{menée}}}$" },
    { q: "Une petite roue dentée entraîne une grande. Que devient la vitesse de rotation ?", a: "Elle diminue : c'est un réducteur." }
  ],
  qcm: [
    { q: "Dans un portail automatique, la cellule photoélectrique qui détecte un obstacle assure la fonction :", choices: ["acquérir", "traiter", "convertir", "distribuer"], answer: 0, explain: "C'est un capteur : elle prélève une information sur l'environnement." },
    { q: "Le moteur électrique d'un store appartient à la fonction :", choices: ["transmettre", "alimenter", "convertir", "communiquer"], answer: 2, explain: "Il convertit l'énergie électrique en énergie mécanique ; la transmission est assurée par les engrenages ou l'axe d'enroulement." },
    { q: "Quelle fonction assure la carte programmable ?", choices: ["acquérir", "traiter", "alimenter", "transmettre"], answer: 1, explain: "Elle analyse les informations reçues des capteurs et décide des ordres à envoyer, selon son programme." },
    { q: "Un relais commandé par la carte et placé avant le moteur assure la fonction :", choices: ["convertir", "communiquer", "acquérir", "distribuer"], answer: 3, explain: "Il laisse passer ou non l'énergie vers le moteur, sur ordre de la chaîne d'information." },
    { q: "Un capteur de température délivre une tension qui varie continûment entre 0 V et 5 V. Ce signal est :", choices: ["logique", "analogique", "binaire", "tout ou rien"], answer: 1, explain: "Il peut prendre une infinité de valeurs entre 0 V et 5 V." },
    { q: "Lequel de ces composants est un actionneur ?", choices: ["un bouton-poussoir", "un capteur de luminosité", "une résistance chauffante", "une batterie"], answer: 2, explain: "Elle convertit l'énergie électrique en chaleur. Le bouton et le capteur acquièrent, la batterie alimente." },
    { q: "Une roue de 10 dents tournant à 1 200 tr/min entraîne une roue de 40 dents. Celle-ci tourne à :", choices: ["4 800 tr/min", "1 200 tr/min", "400 tr/min", "300 tr/min"], answer: 3, explain: "$1\\,200 \\times \\dfrac{10}{40} = 300$ tr/min : la grande roue tourne moins vite." },
    { q: "Le voyant qui clignote pendant le mouvement d'un portail fait partie de la fonction :", choices: ["communiquer", "acquérir", "convertir le mouvement", "alimenter"], answer: 0, explain: "Il informe les personnes alentour : c'est une communication vers l'utilisateur." },
    { q: "Pourquoi ne branche-t-on pas directement un moteur sur une sortie de la carte programmable ?", choices: ["Le moteur tournerait à l'envers", "La carte ne fournit pas assez de courant", "Le programme serait effacé", "Le signal serait analogique"], answer: 1, explain: "Les sorties de la carte ne délivrent qu'un très faible courant : il faut une interface de puissance." },
    { q: "Dans un vélo à assistance électrique, la chaîne et les pignons assurent la fonction :", choices: ["convertir", "distribuer", "transmettre", "traiter"], answer: 2, explain: "Ils amènent le mouvement jusqu'à la roue en adaptant la vitesse." }
  ],
  exercises: [
    {
      title: "Classer les composants d'un sèche-mains automatique",
      level: 1,
      statement: `Un sèche-mains automatique comporte : un détecteur infrarouge de présence des mains, une carte électronique, un relais, une résistance chauffante, un moteur entraînant une turbine, un cordon d'alimentation branché sur le secteur, un voyant bleu allumé pendant le fonctionnement.

1. Classer chaque composant dans la fonction qu'il assure, en précisant la chaîne (information ou énergie).
2. Le signal délivré par le détecteur de présence est-il logique ou analogique ? Justifier.
3. Quelles conversions d'énergie le sèche-mains réalise-t-il ?`,
      solution: `**1.**

| Chaîne | Fonction | Composant |
|---|---|---|
| Information | Acquérir | détecteur infrarouge |
| Information | Traiter | carte électronique |
| Information | Communiquer | voyant bleu |
| Énergie | Alimenter | cordon secteur |
| Énergie | Distribuer | relais |
| Énergie | Convertir | résistance chauffante et moteur |
| Énergie | Transmettre | turbine (elle met l'air en mouvement) |

**2.** Le signal est **logique** : il ne prend que deux états, « mains présentes » (1) ou « mains absentes » (0).

**3.** La résistance convertit l'énergie électrique en **énergie thermique** (chaleur) ; le moteur convertit l'énergie électrique en **énergie mécanique** (rotation de la turbine).`
    },
    {
      title: "Un portail coulissant automatique",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Description du système (rédigée pour l'exercice).** Un portail coulissant est motorisé. L'utilisateur appuie sur le bouton de sa télécommande ; un récepteur radio transmet l'ordre à la carte électronique. Celle-ci commande, par l'intermédiaire d'une carte de puissance à relais, un moteur électrique de 24 V. Le moteur entraîne un réducteur à engrenages dont le pignon de sortie engrène sur une crémaillère fixée au portail. Deux capteurs de fin de course signalent les positions « ouvert » et « fermé ». Une cellule photoélectrique détecte la présence d'un obstacle dans le passage. Un feu orange clignote pendant tout mouvement. L'ensemble est alimenté par le secteur à travers un transformateur ; une batterie prend le relais en cas de coupure.

**Document 2 — Caractéristiques.** Vitesse de rotation du moteur : 1 500 tr/min. Rapport de réduction : 1/50. Pignon de sortie : 20 dents. Crémaillère : 6 mm par dent. Largeur du passage : 3,60 m.

**Document 3 — Algorithme de fermeture (incomplet).**

- Répéter indéfiniment
  - Si le portail est ouvert depuis 30 s alors
    - allumer le feu clignotant
    - Tant que (A) n'est pas activé
      - Si la cellule détecte un obstacle alors
        - (B)
        - attendre que l'obstacle ait disparu
      - Sinon
        - faire tourner le moteur dans le sens fermeture
    - arrêter le moteur
    - (C)

1. Formuler la fonction d'usage du système. (2 points)
2. Compléter la chaîne d'information en indiquant les composants qui assurent les fonctions acquérir, traiter et communiquer. (5 points)
3. Compléter la chaîne d'énergie en indiquant les composants qui assurent les fonctions alimenter, distribuer, convertir et transmettre. (5 points)
4. Calculer la vitesse de rotation du pignon de sortie, en tr/min. (2 points)
5. En déduire la distance parcourue par le portail en une minute, puis la durée d'ouverture complète. (5 points)
6. Compléter l'algorithme en donnant le contenu des repères (A), (B) et (C). (4 points)
7. Expliquer l'intérêt de la batterie. (2 points)`,
      hints: ["À chaque tour, le pignon fait avancer la crémaillère d'autant de dents qu'il en possède.", "Question 6 : quel capteur indique que la fermeture est terminée ?"],
      solution: `**1.** Fonction d'usage : **ouvrir et fermer automatiquement l'accès à une propriété**, à distance, sans effort pour l'utilisateur.

**2.** Chaîne d'information :

| Fonction | Composants |
|---|---|
| Acquérir | récepteur radio (ordre de la télécommande), capteurs de fin de course, cellule photoélectrique |
| Traiter | carte électronique |
| Communiquer | feu orange clignotant |

**3.** Chaîne d'énergie :

| Fonction | Composants |
|---|---|
| Alimenter | secteur et transformateur, batterie de secours |
| Distribuer | carte de puissance à relais |
| Convertir | moteur électrique 24 V |
| Transmettre | réducteur à engrenages, pignon et crémaillère |

**4.** $1\\,500 \\times \\dfrac{1}{50} = 30$ tr/min.

**5.** À chaque tour, le pignon de 20 dents fait avancer la crémaillère de 20 dents, soit $20 \\times 6 = 120$ mm. En une minute : $30 \\times 120 = 3\\,600$ mm $= 3{,}6$ m. Le portail parcourt 3,6 m par minute ; le passage mesurant 3,60 m, l'ouverture complète dure **1 minute** (60 s).

**6.**

- (A) : le **capteur de fin de course « fermé »**.
- (B) : **arrêter le moteur** (une version plus sûre rouvre le portail).
- (C) : **éteindre le feu clignotant**.

**7.** La batterie assure l'alimentation en cas de coupure de courant : sans elle, le portail resterait bloqué, ce qui empêcherait d'entrer ou de sortir.`
    },
    {
      title: "Une serre connectée",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Description (rédigée pour l'exercice).** Le club jardin d'un collège équipe une petite serre. Une carte programmable reçoit les mesures d'un capteur de température, d'un capteur d'humidité du sol et d'un capteur de luminosité. Elle commande, par un module à transistors : un moteur qui ouvre une trappe d'aération grâce à une vis sans fin, une pompe d'arrosage et une rampe de DEL horticoles. Un écran affiche les mesures et un module Wi-Fi les envoie vers un téléphone. L'énergie provient d'un panneau solaire qui charge une batterie de 12 V.

**Document 2 — Caractéristiques des capteurs.**

| Capteur | Signal délivré |
|---|---|
| Température | tension variant de 0 V à 5 V pour une température de 0 °C à 50 °C, proportionnellement |
| Humidité du sol | tension variant de 0 V (sol sec) à 5 V (sol saturé) |
| Trappe fermée (interrupteur) | 0 V ou 5 V |

**Document 3 — Règles de fonctionnement.** La trappe s'ouvre si la température dépasse 28 °C et se referme en dessous de 24 °C. La pompe arrose pendant 20 s si l'humidité du sol est inférieure à 30 %, puis le système attend 10 min avant une nouvelle mesure.

1. Citer les capteurs et les actionneurs du système. (4 points)
2. Réaliser un tableau présentant la chaîne d'information et la chaîne d'énergie de la fonction « aérer la serre », avec le composant associé à chaque fonction. (7 points)
3. Indiquer la nature (logique ou analogique) du signal de chacun des trois capteurs du document 2. (3 points)
4. Le capteur de température délivre 3,1 V. Calculer la température mesurée. La trappe doit-elle s'ouvrir ? (4 points)
5. Écrire l'algorithme de gestion de l'arrosage. (5 points)
6. Pourquoi la trappe ne se referme-t-elle qu'à 24 °C et non dès que la température repasse sous 28 °C ? (2 points)`,
      hints: ["Question 4 : 5 V correspondent à 50 °C ; utilise la proportionnalité."],
      solution: `**1.** Capteurs : capteur de température, capteur d'humidité du sol, capteur de luminosité (et l'interrupteur « trappe fermée »). Actionneurs : moteur de la trappe, pompe d'arrosage, rampe de DEL.

**2.** Fonction « aérer la serre » :

| Chaîne | Fonction | Composant |
|---|---|---|
| Information | Acquérir | capteur de température (et interrupteur « trappe fermée ») |
| Information | Traiter | carte programmable |
| Information | Communiquer | écran, module Wi-Fi |
| Énergie | Alimenter | panneau solaire et batterie 12 V |
| Énergie | Distribuer | module à transistors |
| Énergie | Convertir | moteur |
| Énergie | Transmettre | vis sans fin (vers la trappe) |

**3.** Température : signal **analogique** (toutes les valeurs entre 0 V et 5 V). Humidité du sol : signal **analogique**. Interrupteur de trappe : signal **logique** (deux états seulement).

**4.** La tension est proportionnelle à la température : 5 V pour 50 °C, soit 10 °C par volt. $3{,}1 \\times 10 = 31$ °C. Or $31 > 28$ : la trappe **doit s'ouvrir**.

**5.**

- Répéter indéfiniment
  - mesurer l'humidité du sol
  - Si humidité < 30 % alors
    - mettre la pompe en marche
    - attendre 20 s
    - arrêter la pompe
  - attendre 10 min

**6.** Avec un seul seuil, la température oscillerait autour de 28 °C et la trappe s'ouvrirait et se fermerait sans cesse, ce qui userait le moteur et consommerait de l'énergie. L'écart entre le seuil d'ouverture (28 °C) et le seuil de fermeture (24 °C) évite ces battements : la trappe reste ouverte tant que la serre ne s'est pas nettement refroidie.`
    },
    {
      title: "Le réducteur d'un store banne",
      level: 2,
      statement: `Le moteur d'un store banne tourne à 2 400 tr/min. Il entraîne le tube d'enroulement de la toile par un réducteur à deux étages d'engrenages :

- étage 1 : une roue de 12 dents (sur l'axe du moteur) entraîne une roue de 60 dents ;
- étage 2 : sur le même axe que la roue de 60 dents, une roue de 10 dents entraîne une roue de 80 dents solidaire du tube.

Le tube d'enroulement a un diamètre de 8 cm.

1. Calculer la vitesse de rotation à la sortie de l'étage 1.
2. Calculer la vitesse de rotation du tube.
3. Donner le rapport de réduction global sous la forme 1/n.
4. Quelle longueur de toile est déroulée en un tour de tube ? En déduire la durée nécessaire pour dérouler 3 m de toile (on néglige l'épaisseur de la toile enroulée).`,
      hints: ["Les rapports des deux étages se multiplient.", "Périmètre d'un cercle : π × diamètre."],
      solution: `**1.** $2\\,400 \\times \\dfrac{12}{60} = 480$ tr/min.

**2.** $480 \\times \\dfrac{10}{80} = 60$ tr/min.

**3.** $\\dfrac{60}{2\\,400} = \\dfrac{1}{40}$. On le retrouve en multipliant les rapports : $\\dfrac{12}{60} \\times \\dfrac{10}{80} = \\dfrac{1}{5} \\times \\dfrac{1}{8} = \\dfrac{1}{40}$.

**4.** En un tour, le tube déroule une longueur égale à son périmètre : $\\pi \\times 8 \\approx 25{,}1$ cm. En une minute (60 tours) : $60 \\times 25{,}1 \\approx 1\\,508$ cm, soit environ 15,1 m. Pour 3 m : $\\dfrac{3}{15{,}1} \\approx 0{,}2$ min, soit environ **12 secondes**.`
    },
    {
      title: "Objectif mention : dimensionner un robot tondeuse",
      level: 3,
      statement: `Un robot tondeuse doit respecter l'exigence suivante : **tondre au moins 400 m² avec une seule charge de batterie**.

**Données.**

- Moteurs des roues : 3 000 tr/min ; réducteur de rapport 1/60 ; roues de 20 cm de diamètre.
- Largeur de coupe : 20 cm.
- Batterie : 18 V, 2,5 Ah. Puissance moyenne consommée par l'ensemble du robot : 30 W.
- Le robot se déplace de façon aléatoire : il repasse souvent au même endroit. On estime que seulement 60 % de la surface parcourue correspond à de l'herbe non encore tondue.

1. Calculer la vitesse de rotation des roues, puis la vitesse d'avance du robot en m/min et en km/h.
2. Calculer la surface théoriquement balayée en une heure.
3. Calculer l'énergie stockée dans la batterie (en Wh), puis l'autonomie du robot.
4. L'exigence est-elle respectée ? Justifier par un calcul tenant compte des passages répétés.
5. Proposer deux modifications différentes permettant de satisfaire l'exigence, en agissant l'une sur la chaîne d'énergie, l'autre sur la chaîne d'information. Pour l'une d'elles, justifier par un calcul.`,
      hints: ["Vitesse d'avance = nombre de tours par minute × périmètre de la roue.", "Surface balayée = distance parcourue × largeur de coupe.", "Énergie (Wh) = tension (V) × capacité (Ah)."],
      solution: `**1.** Roues : $3\\,000 \\times \\dfrac{1}{60} = 50$ tr/min. Périmètre d'une roue : $\\pi \\times 0{,}20 \\approx 0{,}628$ m. Vitesse d'avance : $50 \\times 0{,}628 \\approx 31{,}4$ m/min, soit $31{,}4 \\times 60 \\approx 1\\,885$ m/h $\\approx 1{,}9$ km/h.

**2.** Surface balayée en une heure : $1\\,885 \\times 0{,}20 \\approx 377$ m².

**3.** Énergie : $18 \\times 2{,}5 = 45$ Wh. Autonomie : $\\dfrac{45}{30} = 1{,}5$ h.

**4.** Surface balayée en une charge : $377 \\times 1{,}5 \\approx 565$ m². Surface réellement tondue : $565 \\times 0{,}60 \\approx 339$ m². Or $339 < 400$ : l'exigence **n'est pas respectée**.

**5.** Deux pistes :

- **Chaîne d'énergie** : augmenter la capacité de la batterie. Il faut balayer $\\dfrac{400}{0{,}60} \\approx 667$ m², donc fonctionner $\\dfrac{667}{377} \\approx 1{,}77$ h, ce qui demande $30 \\times 1{,}77 \\approx 53$ Wh, soit une capacité d'au moins $\\dfrac{53}{18} \\approx 2{,}95$ Ah : une batterie de 18 V et 3 Ah convient (54 Wh). Autre possibilité : élargir la lame de coupe.
- **Chaîne d'information** : remplacer le déplacement aléatoire par un déplacement organisé en bandes parallèles, grâce à un capteur de position (GPS ou repérage par fil périphérique) et à un nouveau programme. Si 75 % de la surface parcourue devenait utile, on tondrait $565 \\times 0{,}75 \\approx 424$ m², sans changer la batterie.

La seconde solution améliore la performance sans augmenter la masse ni la consommation : c'est le programme qui rend le système plus efficace.`
    }
  ]
});
