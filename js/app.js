/* Objectif Brevet — interface. */
(function () {
  'use strict';
  var E = window.Engine, Store = E.Store, md = window.MD.render, mdi = window.MD.inline, esc = window.MD.esc;
  var app = document.getElementById('app');
  var cleanup = null; // fonction appelée en quittant une vue (minuteur, clavier…)

  /* ---------- Utilitaires ---------- */
  function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function pct(x) { return Math.round(x * 100); }
  function plural(n, one, many) { return n + ' ' + (n > 1 ? many : one); }
  function fmtDate(iso, opts) {
    var p = iso.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('fr-FR', opts || { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function meter(value, label, color) {
    var p = pct(value);
    return '<div class="meter" role="img" aria-label="' + esc(label || 'Maîtrise') + ' : ' + p + ' %" title="' + esc(label || 'Maîtrise') + ' : ' + p + ' %">' +
      '<div class="meter-fill" style="width:' + p + '%' + (color ? ';background:' + color : '') + '"></div></div>';
  }
  function subjectChip(s) {
    return '<span class="chip" style="--c:' + s.color + '"><span aria-hidden="true">' + s.icon + '</span> ' + esc(s.short) + '</span>';
  }
  function levelLabel(l) { return l === 1 ? 'Application' : l === 2 ? 'Niveau brevet' : 'Objectif mention'; }
  function go(hash) { location.hash = hash; }
  function toast(msg) {
    var t = h('<div class="toast" role="status">' + esc(msg) + '</div>');
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 300); }, 2200);
  }
  function applyTheme() {
    var t = Store.meta().theme;
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
  }

  function onLeave(fn) { var prev = cleanup; cleanup = function () { if (prev) prev(); fn(); }; }

  var A = window.Annales({
    app: app, h: h, md: md, esc: esc, toast: toast, plural: plural, meter: meter, subjectChip: subjectChip, go: go, onLeave: onLeave,
    exoStatus: exoStatus, notFound: function () { viewNotFound(); }
  });

  /* ---------- Navigation ---------- */
  var NAV = [
    { hash: '#/', label: 'Accueil', icon: '🏠' },
    { hash: '#/matieres', label: 'Matières', icon: '📚' },
    { hash: '#/session', label: 'Réviser', icon: '🔁' },
    { hash: '#/annales', label: 'Annales', icon: '📝' },
    { hash: '#/approfondir', label: 'Approfondir', icon: '🚀' },
    { hash: '#/brevet', label: 'Brevet blanc', icon: '⏱️' },
    { hash: '#/suivi', label: 'Suivi', icon: '📈' }
  ];
  function renderNav(active) {
    var nav = document.getElementById('nav');
    var cur = Store.current();
    nav.innerHTML = '<a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">🎓</span><span>Objectif Brevet</span></a>' +
      '<div class="nav-links">' + NAV.map(function (n) {
        return '<a href="' + n.hash + '"' + (n.hash === active ? ' class="active" aria-current="page"' : '') + '><span class="nav-ico" aria-hidden="true">' + n.icon + '</span><span>' + n.label + '</span></a>';
      }).join('') + '</div>' +
      (cur ? '<a class="nav-profile' + (active === '#/profil' ? ' active' : '') + '" href="#/profil" title="Profil et réglages"><span aria-hidden="true">' + esc(cur.avatar) + '</span><span class="nav-profile-name">' + esc(cur.name) + '</span></a>' : '');
  }

  /* ---------- Accueil / création de profil ---------- */
  var AVATARS = ['🎓', '🦊', '🐼', '🦁', '🐙', '🚀', '⚽', '🎸', '🎮', '🌟', '🐯', '🦉'];

  function viewWelcome() {
    document.getElementById('nav').innerHTML = '';
    var metaP = Store.meta().profiles;
    app.innerHTML = '';
    var el = h('<section class="welcome card">' +
      '<div class="welcome-mark" aria-hidden="true">🎓</div>' +
      '<h1>Objectif Brevet</h1>' +
      '<p class="lead">Révise tout le programme de 3<sup>e</sup>, un peu chaque jour, jusqu\'au brevet du ' + fmtDate(OB.exam.start, { day: 'numeric', month: 'long', year: 'numeric' }) + '.</p>' +
      (metaP.length ? '<h2>Qui révise ?</h2><div class="profile-list">' + metaP.map(function (p) {
        return '<button class="profile-pick" data-id="' + p.id + '"><span class="avatar" aria-hidden="true">' + esc(p.avatar) + '</span>' + esc(p.name) + '</button>';
      }).join('') + '</div><h2>Nouveau profil</h2>' : '<h2>Crée ton profil</h2>') +
      '<form id="newp" class="form">' +
      '<label>Ton prénom<input name="name" required maxlength="24" autocomplete="off" placeholder="Prénom"></label>' +
      '<fieldset><legend>Ton avatar</legend><div class="avatars">' + AVATARS.map(function (a, i) {
        return '<label class="avatar-opt"><input type="radio" name="avatar" value="' + a + '"' + (i === 0 ? ' checked' : '') + '><span>' + a + '</span></label>';
      }).join('') + '</div></fieldset>' +
      '<label class="check"><input type="checkbox" name="es" checked> Je fais espagnol (LV2)</label>' +
      '<button class="btn primary" type="submit">Commencer</button>' +
      '</form>' +
      '<p class="muted small">Tes progrès sont enregistrés sur cet appareil, dans ce navigateur. Chacun son profil : plusieurs élèves peuvent utiliser le même ordinateur.</p>' +
      '</section>');
    app.appendChild(el);
    el.querySelectorAll('.profile-pick').forEach(function (b) {
      b.onclick = function () { Store.switchProfile(b.dataset.id); go('#/'); route(); };
    });
    el.querySelector('#newp').onsubmit = function (ev) {
      ev.preventDefault();
      var f = ev.target;
      var name = f.name.value.trim();
      if (!name) return;
      Store.createProfile(name, f.avatar.value, f.es.checked);
      go('#/'); route();
    };
  }

  /* ---------- Tableau de bord ---------- */
  function viewHome() {
    var cur = Store.current(), g = E.globalStats(), plan = E.plan(), q = E.dailyQueue(), streak = E.streak();
    var lg = Store.profile().log[E.today()] || { r: 0, ok: 0, n: 0 };
    var left = plan.daysLeft;
    var next = E.nextChapters(3);
    var todo = q.due.length + q.fresh.length;

    var pick = A.suggestion(), again = A.redo(3);
    var realCard = '<section class="card"><h2>Un vrai exercice du brevet</h2>' + (pick ? '<ul class="chapter-list">' + A.row(pick, true) + '</ul>' : '<p class="muted">Tu as fait toutes les annales. Chapeau.</p>') +
      (again.length ? '<h3>À refaire</h3><ul class="chapter-list">' + again.map(function (a) { return A.row(a, true); }).join('') + '</ul>' : '') +
      '<p class="small"><a href="#/annales">Toutes les annales</a> · <a href="#/approfondir">Approfondir</a> · <a href="#/brevet">Sujet chronométré</a></p></section>';

    var countdown = left > 0
      ? '<div class="count-num">J-' + left + '</div><div class="count-label">avant le brevet · ' + fmtDate(OB.exam.start, { day: 'numeric', month: 'long', year: 'numeric' }) + '</div>'
      : left === 0 ? '<div class="count-num">Jour J</div><div class="count-label">Bonne chance, tu es prêt.</div>'
        : '<div class="count-num">Terminé</div><div class="count-label">Les épreuves de la session ' + OB.exam.session + ' sont passées.</div>';

    var phaseMsg = plan.phase === 'learning'
      ? 'Pour tout voir à temps : environ <strong>' + plural(plan.chaptersPerWeek, 'nouveau chapitre', 'nouveaux chapitres') + ' par semaine</strong> et <strong>' + plan.newPerDay + ' nouvelles questions par jour</strong>. Les trois dernières semaines sont gardées pour les révisions générales.'
      : plan.phase === 'final'
        ? 'Dernière ligne droite : plus de nouveau chapitre, on consolide. Fais tes révisions du jour et un sujet complet par matière.'
        : 'La session est passée. Tu peux continuer à t\'entraîner librement.';

    var sessionCard;
    if (todo > 0) {
      sessionCard = '<h2>Ta séance du jour</h2>' +
        '<p class="big-line"><strong>' + q.due.length + '</strong> à revoir · <strong>' + q.fresh.length + '</strong> ' + (q.fresh.length > 1 ? 'nouvelles' : 'nouvelle') + '</p>' +
        '<p class="muted">Environ ' + Math.max(1, Math.round(todo * 0.4)) + ' min. ' + (lg.r ? 'Déjà ' + plural(lg.r, 'réponse', 'réponses') + ' aujourd\'hui.' : '') + '</p>' +
        '<a class="btn primary big" href="#/session">Lancer la séance</a>';
    } else if (g.started === 0) {
      sessionCard = '<h2>Par où commencer ?</h2><p>Ouvre un premier chapitre, lis la fiche, puis lance ses cartes : elles reviendront toutes seules au bon moment.</p>' +
        (next[0] ? '<a class="btn primary big" href="#/chapitre/' + next[0].id + '">Commencer : ' + esc(next[0].title) + '</a>' : '');
    } else {
      sessionCard = '<h2>Séance du jour terminée</h2><p>' + (lg.r ? 'Bravo, ' + plural(lg.r, 'réponse', 'réponses') + ' aujourd\'hui. ' : '') +
        'Rien d\'autre à revoir pour l\'instant. Profites-en pour découvrir un nouveau chapitre ou faire un exercice d\'annales.</p>' +
        (next[0] ? '<a class="btn primary" href="#/chapitre/' + next[0].id + '">Nouveau chapitre : ' + esc(next[0].title) + '</a>' : '<a class="btn primary" href="#/annales">Faire une annale</a>');
    }

    var subjects = E.enabledSubjects().map(function (s) {
      var st = E.subjectStats(s.id);
      return '<a class="subject-row" href="#/matiere/' + s.id + '">' +
        '<span class="subject-ico" style="--c:' + s.color + '" aria-hidden="true">' + s.icon + '</span>' +
        '<span class="subject-main"><span class="subject-name">' + esc(s.name) + '</span>' + meter(st.mastery, 'Maîtrise en ' + s.short) + '</span>' +
        '<span class="subject-val">' + pct(st.mastery) + ' %<small>' + st.started + '/' + st.chapters + ' chap.</small></span></a>';
    }).join('');

    app.innerHTML = '<header class="page-head"><h1>Bonjour ' + esc(cur.name) + '</h1>' +
      '<p class="muted">' + new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) + '</p></header>' +
      '<div class="grid home-grid">' +
      '<section class="card session-card">' + sessionCard + '</section>' +
      '<section class="card countdown">' + countdown + '<p class="small">' + phaseMsg + '</p></section>' +
      '<section class="card stat-tiles">' +
      '<div class="tile"><div class="tile-num">' + pct(g.mastery) + ' %</div><div class="tile-label">Maîtrise globale</div></div>' +
      '<div class="tile"><div class="tile-num">' + g.started + '<small>/' + g.chapters + '</small></div><div class="tile-label">Chapitres commencés</div></div>' +
      '<div class="tile"><div class="tile-num">' + g.known + '<small>/' + g.total + '</small></div><div class="tile-label">Questions acquises</div></div>' +
      '<div class="tile"><div class="tile-num">' + streak + '</div><div class="tile-label">' + (streak > 1 ? 'Jours d\'affilée' : 'Jour d\'affilée') + '</div></div>' +
      '</section>' +
      '<section class="card"><h2>À découvrir ensuite</h2>' + (next.length ? '<ul class="chapter-list">' + next.map(function (c) {
        var s = OB.subject(c.subject);
        return '<li><a href="#/chapitre/' + c.id + '">' + subjectChip(s) + '<span class="ch-title">' + esc(c.title) + '</span></a></li>';
      }).join('') + '</ul>' : '<p class="muted">Tous les chapitres sont commencés. Place aux révisions et aux annales.</p>') + '</section>' +
      realCard +
      '<section class="card"><h2>Ce que tu peux faire ici</h2><ul class="plain">' +
      '<li>📚 <strong>Apprendre</strong> : une fiche par <a href="#/matieres">chapitre</a>, puis ses cartes.</li>' +
      '<li>🔁 <strong>Retenir</strong> : la <a href="#/session">séance du jour</a>, courte mais quotidienne.</li>' +
      '<li>📝 <strong>S\'entraîner</strong> : de vrais exercices d\'<a href="#/annales">annales</a>, triés par chapitre.</li>' +
      '<li>🚀 <strong>Se dépasser</strong> : énigmes et problèmes ouverts dans <a href="#/approfondir">Approfondir</a>.</li>' +
      '<li>⏱️ <strong>Se tester</strong> : un <a href="#/brevet">brevet blanc</a> en temps réel.</li></ul></section>' +
      '<section class="card span2"><h2>Tes matières</h2><div class="subject-rows">' + subjects + '</div></section>' +
      '<section class="card span2"><h2>Calendrier des épreuves ' + OB.exam.session + '</h2><ul class="exam-days">' + OB.exam.days.map(function (d) {
        return '<li><strong>' + fmtDate(d.date) + '</strong><span>' + esc(d.label) + '</span><small>' + esc(d.detail) + '</small></li>';
      }).join('') + '</ul><p class="muted small">Horaires de métropole. L\'oral se passe dans ton collège, à une date fixée par l\'établissement (souvent en mai ou juin).</p></section>' +
      '</div>';
  }

  /* ---------- Matières ---------- */
  function viewSubjects() {
    var groups = {};
    E.enabledSubjects().forEach(function (s) { (groups[s.group] = groups[s.group] || []).push(s); });
    app.innerHTML = '<header class="page-head"><h1>Matières</h1><p class="muted">Tout le programme du brevet, chapitre par chapitre.</p></header>' +
      Object.keys(groups).map(function (g) {
        return '<h2 class="group-title">' + esc(g) + '</h2><div class="grid subject-grid">' + groups[g].map(function (s) {
          var st = E.subjectStats(s.id);
          return '<a class="card subject-card" href="#/matiere/' + s.id + '" style="--c:' + s.color + '">' +
            '<span class="subject-ico big" aria-hidden="true">' + s.icon + '</span>' +
            '<h3>' + esc(s.name) + '</h3>' +
            '<p class="muted small">' + plural(st.chapters, 'chapitre', 'chapitres') + ' · ' + st.total + ' questions</p>' +
            meter(st.mastery, 'Maîtrise') + '<p class="small"><strong>' + pct(st.mastery) + ' %</strong> de maîtrise' + (st.due ? ' · ' + st.due + ' à revoir' : '') + '</p></a>';
        }).join('') + '</div>';
      }).join('');
  }

  function viewSubject(id) {
    var s = OB.subject(id);
    if (!s) return viewNotFound();
    var chs = OB.chaptersOf(id), themes = [], byTheme = {};
    chs.forEach(function (c) { if (!byTheme[c.theme]) { byTheme[c.theme] = []; themes.push(c.theme); } byTheme[c.theme].push(c); });
    var st = E.subjectStats(id);
    app.innerHTML = '<nav class="crumbs"><a href="#/matieres">Matières</a> › ' + esc(s.name) + '</nav>' +
      '<header class="page-head subject-head" style="--c:' + s.color + '"><span class="subject-ico big" aria-hidden="true">' + s.icon + '</span><div><h1>' + esc(s.name) + '</h1>' +
      '<p class="muted">' + plural(st.chapters, 'chapitre', 'chapitres') + ' · ' + pct(st.mastery) + ' % de maîtrise</p></div></header>' +
      (A.stats().bySubject[id] ? '<div class="actions"><a class="btn" href="#/annales/' + id + '">📝 Annales de ' + esc(s.short) + ' (' + A.stats().bySubject[id].n + ')</a></div>' : '') +
      (chs.length ? themes.map(function (t) {
        return '<section class="card"><h2>' + esc(t) + '</h2><ul class="chapter-list">' + byTheme[t].map(function (c) {
          var cs = E.chapterStats(c);
          var badge = !cs.started ? '<span class="badge">À découvrir</span>' : cs.due ? '<span class="badge warn">' + cs.due + ' à revoir</span>' : cs.mastery >= 0.85 ? '<span class="badge ok">Maîtrisé</span>' : '<span class="badge">En cours</span>';
          return '<li><a href="#/chapitre/' + c.id + '"><span class="ch-title">' + esc(c.title) + (c.weight === 3 ? ' <span class="star" title="Tombe très souvent au brevet">★</span>' : '') + '</span>' +
            '<span class="ch-meta">' + meter(cs.mastery, 'Maîtrise') + '<span class="ch-pct">' + pct(cs.mastery) + ' %</span>' + badge + '</span></a></li>';
        }).join('') + '</ul></section>';
      }).join('') : '<p class="card muted">Aucun chapitre pour le moment.</p>') +
      '<p class="muted small">★ : chapitre qui tombe très souvent au brevet.</p>';
  }

  /* ---------- Chapitre ---------- */
  function viewChapter(id, tab) {
    var ch = OB.byId[id];
    if (!ch) return viewNotFound();
    var s = OB.subject(ch.subject), cs = E.chapterStats(ch);
    tab = tab || 'cours';
    var real = A.ofChapter(id);
    var tabs = [['cours', 'Cours'], ['cartes', 'Cartes (' + ch.cards.length + ')'], ['qcm', 'QCM (' + ch.qcm.length + ')'], ['exercices', 'Exercices (' + ch.exercises.length + ')']];
    if (real.length) tabs.push(['annales', 'Annales (' + real.length + ')']);
    var head = '<nav class="crumbs"><a href="#/matieres">Matières</a> › <a href="#/matiere/' + s.id + '">' + esc(s.name) + '</a> › ' + esc(ch.theme) + '</nav>' +
      '<header class="page-head chapter-head"><div>' + subjectChip(s) + '<h1>' + esc(ch.title) + '</h1></div>' +
      '<div class="chapter-progress">' + meter(cs.mastery, 'Maîtrise du chapitre') + '<span>' + pct(cs.mastery) + ' % · ' + cs.known + '/' + cs.total + ' acquises</span></div></header>' +
      '<div class="tabs" role="tablist">' + tabs.map(function (t) {
        return '<a role="tab" href="#/chapitre/' + id + '/' + t[0] + '"' + (t[0] === tab ? ' class="active" aria-selected="true"' : '') + '>' + t[1] + '</a>';
      }).join('') + '</div>';

    var body = '';
    if (tab === 'cours') {
      body = '<article class="card prose">' + md(ch.summary) + '</article>' +
        '<div class="actions">' +
        (cs.read ? '<span class="badge ok">Fiche lue</span>' : '<button class="btn primary" id="read">J\'ai lu la fiche : ajouter ce chapitre à mes révisions</button>') +
        '<a class="btn" href="#/chapitre/' + id + '/cartes">Voir les cartes</a><a class="btn" href="#/chapitre/' + id + '/qcm">Faire le QCM</a>' + (real.length ? '<a class="btn" href="#/chapitre/' + id + '/annales">Vrais exercices du brevet</a>' : '') + '</div>';
    } else if (tab === 'cartes') {
      body = '<div class="actions"><a class="btn primary" href="#/session/' + id + '/card">S\'entraîner sur ces cartes</a>' +
        '<span class="muted small">Clique sur une carte pour voir la réponse.</span></div>' +
        '<div class="grid cards-grid">' + ch.cards.map(function (c, i) {
          var st = Store.profile().items[id + ':c' + i], sg = E.stage(st);
          return '<button class="flash" aria-expanded="false"><span class="flash-state ' + sg + '" title="' + (sg === 'known' ? 'Acquise' : sg === 'learning' ? 'En cours d\'apprentissage' : 'Pas encore vue') + '"></span>' +
            '<span class="flash-q">' + mdi(c.q) + '</span><span class="flash-a" hidden>' + md(c.a) + '</span></button>';
        }).join('') + '</div>';
    } else if (tab === 'qcm') {
      body = '<section class="card"><h2>QCM du chapitre</h2><p>' + ch.qcm.length + ' questions corrigées et expliquées. Tes réponses alimentent tes révisions : une question ratée reviendra vite, une question réussie plus tard.</p>' +
        '<div class="actions"><a class="btn primary" href="#/session/' + id + '/qcm">Lancer le QCM</a></div></section>';
    } else if (tab === 'exercices') {
      body = '<p class="notice">Exercices d\'entraînement rédigés avec une IA pour coller au cours.' + (real.length ? ' Pour de vrais sujets d\'examen, va dans <a href="#/chapitre/' + id + '/annales">Annales (' + real.length + ')</a>.' : '') + '</p>' + ch.exercises.map(function (e, i) {
        var eid = id + ':e' + i, st = E.exoState(eid);
        return '<section class="card exo" data-eid="' + eid + '">' +
          '<header class="exo-head"><h2>' + esc(e.title) + '</h2><div class="exo-tags">' +
          '<span class="badge lvl' + e.level + '">' + levelLabel(e.level) + '</span>' +
          (e.brevet ? '<span class="badge brevet">Type brevet' + (e.points ? ' · ' + e.points + ' pts' : '') + '</span>' : '') +
          '<span class="exo-status">' + exoStatus(st) + '</span></div></header>' +
          '<div class="prose">' + md(e.statement) + '</div>' +
          (e.hints && e.hints.length ? '<details class="hint"><summary>Un indice ?</summary><div class="prose">' + e.hints.map(function (x) { return '<p>' + mdi(x) + '</p>'; }).join('') + '</div></details>' : '') +
          '<details class="solution"><summary>Voir le corrigé</summary><div class="prose">' + md(e.solution) + '</div>' +
          '<div class="selfgrade"><span>Alors, cet exercice ?</span>' +
          '<button class="btn small" data-g="0">Raté</button><button class="btn small" data-g="1">En partie</button><button class="btn small" data-g="2">Réussi</button></div></details>' +
          '</section>';
      }).join('') + '<p class="muted small">Cherche vraiment sur un brouillon avant d\'ouvrir le corrigé : c\'est là que tu progresses.</p>';
    }
    else if (tab === 'annales') body = '<section class="card" id="bank"></section>';
    app.innerHTML = head + body;
    if (tab === 'annales') A.chapterTab(id, document.getElementById('bank'));

    var readBtn = document.getElementById('read');
    if (readBtn) readBtn.onclick = function () { E.markRead(id); toast('Chapitre ajouté à tes révisions'); viewChapter(id, tab); };
    app.querySelectorAll('.flash').forEach(function (b) {
      b.onclick = function () { var a = b.querySelector('.flash-a'); a.hidden = !a.hidden; b.setAttribute('aria-expanded', String(!a.hidden)); };
    });
    app.querySelectorAll('.exo').forEach(function (sec) {
      sec.querySelectorAll('.selfgrade button').forEach(function (b) {
        b.onclick = function () {
          E.gradeExo(sec.dataset.eid, +b.dataset.g);
          sec.querySelector('.exo-status').innerHTML = exoStatus(E.exoState(sec.dataset.eid));
          toast(+b.dataset.g === 2 ? 'Bien joué !' : 'Noté. Refais-le dans quelques jours.');
        };
      });
    });
  }
  function exoStatus(st) {
    if (!st) return '';
    return st.s === 2 ? '<span class="badge ok">Réussi</span>' : st.s === 1 ? '<span class="badge warn">À reprendre</span>' : '<span class="badge bad">À refaire</span>';
  }

  /* ---------- Séance de révision ---------- */
  function viewSession(chId, type) {
    var ch = chId ? OB.byId[chId] : null, queue, title, back;
    if (chId && !ch) return viewNotFound();
    if (ch) {
      E.startChapter(ch.id);
      queue = E.chapterQueue(ch, type);
      if (type === 'qcm') E.shuffle(queue);
      title = (type === 'qcm' ? 'QCM' : 'Cartes') + ' · ' + ch.title;
      back = '#/chapitre/' + ch.id + '/' + (type === 'qcm' ? 'qcm' : 'cartes');
    } else {
      queue = E.dailyQueue().queue;
      title = 'Séance du jour';
      back = '#/';
    }
    runSession(queue, { title: title, back: back, daily: !ch });
  }

  /* Déroule une file de cartes et de QCM. opts : title, back, daily, exam {seconds, label, onDone} */
  function runSession(queue, opts) {
    var total = queue.length, done = 0, right = 0, wrongIds = {}, startedAt = Date.now(), finished = false;
    var exam = opts.exam, timer = null, answers = [];
    queue = queue.slice();

    if (!total) {
      app.innerHTML = '<section class="card center"><h1>' + esc(opts.title) + '</h1><p>' +
        (opts.daily ? 'Rien à réviser pour le moment. Commence un nouveau chapitre pour alimenter tes séances.' : 'Aucune question ici.') +
        '</p><a class="btn primary" href="' + (opts.daily ? '#/matieres' : opts.back) + '">' + (opts.daily ? 'Choisir un chapitre' : 'Retour') + '</a></section>';
      return;
    }

    app.innerHTML = '<div class="session"><header class="session-head"><a class="btn small ghost" href="' + opts.back + '">Quitter</a>' +
      '<div class="session-title">' + esc(opts.title) + '</div><div class="session-count" id="scount"></div>' +
      (exam ? '<div class="session-timer" id="stimer" aria-live="off"></div>' : '') + '</header>' +
      '<div class="meter thin"><div class="meter-fill" id="sbar" style="width:0%"></div></div><div id="stage"></div></div>';
    var stageEl = document.getElementById('stage');

    if (exam) {
      var end = Date.now() + exam.seconds * 1000;
      var tick = function () {
        var left = Math.max(0, Math.round((end - Date.now()) / 1000));
        var el = document.getElementById('stimer');
        if (el) { el.textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); el.classList.toggle('low', left < 60); }
        if (left <= 0) finish(true);
      };
      timer = setInterval(tick, 500); tick();
    }

    function onKey(ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      var k = ev.key;
      var btn = null;
      if (k === ' ' || k === 'Enter') btn = stageEl.querySelector('[data-key="space"]');
      else if (/^[1-4]$/.test(k)) btn = stageEl.querySelector('[data-key="' + k + '"]');
      if (btn && !btn.disabled) { ev.preventDefault(); btn.click(); }
    }
    document.addEventListener('keydown', onKey);
    cleanup = function () { document.removeEventListener('keydown', onKey); if (timer) clearInterval(timer); };

    function progress() {
      document.getElementById('scount').textContent = Math.min(done + 1, total) + ' / ' + total;
      document.getElementById('sbar').style.width = pct(done / total) + '%';
    }

    function requeue(item) { queue.splice(Math.min(queue.length, 4), 0, item); total++; }

    function show() {
      if (finished) return;
      if (!queue.length) return finish(false);
      progress();
      var it = queue.shift();
      var s = OB.subject(it.ch.subject);
      var st = Store.profile().items[it.id];
      var headHtml = '<div class="q-meta">' + subjectChip(s) + '<a class="q-chapter" href="#/chapitre/' + it.ch.id + '">' + esc(it.ch.title) + '</a>' + (!st ? '<span class="badge new">Nouveau</span>' : '') + '</div>';

      if (it.type === 'card') {
        stageEl.innerHTML = '<section class="card qcard">' + headHtml +
          '<div class="q-text prose">' + md(it.data.q) + '</div>' +
          '<div class="q-answer prose" id="ans" hidden>' + md(it.data.a) + '</div>' +
          '<div class="q-actions" id="act"><button class="btn primary big" data-key="space" id="reveal">Afficher la réponse</button></div>' +
          '<p class="muted small kbd-hint">Clavier : Espace pour retourner, 1 à 4 pour noter.</p></section>';
        document.getElementById('reveal').onclick = function () {
          document.getElementById('ans').hidden = false;
          var labels = [['again', 'À revoir', 0], ['hard', 'Difficile', 1], ['good', 'Correct', 2], ['easy', 'Facile', 3]];
          document.getElementById('act').innerHTML = '<div class="grade-row">' + labels.map(function (l, i) {
            return '<button class="btn grade ' + l[0] + '" data-key="' + (i + 1) + '" data-g="' + l[2] + '">' + l[1] + '<small>' + E.previewInterval(st, l[2]) + '</small></button>';
          }).join('') + '</div>';
          document.querySelectorAll('#act .grade').forEach(function (b) {
            b.onclick = function () {
              var g = +b.dataset.g;
              E.answer(it.id, g);
              if (g === 0) { wrongIds[it.id] = 1; requeue(it); } else if (!wrongIds[it.id]) right++;
              done++; show();
            };
          });
        };
      } else {
        var order = E.shuffle(it.data.choices.map(function (_, i) { return i; }));
        stageEl.innerHTML = '<section class="card qcard">' + headHtml +
          '<div class="q-text prose">' + md(it.data.q) + '</div>' +
          '<div class="choices">' + order.map(function (ci, n) {
            return '<button class="choice" data-i="' + ci + '" data-key="' + (n + 1) + '"><span class="choice-n">' + (n + 1) + '</span><span>' + mdi(it.data.choices[ci]) + '</span></button>';
          }).join('') + '</div><div id="fb"></div></section>';
        stageEl.querySelectorAll('.choice').forEach(function (b) {
          b.onclick = function () {
            var picked = +b.dataset.i, ok = picked === it.data.answer;
            stageEl.querySelectorAll('.choice').forEach(function (c) {
              c.disabled = true; c.removeAttribute('data-key');
              if (+c.dataset.i === it.data.answer) c.classList.add('right');
              else if (c === b) c.classList.add('wrong');
            });
            E.answer(it.id, ok ? 2 : 0);
            answers.push({ it: it, ok: ok });
            if (ok) { if (!wrongIds[it.id]) right++; } else { wrongIds[it.id] = 1; if (!exam) requeue(it); }
            done++;
            document.getElementById('fb').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><strong>' + (ok ? '✓ Bonne réponse' : '✗ Pas tout à fait') + '</strong>' +
              '<div class="prose">' + md(it.data.explain) + '</div></div>' +
              '<div class="q-actions"><button class="btn primary big" data-key="space" id="next">' + (queue.length ? 'Question suivante' : 'Terminer') + '</button></div>';
            document.getElementById('next').onclick = show;
            document.getElementById('next').focus();
          };
        });
      }
      window.scrollTo(0, 0);
    }

    function finish(timeUp) {
      if (finished) return;
      finished = true;
      if (cleanup) { cleanup(); cleanup = null; }
      var mins = Math.max(1, Math.round((Date.now() - startedAt) / 60000));
      var firstTry = exam ? answers.filter(function (a) { return a.ok; }).length : right;
      var base = exam ? exam.total : Object.keys(wrongIds).length + right;
      var html;
      if (exam) {
        var mark = Math.round((firstTry / exam.total) * 200) / 10;
        Store.profile().blancs.push({ d: E.today(), label: exam.label, right: firstTry, total: exam.total, mark: mark });
        Store.save();
        var wrong = answers.filter(function (a) { return !a.ok; });
        html = '<h1>' + (timeUp ? 'Temps écoulé' : 'Épreuve terminée') + '</h1>' +
          '<p class="result-mark">' + String(mark).replace('.', ',') + '<small> / 20</small></p>' +
          '<p>' + firstTry + ' bonnes réponses sur ' + exam.total + (answers.length < exam.total ? ' (' + (exam.total - answers.length) + ' sans réponse)' : '') + ' · ' + E.mention(mark) + '</p>' +
          (wrong.length ? '<h2>À retravailler</h2><ul class="chapter-list">' + uniqueChapters(wrong).map(function (c) {
            return '<li><a href="#/chapitre/' + c.id + '">' + subjectChip(OB.subject(c.subject)) + '<span class="ch-title">' + esc(c.title) + '</span></a></li>';
          }).join('') + '</ul>' : '<p>Sans faute. Passe aux exercices « Objectif mention ».</p>');
      } else {
        html = '<h1>Séance terminée</h1>' +
          '<p class="result-mark">' + (base ? pct(right / base) : 100) + '<small> % du premier coup</small></p>' +
          '<p>' + plural(done, 'réponse', 'réponses') + ' en ' + mins + ' min.' + (Object.keys(wrongIds).length ? ' Les questions ratées reviendront demain.' : '') + '</p>';
      }
      app.innerHTML = '<section class="card center result">' + html + '<div class="actions center"><a class="btn primary" href="' + (exam ? '#/brevet' : opts.back) + '">Continuer</a><a class="btn" href="#/suivi">Voir mon suivi</a></div></section>';
      window.scrollTo(0, 0);
    }
    function uniqueChapters(list) {
      var seen = {}, out = [];
      list.forEach(function (a) { if (!seen[a.it.ch.id]) { seen[a.it.ch.id] = 1; out.push(a.it.ch); } });
      return out.slice(0, 8);
    }

    show();
  }

  /* ---------- Type brevet : exercices d'annales, brevets blancs, simulateur ---------- */
  var BLANCS = [
    { id: 'auto', label: 'Maths : automatismes', desc: 'Comme la partie 1 de l\'épreuve : 20 minutes, sans calculatrice.', n: 12, minutes: 20, pick: function () { return pickQcm(['maths'], 12, 'maths-automatismes'); } },
    { id: 'maths', label: 'Mathématiques', desc: '20 questions sur tout le programme.', n: 20, minutes: 25, pick: function () { return pickQcm(['maths'], 20); } },
    { id: 'francais', label: 'Français', desc: 'Grammaire, conjugaison, orthographe, lexique et analyse littéraire.', n: 20, minutes: 20, pick: function () { return pickQcm(['francais'], 20); } },
    { id: 'hg', label: 'Histoire-géographie et EMC', desc: 'Repères, notions et vocabulaire des trois disciplines.', n: 24, minutes: 20, pick: function () { return pickQcm(['histoire'], 10).concat(pickQcm(['geographie'], 9), pickQcm(['emc'], 5)); } },
    { id: 'sciences', label: 'Sciences', desc: 'Deux disciplines tirées au sort parmi physique-chimie, SVT et technologie, comme le jour J.', n: 20, minutes: 20, pick: function () {
      var two = E.shuffle(['physique', 'svt', 'techno']).slice(0, 2);
      return pickQcm([two[0]], 10).concat(pickQcm([two[1]], 10));
    } },
    { id: 'tout', label: 'Toutes les matières', desc: '40 questions sur toutes les matières écrites.', n: 40, minutes: 40, pick: function () {
      return pickQcm(['maths'], 10).concat(pickQcm(['francais'], 10), pickQcm(['histoire', 'geographie', 'emc'], 10), pickQcm(['physique', 'svt', 'techno'], 10));
    } }
  ];
  var LIENS = [
    ['https://histographie.net/2026/11/14/brevet-blanc-2027-histoire-geographie-emc-sujet-et-corrige/', 'Histoire-géographie et EMC : brevet blanc 2027 n° 1', 'histographie.net, sujet et corrigé au format 2027.'],
    ['https://histographie.net/2026/12/06/brevet-blanc-n2-dnb-2027-sentrainer-se-corriger-et-progresser/', 'Histoire-géographie et EMC : brevet blanc 2027 n° 2', 'histographie.net, sujet et corrigé au format 2027.'],
    ['https://des-douits-falaise.college.ac-normandie.fr/IMG/pdf/bb_mai_2015_sujet.pdf', 'Mathématiques : brevet blanc de mai 2015', 'Collège des Douits, Falaise (PDF).'],
    ['https://des-douits-falaise.college.ac-normandie.fr/IMG/pdf/bb_mars_2014_sujet.pdf', 'Mathématiques : brevet blanc de mars 2014', 'Collège des Douits, Falaise (PDF).'],
    ['https://zola-cherbourg-en-cotentin.college.ac-normandie.fr/IMG/pdf/sujet_dnb_blanc_technologie_2017.pdf', 'Technologie : brevet blanc 2017', 'Collège Zola, Cherbourg-en-Cotentin (PDF).'],
    ['https://eduscol.education.gouv.fr/5202/preparer-le-diplome-national-du-brevet-dnb-avec-les-sujets-des-annales', 'Éduscol : annales et sujets de référence', 'Le site du ministère.'],
    ['https://www.education.gouv.fr/le-diplome-national-du-brevet-10613', 'Ministère : règles du brevet', 'Coefficients, calendrier, organisation.']
  ];
  function pickQcm(subjects, n, preferChapter) {
    var pool = [], pref = [];
    OB.chapters.forEach(function (ch) {
      if (subjects.indexOf(ch.subject) === -1) return;
      E.itemsOf(ch).forEach(function (it) { if (it.type === 'qcm') (ch.id === preferChapter ? pref : pool).push(it); });
    });
    E.shuffle(pool); E.shuffle(pref);
    return pref.concat(pool).slice(0, n);
  }

  function viewBrevet() {
    var blancs = Store.profile().blancs.slice(-5).reverse();

    app.innerHTML = '<header class="page-head"><h1>Brevet blanc</h1><p class="muted">De vrais sujets en temps réel, des tests rapides, et ta mention estimée.</p></header>' +
      A.examsCard() +
      '<section class="card"><h2>Tests rapides en QCM</h2><p class="muted">Pour réviser vite toute une matière. Questions des chapitres (rédigées avec une IA), notées sur 20.</p><div class="grid blanc-grid">' + BLANCS.map(function (b) {
        return '<button class="blanc" data-id="' + b.id + '"><strong>' + esc(b.label) + '</strong><span>' + esc(b.desc) + '</span><small>' + b.n + ' questions · ' + b.minutes + ' min</small></button>';
      }).join('') + '</div>' +
      (blancs.length ? '<h3>Tes derniers résultats</h3><ul class="plain">' + blancs.map(function (b) {
        return '<li>' + E.dayToDate(b.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ' · ' + esc(b.label) + ' : <strong>' + String(b.mark).replace('.', ',') + ' / 20</strong></li>';
      }).join('') + '</ul>' : '') + '</section>' +

      '<section class="card"><h2>Brevets blancs de professeurs</h2><p>Sujets inédits proposés par des collèges et des professeurs. Ils restent sur leurs sites : ouvre-les et fais-les sur feuille.</p><ul class="links">' +
      LIENS.map(function (l) { return '<li><a href="' + l[0] + '" target="_blank" rel="noopener">' + esc(l[1]) + '</a><small>' + esc(l[2]) + '</small></li>'; }).join('') + '</ul></section>' +

      '<section class="card" id="simu"><h2>Simulateur de mention</h2><p class="muted">Depuis 2026 : contrôle continu de 3<sup>e</sup> pour 40 %, épreuves finales pour 60 %. Entre tes notes (réelles ou visées) sur 20.</p>' +
      '<form class="simu-form" id="simuf"><label><span>Contrôle continu <small>moyenne annuelle de 3<sup>e</sup></small></span><input type="number" min="0" max="20" step="0.1" name="cc" inputmode="decimal"></label>' +
      OB.exam.papers.map(function (p) {
        return '<label><span>' + esc(p.label) + ' <small>coef. ' + String(p.coef).replace('.', ',') + '</small></span><input type="number" min="0" max="20" step="0.1" name="' + p.id + '" inputmode="decimal"></label>';
      }).join('') + '</form><div id="simu-out" class="simu-out" aria-live="polite"></div></section>';

    A.bindExams(app);
    app.querySelectorAll('.blanc').forEach(function (b) {
      b.onclick = function () {
        var def = BLANCS.filter(function (x) { return x.id === b.dataset.id; })[0];
        var queue = def.pick();
        if (queue.length < 5) return toast('Pas encore assez de questions pour cette épreuve.');
        runSession(queue, { title: def.label, back: '#/brevet', exam: { seconds: Math.round(def.minutes * 60 * queue.length / def.n), total: queue.length, label: def.label } });
      };
    });

    var form = document.getElementById('simuf'), notes = Store.profile().notes || {};
    Object.keys(notes).forEach(function (k) { if (form[k] && notes[k] !== null && notes[k] !== undefined) form[k].value = notes[k]; });
    function simu() {
      var marks = {}, saved = {};
      OB.exam.papers.forEach(function (p) { var v = parseFloat(form[p.id].value); marks[p.id] = v; saved[p.id] = isNaN(v) ? null : v; });
      var cc = parseFloat(form.cc.value); saved.cc = isNaN(cc) ? null : cc;
      Store.profile().notes = saved; Store.save();
      var r = E.finalMark(cc, marks), out = document.getElementById('simu-out');
      if (!r) { out.innerHTML = '<p class="muted">Renseigne ta moyenne de contrôle continu et au moins une note d\'épreuve.</p>'; return; }
      var f = function (x) { return (Math.round(x * 100) / 100).toFixed(2).replace('.', ','); };
      var need = (16 - OB.exam.weightContinuous * cc) / OB.exam.weightExam;
      out.innerHTML = '<div class="tile"><div class="tile-num">' + f(r.total) + '<small> / 20</small></div><div class="tile-label">' + esc(E.mention(r.total)) + '</div></div>' +
        '<p>Moyenne aux épreuves : <strong>' + f(r.exam) + '</strong>. ' +
        (need > 20 ? 'Avec ce contrôle continu, la mention très bien n\'est plus atteignable par les seules épreuves : chaque point gagné en classe d\'ici juin compte.'
          : need <= 0 ? 'Ton contrôle continu assure déjà la mention très bien.'
            : 'Pour la mention très bien, il te faut au moins <strong>' + f(need) + '</strong> de moyenne aux épreuves finales.') + '</p>';
    }
    form.oninput = simu; simu();
  }

  /* ---------- Suivi ---------- */
  function viewStats() {
    var p = Store.profile(), g = E.globalStats(), plan = E.plan(), t = E.today();
    var days = [], max = 1, totR = 0, totOk = 0;
    for (var d = t - 29; d <= t; d++) { var lg = p.log[d] || { r: 0, ok: 0 }; days.push({ d: d, r: lg.r, ok: lg.ok, x: lg.x || 0 }); if (lg.r > max) max = lg.r; totR += lg.r; totOk += lg.ok; }
    var active = days.filter(function (x) { return x.r > 0 || x.x > 0; }).length;

    var bars = days.map(function (x) {
      var date = E.dayToDate(x.d).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
      var tip = date + ' : ' + plural(x.r, 'réponse', 'réponses') + (x.r ? ', ' + pct(x.ok / x.r) + ' % justes' : '') + (x.x ? ', ' + plural(x.x, 'exercice', 'exercices') : '');
      return '<div class="bar-col" tabindex="0" data-tip="' + esc(tip) + '" aria-label="' + esc(tip) + '"><div class="bar" style="height:' + (x.r ? Math.max(4, Math.round(x.r / max * 100)) : 0) + '%"></div></div>';
    }).join('');

    var weak = [];
    E.enabledChapters().forEach(function (c) { var cs = E.chapterStats(c); if (cs.started) weak.push({ c: c, cs: cs }); });
    weak.sort(function (a, b) { return a.cs.mastery - b.cs.mastery; });

    var rows = E.enabledSubjects().map(function (s) {
      var st = E.subjectStats(s.id);
      return '<tr><th scope="row"><span aria-hidden="true">' + s.icon + '</span> ' + esc(s.short) + '</th><td class="meter-cell">' + meter(st.mastery, 'Maîtrise en ' + s.short) + '</td>' +
        '<td class="num">' + pct(st.mastery) + ' %</td><td class="num">' + st.started + '/' + st.chapters + '</td><td class="num">' + st.known + '/' + st.total + '</td></tr>';
    }).join('');

    var an = A.stats(), deepRows = E.enabledSubjects().filter(function (s) { return an.bySubject[s.id]; }).map(function (s) {
      var x = an.bySubject[s.id];
      return '<tr><th scope="row"><span aria-hidden="true">' + s.icon + '</span> <a href="#/annales/' + s.id + '">' + esc(s.short) + '</a></th><td class="meter-cell">' + meter(x.ok / x.n, 'Annales réussies en ' + s.short) + '</td><td class="num">' + x.ok + '</td><td class="num">' + (x.tried - x.ok) + '</td><td class="num">' + x.n + '</td></tr>';
    }).join('');
    var marks = p.blancs.slice(-6).reverse();

    var readiness = g.mastery >= 0.8 ? 'Niveau mention très bien en vue : continue les exercices « Objectif mention » et les sujets complets.'
      : g.mastery >= 0.6 ? 'Bonne base. Pour viser la mention très bien, monte chaque matière au-dessus de 80 %.'
        : g.started < g.chapters ? 'Tu construis tes bases : avance d\'abord dans les chapitres, la maîtrise suivra.'
          : 'Tous les chapitres sont ouverts : la régularité des révisions fera monter la maîtrise.';

    app.innerHTML = '<header class="page-head"><h1>Suivi</h1><p class="muted">Où tu en es, et ce qu\'il reste à faire avant le ' + fmtDate(OB.exam.start, { day: 'numeric', month: 'long' }) + '.</p></header>' +
      '<div class="grid home-grid">' +
      '<section class="card stat-tiles span2">' +
      '<div class="tile"><div class="tile-num">' + pct(g.mastery) + ' %</div><div class="tile-label">Maîtrise globale</div></div>' +
      '<div class="tile"><div class="tile-num">' + g.known + '<small>/' + g.total + '</small></div><div class="tile-label">Questions acquises</div></div>' +
      '<div class="tile"><div class="tile-num">' + (totR ? pct(totOk / totR) + ' %' : '—') + '</div><div class="tile-label">Réponses justes (30 j)</div></div>' +
      '<div class="tile"><div class="tile-num">' + active + '<small>/30</small></div><div class="tile-label">Jours travaillés</div></div>' +
      '</section>' +
      '<section class="card span2"><p>' + readiness + '</p><p class="muted small">La maîtrise mesure ta mémoire des cartes et des QCM. C\'est un indicateur de préparation, pas une prédiction de note : pour estimer ta mention, utilise le <a href="#/brevet">simulateur</a> avec tes vraies notes.</p></section>' +
      '<section class="card span2"><h2>Activité des 30 derniers jours</h2><div class="chart"><div class="chart-y">' + max + '</div><div class="bars">' + bars + '</div></div>' +
      '<div class="chart-x"><span>il y a 30 j</span><span>aujourd\'hui</span></div><div class="tip" id="tip" hidden></div><p class="muted small">Nombre de réponses par jour.</p></section>' +
      '<section class="card span2"><h2>Par matière</h2><div class="table-wrap"><table class="stats-table"><thead><tr><th>Matière</th><th>Maîtrise</th><th class="num">%</th><th class="num">Chapitres</th><th class="num">Acquises</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>' +
      '<section class="card span2"><h2>Annales et défis</h2><p>' + an.total.ok + ' exercices réussis, ' + (an.total.tried - an.total.ok) + ' à refaire.</p><div class="table-wrap"><table class="stats-table"><thead><tr><th>Matière</th><th>Avancement</th><th class="num">Réussis</th><th class="num">À refaire</th><th class="num">Total</th></tr></thead><tbody>' + deepRows + '</tbody></table></div></section>' +
      '<section class="card span2"><h2>Brevets blancs</h2>' + (marks.length ? '<ul class="plain">' + marks.map(function (b) { return '<li>' + E.dayToDate(b.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ' · ' + esc(b.label) + ' : <strong>' + String(b.mark).replace('.', ',') + ' / 20</strong></li>'; }).join('') + '</ul>' : '<p class="muted">Pas encore de sujet terminé. <a href="#/brevet">Faire un brevet blanc</a></p>') + '</section>' +
      '<section class="card"><h2>Rythme conseillé</h2><ul class="plain">' +
      '<li><strong>' + plan.newPerDay + '</strong> nouvelles questions par jour</li>' +
      '<li><strong>' + plan.chaptersPerWeek + '</strong> ' + (plan.chaptersPerWeek > 1 ? 'nouveaux chapitres' : 'nouveau chapitre') + ' par semaine</li>' +
      '<li><strong>' + plan.remainingChapters + '</strong> chapitres encore à découvrir</li>' +
      '<li><strong>' + g.due + '</strong> questions à revoir aujourd\'hui</li></ul></section>' +
      '<section class="card"><h2>Chapitres les plus fragiles</h2>' + (weak.length ? '<ul class="chapter-list">' + weak.slice(0, 6).map(function (w) {
        return '<li><a href="#/chapitre/' + w.c.id + '">' + subjectChip(OB.subject(w.c.subject)) + '<span class="ch-title">' + esc(w.c.title) + '</span><span class="ch-pct">' + pct(w.cs.mastery) + ' %</span></a></li>';
      }).join('') + '</ul>' : '<p class="muted">Commence un chapitre pour voir apparaître ton suivi.</p>') + '</section>' +
      '</div>';

    var tip = document.getElementById('tip');
    app.querySelectorAll('.bar-col').forEach(function (b) {
      var showTip = function () { tip.textContent = b.dataset.tip; tip.hidden = false; };
      b.onmouseenter = showTip; b.onfocus = showTip;
      b.onmouseleave = b.onblur = function () { tip.hidden = true; };
    });
  }

  /* ---------- Profil ---------- */
  function viewProfile() {
    var cur = Store.current(), p = Store.profile(), meta = Store.meta(), plan = E.plan();
    app.innerHTML = '<header class="page-head"><h1>Profil et réglages</h1></header>' +
      '<section class="card"><h2>Profils</h2><div class="profile-list">' + meta.profiles.map(function (x) {
        return '<button class="profile-pick' + (x.id === cur.id ? ' active' : '') + '" data-id="' + x.id + '"><span class="avatar" aria-hidden="true">' + esc(x.avatar) + '</span>' + esc(x.name) + '</button>';
      }).join('') + '<button class="profile-pick add" id="addp"><span class="avatar" aria-hidden="true">＋</span>Ajouter</button></div></section>' +

      '<section class="card"><h2>Mes réglages</h2><form class="form" id="setf">' +
      '<label>Prénom<input name="name" maxlength="24" value="' + esc(cur.name) + '"></label>' +
      '<label class="check"><input type="checkbox" name="es"' + (p.settings.espagnol !== false ? ' checked' : '') + '> Je fais espagnol (LV2)</label>' +
      '<label>Nouvelles questions par jour<select name="npd"><option value="0">Automatique (' + plan.autoNewPerDay + ' en ce moment, calculé d\'après la date du brevet)</option>' +
      [10, 15, 20, 30, 40, 60].map(function (n) { return '<option value="' + n + '"' + (p.settings.newPerDay === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
      '<label>Apparence<select name="theme">' + [['auto', 'Comme l\'appareil'], ['light', 'Claire'], ['dark', 'Sombre']].map(function (o) {
        return '<option value="' + o[0] + '"' + (meta.theme === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></label></form></section>' +

      '<section class="card"><h2>Sauvegarde</h2><p class="muted">Tes progrès restent sur cet appareil. Exporte-les pour les garder en lieu sûr ou les transférer sur un autre appareil.</p>' +
      '<div class="actions"><button class="btn" id="exp">Exporter mes progrès</button><label class="btn">Importer un fichier<input type="file" id="imp" accept="application/json,.json" hidden></label></div></section>' +

      '<section class="card"><h2>Zone sensible</h2><div class="actions"><button class="btn danger" id="reset">Remettre mes progrès à zéro</button><button class="btn danger" id="del">Supprimer ce profil</button></div></section>';

    app.querySelectorAll('.profile-pick[data-id]').forEach(function (b) {
      b.onclick = function () { Store.switchProfile(b.dataset.id); toast('Profil changé'); go('#/'); };
    });
    document.getElementById('addp').onclick = function () { viewWelcome(); };
    var f = document.getElementById('setf');
    f.onchange = function () {
      var name = f.name.value.trim() || cur.name;
      Store.renameProfile(cur.id, name);
      p.settings.espagnol = f.es.checked;
      p.settings.newPerDay = +f.npd.value;
      Store.save(); Store.setTheme(f.theme.value); applyTheme();
      renderNav('#/profil'); toast('Réglages enregistrés');
    };
    document.getElementById('exp').onclick = function () {
      var blob = new Blob([Store.exportData()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'objectif-brevet-' + cur.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
    };
    document.getElementById('imp').onchange = function (ev) {
      var file = ev.target.files[0]; if (!file) return;
      var r = new FileReader();
      r.onload = function () {
        try { Store.importData(r.result); toast('Progrès importés dans un nouveau profil'); go('#/'); route(); }
        catch (e) { toast('Import impossible : ' + e.message); }
      };
      r.readAsText(file);
    };
    document.getElementById('reset').onclick = function () {
      if (confirm('Remettre à zéro tous les progrès de ' + cur.name + ' ? Cette action est définitive.')) { Store.resetProfile(); toast('Progrès remis à zéro'); viewProfile(); }
    };
    document.getElementById('del').onclick = function () {
      if (confirm('Supprimer le profil de ' + cur.name + ' et tous ses progrès ? Cette action est définitive.')) { Store.deleteProfile(cur.id); go('#/'); route(); }
    };
  }

  function viewNotFound() {
    app.innerHTML = '<section class="card center"><h1>Page introuvable</h1><a class="btn primary" href="#/">Retour à l\'accueil</a></section>';
  }

  /* ---------- Routeur ---------- */
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    applyTheme();
    if (!Store.current()) return viewWelcome();
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
    var top = parts[0] || '';
    var active = { '': '#/', matieres: '#/matieres', matiere: '#/matieres', chapitre: '#/matieres', session: '#/session', annales: '#/annales', annale: '#/annales', approfondir: '#/approfondir', blanc: '#/brevet', brevet: '#/brevet', suivi: '#/suivi', profil: '#/profil' }[top] || '#/';
    if (top === 'annale' && /^[jp]-/.test(parts[1] || '')) active = '#/approfondir';
    if (top === 'session' && parts[1]) active = '#/matieres';
    renderNav(active);
    if (top === '') viewHome();
    else if (top === 'matieres') viewSubjects();
    else if (top === 'matiere') viewSubject(parts[1]);
    else if (top === 'chapitre') viewChapter(parts[1], parts[2]);
    else if (top === 'session') viewSession(parts[1], parts[2]);
    else if (top === 'brevet') viewBrevet();
    else if (top === 'annales') A.viewList(parts[1]);
    else if (top === 'annale') A.viewOne(parts[1]);
    else if (top === 'approfondir') A.viewDeep(parts[1]);
    else if (top === 'blanc') A.viewExam(parts[1], decodeURIComponent(parts[2] || ''));
    else if (top === 'credits') A.viewCredits();
    else if (top === 'suivi') viewStats();
    else if (top === 'profil') viewProfile();
    else viewNotFound();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', route);
  route();
})();
