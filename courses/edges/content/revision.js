/* Revision module for Volume Profile Edges: a 7-day countdown with a self-test mock on Day 7 (no real exam).
   Each day sets a paper from the units named below, built from the items already in Modules One to Four,
   plus the revision-only items at the end of this file. Each of the six edges appears on two days.
   Source documents: D1 course transcript of Korbs' trading programme (revision not stated, 252 pages as rendered);
   D2 strategy study pack (revision not stated, 24 pages). Written from the reader chapters, in our own words.
   Every revision-only item names the module item(s) its facts come from in `src`.
   RULE: add new items at the END of each list. Inserting in the middle scrambles saved progress. */
window.COURSE_REVISION = {
  id: 'rv',
  title: 'Revision',
  subtitle: '7-day countdown',
  paperLength: 20,
  mockLength: 40,

  formats: [
    ['mc', 'Multiple choice', 'Select the single best answer.'],
    ['mr', 'Multiple response', 'Select all correct answers. There may be more than one.'],
    ['type', 'Fill in the blank', 'Type the answer. Spelling must be accurate.'],
    ['match', 'Matching', 'Match items from two lists.'],
    ['select', 'Select from list', 'Choose the answer from a dropdown list.'],
    ['seq', 'Sequence', 'Arrange the items in order, first at the top.'],
    ['rank', 'Ranking', 'Rank the items in the order asked.'],
    ['num', 'Numeric', 'Enter a number.'],
    ['diagram', 'Diagram', 'Identify the labelled parts of a diagram.']
  ],
  /* How many of each format on a daily paper (20) and on the Day 7 self-test mock (40). */
  paperMix: { mc: 4, mr: 3, type: 3, match: 2, select: 2, seq: 2, rank: 1, num: 2, diagram: 1 },
  mockMix: { mc: 9, mr: 7, type: 5, match: 4, select: 4, seq: 4, rank: 2, num: 3, diagram: 2 },

  /* units: [module id, unit index] */
  days: [
    { n: 1, title: 'Foundations', units: [['m1', 0], ['m1', 1], ['m1', 2], ['m1', 3]] },
    { n: 2, title: 'VWAP, profiles and reading price', units: [['m2', 0], ['m2', 1], ['m2', 2]] },
    { n: 3, title: 'Entries, stops, risk and management', units: [['m2', 3], ['m2', 4], ['m2', 5]] },
    { n: 4, title: 'The flow edges', units: [['m3', 0], ['m3', 1], ['m2', 0]] },
    { n: 5, title: 'The profile edges', units: [['m3', 2], ['m3', 3], ['m3', 4]] },
    { n: 6, title: 'Mid Pullback and the trading day', units: [['m3', 5], ['m4', 0], ['m4', 1], ['m4', 2], ['m4', 3]] },
    { n: 7, title: 'All six edges', units: [['m3', 0], ['m3', 1], ['m3', 2], ['m3', 3], ['m3', 4], ['m3', 5]], mock: true }
  ],

  /* Numeric: [day, sentence with ___, answer, src] */
  numeric: [
    [1, 'A good living is about ___ dollars a month, depending on circumstances.', 10000, 'm1.p1'],
    [1, 'The micro S&P tick is worth 1.25 dollars; the full-size ES tick is worth ___ dollars.', 12.5, 'm1.c17, m1.c19'],
    [3, 'Risking 3% a day on 12,500 dollars of capital gives ___ dollars a day.', 375, 'm2.p4'],
    [4, 'Ten points of S&P risk is ___ dollars per contract on the micro.', 50, 'm3.q16'],
    [6, 'Sleep cool: around ___ °F or below.', 65, 'm4.c26']
  ],

  /* Sequence (s) or ranking (r): { d, f, q, order (correct, first at top), src } */
  orders: [
    { d: 2, f: 'r', q: 'Rank these profiles by how much data they cover, most first.', order: ['Composite', 'Microcomposite', 'Daily profile'], src: 'm2.p1, m2.c13, m2.c15' },
    { d: 3, f: 'r', q: 'Rank these planned risk to reward ratios, most reward for the risk first.', order: ['One to five', 'One to two', 'One to one', 'Risking 100 dollars to make 70'], src: 'm2.c33' },
    { d: 6, f: 'r', q: 'Rank these calendar impact filters from showing the most events to the fewest.', order: ['One star', 'Two stars', 'Three stars'], src: 'm4.p1, m4.c13' }
  ],

  /* Sorting into categories, set as matching questions: { d, q, cats, rows: [statement, category index], src } */
  sorts: [
    { d: 4, q: 'Match each statement to the edge it describes.', cats: ['VWAP Flow', 'Micro Flow'],
      rows: [['Direction from the weekly VWAP', 0], ['Direction from the most recent microcomposite', 1], ['Shorts only below the MC VAL', 1],
        ['Monthly VWAP as an optional second lens', 0], ['Can go quiet for long stretches', 1], ['Something to do almost every day', 0]],
      src: 'm3.c0, m3.c20, m3.c22, m3.c31' },
    { d: 5, q: 'Match each statement to the edge it describes.', cats: ['Node Line', 'POC Return', 'DD Fade'],
      rows: [['Uses the composite profile', 0], ['Target is the next HVN', 0], ['Uses the prior day\'s profile value area', 1],
        ['Over once the POC is tagged', 1], ['Target is the developing POC', 2], ['Stops once the POC has shifted', 2]],
      src: 'm3.c39, m3.c61, m3.c68, m3.c76' },
    { d: 3, q: 'Match each statement to the management strategy.', cats: ['All in, all out', 'All in, scale out', 'Scale in'],
      rows: [['Best for quick one-target trades', 0], ['Preferred in this method', 1], ['Profits taken in parts as it works', 1],
        ['Never used', 2], ['Too close to adding to a loser', 2]],
      src: 'm2.p5, m2.c36, m2.c37' },
    { d: 7, q: 'Match each edge to how it is managed.', cats: ['All in, all out', 'All in, scale out'],
      rows: [['POC Return', 0], ['DD Fade', 0], ['Mid Pullback', 1], ['Node Line with the HVN 30 points away', 1]],
      src: 'm2.c39, m2.q35, m3.c72, m3.c94, m3.c107' },
    { d: 7, q: 'Match each edge to whether a pre-market read is given for it.', cats: ['Pre-market read given', 'No pre-market read given'],
      rows: [['VWAP Flow', 0], ['Micro Flow', 0], ['Node Line', 0], ['POC Return', 0], ['DD Fade', 1], ['Mid Pullback', 1]],
      src: 'm3.c9, m3.c34, m3.c57, m3.c75, m3.c90, m3.c109' }
  ]
};
