#!/usr/bin/env node
/* Contrôle le dossier annales/ : index et textes cohérents, images présentes, formules valides, rien de mal mis en forme.
   Usage : node tools/verifie_annales.mjs */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const katex = createRequire(import.meta.url)(path.join(root, 'vendor/katex/katex.min.js'));
const win = { katex };
const ctx = vm.createContext({ window: win });
const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
['js/core.js', 'js/content.js', 'js/md.js'].forEach((f) => { ctx.OB = win.OB; run(f); });
ctx.OB = win.OB;
fs.readdirSync(path.join(root, 'annales')).filter((f) => f.endsWith('.js')).forEach((f) => run('annales/' + f));
const { OB, MD } = win;

const errors = [], ids = new Set(), used = new Set(), count = {};
for (const a of OB.annales) {
  const err = (m) => errors.push(`${a.id} : ${m}`);
  if (ids.has(a.id)) err('identifiant en double');
  ids.add(a.id);
  if (!OB.subject(a.s)) err('matière inconnue ' + a.s);
  a.ch.forEach((c) => { if (!OB.byId[c]) err('chapitre inconnu ' + c); });
  if (!a.ch.length && a.k !== 'enigme') err('aucun chapitre lié');
  const t = (OB.textes[a.s] || {})[a.id];
  if (!t || !t[0]) { err('énoncé manquant'); continue; }
  if (!!t[1] !== !!a.r) err('présence du corrigé incohérente avec l\'index');
  const c = count[a.s] = count[a.s] || { exercices: 0, corriges: 0 }; c.exercices++; if (a.r) c.corriges++;
  t.forEach((src, i) => {
    if (!src) return;
    const where = i ? 'corrigé' : 'énoncé', html = MD.render(src);
    for (const m of html.matchAll(/<img[^>]* src="([^"]+)"/g)) { used.add(m[1]); if (!fs.existsSync(path.join(root, m[1]))) err(`${where}, image absente ${m[1]}`); }
    if (html.includes('katex-error')) err(where + ', formule invalide');
    const plain = html.replace(/<span class="katex[\s\S]*?<\/span><\/span><\/span>/g, '').replace(/<[^>]+>/g, ' ');
    const bad = plain.match(/.{0,30}(\*\*|\$|!\[|\]\(|\\[a-z]{2,}|(?:^|\s)#{2,6}\s).{0,30}/);
    if (bad) err(`${where}, mise en forme : « ${bad[0].trim()} »`);
  });
}
for (const s in OB.textes) for (const id in OB.textes[s]) if (!ids.has(id)) errors.push(`${id} : texte sans fiche dans l'index`);
console.table(count);
if (errors.length) { console.error(errors.join('\n')); console.error(`✘ ${errors.length} erreur(s)`); process.exit(1); }
console.log(`✔ ${OB.annales.length} exercices, ${used.size} images`);
