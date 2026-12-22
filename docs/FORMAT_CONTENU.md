# Format des chapitres

Chaque chapitre est un fichier `data/<matière>/<id>.js` contenant **un seul** appel `OB.add({...})`.
Le fichier modèle est `data/maths/maths-pythagore.js`.

Après toute modification : `node tools/build.mjs` (valide tout et régénère `js/content.js`).
Pour ne valider qu'un dossier : `node tools/build.mjs data/maths`.

## Champs

| Champ | Rôle |
|---|---|
| `id` | identifiant unique, identique au nom du fichier (`maths-thales`) |
| `subject` | `maths`, `francais`, `histoire`, `geographie`, `emc`, `physique`, `svt`, `techno`, `anglais`, `espagnol`, `oral` |
| `theme` | partie du programme (sert à regrouper les chapitres) |
| `title` | titre affiché |
| `order` | position dans la matière (nombre) |
| `weight` | poids au brevet : 3 = tombe presque chaque année, 2 = fréquent, 1 = plus rare |
| `summary` | fiche de cours (Markdown) |
| `cards` | cartes mémoire `{ q, a }` — au moins 8 |
| `qcm` | questions `{ q, choices, answer, explain }` — au moins 6, 3 ou 4 choix, `answer` = indice de la bonne réponse (à partir de 0) |
| `exercises` | exercices `{ title, level, statement, solution, hints?, brevet?, points? }` — au moins 2 |

`level` : 1 = application directe, 2 = niveau brevet, 3 = objectif mention très bien.
`brevet: true` : exercice au format de l'épreuve (il apparaît dans la page « Type brevet »), avec `points`.

## Markdown accepté

Titres `##` et `###`, **gras**, *italique*, listes `-` et `1.`, tableaux `| a | b |`,
encadrés « à retenir » avec `> `, séparateur `---`.

Formules entre `$...$` (en ligne) ou `$$...$$` (centrées), en syntaxe LaTeX (KaTeX).

Figures : un bloc `<svg viewBox="..." width="...">…</svg>` commençant en début de ligne,
tracé avec `stroke="currentColor"` et `fill="currentColor"` pour le texte (compatibilité mode sombre).

## Deux pièges JavaScript

1. **Doubler les antislashs** dans les formules : `$\\frac{1}{2}$`, `$\\times$`, `$\\sqrt{2}$`.
   Un antislash simple devant `f`, `t`, `b`, `n`, `r` produit un caractère invisible ; le validateur le signale.
2. Dans un texte entre accents graves, ne jamais écrire `${` (par exemple `${x}$`) : écrire `$ {x}$` ou `$x$`.
   Les virgules décimales dans une formule s'écrivent `4{,}5`.
