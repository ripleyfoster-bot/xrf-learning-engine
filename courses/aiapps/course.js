/* Building Apps with AI: a course on a repeatable system for building working apps with AI without writing code.
   Source: "Building Apps with AI Without Writing Code", Ripley Foster, Claude Doc rev 11, 7 December 2026 (his own material).
   Made with Course Forge 0.2.0 to Content Pack Spec v0.3.1. 3 modules, no revision countdown, 10 reader chapters. */
self.COURSE = {
  id: 'aiapps',                 // progress kept under 'xrf.aiapps.progress.v1'. Never changes once live.
  version: '0.1.0',
  name: 'Building Apps with AI',
  shortName: 'AI Builds',
  tagline: 'A repeatable system for building working apps with AI, with no coding needed',
  listed: false,                // for review: FORGE GO-LIVE sets this to true

  passMark: 0.85,
  examLength: 15,
  ai: { enabled: false, endpoint: '', accessKey: null }, // never put an AI provider key here

  modules: ['module1', 'module2', 'module3'],
  revision: false,
  reader: ['reader1'],

  owner: { name: 'Ripley Foster (XRF Systems)', url: 'https://ripleyfoster-bot.github.io', label: 'ripleyfoster-bot.github.io' },
  notices: [
    'This course is written and owned by {owner}, from his own method and experience of building apps with AI.',
    'It is study material, not professional advice.'
  ],
  agreement: 'I understand this course describes one builder\'s own method and is for learning only.',
  coverNote: 'Course material written by Ripley Foster from his own builds.',

  text: {
    formatsHome: 'all the question formats',
    formatsRevision: 'all the question formats',
    modulesOpen: 'All three modules stay open for practice at any time.'
  },
  labels: { intro: 'Intro', unit: 'Unit', moduleTag: 'M' },

  theme: {
    light: { bg: '#eef2f8', card: '#ffffff', ink: '#18222f', mute: '#5a6678', line: '#d3dbe7', accent: '#1f4e8c', 'accent-ink': '#ffffff',
      good: '#1f7a4d', goodbg: '#dff3e7', bad: '#b3261e', badbg: '#fbe3e1', mid: '#8a6100',
      glow: 'rgba(31, 78, 140, .18)', glow2: 'rgba(31, 78, 140, .15)', markshadow: 'rgba(22, 52, 96, .35)' },
    dark: { bg: '#10151d', card: '#19212c', ink: '#eaf0f7', mute: '#98a6b8', line: '#2b3646', accent: '#7fb0f0', 'accent-ink': '#0a1626',
      good: '#5fd39a', goodbg: '#153526', bad: '#ff8a80', badbg: '#40201d', mid: '#f0c060' },
    themeColor: '#1f4e8c'
  },
  brand: { logo: 'brand/logo.svg', bg: null }
};
