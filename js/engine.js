/* Objectif Brevet — moteur : profils, sauvegarde locale, répétition espacée calée sur la date du brevet. */
(function (root) {
  'use strict';
  var OB = root.OB;
  var KEY = 'objectifbrevet.v1';
  var DAY = 86400000;

  /* ---------- Dates ---------- */
  function dayNum(d) {
    d = d || new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY);
  }
  function parseDay(iso) {
    var p = iso.split('-');
    return dayNum(new Date(+p[0], +p[1] - 1, +p[2], 12));
  }
  function dayToDate(n) { return new Date(n * DAY + 12 * 3600000 + new Date().getTimezoneOffset() * 60000); }
  var examDay = parseDay(OB.exam.start);
  function today() { return dayNum(); }
  function daysLeft() { return examDay - today(); }

  /* ---------- Stockage ---------- */
  var mem = {};
  var storage = (function () {
    try { var s = root.localStorage; s.setItem('__ob', '1'); s.removeItem('__ob'); return s; }
    catch (e) { return { getItem: function (k) { return mem[k] || null; }, setItem: function (k, v) { mem[k] = v; }, removeItem: function (k) { delete mem[k]; } }; }
  })();
  function load(k, def) { try { var v = storage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { storage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  var meta = load(KEY, { profiles: [], current: null, theme: 'auto' });
  var profile = null; // données du profil courant

  function blankProfile() {
    return { settings: { espagnol: true, newPerDay: 0 }, items: {}, chapters: {}, exos: {}, log: {}, blancs: [], notes: {}, encours: null };
  }
  function saveMeta() { save(KEY, meta); }
  function saveProfile() { if (meta.current) save(KEY + '.p.' + meta.current, profile); }
  function loadProfile() {
    profile = meta.current ? load(KEY + '.p.' + meta.current, null) : null;
    if (meta.current && !profile) profile = blankProfile();
    if (profile) {
      var b = blankProfile();
      Object.keys(b).forEach(function (k) { if (profile[k] === undefined) profile[k] = b[k]; });
    }
  }
  loadProfile();

  var Store = {
    meta: function () { return meta; },
    profile: function () { return profile; },
    current: function () {
      for (var i = 0; i < meta.profiles.length; i++) if (meta.profiles[i].id === meta.current) return meta.profiles[i];
      return null;
    },
    createProfile: function (name, avatar, espagnol) {
      var id = 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
      meta.profiles.push({ id: id, name: name, avatar: avatar || '🎓', created: today() });
      meta.current = id;
      profile = blankProfile();
      profile.settings.espagnol = espagnol !== false;
      saveMeta(); saveProfile();
      return id;
    },
    switchProfile: function (id) { meta.current = id; saveMeta(); loadProfile(); },
    renameProfile: function (id, name, avatar) {
      meta.profiles.forEach(function (p) { if (p.id === id) { p.name = name; if (avatar) p.avatar = avatar; } });
      saveMeta();
    },
    deleteProfile: function (id) {
      meta.profiles = meta.profiles.filter(function (p) { return p.id !== id; });
      storage.removeItem(KEY + '.p.' + id);
      if (meta.current === id) meta.current = meta.profiles.length ? meta.profiles[0].id : null;
      saveMeta(); loadProfile();
    },
    resetProfile: function () { var s = profile.settings; profile = blankProfile(); profile.settings = s; saveProfile(); },
    setTheme: function (t) { meta.theme = t; saveMeta(); },
    save: saveProfile,
    exportData: function () {
      return JSON.stringify({ app: 'objectif-brevet', version: 1, exported: new Date().toISOString(), profile: Store.current(), data: profile }, null, 1);
    },
    importData: function (text) {
      var o = JSON.parse(text);
      if (!o || o.app !== 'objectif-brevet' || !o.data || !o.data.items) throw new Error('Fichier non reconnu');
      var name = (o.profile && o.profile.name) || 'Profil importé';
      Store.createProfile(name, o.profile && o.profile.avatar, true);
      profile = o.data;
      var b = blankProfile();
      Object.keys(b).forEach(function (k) { if (profile[k] === undefined) profile[k] = b[k]; });
      saveProfile();
    }
  };

  /* ---------- Contenu : éléments révisables ---------- */
  function subjectEnabled(id) {
    if (!profile) return true;
    if (id === 'espagnol') return profile.settings.espagnol !== false;
    return true;
  }
  function enabledSubjects() { return OB.subjects.filter(function (s) { return subjectEnabled(s.id) && OB.chaptersOf(s.id).length; }); }
  function enabledChapters() { return OB.chapters.filter(function (c) { return subjectEnabled(c.subject); }); }

  function itemsOf(ch) {
    var out = [];
    ch.cards.forEach(function (c, i) { out.push({ id: ch.id + ':c' + i, type: 'card', ch: ch, data: c }); });
    ch.qcm.forEach(function (q, i) { out.push({ id: ch.id + ':q' + i, type: 'qcm', ch: ch, data: q }); });
    return out;
  }

  /* ---------- Répétition espacée ----------
     Variante de SM-2 (l'algorithme d'origine d'Anki) avec une contrainte en plus :
     aucun intervalle ne dépasse la moitié du temps restant avant le brevet,
     pour que chaque notion soit revue au moins une fois dans la dernière ligne droite. */
  var GRADES = { again: 0, hard: 1, good: 2, easy: 3 };

  function capInterval(ivl, now) {
    var left = examDay - now;
    if (left <= 1) return Math.max(1, Math.min(ivl, 1));
    return Math.max(1, Math.min(ivl, Math.floor(left / 2)));
  }

  function nextState(st, grade, now) {
    now = now === undefined ? today() : now;
    var s = st ? { ivl: st.ivl, ease: st.ease, reps: st.reps, lapses: st.lapses, streak: st.streak } : { ivl: 0, ease: 2.5, reps: 0, lapses: 0, streak: 0 };
    var isNew = !st || st.ivl < 1;
    var ivl;
    if (grade === 0) {
      ivl = 0; // revient dans la même séance, puis demain
      if (!isNew) { s.lapses++; s.ease = Math.max(1.3, s.ease - 0.2); }
      s.streak = 0;
    } else if (isNew) {
      ivl = grade === 1 ? 1 : grade === 2 ? 2 : 4;
      s.streak++;
    } else {
      var late = Math.max(0, now - (st.due || now)); // un retard réussi prouve une mémoire plus solide
      if (grade === 1) { ivl = Math.max(s.ivl + 1, Math.round(s.ivl * 1.2)); s.ease = Math.max(1.3, s.ease - 0.15); }
      else if (grade === 2) { ivl = Math.max(s.ivl + 1, Math.round((s.ivl + late / 2) * s.ease)); }
      else { ivl = Math.max(s.ivl + 2, Math.round((s.ivl + late) * s.ease * 1.3)); s.ease = Math.min(3, s.ease + 0.15); }
      s.streak++;
    }
    s.reps++;
    s.ivl = ivl >= 1 ? capInterval(ivl, now) : 0;
    s.due = now + (s.ivl >= 1 ? s.ivl : 0);
    s.last = now;
    return s;
  }

  function previewInterval(st, grade) {
    var n = nextState(st, grade);
    return n.ivl < 1 ? 'tout à l\'heure' : n.ivl === 1 ? 'demain' : n.ivl < 30 ? n.ivl + ' j' : Math.round(n.ivl / 7) + ' sem.';
  }

  function strength(st) {
    if (!st) return 0;
    return [0.15, 0.45, 0.7, 0.9, 1][Math.min(st.streak || 0, 4)];
  }
  function stage(st) {
    if (!st) return 'new';
    if ((st.streak || 0) >= 3 && st.ivl >= 4) return 'known';
    return 'learning';
  }

  function logToday() {
    var t = today();
    if (!profile.log[t]) profile.log[t] = { r: 0, ok: 0, n: 0 };
    return profile.log[t];
  }

  /* Enregistre une réponse. grade : 0..3. Renvoie le nouvel état. */
  function answer(itemId, grade) {
    var prev = profile.items[itemId];
    var st = nextState(prev, grade);
    profile.items[itemId] = st;
    var lg = logToday();
    lg.r++; if (grade > 0) lg.ok++; if (!prev) lg.n++;
    saveProfile();
    return st;
  }

  /* ---------- Progression ---------- */
  function chapterState(chId) { return (profile && profile.chapters[chId]) || {}; }
  function startChapter(chId) {
    if (!profile.chapters[chId]) profile.chapters[chId] = {};
    if (!profile.chapters[chId].started) { profile.chapters[chId].started = today(); saveProfile(); }
  }
  function markRead(chId) {
    startChapter(chId);
    profile.chapters[chId].read = today(); saveProfile();
  }

  function chapterStats(ch) {
    var items = itemsOf(ch), sum = 0, seen = 0, known = 0, due = 0, t = today();
    items.forEach(function (it) {
      var st = profile.items[it.id];
      sum += strength(st);
      if (st) { seen++; if (stage(st) === 'known') known++; if (st.due <= t) due++; }
    });
    var exoDone = 0;
    ch.exercises.forEach(function (e, i) { var x = profile.exos[ch.id + ':e' + i]; if (x && x.s === 2) exoDone++; });
    return {
      total: items.length, seen: seen, known: known, due: due,
      mastery: items.length ? sum / items.length : 0,
      exoDone: exoDone, exoTotal: ch.exercises.length,
      started: !!chapterState(ch.id).started, read: !!chapterState(ch.id).read
    };
  }

  function subjectStats(subjectId) {
    var chs = OB.chaptersOf(subjectId), w = 0, m = 0, started = 0, due = 0, total = 0, seen = 0, known = 0;
    chs.forEach(function (c) {
      var s = chapterStats(c);
      w += c.weight; m += c.weight * s.mastery; if (s.started) started++;
      due += s.due; total += s.total; seen += s.seen; known += s.known;
    });
    return { chapters: chs.length, started: started, mastery: w ? m / w : 0, due: due, total: total, seen: seen, known: known };
  }

  /* Poids de chaque matière dans l'indicateur global (proche des coefficients de l'examen). */
  var SUBJECT_WEIGHT = { maths: 2, francais: 2, histoire: 0.75, geographie: 0.75, emc: 0.5, physique: 0.67, svt: 0.67, techno: 0.66, anglais: 0.5, espagnol: 0.5, oral: 0.5 };
  function globalStats() {
    var w = 0, m = 0, total = 0, seen = 0, known = 0, due = 0, chapters = 0, started = 0;
    enabledSubjects().forEach(function (s) {
      var st = subjectStats(s.id), sw = SUBJECT_WEIGHT[s.id] || 0.5;
      w += sw; m += sw * st.mastery;
      total += st.total; seen += st.seen; known += st.known; due += st.due; chapters += st.chapters; started += st.started;
    });
    return { mastery: w ? m / w : 0, total: total, seen: seen, known: known, due: due, chapters: chapters, started: started };
  }

  /* ---------- Planification ---------- */
  var BUFFER_DAYS = 21; // les trois dernières semaines sont réservées aux révisions générales

  function learningDaysLeft() { return Math.max(1, daysLeft() - BUFFER_DAYS); }

  function plan() {
    var g = globalStats();
    var remainingItems = g.total - g.seen;
    var remainingChapters = g.chapters - g.started;
    var days = learningDaysLeft();
    var auto = Math.min(60, Math.max(10, Math.ceil(remainingItems / days)));
    var perDay = profile.settings.newPerDay > 0 ? profile.settings.newPerDay : auto;
    var weeks = Math.max(1, days / 7);
    return {
      newPerDay: perDay, autoNewPerDay: auto,
      chaptersPerWeek: Math.max(1, Math.ceil(remainingChapters / weeks)),
      remainingItems: remainingItems, remainingChapters: remainingChapters,
      daysLeft: daysLeft(), learningDays: days,
      phase: daysLeft() < 0 ? 'after' : daysLeft() <= BUFFER_DAYS ? 'final' : 'learning'
    };
  }

  /* Prochains chapitres à découvrir : on fait avancer toutes les matières au même rythme relatif,
     les chapitres les plus importants d'abord à avancement égal. */
  function nextChapters(n) {
    var cands = [];
    enabledSubjects().forEach(function (s) {
      var chs = OB.chaptersOf(s.id);
      var done = chs.filter(function (c) { return chapterState(c.id).started; }).length;
      var rank = 0;
      chs.forEach(function (c) {
        if (chapterState(c.id).started) return;
        cands.push({ ch: c, key: (done + rank) / chs.length - (SUBJECT_WEIGHT[s.id] || 0.5) * 0.02 });
        rank++;
      });
    });
    cands.sort(function (a, b) { return a.key - b.key; });
    var out = [], used = {};
    cands.forEach(function (c) { if (out.length < n && !used[c.ch.subject]) { used[c.ch.subject] = 1; out.push(c.ch); } });
    cands.forEach(function (c) { if (out.length < n && out.indexOf(c.ch) === -1) out.push(c.ch); });
    return out;
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* File du jour : révisions dues + nouveautés des chapitres commencés (dans la limite quotidienne). */
  function dailyQueue() {
    var t = today(), due = [], fresh = [];
    enabledChapters().forEach(function (ch) {
      var started = chapterState(ch.id).started;
      itemsOf(ch).forEach(function (it) {
        var st = profile.items[it.id];
        if (st) { if (st.due <= t) due.push(it); }
        else if (started) fresh.push(it);
      });
    });
    due.sort(function (a, b) { return profile.items[a.id].due - profile.items[b.id].due; });
    var lg = profile.log[t] || { n: 0 };
    var room = Math.max(0, plan().newPerDay - lg.n);
    // Nouveautés : chapitres commencés le plus tôt d'abord, dans l'ordre du cours.
    fresh.sort(function (a, b) { return (chapterState(a.ch.id).started - chapterState(b.ch.id).started); });
    var news = fresh.slice(0, room);
    return { due: due, fresh: news, freshAvailable: fresh.length, queue: shuffle(due.slice()).concat(news) };
  }

  function chapterQueue(ch, type, onlyUnknown) {
    var items = itemsOf(ch).filter(function (it) { return !type || it.type === type; });
    if (onlyUnknown) items = items.filter(function (it) { return stage(profile.items[it.id]) !== 'known'; });
    return items;
  }

  function streak() {
    var t = today(), n = 0;
    var worked = function (d) { var l = profile.log[d]; return !!l && (l.r > 0 || l.x > 0); };
    if (!worked(t)) t--;
    while (worked(t)) { n++; t--; }
    return n;
  }

  /* ---------- Exercices ---------- */
  function exoState(id) { return profile.exos[id]; }
  function gradeExo(id, s) {
    profile.exos[id] = { s: s, d: today() };
    // Les exercices d'un chapitre (« chapitre:e2 ») ouvrent ce chapitre ; les annales ne l'ouvrent pas.
    if (id.indexOf(':') > 0) startChapter(id.split(':')[0]);
    var lg = logToday(); lg.x = (lg.x || 0) + 1;
    saveProfile();
  }

  /* ---------- Simulateur de note ---------- */
  function mention(avg) {
    for (var i = 0; i < OB.exam.mentions.length; i++) if (avg >= OB.exam.mentions[i].min) return OB.exam.mentions[i].label;
    return 'Non admis';
  }
  function finalMark(cc, marks) {
    var w = 0, s = 0;
    OB.exam.papers.forEach(function (p) {
      var v = marks[p.id];
      if (typeof v === 'number' && !isNaN(v)) { w += p.coef; s += p.coef * v; }
    });
    if (!w || typeof cc !== 'number' || isNaN(cc)) return null;
    var examAvg = s / w;
    return { exam: examAvg, total: OB.exam.weightExam * examAvg + OB.exam.weightContinuous * cc };
  }

  root.Engine = {
    Store: Store, GRADES: GRADES,
    today: today, dayNum: dayNum, dayToDate: dayToDate, parseDay: parseDay, examDay: examDay, daysLeft: daysLeft,
    subjectEnabled: subjectEnabled, enabledSubjects: enabledSubjects, enabledChapters: enabledChapters,
    itemsOf: itemsOf, nextState: nextState, previewInterval: previewInterval, strength: strength, stage: stage,
    answer: answer, chapterState: chapterState, startChapter: startChapter, markRead: markRead,
    chapterStats: chapterStats, subjectStats: subjectStats, globalStats: globalStats,
    plan: plan, nextChapters: nextChapters, dailyQueue: dailyQueue, chapterQueue: chapterQueue, shuffle: shuffle,
    streak: streak, exoState: exoState, gradeExo: gradeExo, mention: mention, finalMark: finalMark,
    logToday: logToday
  };
})(typeof window !== 'undefined' ? window : globalThis);
