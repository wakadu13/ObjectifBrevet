#!/usr/bin/env node
/* Valide les chapitres de data/ puis les assemble dans js/content.js.
   Usage : node tools/build.mjs            (tout valider + assembler)
           node tools/build.mjs --brouillon (assembler même s'il reste des erreurs)
           node tools/build.mjs data/maths (ne valider qu'un dossier, sans assembler) */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const katex = require(path.join(root, 'vendor/katex/katex.min.js'));

const lenient = process.argv.includes('--brouillon'); // assemble malgré les erreurs (fichiers illisibles exclus)
const arg = process.argv.slice(2).find((a) => !a.startsWith('--'));
const only = arg ? path.resolve(arg) : null;
const broken = new Set();
const dataDir = path.join(root, 'data');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.js') ? [p] : [];
  }).sort();
}

const files = walk(only || dataDir);
const errors = [];
const warnings = [];
const subjects = new Set(['maths', 'francais', 'histoire', 'geographie', 'emc', 'physique', 'svt', 'techno', 'anglais', 'espagnol', 'oral']);
const seen = new Map();
const stats = {};

function checkText(where, s, { required = true } = {}) {
  if (s === undefined || s === null || s === '') {
    if (required) errors.push(`${where} : texte manquant`);
    return;
  }
  if (typeof s !== 'string') { errors.push(`${where} : doit être une chaîne`); return; }
  // Un \f, \t, \b, \r ou \v trahit un antislash LaTeX non doublé (\frac, \times, \text, \right…).
  const m = s.match(/[\f\t\b\r\v]/);
  if (m) {
    const i = s.indexOf(m[0]);
    errors.push(`${where} : caractère de contrôle (antislash LaTeX non doublé ?) près de « ${JSON.stringify(s.slice(Math.max(0, i - 15), i + 15))} »`);
  }
  if (/undefined|\[object Object\]/.test(s)) warnings.push(`${where} : contient « undefined » ou « [object Object] »`);
  // Maths : $...$ et $$...$$ doivent être équilibrés et compilables par KaTeX.
  const noSvg = s.replace(/<svg[\s\S]*?<\/svg>/g, '');
  const parts = noSvg.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  parts.forEach((part, idx) => {
    if (idx % 2 === 1) {
      const display = part.startsWith('$$');
      const tex = display ? part.slice(2, -2) : part.slice(1, -1);
      if (/\n\s*\n/.test(tex)) errors.push(`${where} : ligne vide dans une formule « ${tex.slice(0, 40)} »`);
      try {
        katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' });
      } catch (e) {
        errors.push(`${where} : formule invalide « ${tex.slice(0, 60)} » → ${e.message.slice(0, 120)}`);
      }
    } else if (part.includes('$')) {
      errors.push(`${where} : « $ » isolé (formule non fermée ?) près de « ${part.slice(Math.max(0, part.indexOf('$') - 20), part.indexOf('$') + 20).replace(/\n/g, ' ')} »`);
    }
  });
  if ((s.match(/<svg/g) || []).length !== (s.match(/<\/svg>/g) || []).length) errors.push(`${where} : balise <svg> non fermée`);
}

