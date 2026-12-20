/* Revision module for EEM Level 3 Revision: a 7-day countdown with a mock on Day 7.
   Each day sets a paper from the units named below, built from the items already in Modules One to Three,
   plus the revision-only items at the end of this file. Every unit appears on at least one day.
   Source documents: Course Handbook, Level 3 Award in Energy Efficiency Measures for Older and Traditional Buildings, V1.0,
   December 2024 (Cadw, Historic England, Historic Environment Scotland). Written from the reader chapters, in our own words.
   Made with Course Forge 0.2.0 to Content Pack Spec v0.4. Every revision-only item names the module item(s) its facts come from in `src`.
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
  /* How many of each format on a daily paper (20) and on the Day 7 mock (40). */
  // CHECK: mock length 40 follows examLength (ASSUMED at Stage 4: no document gives the real exam length or pass mark).
  paperMix: { mc: 4, mr: 3, type: 3, match: 2, select: 2, seq: 2, rank: 1, num: 2, diagram: 1 },
  mockMix: { mc: 9, mr: 7, type: 5, match: 4, select: 4, seq: 4, rank: 2, num: 3, diagram: 2 },

  /* units: [module id, unit index] */
  days: [
    { n: 1, title: 'Building age, heritage and construction', units: [['m1', 0], ['m1', 1], ['m1', 2], ['m1', 3]] },
    { n: 2, title: 'Heat, moisture, services and defects', units: [['m1', 4], ['m1', 5], ['m1', 6], ['m1', 7]] },
    { n: 3, title: 'Fabric, services and how measures interact', units: [['m2', 0], ['m2', 1], ['m2', 2], ['m2', 3]] },
    { n: 4, title: 'Occupants, regulations and technical risks', units: [['m2', 4], ['m2', 5], ['m2', 6]] },
    { n: 5, title: 'Ratings, modelling and approaches', units: [['m2', 7], ['m2', 8], ['m2', 9]] },
    { n: 6, title: 'Recommendations and advice', units: [['m3', 0], ['m3', 1], ['m3', 2], ['m3', 3], ['m3', 4]] },
    { n: 7, title: 'Mixed review and mock', units: [['m1', 4], ['m1', 6], ['m2', 0], ['m2', 6], ['m2', 7], ['m3', 0], ['m3', 2], ['m3', 3]], mock: true }
  ],

  /* Numeric: [day, sentence with ___, answer, src] */
  numeric: [
    [1, 'There are ___ heritage values used to capture what makes a building special.', 4, 'm1.c14'],
    [2, 'The pulse method measures airtightness at a pressure difference of ___ Pa.', 4, 'm1.c57'],
    [3, 'Batt loft insulation is laid in two layers, the second at ___ degrees to the first.', 90, 'm2.c3'],
    [6, 'A retrofit project runs through ___ stages, from gathering knowledge to future maintenance.', 11, 'm3.c33'],
    [6, 'The handbook\'s list of reasons for improving an older or traditional building (not exhaustive) has ___ headings.', 6, 'm3.c0']
  ],

  /* Sequence (s) or ranking (r): { d, f, q, order (correct, first at top), src } */
  orders: [
    { d: 3, f: 'r', q: 'Rank these levels of intervention, least disruptive first.', order: ['Low', 'Medium', 'High'], src: 'm2.c0' },
    { d: 6, f: 's', q: 'Put these later project stages in order.', order: ['Testing and commissioning', 'Handover and advice to occupants', 'Ongoing monitoring and fine-tuning', 'Evaluation', 'Future maintenance and phased work'], src: 'm3.c33' },
    { d: 5, f: 's', q: 'Put the stages of the Energy Efficiency Hierarchy in order, first at the top.', order: ['Knowledge', 'Sufficiency', 'Efficiency', 'Generation'], src: 'm2.c78' }
  ],

  /* Sorting into categories, set as matching questions: { d, q, cats, rows: [statement, category index], src } */
  sorts: [
    { d: 2, q: 'Match each statement to the type of condensation.', cats: ['Surface condensation', 'Interstitial condensation'],
      rows: [['Most often seen on windows', 0], ['Warm moist air meets a cold surface', 0], ['Forms between or within layers of the fabric', 1], ['Can occur where internal insulation meets masonry', 1]],
      src: 'm1.c42' },
    { d: 2, q: 'Match each statement to the property it describes.', cats: ['Thermal conductivity', 'U-value'],
      rows: [['Expressed in W/mK', 0], ['Does not depend on thickness', 0], ['Expressed in W/m²K', 1], ['Depends on the thickness of the material or assembly', 1]],
      src: 'm1.c68' },
    { d: 3, q: 'Match each statement to the type of roof.', cats: ['Cold roof', 'Warm roof'],
      rows: [['Insulation at the level of the top-floor ceiling', 0], ['Unheated loft above the insulation', 0], ['Insulation between, under or over the rafters', 1], ['The whole roof volume can be heated and used', 1]],
      src: 'm2.c2' },
    { d: 4, q: 'Match each item to where it applies.', cats: ['England and Wales', 'Scotland'],
      rows: [['Approved Document Part L', 0], ['Section 6 of the Building Standards', 1], ['Party Wall etc. Act 1996', 0], ['Minimum Energy Efficiency Standards as described in this course', 0]],
      src: 'm2.c44, m2.c46, m2.c49' },
    { d: 6, q: 'Match each task to the retrofit role.', cats: ['Retrofit assessor', 'Retrofit designer', 'Retrofit evaluator'],
      rows: [['Initial assessment and data collection', 0], ['Basic recommendations on measures', 0], ['Prepares the design package', 1], ['Considers how measures interact', 1], ['Monitors and evaluates the measures', 2], ['Gives feedback to the client and team', 2]],
      src: 'm3.c39, m3.p4' },
    { d: 7, q: 'Match each document to what it covers.', cats: ['PAS 2035', 'PAS 2030', 'PAS 2038'],
      rows: [['Strategy for retrofitting dwellings', 0], ['Installation standards for contractors and installers', 1], ['Strategy for non-residential buildings', 2]],
      // CHECK: PAS versions are time-limited (D1 2024). Confirm current.
      src: 'm2.c48' }
  ]
};
