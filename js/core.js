/* Objectif Brevet — noyau : matières, calendrier de l'examen, registre des chapitres. */
(function (root) {
  'use strict';

  var OB = {
    /* Session 2027 du DNB (BO spécial n°2 du 25 août 2026), horaires de métropole. */
    exam: {
      session: 2027,
      start: '2027-06-24',
      days: [
        { date: '2027-06-24', label: 'Français', detail: 'Grammaire, compréhension et dictée 8 h – 9 h 30, puis rédaction 9 h 45 – 11 h 15' },
        { date: '2027-06-25', label: 'Histoire-géographie et EMC', detail: '8 h – 10 h' },
        { date: '2027-06-28', label: 'Sciences puis mathématiques', detail: 'Sciences 8 h – 9 h, mathématiques 10 h – 12 h' }
      ],
      /* Épreuves terminales : chacune notée sur 20. */
      papers: [
        { id: 'francais', label: 'Français', coef: 2 },
        { id: 'maths', label: 'Mathématiques', coef: 2 },
        { id: 'hg', label: 'Histoire-géographie', coef: 1.5 },
        { id: 'emc', label: 'EMC', coef: 0.5 },
        { id: 'sciences', label: 'Sciences', coef: 2 },
        { id: 'oral', label: 'Oral', coef: 2 }
      ],
      weightExam: 0.6,
      weightContinuous: 0.4,
      mentions: [
        { min: 18, label: 'Très bien avec les félicitations du jury' },
        { min: 16, label: 'Très bien' },
        { min: 14, label: 'Bien' },
        { min: 12, label: 'Assez bien' },
        { min: 10, label: 'Admis' }
      ]
    },

    subjects: [
      { id: 'maths', name: 'Mathématiques', short: 'Maths', icon: '📐', color: '#2f6fed', group: 'Épreuves écrites' },
      { id: 'francais', name: 'Français', short: 'Français', icon: '📖', color: '#c2410c', group: 'Épreuves écrites' },
      { id: 'histoire', name: 'Histoire', short: 'Histoire', icon: '🏛️', color: '#8b5a2b', group: 'Épreuves écrites' },
      { id: 'geographie', name: 'Géographie', short: 'Géo', icon: '🌍', color: '#0f8a5f', group: 'Épreuves écrites' },
      { id: 'emc', name: 'Enseignement moral et civique', short: 'EMC', icon: '⚖️', color: '#7c3aed', group: 'Épreuves écrites' },
      { id: 'physique', name: 'Physique-chimie', short: 'Physique-chimie', icon: '⚗️', color: '#0891b2', group: 'Épreuves écrites' },
      { id: 'svt', name: 'Sciences de la vie et de la Terre', short: 'SVT', icon: '🧬', color: '#4d7c0f', group: 'Épreuves écrites' },
      { id: 'techno', name: 'Technologie', short: 'Techno', icon: '⚙️', color: '#57607a', group: 'Épreuves écrites' },
      { id: 'anglais', name: 'Anglais', short: 'Anglais', icon: '🇬🇧', color: '#be123c', group: 'Langues et oral' },
      { id: 'espagnol', name: 'Espagnol', short: 'Espagnol', icon: '🇪🇸', color: '#b45309', group: 'Langues et oral', optional: true },
      { id: 'oral', name: 'Épreuve orale', short: 'Oral', icon: '🎤', color: '#a21caf', group: 'Langues et oral' }
    ],

    chapters: [],
    byId: {},

    /* Annales : index chargé au démarrage (annales/index.js), textes chargés matière par matière à la demande. */
    annales: [],
    textes: {},
    annalesTexte: function (subjectId, textes) { OB.textes[subjectId] = textes; },

    /* Enregistre un chapitre (appelé par chaque fichier de data/). */
    add: function (ch) {
      if (OB.byId[ch.id]) throw new Error('Chapitre en double : ' + ch.id);
      ch.cards = ch.cards || [];
      ch.qcm = ch.qcm || [];
      ch.exercises = ch.exercises || [];
      ch.weight = ch.weight || 2;
      ch.order = ch.order || 99;
      OB.byId[ch.id] = ch;
      OB.chapters.push(ch);
    },

    subject: function (id) {
      for (var i = 0; i < OB.subjects.length; i++) if (OB.subjects[i].id === id) return OB.subjects[i];
      return null;
    },

    chaptersOf: function (subjectId) {
      return OB.chapters
        .filter(function (c) { return c.subject === subjectId; })
        .sort(function (a, b) { return a.order - b.order; });
    }
  };

  root.OB = OB;
  if (typeof module !== 'undefined' && module.exports) module.exports = OB;
})(typeof window !== 'undefined' ? window : globalThis);
