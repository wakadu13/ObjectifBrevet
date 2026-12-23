# Objectif Brevet

Application web de révision du diplôme national du brevet (session 2027 : écrits les 24, 25 et 28 juin 2027).

- **Tout le programme de 3ᵉ** : mathématiques, français, histoire, géographie, EMC, physique-chimie, SVT, technologie, anglais, espagnol et épreuve orale.
- **Pour chaque chapitre** : fiche de cours, cartes mémoire, QCM corrigés, exercices (application, type brevet, « objectif mention ») et annales correspondantes.
- **Répétition espacée** façon Anki, calée sur la date de l'examen : chaque notion revient au bon moment, et au moins une fois dans la dernière ligne droite.
- **Suivi** : maîtrise par matière et par chapitre, activité, chapitres fragiles, rythme conseillé pour finir à temps.
- **Annales** : plus de 1 200 vrais exercices du brevet (2013-2027), filtrables par matière, chapitre, thème, session et lieu, avec auto-évaluation. Corrigés de professeurs en maths et en physique-chimie. Dictées officielles lues à voix haute.
- **Approfondir** : 143 énigmes de la Fédération française des jeux mathématiques, 102 exercices du concours de professeur des écoles, problèmes ouverts du brevet, rédactions et développements construits.
- **Brevet blanc** : vrais sujets complets chronométrés, tests rapides en QCM, liens vers des brevets blancs de collèges, simulateur de mention (contrôle continu 40 % / épreuves 60 %).
- **Plusieurs profils** sur le même appareil, export et import des progrès.

## Utilisation

Aucune installation : ouvrir `index.html` dans un navigateur, ou publier le dossier tel quel (GitHub Pages : *Settings → Pages → Deploy from a branch*).
Les progrès sont enregistrés dans le navigateur (localStorage) ; rien n'est envoyé sur Internet.

## D'où vient le contenu

Les exercices des rubriques Annales et Approfondir sont de vrais sujets : sources et licences dans [`annales/CREDITS.md`](annales/CREDITS.md). Seule exception, signalée à l'écran : la rubrique « Objectif mention, par chapitre ».
Les fiches de cours, cartes mémoire, QCM et exercices des chapitres ont été rédigés avec une IA et peuvent contenir des erreurs.

## Modifier ou ajouter du contenu

Les chapitres sont dans `data/<matière>/`. Le format est décrit dans [`docs/FORMAT_CONTENU.md`](docs/FORMAT_CONTENU.md).
Après une modification :

```
node tools/build.mjs
```

Le script vérifie chaque chapitre (structure, formules) puis régénère `js/content.js`.

Les annales sont produites par `tools/import_annales.py` à partir de sources téléchargées (voir l'en-tête du script). Pour les contrôler :

```
node tools/verifie_annales.mjs
```

## Organisation

| Dossier | Contenu |
|---|---|
| `data/` | les chapitres, un fichier par chapitre |
| `annales/` | index, énoncés, corrigés et images des vrais sujets |
| `js/annales.js` | banque d'annales, sujets chronométrés, approfondissement |
| `js/core.js` | matières, calendrier et coefficients de l'examen |
| `js/engine.js` | profils, sauvegarde, répétition espacée, planification |
| `js/app.js` | interface |
| `js/md.js` | rendu du texte et des formules |
| `vendor/katex/` | KaTeX (affichage des formules, licence MIT) |