for (const file of files) {
  const rel = path.relative(root, file);
  const src = fs.readFileSync(file, 'utf8');
  const added = [];
  const sandbox = { OB: { add: (c) => added.push(c) } };
  try {
    vm.runInNewContext(src, sandbox, { filename: rel });
  } catch (e) {
    errors.push(`${rel} : erreur JavaScript → ${e.message}`);
    broken.add(file);
    continue;
  }
  if (added.length !== 1) { errors.push(`${rel} : doit contenir exactement un appel OB.add (trouvé ${added.length})`); continue; }
  const c = added[0];
  const w = `${rel}`;
  if (!c.id || !/^[a-z0-9-]+$/.test(c.id)) errors.push(`${w} : id invalide`);
  if (path.basename(file, '.js') !== c.id) errors.push(`${w} : le nom du fichier doit être ${c.id}.js`);
  if (seen.has(c.id)) errors.push(`${w} : id déjà utilisé par ${seen.get(c.id)}`);
  seen.set(c.id, rel);
  if (!subjects.has(c.subject)) errors.push(`${w} : matière inconnue « ${c.subject} »`);
  if (path.basename(path.dirname(file)) !== c.subject) errors.push(`${w} : doit être rangé dans data/${c.subject}/`);
  if (!c.title) errors.push(`${w} : title manquant`);
  if (!c.theme) errors.push(`${w} : theme manquant`);
  if (typeof c.order !== 'number') errors.push(`${w} : order (nombre) manquant`);
  if (![1, 2, 3].includes(c.weight)) errors.push(`${w} : weight doit valoir 1, 2 ou 3`);
  checkText(`${w} summary`, c.summary);
  if (c.summary && c.summary.length < 900) warnings.push(`${w} : résumé court (${c.summary.length} caractères)`);

  const cards = c.cards || [], qcm = c.qcm || [], exos = c.exercises || [];
  if (cards.length < 8) errors.push(`${w} : ${cards.length} cartes (minimum 8)`);
  if (qcm.length < 6) errors.push(`${w} : ${qcm.length} QCM (minimum 6)`);
  if (exos.length < 2) errors.push(`${w} : ${exos.length} exercices (minimum 2)`);

  cards.forEach((k, i) => {
    checkText(`${w} cards[${i}].q`, k.q);
    checkText(`${w} cards[${i}].a`, k.a);
  });
  const answerPos = [0, 0, 0, 0];
  qcm.forEach((q, i) => {
    checkText(`${w} qcm[${i}].q`, q.q);
    checkText(`${w} qcm[${i}].explain`, q.explain);
    if (!Array.isArray(q.choices) || q.choices.length < 3 || q.choices.length > 4) errors.push(`${w} qcm[${i}] : 3 ou 4 choix attendus`);
    else {
      q.choices.forEach((ch, j) => checkText(`${w} qcm[${i}].choices[${j}]`, ch));
      if (new Set(q.choices).size !== q.choices.length) errors.push(`${w} qcm[${i}] : choix en double`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) errors.push(`${w} qcm[${i}] : answer hors limites`);
      else answerPos[q.answer]++;
    }
  });
  if (qcm.length >= 6 && Math.max(...answerPos) > qcm.length * 0.6) warnings.push(`${w} : la bonne réponse des QCM est presque toujours à la même position`);
  exos.forEach((e, i) => {
    if (!e.title) errors.push(`${w} exercises[${i}] : title manquant`);
    if (![1, 2, 3].includes(e.level)) errors.push(`${w} exercises[${i}] : level doit valoir 1, 2 ou 3`);
    checkText(`${w} exercises[${i}].statement`, e.statement);
    checkText(`${w} exercises[${i}].solution`, e.solution);
    (e.hints || []).forEach((h, j) => checkText(`${w} exercises[${i}].hints[${j}]`, h));
  });

  const s = (stats[c.subject] ||= { chapters: 0, cards: 0, qcm: 0, exercises: 0, brevet: 0 });
  s.chapters++; s.cards += cards.length; s.qcm += qcm.length; s.exercises += exos.length;
  s.brevet += exos.filter((e) => e.brevet).length;
}

warnings.forEach((m) => console.warn('⚠ ' + m));
if (errors.length) {
  errors.forEach((m) => console.error('✖ ' + m));
  console.error(`\n${errors.length} erreur(s) dans ${files.length} fichier(s).`);
  if (!lenient) process.exit(1);
}

console.table(stats);
if (!only) {
  const out = ['/* Fichier généré par tools/build.mjs — ne pas modifier à la main. */']
    .concat(files.filter((f) => !broken.has(f)).map((f) => `/* ${path.relative(root, f)} */\n${fs.readFileSync(f, 'utf8').trim()}`))
    .join('\n\n') + '\n';
  fs.writeFileSync(path.join(root, 'js/content.js'), out);
  console.log(`✔ ${files.length} chapitres assemblés dans js/content.js (${(out.length / 1024).toFixed(0)} Ko)`);
} else {
  console.log(`✔ ${files.length} fichier(s) valides`);
}
