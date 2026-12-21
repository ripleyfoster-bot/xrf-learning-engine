/* EEM Level 3 Revision: revision for the Level 3 Award in Energy Efficiency Measures for Older and Traditional Buildings.
   Source documents: Course Handbook, Level 3 Award in Energy Efficiency Measures for Older and Traditional Buildings, V1.0,
   December 2024 (Cadw, Historic England, Historic Environment Scotland), plus approved research findings R1-R18 (read 20 Dec 2026).
   Rewritten in our own words, order, tables and drawings by Ripley Foster (XRF Systems).
   Made with Course Forge 0.2.0 to Content Pack Spec v0.4. 3 modules, 7-day revision countdown, Why reasons, 24 reader chapters. */
self.COURSE = {
  id: 'eem',                    // progress kept under 'xrf.eem.progress.v1'. Never changes once live.
  version: '0.1.2',
  name: 'EEM Level 3 Revision',
  shortName: 'EEM L3',
  tagline: 'Revision for the Level 3 Award in Energy Efficiency Measures for Older and Traditional Buildings',
  listed: false,                // for review; FORGE GO-LIVE sets this to true

  passMark: 0.85,               // ASSUMED: no document gives the real pass mark
  examLength: 40,               // ASSUMED: no document gives the real exam length
  ai: { enabled: false, endpoint: '', accessKey: null }, // never put an AI provider key here

  modules: ['module1', 'module2', 'module3'],
  revision: true,
  why: true,
  reader: ['reader1', 'reader2', 'reader3'],

  owner: { name: 'Ripley Foster (XRF Systems)', url: 'https://ripleyfoster-bot.github.io', label: 'ripleyfoster-bot.github.io' },
  notices: [
    'Written by {owner}.',
    'Not produced or endorsed by Cadw, Historic England, Historic Environment Scotland, NOCN, ABBE or any training provider.',
    'Study material only: older and traditional buildings need assessment by competent specialists before any work.',
    'References are listed at the end of the course.',
    'Contains public sector information licensed under the Open Government Licence v3.0.'
  ],
  agreement: 'I understand these are study notes for the Level 3 award, for learning only.',
  coverNote: 'Study notes written by Ripley Foster for the Level 3 award.',

  text: {
    formatsHome: 'the multiple-choice exam formats',
    formatsRevision: 'the multiple-choice formats',
    modulesOpen: 'All three modules stay open for practice at any time.'
  },
  labels: { intro: 'Intro', unit: 'Unit', moduleTag: 'M' },

  theme: {
    light: { bg: '#eef3ef', card: '#ffffff', ink: '#16241c', mute: '#55675c', line: '#cfdcd3', accent: '#1e5a3c', 'accent-ink': '#ffffff',
      good: '#1f7a4d', goodbg: '#dff3e7', bad: '#b3261e', badbg: '#fbe3e1', mid: '#8a6100',
      glow: 'rgba(30, 90, 60, .18)', glow2: 'rgba(30, 90, 60, .15)', markshadow: 'rgba(20, 62, 41, .35)' },
    dark: { bg: '#0f1712', card: '#18221c', ink: '#e7f0ea', mute: '#95a89b', line: '#2a3a30', accent: '#7cc8a0', 'accent-ink': '#06170e',
      good: '#5fd39a', goodbg: '#153526', bad: '#ff8a80', badbg: '#40201d', mid: '#f0c060' },
    themeColor: '#1e5a3c'
  },
  brand: { logo: 'brand/logo.svg', bg: 'brand/bg.svg' }
};
