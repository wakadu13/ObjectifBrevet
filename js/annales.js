/* Objectif Brevet — annales, sujets en conditions réelles et approfondissement.
   Appelé par app.js avec ses utilitaires ; renvoie les vues. */
window.Annales = function (C) {
  'use strict';
  var E = window.Engine, OB = window.OB, md = C.md, esc = C.esc, app = C.app, toast = C.toast, plural = C.plural;
  var byId = {};
  OB.annales.forEach(function (a) { byId[a.id] = a; });

  var KIND = { officiel: 'Sujet officiel', zero: 'Sujet zéro / de référence', blanc: 'Brevet blanc', enigme: 'Énigme de concours', concours: 'Concours de professeur des écoles' };
  var ORIGINE = {
    apmep: ['APMEP et CoopMaths', 'https://www.apmep.fr/', 'Énoncé officiel du brevet ; mise en page et corrigé par les professeurs bénévoles de l\'APMEP et de CoopMaths.'],
    ffjm: ['FFJM, via CoopMaths', 'https://www.ffjm.org/', 'D\'après les championnats de la Fédération française des jeux mathématiques, adaptation CoopMaths (CC BY-SA 4.0).'],
    crpe: ['CRPE, via CoopMaths', 'https://coopmaths.fr/', 'Sujet officiel du concours de recrutement de professeurs des écoles, corrigé CoopMaths (CC BY-SA).'],
    pc: ['DNB-Sciences-physiques', 'https://dnb-sciences-physiques.forge.apps.education.fr/', 'Énoncé officiel ; transcription et corrigé par R. Chay et J. Boudin, professeurs (AGPL-3.0).'],
    svt: ['Sujet officiel', '', 'Pages du sujet officiel du brevet.'],
    dnb: ['Sujet officiel', '', 'Repris du sujet officiel du brevet.']
  };

  /* ---------- Outils ---------- */
  function enabled(a) { return E.subjectEnabled(a.s); }
  function bank() { return OB.annales.filter(function (a) { return !isDeep(a) && enabled(a); }); }
  function isDeep(a) { return a.k === 'enigme' || a.k === 'concours'; }
  function state(a) { var st = E.exoState(a.id); return st ? st.s : -1; }
  function when(a) { return a.y ? (a.m ? a.m + ' ' : '') + a.y : ''; }
  function where(a) { return [a.k === 'enigme' ? '' : a.c, when(a)].filter(Boolean).join(' · '); }
  function stars(n) { return n ? '<span class="stars" title="Difficulté ' + n + ' sur 5" aria-label="Difficulté ' + n + ' sur 5">' + '★★★★★'.slice(0, n) + '<span>' + '★★★★★'.slice(n) + '</span></span>' : ''; }
  function name(a) {
    if (a.st) return a.t + ' : ' + a.st;
    if (/^Exercice \d/.test(a.t) && a.g.length) return a.g.slice(0, 3).join(', ');
    return a.t;
  }
  function fold(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function words(a) { return fold([name(a), a.t, where(a), a.g.join(' '), KIND[a.k]].join(' ')); }

  /* Les textes d'une matière sont chargés à la demande (balise script : fonctionne aussi en ouvrant index.html directement). */
  var waiting = {};
  function loadText(s, cb) {
    if (OB.textes[s]) return cb(OB.textes[s]);
    if (waiting[s]) { waiting[s].push(cb); return; }
    waiting[s] = [cb];
    var el = document.createElement('script');
    el.src = 'annales/' + s + '.js';
    el.onload = el.onerror = function () {
      var list = waiting[s]; delete waiting[s];
      list.forEach(function (f) { f(OB.textes[s] || null); });
    };
    document.head.appendChild(el);
  }
  /* Exécute cb seulement si l'élève est encore sur la même page. */
  function withText(subjects, cb) {
    var here = location.hash, left = subjects.length, bad = false;
    subjects.forEach(function (s) {
      loadText(s, function (t) {
        if (!t) bad = true;
        if (--left === 0 && location.hash === here) {
          if (bad) app.innerHTML = '<section class="card center"><h1>Énoncés introuvables</h1><p>Le dossier <code>annales/</code> n\'a pas pu être chargé. Vérifie ta connexion, ou que le dossier est bien à côté de <code>index.html</code>.</p><a class="btn" href="#/annales">Retour</a></section>';
          else cb();
        }
      });
    });
  }
  function text(a) { return OB.textes[a.s][a.id] || ['', '']; }

  /* ---------- Liste ---------- */
  function row(a, showSubject) {
    var s = OB.subject(a.s), sub = [where(a)];
    if (/^Exercice \d/.test(a.t) && !a.st) sub.push(a.t); else if (a.g.length && a.s !== 'francais') sub.push(a.g.slice(0, 3).join(', '));
    return '<li><a href="#/annale/' + a.id + '">' + (showSubject ? C.subjectChip(s) : '') +
      '<span class="ch-title">' + esc(name(a)) + '<small>' + esc(sub.filter(Boolean).join(' · ')) + '</small></span>' +
      '<span class="exo-tags">' + stars(a.et) + (a.k === 'zero' || a.k === 'blanc' ? '<span class="badge brevet">' + (a.k === 'blanc' ? 'Brevet blanc' : 'Référence') + '</span>' : '') +
      (a.d ? '<span class="badge">🔊 Audio</span>' : a.r ? '<span class="badge">Corrigé</span>' : '') + C.exoStatus(E.exoState(a.id)) + '</span></a></li>';
  }
  var trail = []; // dernière liste affichée : sert aux boutons précédent / suivant
  function remember(list) { trail = list.map(function (a) { return a.id; }); }

  /* Liste filtrable. opts : base (exercices), store (filtres mémorisés), subjects, chapter */
  function listing(root, opts) {
    var F = opts.store, base = opts.base;
    F.n = 25;
    function options(vals, cur, all) {
      return '<option value="">' + all + '</option>' + vals.map(function (v) { var x = Array.isArray(v) ? v : [v, v]; return '<option value="' + esc(String(x[0])) + '"' + (String(x[0]) === String(cur || '') ? ' selected' : '') + '>' + esc(String(x[1])) + '</option>'; }).join('');
    }
    function uniq(f) { var o = {}; base.forEach(function (a) { [].concat(f(a)).forEach(function (v) { if (v) o[v] = (o[v] || 0) + 1; }); }); return o; }
    var years = Object.keys(uniq(function (a) { return a.y; })).sort().reverse();
    var tags = uniq(function (a) { return a.g; }), chs = uniq(function (a) { return a.ch; });
    var places = Object.keys(uniq(function (a) { return a.k === 'officiel' ? a.c : ''; })).sort();
    var kinds = Object.keys(uniq(function (a) { return a.k; }));
    var chList = Object.keys(chs).filter(function (c) { return OB.byId[c]; }).sort(function (a, b) { return OB.byId[a].order - OB.byId[b].order; });
    var tagList = Object.keys(tags).filter(function (t) { return tags[t] > 1; }).sort(function (a, b) { return a.localeCompare(b, 'fr'); });
    var levels = uniq(function (a) { return a.et; });
    // Un filtre mémorisé qui n'existe plus dans cette liste est oublié.
    if (F.ch && !chs[F.ch]) F.ch = ''; if (F.g && !tags[F.g]) F.g = ''; if (F.y && years.indexOf(F.y) < 0) F.y = ''; if (F.c && places.indexOf(F.c) < 0) F.c = '';

    root.innerHTML = '<form class="filterbar" role="search">' +
      '<label class="wide">Rechercher<input type="text" name="q" value="' + esc(F.q || '') + '" placeholder="Thalès, volcan, Vichy, dictée…"></label>' +
      (opts.byChapter && chList.length > 1 ? '<label>Chapitre<select name="ch">' + options(chList.map(function (c) { return [c, OB.byId[c].title + ' (' + chs[c] + ')']; }), F.ch, 'Tous') + '</select></label>' : '') +
      (tagList.length > 1 ? '<label>Thème<select name="g">' + options(tagList.map(function (t) { return [t, t + ' (' + tags[t] + ')']; }), F.g, 'Tous') + '</select></label>' : '') +
      (Object.keys(levels).length > 1 ? '<label>Difficulté<select name="et">' + options(Object.keys(levels).sort().map(function (n) { return [n, '★★★★★'.slice(0, n) + ' (' + levels[n] + ')']; }), F.et, 'Toutes') + '</select></label>' : '') +
      (years.length > 1 ? '<label>Session<select name="y">' + options(years, F.y, 'Toutes') + '</select></label>' : '') +
      (places.length > 1 ? '<label>Lieu<select name="c">' + options(places, F.c, 'Tous') + '</select></label>' : '') +
      (kinds.length > 1 ? '<label>Type<select name="k">' + options(kinds.map(function (k) { return [k, KIND[k]]; }), F.k, 'Tous') + '</select></label>' : '') +
      '<label>Avancement<select name="st">' + options([['todo', 'Pas encore faits'], ['redo', 'À refaire'], ['done', 'Réussis']], F.st, 'Tous') + '</select></label>' +
      '<label class="check"><input type="checkbox" name="r"' + (F.r ? ' checked' : '') + '> Avec corrigé seulement</label></form>' +
      '<div class="list-head"><span class="muted" id="lcount" aria-live="polite"></span><span class="actions tight"><button class="btn small" type="button" id="lrand">🎲 Au hasard</button><button class="btn small ghost" type="button" id="lreset">Effacer les filtres</button></span></div>' +
      '<ul class="chapter-list" id="llist"></ul><div class="actions center"><button class="btn" type="button" id="lmore">Afficher plus</button></div>';
    var form = root.querySelector('form'), shown = [];
    function match() {
      var qs = fold(F.q || '').split(/\s+/).filter(Boolean);
      return base.filter(function (a) {
        if (F.ch && a.ch.indexOf(F.ch) < 0 || F.g && a.g.indexOf(F.g) < 0 || F.y && String(a.y) !== F.y || F.c && a.c !== F.c || F.k && a.k !== F.k || F.et && String(a.et) !== F.et || F.r && !a.r) return false;
        var st = state(a);
        if (F.st === 'todo' && st >= 0 || F.st === 'redo' && st !== 0 && st !== 1 || F.st === 'done' && st !== 2) return false;
        if (qs.length) { var w = words(a); return qs.every(function (q) { return w.indexOf(q) >= 0; }); }
        return true;
      });
    }
    function draw() {
      shown = match(); remember(shown);
      root.querySelector('#lcount').textContent = shown.length ? plural(shown.length, 'exercice', 'exercices') : 'Aucun exercice ne correspond à ces filtres.';
      root.querySelector('#llist').innerHTML = shown.slice(0, F.n).map(function (a) { return row(a, opts.showSubject); }).join('');
      root.querySelector('#lmore').hidden = shown.length <= F.n;
      root.querySelector('#lrand').disabled = !shown.length;
    }
    form.oninput = function () {
      ['q', 'ch', 'g', 'y', 'c', 'k', 'st', 'et'].forEach(function (k) { if (form[k]) F[k] = form[k].value; });
      F.r = form.r.checked; F.n = 25; draw();
    };
    form.onsubmit = function (ev) { ev.preventDefault(); };
    root.querySelector('#lmore').onclick = function () { F.n += 25; draw(); };
    root.querySelector('#lreset').onclick = function () { Object.keys(F).forEach(function (k) { delete F[k]; }); listing(root, opts); };
    root.querySelector('#lrand').onclick = function () {
      var todo = shown.filter(function (a) { return state(a) !== 2; }), from = todo.length ? todo : shown;
      C.go('#/annale/' + from[Math.floor(Math.random() * from.length)].id);
    };
    draw();
  }

  /* ---------- Banque d'annales ---------- */
  var filters = {};
  function order(a, b) { return b.y - a.y || 0; }
  function viewList(subject) {
    var all = bank(), counts = {}, done = 0;
    all.forEach(function (a) { counts[a.s] = (counts[a.s] || 0) + 1; if (state(a) === 2) done++; });
    if (subject && !counts[subject]) subject = null;
    var base = all.filter(function (a) { return !subject || a.s === subject; }).sort(order);
    app.innerHTML = '<header class="page-head"><h1>Annales</h1><p class="muted">' + all.length + ' vrais exercices du brevet, tirés des sujets de 2013 à 2027 · ' + done + ' réussis.</p></header>' +
      '<div class="filters">' + '<a class="pill' + (!subject ? ' active' : '') + '" href="#/annales">Toutes</a>' + E.enabledSubjects().filter(function (s) { return counts[s.id]; }).map(function (s) {
        return '<a class="pill' + (subject === s.id ? ' active' : '') + '" href="#/annales/' + s.id + '">' + s.icon + ' ' + esc(s.short) + ' (' + counts[s.id] + ')</a>';
      }).join('') + '</div>' +
      '<section class="card" id="bank"></section>' +
      '<section class="card"><h2>Bon à savoir</h2><ul class="plain">' +
      '<li><strong>Programme.</strong> À partir de la session 2027, les questions portent sur le programme de 3<sup>e</sup>. Les sujets plus anciens couvrent aussi la 5<sup>e</sup> et la 4<sup>e</sup> : une question sur un point jamais vu cette année peut être passée.</li>' +
      '<li><strong>Corrigés.</strong> Ils sont repris de professeurs. Quand il n\'y en a pas (SVT, technologie, français, histoire-géographie, la plupart des langues), c\'est qu\'aucun corrigé fiable et réutilisable n\'a été trouvé : compare avec la fiche de cours, ou montre ta copie à un professeur.</li>' +
      '<li><strong>Sujet complet.</strong> Pour t\'entraîner en temps limité, va dans <a href="#/brevet">Brevet blanc</a>.</li>' +
      '<li><a href="#/credits">Sources et licences</a></li></ul></section>';
    listing(document.getElementById('bank'), { base: base, store: filters, showSubject: !subject, byChapter: !!subject });
  }

  /* ---------- Affichage d'un exercice ---------- */
  function statement(a) {
    var t = text(a), pdf = a.u ? '<a href="' + esc(a.u) + '" target="_blank" rel="noopener">Sujet officiel complet (PDF)</a>' : '';
    return '<div class="prose doc-text">' + md(t[0]) + '</div>' + (a.d ? '<div class="dictee" data-id="' + a.id + '"></div>' : '') + (pdf ? '<p class="small pdf">' + pdf + '</p>' : '');
  }
  function solution(a) {
    var t = text(a);
    if (a.d) return '<div class="prose">' + md(t[1]) + '</div><p class="muted small">Compte tes erreurs, puis recopie correctement chaque mot raté en cherchant la règle.</p>';
    if (t[1]) return '<div class="prose doc-text">' + md(t[1]) + '</div>';
    return '<p>Pas de corrigé fiable à te proposer pour cet exercice. Pour te corriger, reprends les fiches de cours :</p>' + related(a);
  }
  function related(a) {
    var chs = a.ch.filter(function (c) { return OB.byId[c]; });
    return chs.length ? '<div class="filters">' + chs.map(function (c) { return '<a class="pill" href="#/chapitre/' + c + '">' + esc(OB.byId[c].title) + '</a>'; }).join('') + '</div>' : '';
  }
  var GRADES = '<button class="btn small" data-g="0">Raté</button><button class="btn small" data-g="1">En partie</button><button class="btn small" data-g="2">Réussi</button>';

  function viewOne(id) {
    var a = byId[id];
    if (!a) return C.notFound();
    app.innerHTML = '<p class="muted center">Chargement de l\'énoncé…</p>';
    withText([a.s], function () {
      var s = OB.subject(a.s), o = ORIGINE[a.o], i = trail.indexOf(id), deep = isDeep(a) || a.a;
      var prev = i > 0 ? trail[i - 1] : null, next = i >= 0 && i < trail.length - 1 ? trail[i + 1] : null;
      var back = isDeep(a) ? '#/approfondir/' + (a.k === 'enigme' ? 'enigmes' : 'crpe') : '#/annales/' + a.s;
      app.innerHTML = '<nav class="crumbs"><a href="' + (deep && isDeep(a) ? '#/approfondir' : '#/annales') + '">' + (isDeep(a) ? 'Approfondir' : 'Annales') + '</a> › <a href="' + back + '">' + esc(isDeep(a) ? (a.k === 'enigme' ? 'Énigmes' : 'Concours') : s.name) + '</a></nav>' +
        '<header class="page-head">' + C.subjectChip(s) + '<h1>' + esc(name(a)) + '</h1><div class="exo-tags">' +
        '<span class="badge brevet">' + KIND[a.k] + '</span>' + (where(a) ? '<span class="badge">' + esc(where(a)) + '</span>' : '') + (/^Exercice/.test(a.t) && !a.st && name(a) !== a.t ? '<span class="badge">' + esc(a.t) + '</span>' : '') +
        (a.a && !isDeep(a) ? '<span class="badge lvl3">Prise d\'initiative</span>' : '') + stars(a.et) + '<span id="ast">' + C.exoStatus(E.exoState(id)) + '</span></div></header>' +
        '<section class="card">' + statement(a) +
        '<details class="solution"><summary>' + (a.d ? 'Afficher le texte de la dictée' : a.r ? 'Voir le corrigé' : 'Me corriger') + '</summary><div class="inner">' + solution(a) + '</div>' +
        '<div class="selfgrade"><span>Alors, cet exercice ?</span>' + GRADES + '</div></details></section>' +
        '<div class="actions spread">' + (prev ? '<a class="btn" href="#/annale/' + prev + '">← Précédent</a>' : '<span></span>') + (next ? '<a class="btn primary" href="#/annale/' + next + '">Suivant →</a>' : '<a class="btn" href="' + back + '">Retour à la liste</a>') + '</div>' +
        (a.r && a.ch.length ? '<section class="card"><h2>Chapitres à revoir</h2>' + related(a) + '</section>' : '') +
        '<p class="muted small">Source : ' + (o[1] ? '<a href="' + o[1] + '" target="_blank" rel="noopener">' + esc(o[0]) + '</a>. ' : '') + esc(o[2]) + ' <a href="#/credits">Crédits</a></p>';
      bindImages(app); bindDictees(app);
      app.querySelectorAll('.selfgrade button').forEach(function (b) {
        b.onclick = function () {
          E.gradeExo(id, +b.dataset.g);
          document.getElementById('ast').innerHTML = C.exoStatus(E.exoState(id));
          toast(+b.dataset.g === 2 ? 'Bien joué !' : 'Noté. Tu le retrouveras dans « À refaire ».');
        };
      });
    });
  }

  /* Une page d'énoncé est petite sur téléphone : on l'agrandit d'un toucher. */
  function bindImages(root) {
    root.querySelectorAll('img.doc').forEach(function (im) {
      im.tabIndex = 0; im.setAttribute('role', 'button'); im.title = 'Agrandir';
      im.onclick = function () { zoom(im); };
      im.onkeydown = function (ev) { if (ev.key === 'Enter') zoom(im); };
      im.onerror = function () { im.replaceWith(C.h('<p class="badge bad">Image introuvable : ' + esc(im.getAttribute('src')) + '</p>')); };
    });
    if (root.querySelector('img.doc') && !root.querySelector('.zoomtip')) {
      var first = root.querySelector('img.doc'); (first.closest('p') || first).insertAdjacentHTML('beforebegin', '<p class="zoomtip muted small">Touche une image pour l\'agrandir.</p>');
    }
  }
  function zoom(im) {
    var d = C.h('<dialog class="zoom" aria-label="Image agrandie"><button class="btn small" autofocus>Fermer</button><div><img src="' + esc(im.getAttribute('src')) + '" alt="' + esc(im.alt) + '"></div></dialog>');
    document.body.appendChild(d);
    var end = function () { d.close(); };
    d.querySelector('button').onclick = end; d.querySelector('img').onclick = end;
    d.onclose = function () { d.remove(); im.focus({ preventScroll: true }); };
    d.showModal();
  }

  /* ---------- Dictée lue à voix haute ---------- */
  var speech = window.speechSynthesis || null, speaking = 0;
  function stopSpeech() { speaking++; if (speech) speech.cancel(); }
  function frenchVoice() {
    var v = speech ? speech.getVoices().filter(function (x) { return /^fr/i.test(x.lang); }) : [];
    return v.filter(function (x) { return /fr[-_]FR/i.test(x.lang); })[0] || v[0] || null;
  }
  function dictText(a) { return text(a)[1].split('\n\n*')[0].replace(/\*/g, ''); }
  /* « , » → « virgule » : la ponctuation est dictée, comme le jour J. */
  function sayPunct(s) {
    return s.replace(/…|\.\.\./g, ' , points de suspension.').replace(/«/g, ' , ouvrez les guillemets, ').replace(/»/g, ' , fermez les guillemets, ').replace(/ ?;/g, ' , point virgule.').replace(/ ?:/g, ' , deux points.')
      .replace(/ ?!/g, ' , point d\'exclamation.').replace(/ ?\?/g, ' , point d\'interrogation.').replace(/,(?=\s*$)/g, ' , virgule.').replace(/\.(?=\s*$)/g, function (m, i, t) { return /(suspension|virgule|points|exclamation|interrogation)$/.test(t.slice(0, i)) ? '.' : ' , point.'; });
  }
  function chunks(t) {
    var out = [];
    t.replace(/\n/g, ' ').split(/(?<=[,;:.!?…»])\s+/).forEach(function (p) {
      p = p.trim(); if (!p) return;
      if (/^[»?!;:]/.test(p) && p.length < 3 && out.length) { out[out.length - 1] += ' ' + p; return; }
      var w = p.split(' ');
      while (w.length > 12) out.push(w.splice(0, 8).join(' '));
      out.push(w.join(' '));
    });
    return out;
  }
  function speak(list, rate, pause, repeat, done, onStep) {
    stopSpeech();
    var token = speaking, i = 0, k = 0;
    (function nextOne() {
      if (token !== speaking) return;
      if (i >= list.length) return done();
      if (onStep) onStep(i, list.length);
      var u = new SpeechSynthesisUtterance(list[i]), v = frenchVoice();
      u.lang = 'fr-FR'; if (v) u.voice = v; u.rate = rate;
      u.onend = u.onerror = function () {
        if (token !== speaking) return;
        if (++k >= repeat) { k = 0; i++; }
        setTimeout(nextOne, pause(list[Math.min(i, list.length - 1)]));
      };
      speech.speak(u);
    })();
  }
  function bindDictees(root) {
    root.querySelectorAll('.dictee').forEach(function (box) {
      var a = byId[box.dataset.id], t = dictText(a);
      if (!speech) { box.innerHTML = '<p class="muted">Ton navigateur ne sait pas lire à voix haute : demande à quelqu\'un d\'ouvrir le texte et de te le dicter.</p>'; return; }
      box.innerHTML = '<div class="actions"><button class="btn" data-m="1">1. Écouter le texte</button><button class="btn primary" data-m="2">2. Dictée lente</button><button class="btn" data-m="3">3. Relecture</button><button class="btn ghost" data-m="0">Arrêter</button></div><p class="muted small" aria-live="polite">Lu par la voix de ton appareil. Dans la dictée lente, chaque groupe de mots est lu deux fois et la ponctuation est dite.</p>';
      var info = box.querySelector('p'), sentences = t.replace(/\n/g, ' ').split(/(?<=[.!?…])\s+/).filter(Boolean);
      var end = function () { info.textContent = 'Lecture terminée.'; };
      box.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          var m = +b.dataset.m;
          if (!m) { stopSpeech(); info.textContent = 'Lecture arrêtée.'; return; }
          if (m === 2) speak(chunks(t).map(sayPunct), 0.75, function (s) { return 1500 + s.length * 110; }, 2, end, function (i, n) { info.textContent = 'Groupe de mots ' + (i + 1) + ' sur ' + n; });
          else speak(sentences, m === 1 ? 0.85 : 0.8, function () { return 500; }, 1, end, function () { info.textContent = 'Lecture en cours…'; });
        };
      });
      C.onLeave(stopSpeech);
    });
  }

  /* ---------- Sujets complets en conditions réelles ---------- */
  function sessionsOf(test, key) {
    var g = {}, keys = [];
    OB.annales.forEach(function (a) { if (!test(a)) return; var k = key(a); if (!g[k]) { g[k] = []; keys.push(k); } g[k].push(a); });
    return keys.map(function (k) { return { key: k, list: g[k] }; });
  }
  var RANK = { lecture: 1, langue: 2, dictee: 3, redaction: 4 }, RANK_HG = { documents: 1, redaction: 2, reperes: 3, emc: 4 };
  function tail(a) { return a.id.split('-').pop(); }
  var EPREUVES = {
    maths: {
      label: 'Mathématiques', icon: '📐', minutes: 120, subjects: ['maths'], desc: 'Sujet entier, 2 h, avec corrigé. Calculatrice autorisée (sauf partie « automatismes » des sujets depuis 2026).',
      sessions: function () {
        return sessionsOf(function (a) { return a.o === 'apmep'; }, function (a) { return a.id.replace(/^m-/, '').replace(/-(automatismes|\d+[a-z]?)$/, ''); })
          .filter(function (g) {
            var num = function (a) { return /automatismes$/.test(a.id) ? 0 : parseInt(tail(a), 10); };
            g.list.sort(function (a, b) { return num(a) - num(b); });
            return g.list.length >= 4;
          });
      }
    },
    francais: {
      label: 'Français', icon: '📖', minutes: 180, subjects: ['francais'], desc: 'Compréhension et grammaire (1 h 10), dictée (20 min), puis rédaction (1 h 30).',
      sessions: function () {
        return sessionsOf(function (a) { return a.s === 'francais'; }, function (a) { return a.id.slice(2).replace(/-[a-z]+$/, ''); })
          .filter(function (g) { g.list.sort(function (a, b) { return RANK[tail(a)] - RANK[tail(b)]; }); return g.list.length === 4; });
      }
    },
    hgemc: {
      label: 'Histoire-géographie et EMC', icon: '🏛️', minutes: 120, subjects: ['histoire', 'geographie', 'emc'], desc: 'Analyse de documents, développement construit, repères et situation pratique, en 2 h.',
      sessions: function () {
        return sessionsOf(function (a) { return a.id.slice(0, 2) === 'h-'; }, function (a) { return a.id.slice(2).replace(/-[a-z]+$/, ''); })
          .filter(function (g) { g.list.sort(function (a, b) { return RANK_HG[tail(a)] - RANK_HG[tail(b)]; }); return g.list.length >= 3; });
      }
    },
    sciences: {
      label: 'Sciences', icon: '🔬', minutes: 60, subjects: ['physique', 'svt', 'techno'], desc: 'Deux disciplines tirées au sort parmi physique-chimie, SVT et technologie : 30 minutes chacune.', sessions: null
    }
  };
  function heading(ep, a, i) {
    if (ep === 'maths') return a.t.replace(/^Exercice \d+.*/, 'Exercice ' + (tail(a).match(/^\d+/) || [i + 1])[0]);
    return ep === 'sciences' ? OB.subject(a.s).name + ' : ' + name(a) : name(a);
  }
  function sessionLabel(g) { var a = g.list[0]; return a.c + ' ' + when(a); }
  function recent(gs) { return gs.sort(function (x, y) { return y.list[0].y - x.list[0].y; }); }

  function drawSciences() {
    var two = E.shuffle(['physique', 'svt', 'techno']).slice(0, 2);
    return two.map(function (s) {
      var pool = OB.annales.filter(function (a) { return a.s === s && !/professionnelle|agricole|\bpro\b/i.test(a.c); });
      var fresh = pool.filter(function (a) { return state(a) < 0; });
      return E.shuffle(fresh.length ? fresh : pool)[0].id;
    }).join('+');
  }
  /* Bloc inséré dans la page « Brevet blanc ». */
  function examsCard() {
    var run = E.Store.profile().encours, live = run && run.end > Date.now() && EPREUVES[run.ep];
    return '<section class="card"><h2>Vrais sujets, en temps réel</h2><p class="muted">Choisis une session ou laisse le hasard décider. Pose ton téléphone, prends une feuille : le corrigé s\'ouvre quand tu rends ta copie.</p>' +
      (live ? '<p class="notice"><strong>Épreuve en cours : ' + esc(live.label) + '.</strong> <a href="#/blanc/' + run.ep + '/' + esc(run.key) + '">Reprendre</a></p>' : '') +
      '<div class="grid blanc-grid">' + Object.keys(EPREUVES).map(function (k) {
        var e = EPREUVES[k], gs = e.sessions ? recent(e.sessions()) : null;
        return '<div class="epreuve" data-ep="' + k + '"><strong>' + e.icon + ' ' + esc(e.label) + '</strong><span>' + esc(e.desc) + '</span>' +
          (gs ? '<label>Session<select>' + '<option value="">Au hasard (' + gs.length + ' sujets)</option>' + gs.map(function (g) { return '<option value="' + esc(g.key) + '">' + esc(sessionLabel(g)) + '</option>'; }).join('') + '</select></label>' : '') +
          '<button class="btn primary small">Commencer · ' + (e.minutes / 60 + ' h').replace('.5', ' h 30') + '</button></div>';
      }).join('') + '</div></section>';
  }
  function bindExams(root) {
    root.querySelectorAll('.epreuve').forEach(function (box) {
      box.querySelector('button').onclick = function () {
        var k = box.dataset.ep, e = EPREUVES[k], sel = box.querySelector('select'), key;
        if (!e.sessions) key = drawSciences();
        else { key = sel.value; if (!key) { var gs = e.sessions(); key = gs[Math.floor(Math.random() * gs.length)].key; } }
        C.go('#/blanc/' + k + '/' + key);
      };
    });
  }

  function viewExam(ep, key) {
    var e = EPREUVES[ep];
    if (!e) return C.notFound();
    var list = e.sessions ? (e.sessions().filter(function (g) { return g.key === key; })[0] || { list: [] }).list : (key || '').split('+').map(function (i) { return byId[i]; }).filter(Boolean);
    if (!list.length) return C.notFound();
    var P = E.Store.profile(), label = e.sessions ? list[0].c + ' ' + when(list[0]) : list.map(function (a) { return OB.subject(a.s).short; }).join(' et ');
    app.innerHTML = '<p class="muted center">Chargement du sujet…</p>';
    withText(list.map(function (a) { return a.s; }).filter(function (s, i, l) { return l.indexOf(s) === i; }), function () {
      var run = P.encours && P.encours.ep === ep && P.encours.key === key && P.encours.end > Date.now() ? P.encours : null, timer = null;
      if (run) return paper(run);
      app.innerHTML = '<nav class="crumbs"><a href="#/brevet">Brevet blanc</a> › ' + esc(e.label) + '</nav><section class="card"><h1>' + esc(e.label) + '</h1><p class="lead">' + esc(label) + '</p><p>' + esc(e.desc) + '</p>' +
        '<ul class="plain"><li>' + plural(list.length, 'exercice', 'exercices') + ', ' + e.minutes + ' minutes.</li><li>Travaille sur feuille, sans aide. Tu peux fermer l\'application : le chronomètre continue.</li>' +
        (ep === 'francais' || ep === 'hgemc' ? '<li>Ouvre d\'abord le <a href="' + esc(list[0].u) + '" target="_blank" rel="noopener">sujet officiel (PDF)</a> : il contient les textes et les documents.</li>' : '') + '</ul>' +
        '<div class="actions"><button class="btn primary big" id="start">Démarrer le chronomètre</button><a class="btn ghost" href="#/brevet">Annuler</a></div></section>';
      document.getElementById('start').onclick = function () {
        P.encours = { ep: ep, key: key, end: Date.now() + e.minutes * 60000 }; E.Store.save(); paper(P.encours);
      };

      function paper(r) {
        app.innerHTML = '<div class="exam-bar"><strong>' + esc(e.label) + ' · ' + esc(label) + '</strong><span class="session-timer" id="etimer"></span><button class="btn small primary" id="stop">Rendre ma copie</button></div>' +
          list.map(function (a, i) { return '<section class="card"><h2>' + esc(heading(ep, a, i)) + '</h2>' + statement(a) + '</section>'; }).join('') +
          '<div class="actions center"><button class="btn primary big" id="stop2">Rendre ma copie</button></div>';
        bindImages(app); bindDictees(app); window.scrollTo(0, 0);
        var tick = function () {
          var left = Math.max(0, Math.round((r.end - Date.now()) / 1000)), el = document.getElementById('etimer');
          if (el) { el.textContent = Math.floor(left / 3600) + ' h ' + ('0' + Math.floor(left % 3600 / 60)).slice(-2) + (left < 600 ? ' min ' + ('0' + left % 60).slice(-2) : ''); el.classList.toggle('low', left < 600); }
          if (!left) { toast('Temps écoulé : pose ton stylo'); correct(); }
        };
        timer = setInterval(tick, 1000); C.onLeave(function () { clearInterval(timer); }); tick();
        document.getElementById('stop').onclick = document.getElementById('stop2').onclick = function () { if (confirm('Rendre ta copie et passer à la correction ?')) correct(); };
      }
      function correct() {
        clearInterval(timer); stopSpeech(); P.encours = null; E.Store.save();
        var got = {};
        app.innerHTML = '<header class="page-head"><h1>Correction</h1><p class="muted">' + esc(e.label) + ' · ' + esc(label) + '. Pour chaque exercice, compare honnêtement ta copie, puis note-toi.</p></header>' +
          list.map(function (a, i) {
            return '<section class="card" data-i="' + i + '"><h2>' + esc(heading(ep, a, i)) + '</h2><details><summary>Revoir l\'énoncé</summary><div class="inner">' + statement(a) + '</div></details><div class="corr">' + solution(a) + '</div><div class="selfgrade"><span>Cet exercice ?</span>' + GRADES + '</div></section>';
          }).join('') + '<section class="card center" id="verdict"><p class="muted">Note tous les exercices pour voir ton estimation.</p></section>';
        bindImages(app); window.scrollTo(0, 0);
        app.querySelectorAll('[data-i]').forEach(function (sec) {
          sec.querySelectorAll('.selfgrade button').forEach(function (b) {
            b.onclick = function () {
              sec.querySelectorAll('.selfgrade button').forEach(function (x) { x.classList.toggle('primary', x === b); });
              got[sec.dataset.i] = +b.dataset.g; E.gradeExo(list[sec.dataset.i].id, +b.dataset.g); verdict();
            };
          });
        });
        var saved = null;
        function verdict() {
          var n = Object.keys(got).length;
          if (n < list.length) return;
          var sum = 0; Object.keys(got).forEach(function (k) { sum += got[k]; });
          var mark = Math.round(sum / (2 * n) * 200) / 10, won = Object.keys(got).filter(function (k) { return got[k] === 2; }).length;
          if (!saved) { saved = { d: E.today(), label: e.label + ' (' + label + ')' }; P.blancs.push(saved); }
          saved.right = won; saved.total = n; saved.mark = mark; E.Store.save();
          document.getElementById('verdict').innerHTML = '<h2>Ton estimation</h2><p class="result-mark">' + String(mark).replace('.', ',') + '<small> / 20</small></p><p>' + won + ' réussis sur ' + n + '. Estimation tirée de ton auto-évaluation, tous les exercices comptant autant : le vrai barème les pondère différemment.</p><div class="actions center"><a class="btn primary" href="#/brevet">Continuer</a><a class="btn" href="#/annales">Reprendre des exercices</a></div>';
        }
      }
    });
  }

  /* ---------- Approfondissement ---------- */
  var DEEP = {
    enigmes: { icon: '🧩', t: 'Énigmes de concours', d: 'Championnats de la Fédération française des jeux mathématiques. Peu de cours, beaucoup d\'astuce.', test: function (a) { return a.k === 'enigme'; } },
    initiatives: { icon: '🧭', t: 'Problèmes ouverts du brevet', d: 'Les exercices d\'annales « prise d\'initiative » : aucune étape donnée, à toi de construire la démarche.', test: function (a) { return a.a && a.o === 'apmep'; } },
    crpe: { icon: '🏫', t: 'Au-dessus du brevet', d: 'Sujets de maths du concours de professeur des écoles : le programme du collège, en plus exigeant.', test: function (a) { return a.k === 'concours'; } },
    redaction: { icon: '✍️', t: 'Rédiger pour l\'excellence', d: 'Développements construits et rédactions d\'annales : là où se gagnent les points de la mention.', test: function (a) { return enabled(a) && (/redaction$/.test(a.id)); } },
    sciences: { icon: '🔬', t: 'Physique-chimie : sujets croisés', d: 'Sujets d\'annales qui mélangent au moins quatre chapitres : il faut choisir la bonne notion à chaque question.', test: function (a) { return a.s === 'physique' && a.ch.length >= 4; } }
  };
  function mentionExos() {
    var out = [];
    E.enabledChapters().forEach(function (ch) { ch.exercises.forEach(function (e, i) { if (e.level === 3) out.push({ ch: ch, e: e, id: ch.id + ':e' + i }); }); });
    return out;
  }
  function deepList(k) { return OB.annales.filter(DEEP[k].test).sort(k === 'enigmes' ? function (a, b) { return a.et - b.et; } : order); }
  function enigmaOfDay() { var l = deepList('enigmes'); return l[(E.today() * 37) % l.length]; }
  var deepFilters = {};

  function viewDeep(k) {
    if (k === 'mention') return viewMention();
    if (k && !DEEP[k]) return C.notFound();
    if (k) {
      app.innerHTML = '<nav class="crumbs"><a href="#/approfondir">Approfondir</a> › ' + esc(DEEP[k].t) + '</nav><header class="page-head"><h1>' + DEEP[k].icon + ' ' + esc(DEEP[k].t) + '</h1><p class="muted">' + esc(DEEP[k].d) + '</p></header><section class="card" id="bank"></section>';
      deepFilters[k] = deepFilters[k] || {};
      return listing(document.getElementById('bank'), { base: deepList(k), store: deepFilters[k], showSubject: k === 'redaction' });
    }
    var day = enigmaOfDay(), m = mentionExos(), md2 = m.filter(function (x) { var s = E.exoState(x.id); return s && s.s === 2; }).length;
    app.innerHTML = '<header class="page-head"><h1>Approfondir</h1><p class="muted">Pour viser la mention très bien : des exercices qui demandent de chercher, pas seulement d\'appliquer.</p></header>' +
      '<section class="card today"><h2>L\'énigme du jour</h2><p class="big-line">' + esc(day.t) + ' ' + stars(day.et) + '</p><a class="btn primary" href="#/annale/' + day.id + '">Relever le défi</a></section>' +
      '<div class="grid subject-grid">' + Object.keys(DEEP).map(function (id) {
        var l = deepList(id), ok = l.filter(function (a) { return state(a) === 2; }).length;
        return '<a class="card subject-card" href="#/approfondir/' + id + '" style="--c:var(--accent)"><span class="subject-ico big" aria-hidden="true">' + DEEP[id].icon + '</span><h3>' + esc(DEEP[id].t) + '</h3><p class="muted small">' + esc(DEEP[id].d) + '</p>' + C.meter(l.length ? ok / l.length : 0, 'Réussis') + '<p class="small"><strong>' + ok + '</strong> / ' + l.length + ' réussis</p></a>';
      }).join('') +
      '<a class="card subject-card" href="#/approfondir/mention" style="--c:var(--warn)"><span class="subject-ico big" aria-hidden="true">🎯</span><h3>Objectif mention, par chapitre</h3><p class="muted small">Exercices difficiles rattachés aux fiches de cours, dans toutes les matières. Rédigés avec une IA pour cette application.</p>' + C.meter(m.length ? md2 / m.length : 0, 'Réussis') + '<p class="small"><strong>' + md2 + '</strong> / ' + m.length + ' réussis</p></a></div>' +
      '<section class="card"><h2>Méthode pour un problème difficile</h2><ol class="method"><li><strong>Relis</strong> l\'énoncé et note ce qu\'on cherche, avec son unité.</li><li><strong>Dessine</strong> : figure à main levée, tableau, schéma.</li><li><strong>Teste</strong> un cas simple ou une valeur au hasard.</li><li><strong>Cherche 15 minutes</strong> avant d\'ouvrir le corrigé : même une piste fausse rapporte des points au brevet si elle est écrite.</li><li><strong>Refais-le</strong> seul trois jours plus tard.</li></ol></section>' +
      '<section class="card"><h2>Encore plus loin</h2><ul class="links">' +
      '<li><a href="https://euler.ac-versailles.fr/" target="_blank" rel="noopener">Olympiades de mathématiques de 4ᵉ et de 3ᵉ</a><small>Académie de Versailles : sujets de concours, à chercher seul ou en équipe.</small></li>' +
      '<li><a href="https://www.ffjm.org/" target="_blank" rel="noopener">Championnat des jeux mathématiques et logiques</a><small>Le concours dont viennent les énigmes ci-dessus. Inscription possible chaque année.</small></li>' +
      '<li><a href="https://coopmaths.fr/alea/" target="_blank" rel="noopener">MathALÉA</a><small>Exercices de maths à données aléatoires, faits par des professeurs : utile pour répéter une technique.</small></li></ul></section>';
  }
  function viewMention() {
    var m = mentionExos(), by = {};
    m.forEach(function (x) { (by[x.ch.subject] = by[x.ch.subject] || []).push(x); });
    app.innerHTML = '<nav class="crumbs"><a href="#/approfondir">Approfondir</a> › Objectif mention</nav><header class="page-head"><h1>🎯 Objectif mention, par chapitre</h1><p class="muted">' + m.length + ' exercices difficiles avec corrigé détaillé, rédigés avec une IA pour cette application. Pour de vrais sujets, préfère les autres rubriques.</p></header>' +
      E.enabledSubjects().filter(function (s) { return by[s.id]; }).map(function (s) {
        return '<details class="card fold"><summary>' + s.icon + ' ' + esc(s.name) + ' <span class="muted">(' + by[s.id].length + ')</span></summary><ul class="chapter-list">' + by[s.id].map(function (x) {
          return '<li><a href="#/chapitre/' + x.ch.id + '/exercices"><span class="ch-title">' + esc(x.e.title) + '<small>' + esc(x.ch.title) + '</small></span>' + C.exoStatus(E.exoState(x.id)) + '</a></li>';
        }).join('') + '</ul></details>';
      }).join('');
  }

  /* ---------- Chapitre, accueil, suivi, crédits ---------- */
  function ofChapter(id) {
    return OB.annales.filter(function (a) { return a.ch.indexOf(id) >= 0 && a.k !== 'enigme'; }).sort(function (a, b) {
      return (isDeep(a) - isDeep(b)) || (a.ch.indexOf(id) - b.ch.indexOf(id)) || order(a, b);
    });
  }
  var chapterFilters = {};
  function chapterTab(id, root) {
    var F = chapterFilters[id] = chapterFilters[id] || {};
    listing(root, { base: ofChapter(id), store: F });
  }
  /* Proposition du jour : une annale jamais faite, dans un chapitre déjà commencé si possible. */
  function suggestion() {
    var fresh = bank().filter(function (a) { return state(a) < 0 && !a.d; });
    var known = fresh.filter(function (a) { return a.ch.some(function (c) { return E.chapterState(c).started; }); });
    var pool = known.length ? known : fresh.filter(function (a) { return a.r; });
    if (!pool.length) return null;
    return pool[(E.today() * 101) % pool.length];
  }
  function stats() {
    var out = {}, tot = { n: 0, tried: 0, ok: 0 };
    OB.annales.filter(enabled).forEach(function (a) {
      var o = out[a.s] = out[a.s] || { n: 0, tried: 0, ok: 0 }, st = state(a);
      [o, tot].forEach(function (x) { x.n++; if (st >= 0) x.tried++; if (st === 2) x.ok++; });
    });
    return { bySubject: out, total: tot };
  }
  function redo(n) {
    return OB.annales.filter(function (a) { var s = E.exoState(a.id); return s && s.s < 2 && enabled(a); }).sort(function (a, b) { return E.exoState(a.id).d - E.exoState(b.id).d; }).slice(0, n);
  }

  function viewCredits() {
    var c = {}; OB.annales.forEach(function (a) { c[a.o] = (c[a.o] || 0) + 1; });
    app.innerHTML = '<header class="page-head"><h1>Sources et licences</h1><p class="muted">D\'où viennent les exercices, et ce qui a été rédigé avec une IA.</p></header>' +
      '<section class="card prose"><h2>Vrais exercices (' + OB.annales.length + ')</h2><ul>' +
      '<li><strong>Mathématiques, brevet 2013-2027 (' + c.apmep + ')</strong> : sujets officiels mis en page et corrigés par l\'<a href="https://www.apmep.fr/" target="_blank" rel="noopener">APMEP</a> et l\'équipe <a href="https://coopmaths.fr/" target="_blank" rel="noopener">CoopMaths / MathALÉA</a>.</li>' +
      '<li><strong>Énigmes (' + c.ffjm + ')</strong> : d\'après les épreuves de la <a href="https://www.ffjm.org/" target="_blank" rel="noopener">FFJM</a>, adaptation CoopMaths, licence CC BY-SA 4.0.</li>' +
      '<li><strong>Concours de professeur des écoles (' + c.crpe + ')</strong> : sujets officiels, mise en page et corrigés CoopMaths, licence CC BY-SA.</li>' +
      '<li><strong>Physique-chimie (' + c.pc + ')</strong> : sujets officiels transcrits et corrigés par R. Chay et J. Boudin, projet « DNB-Sciences-physiques », licence AGPL-3.0.</li>' +
      '<li><strong>Français, histoire-géographie, EMC, SVT, technologie, langues (' + ((c.dnb || 0) + (c.svt || 0)) + ')</strong> : sujets officiels du ministère de l\'Éducation nationale, récupérés sur freemaths.fr, sur le site de l\'académie de Bordeaux et dans le projet « DNB-SVT ». Les corrigés de ce dernier, générés par IA selon ses auteurs, n\'ont pas été repris.</li></ul>' +
      '<p>Les extraits d\'œuvres encore protégées ne sont pas recopiés, sauf les courts passages des dictées et des questions : un lien ouvre le sujet officiel. Les découpages automatiques peuvent contenir des coquilles : en cas de doute, le PDF officiel fait foi.</p>' +
      '<h2>Contenu rédigé avec une IA</h2><p>Les fiches de cours, les cartes mémoire, les QCM et les exercices de l\'onglet « Exercices » des chapitres ont été rédigés avec une IA pour cette application, puis vérifiés automatiquement. Ils peuvent contenir des erreurs : si une fiche contredit ton cours, fais confiance à ton professeur.</p>' +
      '<h2>Logiciel</h2><p>Application sous licence GPL-3.0. Formules affichées avec KaTeX (MIT). Le détail est dans <a href="annales/CREDITS.md">annales/CREDITS.md</a>.</p></section>';
  }

  return { viewList: viewList, viewOne: viewOne, viewDeep: viewDeep, viewExam: viewExam, viewCredits: viewCredits, examsCard: examsCard, bindExams: bindExams, chapterTab: chapterTab, ofChapter: ofChapter, suggestion: suggestion, stats: stats, redo: redo, row: row, name: name, where: where, remember: remember };
};
