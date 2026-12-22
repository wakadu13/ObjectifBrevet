# Objectif Brevet

Application web de révision du diplôme national du brevet (session 2027 : écrits les 24, 25 et 28 juin 2027).

- **Tout le programme de 3ᵉ** : mathématiques, français, histoire, géographie, EMC, physique-chimie, SVT, technologie, anglais, espagnol et épreuve orale.
- **Pour chaque chapitre** : fiche de cours, cartes mémoire, QCM corrigés, exercices (application, type brevet, « objectif mention »).
- **Répétition espacée** façon Anki, calée sur la date de l'examen : chaque notion revient au bon moment, et au moins une fois dans la dernière ligne droite.
- **Suivi** : maîtrise par matière et par chapitre, activité, chapitres fragiles, rythme conseillé pour finir à temps.
- **Type brevet** : épreuves chronométrées (dont les automatismes de maths sans calculatrice), exercices au format de l'examen, liens vers les annales officielles, simulateur de mention (contrôle continu 40 % / épreuves 60 %).
- **Plusieurs profils** sur le même appareil, export et import des progrès.

## Utilisation

Aucune installation : ouvrir `index.html` dans un navigateur, ou publier le dossier tel quel (GitHub Pages : *Settings → Pages → Deploy from a branch*).
Les progrès sont enregistrés dans le navigateur (localStorage) ; rien n'est envoyé sur Internet.

## Modifier ou ajouter du contenu

Les chapitres sont dans `data/<matière>/`. Le format est décrit dans [`docs/FORMAT_CONTENU.md`](docs/FORMAT_CONTENU.md).
Après une modification :

```
node tools/build.mjs
```

Le script vérifie chaque chapitre (structure, formules) puis régénère `js/content.js`.

## Organisation

| Dossier | Contenu |
|---|---|
| `data/` | les chapitres, un fichier par chapitre |
| `js/core.js` | matières, calendrier et coefficients de l'examen |
| `js/engine.js` | profils, sauvegarde, répétition espacée, planification |
| `js/app.js` | interface |
| `js/md.js` | rendu du texte et des formules |
| `vendor/katex/` | KaTeX (affichage des formules, licence MIT) |
