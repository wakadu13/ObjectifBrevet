OB.add({
  id: "tech-reseaux-donnees",
  subject: "techno",
  theme: "Technologie",
  title: "Réseaux informatiques et données",
  order: 4,
  weight: 2,
  summary: `
## L'essentiel

Un **réseau informatique** relie des appareils pour qu'ils échangent des **données**. Il faut connaître le rôle de chaque composant, savoir lire une adresse IP, convertir des quantités de données, et connaître les règles qui protègent les informations personnelles.

## Les composants d'un réseau

| Composant | Rôle |
|---|---|
| **Terminal** (ordinateur, tablette, téléphone, imprimante, objet connecté) | émet ou reçoit des données ; c'est souvent un **client** qui demande un service |
| **Serveur** | ordinateur qui fournit un service aux clients : pages web, fichiers, messagerie |
| **Commutateur (switch)** | relie les appareils d'un **même réseau local** et envoie les données uniquement au destinataire |
| **Borne Wi-Fi** (point d'accès) | relie les appareils au réseau local sans fil |
| **Routeur** | relie **plusieurs réseaux entre eux** (le réseau local et Internet) et choisit le chemin des données ; la box domestique est à la fois routeur, switch et borne Wi-Fi |

Un **réseau local** (LAN) couvre un lieu limité : logement, collège. **Internet** est le réseau mondial formé par l'interconnexion de très nombreux réseaux. Le **Web** n'est qu'un des services d'Internet, comme la messagerie.

## Adresse IP et protocoles

> Chaque appareil connecté est identifié sur le réseau par une **adresse IP**. En version 4, elle s'écrit avec quatre nombres compris entre 0 et 255, séparés par des points : 192.168.1.25.

Avec le masque 255.255.255.0, les **trois premiers nombres** désignent le réseau et le dernier l'appareil. Deux appareils communiquent directement s'ils ont la même partie réseau ; sinon, les données doivent passer par un **routeur**. Deux appareils d'un même réseau ne peuvent pas avoir la même adresse.

Un **protocole** est un ensemble de règles communes qui permet à des appareils de se comprendre. Exemples : IP (adressage et acheminement), TCP (transport fiable), HTTP et **HTTPS** (pages web, le S signifiant que les échanges sont chiffrés), DNS (traduction d'un nom de site en adresse IP).

Les données circulent découpées en **paquets**, qui peuvent emprunter des chemins différents avant d'être réassemblés à l'arrivée.

## Le codage binaire

Les machines ne manipulent que deux états : 0 et 1. Un chiffre binaire est un **bit** ; un **octet** vaut 8 bits et permet de coder $2^8 = 256$ valeurs (de 0 à 255).

Dans un nombre binaire, chaque position vaut une puissance de 2 :

| Poids | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Exemple | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |

Le nombre binaire 1101 vaut donc $8 + 4 + 0 + 1 = 13$. Pour convertir un nombre décimal en binaire, on le décompose en somme de puissances de 2, en commençant par la plus grande.

> 1 ko = 1 000 octets ; 1 Mo = 1 000 ko ; 1 Go = 1 000 Mo ; 1 To = 1 000 Go.

Le **débit** est la quantité de données transmise par seconde, en bits par seconde (Mbit/s). Attention : **1 octet = 8 bits**, donc 1 Mo = 8 Mbit. Durée de transfert = quantité de données ÷ débit.

Les données sont stockées localement (disque dur, clé USB, carte mémoire) ou à distance sur des serveurs (« nuage »), regroupés dans des centres de données qui consomment beaucoup d'énergie.

## Sécurité et protection des données

- **Mot de passe** long, unique pour chaque service, mêlant lettres, chiffres et symboles ; double authentification quand c'est possible.
- **Chiffrement** des échanges (HTTPS) et des supports.
- **Sauvegardes** régulières sur un autre support ; mises à jour et antivirus.
- Méfiance envers l'**hameçonnage** (faux messages incitant à donner ses identifiants).
- Une **donnée personnelle** est une information qui permet d'identifier une personne. En Europe, le **RGPD** encadre leur collecte : consentement, droit d'accès, de rectification et d'effacement. En France, la **CNIL** veille à son application.

## Pièges classiques

- Confondre switch (dans un réseau) et routeur (entre réseaux).
- Confondre Internet (le réseau) et le Web (un service).
- Oublier le facteur 8 entre octets et bits dans un calcul de débit.
- Confondre Mo et Go : toujours convertir dans la même unité avant de diviser.
`,
  cards: [
    { q: "Quel est le rôle d'un commutateur (switch) ?", a: "Relier les appareils d'un même réseau local et transmettre les données uniquement à leur destinataire." },
    { q: "Quel est le rôle d'un routeur ?", a: "Relier plusieurs réseaux entre eux (par exemple le réseau local et Internet) et orienter les données vers leur destination." },
    { q: "Qu'est-ce qu'un serveur ?", a: "Un ordinateur qui fournit un service (pages web, fichiers, messagerie) à des clients qui en font la demande." },
    { q: "Qu'est-ce qu'une adresse IP ?", a: "L'identifiant d'un appareil sur un réseau ; en IPv4, quatre nombres de 0 à 255 séparés par des points." },
    { q: "Qu'est-ce qu'un protocole ?", a: "Un ensemble de règles communes qui permet à des appareils de communiquer (IP, TCP, HTTP…)." },
    { q: "Quelle différence entre Internet et le Web ?", a: "Internet est le réseau mondial de réseaux ; le Web est un service qui utilise Internet pour consulter des pages." },
    { q: "Qu'est-ce qu'un bit ? un octet ?", a: "Un bit est un chiffre binaire, 0 ou 1. Un octet est un groupe de 8 bits." },
    { q: "Combien de valeurs différentes peut-on coder avec un octet ?", a: "$2^8 = 256$ valeurs, de 0 à 255." },
    { q: "Convertis 1011 (binaire) en décimal.", a: "$8 + 0 + 2 + 1 = 11$." },
    { q: "Donne les multiples de l'octet.", a: "1 ko = 1 000 octets ; 1 Mo = 1 000 ko ; 1 Go = 1 000 Mo ; 1 To = 1 000 Go." },
    { q: "Comment calcule-t-on une durée de transfert ?", a: "Durée = quantité de données ÷ débit, en convertissant d'abord les octets en bits (× 8)." },
    { q: "Que signifie le S de HTTPS ?", a: "« Sécurisé » : les données échangées entre le navigateur et le serveur sont chiffrées." },
    { q: "Qu'est-ce qu'une donnée personnelle ?", a: "Toute information permettant d'identifier une personne, directement ou non (nom, photo, adresse, numéro de téléphone…)." },
    { q: "Qu'est-ce que le RGPD ?", a: "Le règlement européen qui encadre la collecte et l'usage des données personnelles (consentement, droit d'accès et d'effacement)." }
  ],
  qcm: [
    { q: "Pour relier le réseau du collège à Internet, il faut :", choices: ["un commutateur", "un serveur de fichiers", "un routeur", "une imprimante réseau"], answer: 2, explain: "Le routeur assure la liaison entre deux réseaux différents ; le commutateur ne relie que les appareils d'un même réseau." },
    { q: "Laquelle de ces adresses IPv4 est valide ?", choices: ["192.168.1.300", "192.168.1.25", "192.168.1", "192.168.1.25.4"], answer: 1, explain: "Quatre nombres, tous compris entre 0 et 255." },
    { q: "Le nombre binaire 10010 vaut en décimal :", choices: ["18", "9", "20", "34"], answer: 0, explain: "$16 + 0 + 0 + 2 + 0 = 18$." },
    { q: "Le nombre décimal 25 s'écrit en binaire :", choices: ["10101", "11100", "10011", "11001"], answer: 3, explain: "$25 = 16 + 8 + 1$, soit 11001." },
    { q: "Combien d'octets y a-t-il dans 2,5 Go ?", choices: ["2 500 octets", "2 500 000 octets", "2 500 000 000 octets", "25 000 000 octets"], answer: 2, explain: "1 Go = 1 000 Mo = 1 000 000 ko = 1 000 000 000 octets." },
    { q: "Avec un débit de 80 Mbit/s, le téléchargement d'un fichier de 100 Mo dure :", choices: ["1,25 s", "10 s", "8 s", "80 s"], answer: 1, explain: "$100$ Mo $= 800$ Mbit ; $800 \\div 80 = 10$ s." },
    { q: "Avec le masque 255.255.255.0, quel appareil est dans le même réseau que 172.16.4.20 ?", choices: ["172.16.4.200", "172.16.5.20", "172.20.4.20", "192.16.4.20"], answer: 0, explain: "Les trois premiers nombres (172.16.4) doivent être identiques." },
    { q: "Vous recevez un courriel imitant celui de votre banque et demandant votre mot de passe. Il s'agit :", choices: ["d'une sauvegarde", "d'un chiffrement", "d'un protocole", "d'une tentative d'hameçonnage"], answer: 3, explain: "Aucun organisme sérieux ne demande un mot de passe par courriel : il ne faut ni répondre ni cliquer." },
    { q: "Le service DNS permet :", choices: ["de chiffrer les données", "de traduire un nom de site en adresse IP", "de relier les appareils par câble", "de compresser les images"], answer: 1, explain: "Les machines communiquent avec des adresses IP ; le DNS joue le rôle d'annuaire." },
    { q: "Quel mot de passe est le plus robuste ?", choices: ["123456", "motdepasse", "Tr7!vaLise#92kp", "prénom suivi de l'année de naissance"], answer: 2, explain: "Il est long et mêle majuscules, minuscules, chiffres et symboles, sans information personnelle devinable." }
  ],
  exercises: [
    {
      title: "Conversions binaires et unités",
      level: 1,
      statement: `1. Convertir en décimal les nombres binaires 110, 10101 et 11111111.
2. Convertir en binaire les nombres décimaux 6, 13 et 200.
3. Une clé USB de 16 Go contient déjà 9,5 Go de données. Combien de vidéos de 700 Mo peut-on encore y copier ?`,
      hints: ["Poids des bits, de droite à gauche : 1, 2, 4, 8, 16, 32, 64, 128."],
      solution: `**1.**

- 110 : $4 + 2 + 0 = 6$.
- 10101 : $16 + 0 + 4 + 0 + 1 = 21$.
- 11111111 : $128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255$.

**2.**

- $6 = 4 + 2$, soit 110.
- $13 = 8 + 4 + 1$, soit 1101.
- $200 = 128 + 64 + 8$, soit 11001000.

**3.** Espace libre : $16 - 9{,}5 = 6{,}5$ Go $= 6\\,500$ Mo. $6\\,500 \\div 700 \\approx 9{,}3$ : on peut copier **9 vidéos** entières.`
    },
    {
      title: "Le réseau de la salle de technologie",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Description (rédigée pour l'exercice).** Dans la salle de technologie, les postes des élèves et une imprimante sont reliés par câble à un commutateur (switch). Le commutateur est relié à un routeur, lui-même connecté à Internet. Un serveur de fichiers, placé dans le local technique et relié au même commutateur, stocke les travaux des élèves. Une borne Wi-Fi permet de connecter des tablettes.

**Document 2 — Configuration des appareils.** Le masque de sous-réseau est 255.255.255.0 pour tous.

| Appareil | Adresse IP |
|---|---|
| Routeur (côté salle) | 192.168.10.1 |
| Serveur de fichiers | 192.168.10.2 |
| Imprimante | 192.168.10.50 |
| Poste 1 | 192.168.10.101 |
| Poste 2 | 192.168.10.102 |
| Poste 3 | 192.168.11.103 |
| Tablette A | 192.168.10.102 |

**Document 3 — Deux pannes signalées.** Le poste 3 n'arrive ni à imprimer ni à accéder au serveur. La tablette A et le poste 2 perdent régulièrement la connexion.

1. Indiquer le rôle du commutateur, du routeur et du serveur de fichiers. (6 points)
2. Quelle est la partie de l'adresse IP qui identifie le réseau de la salle ? (2 points)
3. Expliquer la panne du poste 3 et proposer une correction. (4 points)
4. Expliquer la panne de la tablette A et du poste 2, et proposer une correction. (4 points)
5. Le dernier nombre d'une adresse peut aller de 1 à 254 pour un appareil. Combien d'appareils ce réseau peut-il accueillir au maximum ? (2 points)
6. Un élève du poste 1 consulte un site web. Décrire le trajet de sa demande en citant les appareils traversés, et nommer le protocole qui garantit que l'échange est chiffré. (4 points)
7. Citer une mesure de protection des travaux des élèves stockés sur le serveur. (3 points)`,
      hints: ["Compare les trois premiers nombres de chaque adresse.", "Deux appareils peuvent-ils avoir le même identifiant sur un réseau ?"],
      solution: `**1.**

- Le **commutateur** relie entre eux les appareils du réseau local de la salle et transmet les données au seul destinataire.
- Le **routeur** relie le réseau de la salle à un autre réseau, Internet, et y achemine les données.
- Le **serveur de fichiers** stocke les travaux et les met à disposition des postes (clients) qui les demandent.

**2.** Avec le masque 255.255.255.0, les trois premiers nombres identifient le réseau : **192.168.10**.

**3.** L'adresse du poste 3 est 192.168.11.103 : sa partie réseau (192.168.11) est différente de celle des autres appareils (192.168.10). Il n'est donc pas dans le même réseau et ne peut pas communiquer directement avec l'imprimante ni avec le serveur. Correction : lui attribuer une adresse du réseau de la salle non encore utilisée, par exemple **192.168.10.103**.

**4.** La tablette A et le poste 2 ont la **même adresse** (192.168.10.102). Or une adresse IP doit être unique dans un réseau : il y a un conflit, et les données destinées à l'un peuvent parvenir à l'autre. Correction : attribuer à la tablette une adresse libre, par exemple 192.168.10.150 (ou laisser le réseau attribuer automatiquement les adresses).

**5.** De 1 à 254, il y a **254 adresses** possibles, donc 254 appareils au maximum (routeur compris).

**6.** La demande part du poste 1, passe par le **commutateur**, puis par le **routeur**, qui l'envoie sur **Internet** ; elle traverse plusieurs routeurs avant d'atteindre le **serveur web** qui héberge le site. La réponse suit le chemin inverse. Le protocole **HTTPS** garantit que les données échangées sont chiffrées.

**7.** Par exemple : une **sauvegarde** régulière sur un autre support ou un autre site ; un accès par identifiant et mot de passe personnels ; des droits d'accès limitant chaque élève à son propre dossier.`
    },
    {
      title: "Une caméra pour suivre la croissance d'une plante",
      level: 2,
      brevet: true,
      points: 25,
      statement: `**Document 1 — Le projet (rédigé pour l'exercice).** Pour un projet de SVT, des élèves programment une caméra qui photographie une plante toutes les 10 minutes, de 7 h à 19 h, pendant 30 jours. Les photos sont enregistrées sur une carte mémoire, puis envoyées en Wi-Fi vers un serveur du collège.

**Document 2 — Caractéristiques.**

- Définition de l'image : 1 920 × 1 080 pixels.
- Chaque pixel est codé sur 3 octets (un pour le rouge, un pour le vert, un pour le bleu).
- Avant enregistrement, l'image est compressée : sa taille est divisée par 10.
- Carte mémoire : 2 Go.
- Débit de la liaison Wi-Fi vers le serveur : 4 Mbit/s.

1. Combien de couleurs différentes peut prendre un pixel ? Donner le résultat sous forme d'une puissance de 2, puis sa valeur. (3 points)
2. Calculer la taille d'une image non compressée, en octets puis en Mo (arrondir au centième). (4 points)
3. En déduire la taille d'une image compressée, en Mo. (2 points)
4. Calculer le nombre de photos prises en une journée, puis en 30 jours. (4 points)
5. La carte mémoire est-elle suffisante pour les 30 jours ? (4 points)
6. Calculer la durée d'envoi d'une photo compressée vers le serveur. (4 points)
7. Les photos montrent parfois des élèves passant devant la plante. Quelle précaution faut-il prendre ? (4 points)`,
      hints: ["3 octets = 24 bits.", "Question 6 : convertis les Mo en Mbit (× 8)."],
      solution: `**1.** 3 octets représentent $3 \\times 8 = 24$ bits : un pixel peut prendre $2^{24} = 16\\,777\\,216$ couleurs, soit environ 16,8 millions.

**2.** Nombre de pixels : $1\\,920 \\times 1\\,080 = 2\\,073\\,600$. Taille : $2\\,073\\,600 \\times 3 = 6\\,220\\,800$ octets, soit environ **6,22 Mo**.

**3.** $6{,}22 \\div 10 \\approx 0{,}62$ Mo par image compressée.

**4.** De 7 h à 19 h, il y a 12 h, soit $12 \\times 6 = 72$ intervalles de 10 minutes : la caméra prend **72 photos par jour** (73 si l'on compte celle de 19 h précises), soit $72 \\times 30 = 2\\,160$ photos en 30 jours.

**5.** Taille totale : $2\\,160 \\times 0{,}622 \\approx 1\\,344$ Mo, soit environ **1,34 Go**. Or $1{,}34 < 2$ : la carte de 2 Go est **suffisante**.

**6.** $0{,}622$ Mo $= 0{,}622 \\times 8 \\approx 4{,}98$ Mbit. Durée : $\\dfrac{4{,}98}{4} \\approx 1{,}2$ s.

**7.** L'image d'une personne reconnaissable est une **donnée personnelle**. Il faut informer les élèves et recueillir leur accord (et celui de leurs responsables), cadrer la caméra de façon à ne filmer que la plante, limiter l'accès aux photos par un mot de passe, et supprimer les images où des personnes apparaissent. Ces règles découlent du RGPD.`
    },
    {
      title: "Coder un texte en binaire",
      level: 2,
      statement: `Dans le code ASCII, chaque caractère est représenté par un nombre, lui-même codé sur un octet. Les lettres majuscules se suivent : A = 65, B = 66, C = 67, et ainsi de suite jusqu'à Z = 90.

1. Donner le nombre associé aux lettres D et Z.
2. Écrire sur 8 bits le code binaire de la lettre A, puis celui de la lettre C.
3. Un message est reçu sous la forme : 01000010 01000001 01000011. Décoder ce message.
4. Combien d'octets occupe un SMS de 160 caractères codés ainsi ? Combien de bits ?
5. Un roman contient environ 500 000 caractères. Quelle est sa taille en Mo ? Combien de romans de cette taille tiennent sur une clé de 8 Go ?`,
      solution: `**1.** D = 68 (quatrième lettre : $65 + 3$) ; Z = 90.

**2.** $65 = 64 + 1$, soit sur 8 bits : **01000001**. $67 = 64 + 2 + 1$, soit **01000011**.

**3.**

- 01000010 : $64 + 2 = 66$, soit B.
- 01000001 : $64 + 1 = 65$, soit A.
- 01000011 : $64 + 2 + 1 = 67$, soit C.

Le message est **BAC**.

**4.** Un caractère occupe un octet : 160 octets, soit $160 \\times 8 = 1\\,280$ bits.

**5.** 500 000 caractères occupent 500 000 octets, soit 500 ko ou **0,5 Mo**. Une clé de 8 Go contient $8\\,000$ Mo : $8\\,000 \\div 0{,}5 = 16\\,000$ romans. Le texte est une donnée très légère par rapport aux images et aux vidéos.`
    },
    {
      title: "Objectif mention : la robustesse d'un mot de passe",
      level: 3,
      statement: `Un pirate qui a dérobé une base de données chiffrée essaie toutes les combinaisons possibles pour retrouver un mot de passe : c'est une attaque par force brute. On suppose que son matériel teste un milliard de combinaisons par seconde ($10^9$).

1. Un code est formé de 4 chiffres. Combien de codes différents existe-t-il ? Combien de temps faut-il au maximum pour le trouver ?
2. Un mot de passe est formé de 8 lettres minuscules (26 lettres possibles). Montrer que le nombre de mots de passe est $26^8$, le calculer, puis calculer la durée maximale de l'attaque.
3. Un mot de passe de 12 caractères utilise des minuscules, des majuscules et des chiffres. Combien de caractères différents sont possibles ? Le nombre de mots de passe est alors d'environ $3{,}2 \\times 10^{21}$. Calculer la durée maximale de l'attaque en années (une année compte environ $3{,}15 \\times 10^{7}$ secondes).
4. Qu'est-ce qui augmente le plus la robustesse : ajouter des types de caractères ou allonger le mot de passe ? Comparer $62^8$ (environ $2{,}2 \\times 10^{14}$) et $26^{12}$ (environ $9{,}5 \\times 10^{16}$).
5. Le mot de passe « marseille2011 » compte 13 caractères. Expliquer pourquoi il est pourtant fragile, puis rédiger trois conseils pour protéger ses comptes.`,
      hints: ["Pour chaque position, on multiplie par le nombre de caractères possibles.", "Durée = nombre de combinaisons ÷ nombre de tests par seconde."],
      solution: `**1.** Chaque chiffre a 10 valeurs possibles : $10^4 = 10\\,000$ codes. Durée : $\\dfrac{10^4}{10^9} = 10^{-5}$ s, soit un centième de milliseconde. Le code est trouvé **instantanément**.

**2.** Il y a 26 choix pour chacune des 8 lettres : $26 \\times 26 \\times \\dots \\times 26 = 26^8 = 208\\,827\\,064\\,576$, soit environ $2{,}1 \\times 10^{11}$ mots de passe. Durée : $\\dfrac{2{,}1 \\times 10^{11}}{10^9} \\approx 209$ s, soit environ **3 minutes et demie**.

**3.** $26 + 26 + 10 = 62$ caractères possibles. Durée : $\\dfrac{3{,}2 \\times 10^{21}}{10^9} = 3{,}2 \\times 10^{12}$ s, soit $\\dfrac{3{,}2 \\times 10^{12}}{3{,}15 \\times 10^{7}} \\approx 1{,}0 \\times 10^{5}$ années : environ **100 000 ans**.

**4.** Avec 8 caractères, passer de 26 à 62 caractères possibles multiplie le nombre de combinaisons par $\\dfrac{2{,}2 \\times 10^{14}}{2{,}1 \\times 10^{11}} \\approx 1\\,000$. En gardant 26 lettres mais en passant de 8 à 12 caractères, on le multiplie par $26^4 = 456\\,976$, soit près de 500 000. D'ailleurs $26^{12}$ est plus de 400 fois supérieur à $62^8$. **La longueur** est donc le facteur le plus efficace : chaque caractère ajouté multiplie le nombre de combinaisons par la taille de l'alphabet.

**5.** Ce mot de passe est long, mais il est formé d'un nom de ville et d'une année : les pirates n'essaient pas les combinaisons au hasard, ils commencent par des dictionnaires de mots courants, de prénoms, de lieux et de dates. Un tel mot de passe est trouvé en très peu d'essais, et il peut être deviné par quelqu'un qui connaît son propriétaire.

Conseils :

- choisir un mot de passe long (12 caractères au moins), sans mot du dictionnaire ni information personnelle, par exemple une suite de mots sans rapport entre eux, avec chiffres et symboles ;
- utiliser un mot de passe **différent pour chaque service**, conservé dans un gestionnaire de mots de passe ;
- activer la **double authentification** et ne jamais communiquer son mot de passe, même à la demande d'un message d'apparence officielle.`
    }
  ]
});
