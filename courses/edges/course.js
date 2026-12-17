/* Volume Profile Edges: six day-trading edges built on VWAP and the volume profile, learned in depth.
   Source documents: D1 course transcript of Korbs' trading programme (revision not stated); D2 strategy study pack (revision not stated).
   Rewritten in our own words, order, tables and drawings by Ripley Foster (XRF Systems).
   Made with Course Forge 0.2.0 to Content Pack Spec v0.4. 4 modules, 7-day revision countdown, Why reasons, 20 reader chapters linked to units. */
self.COURSE = {
  id: 'edges',                  // progress kept under 'xrf.edges.progress.v1'. Never changes once live.
  version: '0.1.1',
  name: 'Volume Profile Edges',
  shortName: 'VP Edges',
  tagline: 'Six day-trading edges, learned in depth',
  listed: false,                // for review; FORGE GO-LIVE sets this to true

  passMark: 0.90,
  examLength: 40,
  ai: { enabled: false, endpoint: '', accessKey: null }, // never put an AI provider key here

  modules: ['module1', 'module2', 'module3', 'module4'],
  revision: true,
  why: true,
  reader: ['reader1', 'reader2', 'reader3', 'reader4'],

  owner: { name: 'Ripley Foster (XRF Systems)', url: 'https://ripleyfoster-bot.github.io', label: 'ripleyfoster-bot.github.io' },
  notices: [
    'This course is written and owned by {owner}, in his own words, order and drawings.',
    'Sincere thanks to Korbs, whose teaching and mentorship shaped everything in these notes.',
    'Study material only, not financial advice. Trading futures carries a risk of loss.'
  ],
  agreement: 'I understand these are one trader\'s study notes on a trading method, for learning only.',
  coverNote: 'Study notes written by Ripley Foster from his own learning.',

  text: {
    formatsHome: 'all the question formats',
    formatsRevision: 'all the question formats',
    modulesOpen: 'All four modules stay open for practice at any time.'
  },
  labels: { intro: 'Intro', unit: 'Unit', moduleTag: 'M' },

  theme: {
    light: { bg: '#eef4f3', card: '#ffffff', ink: '#16242a', mute: '#566a70', line: '#cfdcda', accent: '#11706b', 'accent-ink': '#ffffff',
      good: '#1f7a4d', goodbg: '#dff3e7', bad: '#b3261e', badbg: '#fbe3e1', mid: '#8a6100',
      glow: 'rgba(17, 112, 107, .18)', glow2: 'rgba(17, 112, 107, .15)', markshadow: 'rgba(17, 80, 78, .35)' },
    dark: { bg: '#0f1718', card: '#182224', ink: '#e8f0ef', mute: '#93a8a6', line: '#2a3a3c', accent: '#4fd1c5', 'accent-ink': '#062120',
      good: '#5fd39a', goodbg: '#153526', bad: '#ff8a80', badbg: '#40201d', mid: '#f0c060' },
    themeColor: '#11706b'
  },
  brand: { logo: 'brand/logo.svg', bg: 'brand/bg.svg' }
};
