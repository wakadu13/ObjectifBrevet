OB.add({
  id: "maths-automatismes",
  subject: "maths",
  theme: "Épreuve",
  title: "Automatismes : la partie 1 sans calculatrice",
  order: 20,
  weight: 3,
  summary: `
## L'essentiel

Depuis la session 2026, l'épreuve de mathématiques du brevet commence par une **partie « automatismes »** : **20 minutes**, **sans calculatrice**, notée sur **6 points** (sur les 20 de l'épreuve). Elle est composée de questions courtes, indépendantes les unes des autres, qui portent sur tout le programme : calcul mental, fractions, pourcentages, puissances, calcul littéral, conversions, lecture de graphiques, géométrie, statistiques et probabilités.

Ces 6 points sont les plus « rentables » de l'épreuve : aucune rédaction longue, seulement des réflexes. Ils se gagnent par un **entraînement court et régulier** (5 à 10 minutes par jour), pas par une révision de dernière minute.

## Fractions, décimaux, pourcentages

> | Fraction | $\\dfrac{1}{2}$ | $\\dfrac{1}{4}$ | $\\dfrac{3}{4}$ | $\\dfrac{1}{5}$ | $\\dfrac{1}{10}$ | $\\dfrac{1}{3}$ |
> |---|---|---|---|---|---|---|
> | Décimal | $0{,}5$ | $0{,}25$ | $0{,}75$ | $0{,}2$ | $0{,}1$ | $\\approx 0{,}33$ |
> | Pourcentage | 50 % | 25 % | 75 % | 20 % | 10 % | $\\approx$ 33 % |

- Prendre **10 %** : diviser par 10. **50 %** : diviser par 2. **25 %** : diviser par 4. **1 %** : diviser par 100.
- On combine : 15 % = 10 % + 5 % ; 30 % = 3 fois 10 %.
- **Augmenter** de $t$ % : multiplier par $1 + \\dfrac{t}{100}$. **Diminuer** de $t$ % : multiplier par $1 - \\dfrac{t}{100}$. Exemples : $+20$ % correspond à $\\times 1{,}2$ ; $-30$ % correspond à $\\times 0{,}7$.

## Calcul numérique

- **Priorités** : parenthèses, puis puissances, puis multiplications et divisions, puis additions et soustractions.
- **Signes** : le produit de deux nombres de même signe est positif, de signes contraires négatif. Attention : $(-3)^2 = 9$ mais $-3^2 = -9$.
- **Fractions** : pour additionner, on met au même dénominateur ; pour multiplier, on multiplie numérateurs entre eux et dénominateurs entre eux ; diviser, c'est multiplier par l'inverse.
- **Puissances de 10** : $10^3 = 1\\,000$ ; $10^{-2} = 0{,}01$ ; $10^a \\times 10^b = 10^{a+b}$.
- **Écriture scientifique** : $a \\times 10^n$ avec $1 \\leq a < 10$. Exemple : $45\\,000 = 4{,}5 \\times 10^4$.

> Carrés à connaître : $11^2 = 121$, $12^2 = 144$, $13^2 = 169$, $14^2 = 196$, $15^2 = 225$.

## Calcul littéral

- Développer : $k(a + b) = ka + kb$ et $(a + b)(c + d) = ac + ad + bc + bd$.
- Factoriser : $a^2 - b^2 = (a - b)(a + b)$.
- Résoudre $ax + b = c$ : on isole $x$ en effectuant la même opération dans les deux membres.
- Un produit est nul si et seulement si l'un de ses facteurs est nul.

## Grandeurs

- $1$ h $= 60$ min ; $0{,}25$ h $= 15$ min ; $0{,}5$ h $= 30$ min ; $0{,}75$ h $= 45$ min.
- $1$ L $= 1$ dm³ ; $1$ m³ $= 1\\,000$ L ; $1$ m² $= 10\\,000$ cm².
- De km/h en m/s : on divise par 3,6.

## Méthode pour les 20 minutes

1. **Un premier passage rapide** : on répond à tout ce qui est immédiat, on passe ce qui bloque.
2. **Un second passage** sur les questions laissées de côté.
3. **Les deux dernières minutes** : on vérifie les signes, les unités et la vraisemblance (un pourcentage de réduction ne donne pas un prix plus élevé).

Ne jamais laisser une question sans réponse. Et lire la consigne jusqu'au bout : « valeur exacte », « fraction irréductible », « en minutes » sont des demandes précises.

## Pièges classiques

- $2 + 3 \\times 4 = 14$, et non $20$.
- $\\dfrac{1}{2} + \\dfrac{1}{3}$ n'est pas $\\dfrac{2}{5}$ mais $\\dfrac{5}{6}$.
- $1{,}5$ h, c'est 1 h 30 min, pas 1 h 50.
- Une hausse de 10 % suivie d'une baisse de 10 % ne ramène pas au prix de départ.
- Multiplier par $0{,}1$, c'est diviser par 10 : le résultat est plus petit.
`,
  cards: [
    { q: "Écriture décimale de $\\dfrac{1}{4}$, $\\dfrac{3}{4}$, $\\dfrac{1}{5}$ et $\\dfrac{1}{8}$ ?", a: "$0{,}25$ ; $0{,}75$ ; $0{,}2$ ; $0{,}125$." },
    { q: "Comment calculer mentalement 10 %, 25 % et 50 % d'un nombre ?", a: "10 % : diviser par 10. 25 % : diviser par 4. 50 % : diviser par 2." },
    { q: "Par quel nombre multiplie-t-on pour augmenter de 20 % ? pour diminuer de 20 % ?", a: "Augmenter de 20 % : $\\times 1{,}2$. Diminuer de 20 % : $\\times 0{,}8$." },
    { q: "Donne les carrés de 11, 12, 13, 14 et 15.", a: "121 ; 144 ; 169 ; 196 ; 225." },
    { q: "Que valent $10^{-1}$, $10^{-2}$ et $10^{-3}$ ?", a: "$0{,}1$ ; $0{,}01$ ; $0{,}001$." },
    { q: "Quel est l'ordre des priorités opératoires ?", a: "Parenthèses, puis puissances, puis multiplications et divisions, puis additions et soustractions." },
    { q: "Que valent $(-5)^2$ et $-5^2$ ?", a: "$(-5)^2 = 25$ ; $-5^2 = -25$ (le carré ne porte que sur 5)." },
    { q: "Qu'est-ce que l'écriture scientifique d'un nombre ?", a: "$a \\times 10^n$ avec $1 \\leq a < 10$ et $n$ entier relatif. Exemple : $0{,}0036 = 3{,}6 \\times 10^{-3}$." },
    { q: "Comment divise-t-on par une fraction ?", a: "On multiplie par son inverse : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$." },
    { q: "Factorise $a^2 - b^2$.", a: "$a^2 - b^2 = (a - b)(a + b)$." },
    { q: "Convertis 0,25 h, 0,75 h et 1,5 h en minutes.", a: "15 min ; 45 min ; 90 min." },
    { q: "Comment passer de km/h à m/s ?", a: "On divise par 3,6. Exemple : 36 km/h = 10 m/s." },
    { q: "Cite les nombres premiers inférieurs à 30.", a: "2, 3, 5, 7, 11, 13, 17, 19, 23, 29." },
    { q: "Multiplier par 0,5, par 0,1, par 0,25 : à quoi cela revient-il ?", a: "Diviser par 2, par 10, par 4." }
  ],
  qcm: [
    { q: "25 % de 80 est égal à :", choices: ["20", "25", "32", "55"], answer: 0, explain: "Prendre 25 %, c'est diviser par 4 : $80 \\div 4 = 20$." },
    { q: "$\\dfrac{3}{4} + \\dfrac{1}{2}$ est égal à :", choices: ["$\\dfrac{4}{6}$", "$\\dfrac{2}{3}$", "$\\dfrac{5}{4}$", "$\\dfrac{4}{8}$"], answer: 2, explain: "$\\dfrac{1}{2} = \\dfrac{2}{4}$, donc $\\dfrac{3}{4} + \\dfrac{2}{4} = \\dfrac{5}{4}$. On n'additionne jamais les dénominateurs." },
    { q: "$10^{-3}$ est égal à :", choices: ["$-1\\,000$", "$0{,}001$", "$-30$", "$0{,}0001$"], answer: 1, explain: "$10^{-3} = \\dfrac{1}{10^3} = \\dfrac{1}{1\\,000} = 0{,}001$." },
    { q: "$-3 - 5$ est égal à :", choices: ["$8$", "$-2$", "$2$", "$-8$"], answer: 3, explain: "Soustraire 5, c'est ajouter $-5$ : $-3 + (-5) = -8$." },
    { q: "$2 + 3 \\times 4$ est égal à :", choices: ["20", "14", "24", "9"], answer: 1, explain: "La multiplication est prioritaire : $3 \\times 4 = 12$, puis $2 + 12 = 14$." },
    { q: "La solution de l'équation $3x - 5 = 7$ est :", choices: ["$\\dfrac{2}{3}$", "$12$", "$4$", "$36$"], answer: 2, explain: "$3x = 7 + 5 = 12$, donc $x = 12 \\div 3 = 4$." },
    { q: "1,5 h correspond à :", choices: ["90 min", "150 min", "105 min", "65 min"], answer: 0, explain: "$1{,}5 \\times 60 = 90$ min (1 h 30 min)." },
    { q: "Augmenter un prix de 20 % revient à le multiplier par :", choices: ["0,2", "20", "1,02", "1,2"], answer: 3, explain: "$1 + \\dfrac{20}{100} = 1{,}2$. Multiplier par 0,2 donnerait seulement le montant de l'augmentation." },
    { q: "$(-4)^2$ est égal à :", choices: ["$-16$", "$-8$", "$16$", "$8$"], answer: 2, explain: "$(-4) \\times (-4) = 16$ : le produit de deux nombres négatifs est positif." },
    { q: "3,5 km est égal à :", choices: ["350 m", "3 500 m", "35 000 m", "0,0035 m"], answer: 1, explain: "$1$ km $= 1\\,000$ m, donc $3{,}5 \\times 1\\,000 = 3\\,500$ m." },
    { q: "La droite qui représente une fonction linéaire passe par le point $A(2\\,;6)$. L'image de 5 par cette fonction est :", choices: ["15", "9", "30", "13"], answer: 0, explain: "Le coefficient est $6 \\div 2 = 3$ : la fonction est $x \\mapsto 3x$, et $3 \\times 5 = 15$." },
    { q: "Un triangle rectangle a des côtés de l'angle droit de 6 cm et 8 cm. Son hypoténuse mesure :", choices: ["14 cm", "48 cm", "100 cm", "10 cm"], answer: 3, explain: "$6^2 + 8^2 = 36 + 64 = 100$ et $\\sqrt{100} = 10$ (triplet 6 ; 8 ; 10)." },
    { q: "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un nombre strictement supérieur à 4 est :", choices: ["$\\dfrac{1}{2}$", "$\\dfrac{2}{3}$", "$\\dfrac{1}{3}$", "$\\dfrac{1}{6}$"], answer: 2, explain: "Issues favorables : 5 et 6, soit 2 sur 6 : $\\dfrac{2}{6} = \\dfrac{1}{3}$." },
    { q: "La forme développée de $3(x - 4)$ est :", choices: ["$3x - 4$", "$3x - 12$", "$x - 12$", "$3x + 12$"], answer: 1, explain: "$3 \\times x - 3 \\times 4 = 3x - 12$ : on distribue 3 aux deux termes." },
    { q: "L'écriture scientifique de $45\\,000$ est :", choices: ["$4{,}5 \\times 10^4$", "$45 \\times 10^3$", "$4{,}5 \\times 10^3$", "$0{,}45 \\times 10^5$"], answer: 0, explain: "Le premier facteur doit être compris entre 1 et 10 (10 exclu) : $45\\,000 = 4{,}5 \\times 10\\,000 = 4{,}5 \\times 10^4$." },
    { q: "La moyenne de la série 8 ; 12 ; 13 est :", choices: ["12", "33", "10", "11"], answer: 3, explain: "$(8 + 12 + 13) \\div 3 = 33 \\div 3 = 11$. (12 est la médiane.)" },
    { q: "Les $\\dfrac{2}{3}$ de 60 sont égaux à :", choices: ["20", "90", "40", "45"], answer: 2, explain: "$60 \\div 3 = 20$, puis $20 \\times 2 = 40$." },
    { q: "Dans un triangle, deux angles mesurent $50°$ et $60°$. Le troisième mesure :", choices: ["$70°$", "$110°$", "$80°$", "$250°$"], answer: 0, explain: "$180° - (50° + 60°) = 70°$." },
    { q: "L'aire d'un triangle de base 10 cm et de hauteur correspondante 6 cm est :", choices: ["60 cm²", "16 cm²", "32 cm²", "30 cm²"], answer: 3, explain: "$\\dfrac{10 \\times 6}{2} = 30$ cm². Ne pas oublier de diviser par 2." },
    { q: "4 kg de pommes coûtent 10 €. Au même tarif, 6 kg coûtent :", choices: ["12 €", "15 €", "24 €", "16 €"], answer: 1, explain: "1 kg coûte $10 \\div 4 = 2{,}50$ €, donc 6 kg coûtent $6 \\times 2{,}5 = 15$ €." }
  ],
  exercises: [
    {
      title: "Série 1 : échauffement (10 questions, 8 minutes)",
      level: 1,
      statement: `Sans calculatrice. Lance un chronomètre : 8 minutes. Note seulement les réponses.

1. Calculer $12 \\times 0{,}5$.
2. Calculer $7 - 11$.
3. Donner l'écriture décimale de $\\dfrac{3}{5}$.
4. Calculer 10 % de 250.
5. Calculer $2{,}4 \\times 100$.
6. Calculer $9^2$.
7. Quelle est la moitié de $7{,}4$ ?
8. Résoudre l'équation $x + 9 = 4$.
9. Quel est le périmètre d'un carré de côté 2,5 cm ?
10. Convertir 45 minutes en heure (réponse sous forme décimale).`,
      solution: `**1.** $12 \\times 0{,}5 = 12 \\div 2 = 6$.

**2.** $7 - 11 = -4$.

**3.** $\\dfrac{3}{5} = 3 \\times 0{,}2 = 0{,}6$.

**4.** $250 \\div 10 = 25$.

**5.** $2{,}4 \\times 100 = 240$.

**6.** $9^2 = 81$.

**7.** $7{,}4 \\div 2 = 3{,}7$.

**8.** $x = 4 - 9 = -5$.

**9.** $4 \\times 2{,}5 = 10$ cm.

**10.** $45 \\div 60 = \\dfrac{3}{4} = 0{,}75$ h.

**Bilan** : 9 ou 10 bonnes réponses dans le temps, passe à la série 2. Sinon, repère le type d'erreur (signes, virgule, conversions) et retravaille les cartes correspondantes.`
    },
    {
      title: "Série 2 : conditions de l'épreuve (12 questions, 20 minutes)",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Sans calculatrice, en 20 minutes. Chaque question vaut 0,5 point. Aucune justification n'est demandée.

1. Calculer $\\dfrac{5}{6} - \\dfrac{1}{3}$ et donner le résultat sous forme de fraction irréductible.
2. Calculer $5 - 2 \\times (3 - 7)$.
3. Donner l'écriture décimale de $3{,}2 \\times 10^{-2}$.
4. Un article coûte 60 €. Son prix baisse de 30 %. Quel est son nouveau prix ?
5. Développer et réduire $(x + 2)(x - 5)$.
6. Résoudre l'équation $4x + 3 = x - 9$.
7. Convertir 2,5 L en centilitres.
8. Une voiture roule à 90 km/h pendant 40 minutes. Quelle distance parcourt-elle ?
9. Le triangle $ABC$ est rectangle en $A$ avec $AB = 5$ cm et $BC = 13$ cm. Calculer $AC$.
10. Un sac contient 3 boules rouges et 5 boules noires indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit rouge ?
11. On considère la série : 3 ; 7 ; 8 ; 10 ; 12. Donner sa médiane et son étendue.
12. Soit $f$ la fonction définie par $f(x) = -2x + 5$. Calculer l'image de 3, puis donner l'antécédent de 5.`,
      solution: `**1.** $\\dfrac{5}{6} - \\dfrac{2}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}$.

**2.** $3 - 7 = -4$ ; $2 \\times (-4) = -8$ ; $5 - (-8) = 13$.

**3.** $3{,}2 \\times 0{,}01 = 0{,}032$.

**4.** 10 % de 60 € font 6 €, donc 30 % font 18 €. Nouveau prix : $60 - 18 = 42$ € (ou $60 \\times 0{,}7 = 42$).

**5.** $(x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10$.

**6.** $4x - x = -9 - 3$, soit $3x = -12$, donc $x = -4$.

**7.** $1$ L $= 100$ cL, donc $2{,}5$ L $= 250$ cL.

**8.** 40 min représentent $\\dfrac{2}{3}$ d'heure : $90 \\times \\dfrac{2}{3} = 60$ km.

**9.** $AC^2 = BC^2 - AB^2 = 169 - 25 = 144$, donc $AC = 12$ cm (triplet 5 ; 12 ; 13).

**10.** 3 boules rouges sur 8 boules : $\\dfrac{3}{8}$.

**11.** La série est rangée et compte 5 valeurs : la médiane est la 3e valeur, soit **8**. Étendue : $12 - 3 = 9$.

**12.** $f(3) = -2 \\times 3 + 5 = -1$. Antécédent de 5 : $-2x + 5 = 5$ donne $-2x = 0$, donc $x = 0$.`
    },
    {
      title: "Série 3 : conditions de l'épreuve (12 questions, 20 minutes)",
      level: 2,
      brevet: true,
      points: 6,
      statement: `Sans calculatrice, en 20 minutes. Chaque question vaut 0,5 point. Aucune justification n'est demandée.

1. Calculer $\\dfrac{2}{3} \\times \\dfrac{9}{4}$ et donner le résultat sous forme de fraction irréductible.
2. Calculer $(-3)^2 - 2^3$.
3. Donner l'écriture scientifique de $0{,}000\\,72$.
4. Un prix passe de 40 € à 50 €. Quel est le pourcentage d'augmentation ?
5. Factoriser $x^2 - 9$.
6. Calculer la valeur de $3x^2 - x$ pour $x = -2$.
7. Convertir 54 km/h en m/s.
8. Sur un plan à l'échelle $\\dfrac{1}{200}$, un mur mesure 3 cm. Quelle est sa longueur réelle, en mètres ?
9. Quel est le volume d'un cube d'arête 3 cm ?
10. Décomposer 60 en produit de facteurs premiers.
11. Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On sait que $AM = \\dfrac{1}{3}\\,AB$ et $BC = 12$ cm. Calculer $MN$.
12. Une fonction affine $g$ vérifie $g(0) = 2$ et $g(1) = 5$. Donner l'expression de $g(x)$.`,
      solution: `**1.** $\\dfrac{2 \\times 9}{3 \\times 4} = \\dfrac{18}{12} = \\dfrac{3}{2}$.

**2.** $(-3)^2 = 9$ et $2^3 = 8$ : $9 - 8 = 1$.

**3.** $0{,}000\\,72 = 7{,}2 \\times 10^{-4}$ (on décale la virgule de 4 rangs).

**4.** L'augmentation est de 10 € sur 40 € : $\\dfrac{10}{40} = \\dfrac{1}{4} = 25$ %.

**5.** $x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$.

**6.** $3 \\times (-2)^2 - (-2) = 3 \\times 4 + 2 = 14$.

**7.** $54 \\div 3{,}6 = 15$ m/s (ou : $54\\,000$ m en $3\\,600$ s, soit $540 \\div 36 = 15$).

**8.** $3 \\times 200 = 600$ cm $= 6$ m.

**9.** $3^3 = 27$ cm³.

**10.** $60 = 2 \\times 30 = 2 \\times 2 \\times 15 = 2^2 \\times 3 \\times 5$.

**11.** D'après le théorème de Thalès, $\\dfrac{MN}{BC} = \\dfrac{AM}{AB} = \\dfrac{1}{3}$, donc $MN = 12 \\div 3 = 4$ cm.

**12.** $g(x) = ax + b$ avec $b = g(0) = 2$ et $a = g(1) - g(0) = 3$ : $g(x) = 3x + 2$.`
    },
    {
      title: "Série 4 : géométrie et grandeurs (10 questions, 12 minutes)",
      level: 2,
      statement: `Sans calculatrice, en 12 minutes.

1. Quelle est l'aire d'un rectangle de 2,5 m sur 4 m ?
2. Un disque a pour rayon 3 cm. Donner la valeur exacte de son aire.
3. Convertir 0,7 m² en cm².
4. Un triangle isocèle a un angle au sommet principal de $100°$. Combien mesure chaque angle à la base ?
5. Un triangle a pour côtés 9 cm, 12 cm et 15 cm. Est-il rectangle ?
6. Combien de litres contient un aquarium de 50 cm sur 30 cm sur 40 cm, plein à ras bord ?
7. Par une homothétie de rapport 3, que devient une longueur de 4 cm ? une aire de 4 cm² ?
8. Dans un triangle $ABC$ rectangle en $A$, $AB = 4$ cm et $BC = 8$ cm. Que vaut $\\cos(\\widehat{ABC})$ ?
9. Quel est le volume d'un cylindre de rayon 2 cm et de hauteur 5 cm ? (Valeur exacte.)
10. Un cycliste roule à 24 km/h. Quelle distance parcourt-il en 15 minutes ?`,
      solution: `**1.** $2{,}5 \\times 4 = 10$ m².

**2.** $\\pi \\times 3^2 = 9\\pi$ cm².

**3.** $0{,}7 \\times 10\\,000 = 7\\,000$ cm².

**4.** $(180° - 100°) \\div 2 = 40°$.

**5.** $15^2 = 225$ et $9^2 + 12^2 = 81 + 144 = 225$ : oui, il est rectangle (réciproque du théorème de Pythagore).

**6.** En dm : $5 \\times 3 \\times 4 = 60$ dm³, soit 60 L.

**7.** La longueur devient $4 \\times 3 = 12$ cm ; l'aire devient $4 \\times 3^2 = 36$ cm².

**8.** $\\cos(\\widehat{ABC}) = \\dfrac{AB}{BC} = \\dfrac{4}{8} = 0{,}5$.

**9.** $\\pi \\times 2^2 \\times 5 = 20\\pi$ cm³.

**10.** 15 min représentent un quart d'heure : $24 \\div 4 = 6$ km.`
    },
    {
      title: "Objectif mention : série experte (10 questions, 10 minutes)",
      level: 3,
      statement: `Sans calculatrice, en 10 minutes. Ces questions demandent une astuce ou un petit raisonnement : cherche le chemin le plus court.

1. Calculer $\\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6}$.
2. Calculer $\\dfrac{10^5 \\times 10^{-2}}{10^4}$ et donner le résultat sous forme décimale.
3. Un prix augmente de 10 %, puis le nouveau prix baisse de 10 %. Quelle est l'évolution globale, en pourcentage ?
4. Calculer $99^2$.
5. Résoudre l'équation $(2x - 1)(x + 4) = 0$.
6. Calculer 16 % de 25.
7. On double l'arête d'un cube. Par combien son volume est-il multiplié ?
8. On lance deux fois une pièce équilibrée. Quelle est la probabilité d'obtenir au moins une fois pile ?
9. Une voiture parcourt 30 km en 20 minutes. Quelle est sa vitesse moyenne en km/h ?
10. Donner la valeur exacte de la hauteur d'un triangle équilatéral de côté 2 cm.`,
      hints: ["Question 4 : $99 = 100 - 1$.", "Question 6 : $a$ % de $b$ est égal à $b$ % de $a$.", "Question 10 : la hauteur partage le triangle équilatéral en deux triangles rectangles."],
      solution: `**1.** Dénominateur commun 6 : $\\dfrac{3}{6} + \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{6}{6} = 1$.

**2.** $10^{5 - 2} = 10^3$, puis $\\dfrac{10^3}{10^4} = 10^{-1} = 0{,}1$.

**3.** Le prix est multiplié par $1{,}1$ puis par $0{,}9$ : $1{,}1 \\times 0{,}9 = 0{,}99$. C'est une **baisse de 1 %**.

**4.** $99^2 = (100 - 1)^2 = (100 - 1)(100 - 1) = 10\\,000 - 100 - 100 + 1 = 9\\,801$.

**5.** Un produit est nul si et seulement si l'un des facteurs est nul : $2x - 1 = 0$ ou $x + 4 = 0$. Les solutions sont $\\dfrac{1}{2}$ et $-4$.

**6.** $\\dfrac{16}{100} \\times 25 = \\dfrac{25}{100} \\times 16$ : 16 % de 25, c'est 25 % de 16, soit $16 \\div 4 = 4$.

**7.** Les volumes sont multipliés par $2^3 = 8$.

**8.** Les 4 issues PP, PF, FP, FF sont équiprobables. Une seule ne contient aucun pile : $1 - \\dfrac{1}{4} = \\dfrac{3}{4}$.

**9.** 20 minutes représentent un tiers d'heure : en une heure, elle parcourrait $3 \\times 30 = 90$ km. Vitesse : 90 km/h.

**10.** La hauteur coupe la base en son milieu : on obtient un triangle rectangle d'hypoténuse 2 et de côté 1. $h^2 = 2^2 - 1^2 = 3$, donc $h = \\sqrt{3}$ cm.`
    }
  ]
});
