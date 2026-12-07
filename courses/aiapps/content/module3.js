/* Module 3: Proving and sharing (reader chapters r7, r8 and r9).
   Source: "Building Apps with AI Without Writing Code", Ripley Foster, Claude Doc rev 11, 7 December 2026 (his own material),
   sections Module 6 (Tested, untested, assumed), Module 7 (Shipping and sharing safely), the Sea Dogs case study and the glossary.
   Written from the reader chapters, in our own words. */
window.COURSE_MODULES = window.COURSE_MODULES || [];
window.COURSE_MODULES.push({
  id: 'm3',
  title: 'Module Three',
  subtitle: 'Proving and sharing',
  noIntro: true,
  units: ['Unit 1: Tested, untested, assumed', 'Unit 2: Shipping and sharing safely', 'Unit 3: Case study: Sea Dogs'],
  cards: [
    [0, 'Name the three boxes that every feature is placed in.', 'Tested; built but untested; assumed.'],
    [0, 'When does a feature count as tested?', 'Only once the builder has seen it working on their own device.'],
    [0, 'What does "built but untested" mean?', 'The code exists, but nobody has checked it on a real device.'],
    [0, 'What does "assumed" mean?', 'Believed to be true, but not built or checked.'],
    [0, 'Why is an AI saying a change "should work" not enough?', 'It is not the same as it working. Without the split, assumptions quietly turn into facts, and problems appear later, when they are harder to trace.'],
    [0, 'How does Sea Dogs show what is proven?', 'Its settings are marked [TESTED] or [ASSUMED], with dated notes.'],
    [1, 'Name the five checks before sharing an app.', 'Does the content belong to the builder? Does the name belong to someone else? Does the app hold an AI key on the device? Could people trust it with something serious? Is it work-confidential?'],
    [1, 'Why is an AI key in a web app a problem?', 'Anyone who looks can copy it, and every use is billed to the builder.'],
    [1, 'What is a beta?', 'An early version shared for feedback, not yet finished.'],
    [1, 'Why share only one beta at a time?', 'Two at once tends to give thin feedback on both.'],
    [1, 'What three questions might a tester be asked?', 'Did it load, what was confusing, and what made them stop?'],
    [1, 'What is checked just before a live link is posted?', 'That the version people will see, opened on the builder\'s own phone, is the one meant to be shared.'],
    [1, 'What is an API key?', 'A private code that lets an app use an AI service. Usage is billed to the key\'s owner.'],
    [2, 'What is Sea Dogs?', 'A pirate sailing game built entirely with Claude and hosted on GitHub Pages.'],
    [2, 'What does the player do in Sea Dogs?', 'Captains a ship, sails between ports, trades, and fights broadsides against pirates.'],
    [2, 'How is Sea Dogs installed?', 'As a PWA from Safari. It is a GitHub repository published with GitHub Pages.'],
    [2, 'What engine does Sea Dogs run on?', 'The same engine as Ripley\'s earlier space trading game, reworked for ships and open water.'],
    [2, 'How was Sea Dogs shared?', 'Released to a club as a beta, with what is unfinished listed openly.'],
    [2, 'Who did what in the Sea Dogs build?', 'Ripley made the design decisions and tested on his iPhone. Claude wrote the code.']
  ],
  fills: [
    [0, 'Nothing counts as confirmed until the builder has seen it run on their own ___.', 'device', ['screenshot', 'repository', 'handover document']],
    [0, '"It should work on Android too" describes a feature that is ___.', 'assumed', ['tested', 'built but untested', 'archived']],
    [0, 'Without the three boxes, assumptions quietly turn into ___.', 'facts', ['open loops', 'bugs', 'features']],
    [0, 'Sea Dogs labels its settings with ___ notes.', 'dated', ['coloured', 'numbered', 'private']],
    [1, 'Anything built for an ___ stays private.', 'employer', ['club', 'tester', 'friend']],
    [1, 'A password tool or trading tool built without expert ___ should not be relied on by strangers.', 'review', ['funding', 'branding', 'hosting']],
    [1, 'Feedback can be rewarded with something that costs nothing, such as naming a ___ in the game after a tester.', 'port', ['ship', 'pirate', 'level']],
    [1, 'Existing game titles, book titles and ___ can cause problems once an app is shared widely.', 'trademarks', ['screenshots', 'icons', 'repositories']],
    [2, 'In Sea Dogs, breaking the law moves the player\'s reputation from Clean to Offender to ___.', 'Fugitive', ['Outlaw', 'Pirate', 'Wanted']],
    [2, 'Sea Dogs was released to a ___ as a beta.', 'club', ['school', 'company', 'forum']],
    [2, 'Sea Dogs reuses the engine from Ripley\'s earlier space ___ game.', 'trading', ['racing', 'combat', 'puzzle']],
    [2, 'Ripley tested Sea Dogs on his ___.', 'iPhone', ['laptop', 'tablet', 'Android phone']]
  ],
  matches: [
    { u: 0, title: 'The three boxes', pairs: [
      ['Tested', 'Seen working on the builder\'s own device'],
      ['Built but untested', 'Code exists, not checked on a real device'],
      ['Assumed', 'Believed true, not built or checked'],
      ['[TESTED] and [ASSUMED]', 'Labels on the Sea Dogs settings']
    ] },
    { u: 1, title: 'Five checks before sharing', pairs: [
      ['Content', 'Not the builder\'s to publish if it is course material or company work'],
      ['Name', 'Titles and trademarks can cause problems'],
      ['AI key', 'Can be copied, and every use is billed'],
      ['Trust', 'Not to be relied on by strangers without expert review'],
      ['Confidential', 'Work for an employer stays private']
    ] },
    { u: 2, title: 'Sea Dogs and the modules', pairs: [
      ['Who does what', 'Ripley decided and tested; Claude coded'],
      ['Toolkit', 'GitHub, Pages and a PWA from Safari'],
      ['Tested, untested, assumed', 'Settings labelled with dated notes'],
      ['Sharing', 'Released to a club as a beta'],
      ['Reuse', 'Engine from the space trading game']
    ] }
  ],
  diagrams: [],
  questions: [
    { u: 0, g: ['m3box'], q: '"The repair screen was added in the last version." Which box does this feature belong in?',
      o: ['Built but untested', 'Tested', 'Assumed', 'Archived'], a: [0] },
    { u: 0, g: ['m3box'], q: '"I docked at a port on my iPhone and it worked." Which box does this feature belong in?',
      o: ['Tested', 'Built but untested', 'Assumed', 'Open loop'], a: [0] },
    { u: 0, q: 'The code for a new screen exists, but nobody has checked it on a real device yet. Which box is it in?',
      o: ['Built but untested', 'Tested', 'Open loop', 'Archived'], a: [0],
      x: 'The code exists, but nobody has checked it on a real device. It moves to Tested only once the builder has seen it run.' },
    { u: 0, q: 'Which statements about the three boxes are true? Select all that apply.',
      o: ['Every feature is placed in one of three boxes', 'Nothing counts as confirmed until the builder has seen it run on their own device', 'The AI can be asked to label features in the handover document', 'A feature moves to Tested once the AI says it should work', 'A feature moves to Tested as soon as it has been built'], a: [0, 1, 2] },
    { u: 0, q: 'Put the steps for applying the three boxes in order.', f: 's',
      order: ['Test each change on the builder\'s own phone or computer', 'Ask the AI to label the features in the handover document', 'Move a feature to Tested only once the builder has seen it run'] },
    { u: 0, q: 'What happens when assumptions are allowed to turn into facts?',
      o: ['Problems appear later, when they are harder to trace', 'The app loads faster', 'The handover document gets shorter', 'Testers give more feedback'], a: [0] },
    { u: 1, g: ['m3checks'], q: 'Which of these are checked before sharing an app? Select all that apply.',
      o: ['Whether the content belongs to the builder', 'Whether the name belongs to someone else', 'Whether the app holds an AI key on the device', 'Whether people could trust it with something serious', 'Whether it is work-confidential', 'Whether it has more than ten screens'], a: [0, 1, 2, 3, 4] },
    { u: 1, q: 'Why is an API key in a web app a risk?',
      o: ['Anyone who looks can copy it, and every use is billed to the builder', 'It stops the app installing', 'It makes the app run slowly', 'It breaks the service worker'], a: [0] },
    { u: 1, q: 'Two betas are shared at the same time. What tends to happen?',
      o: ['Feedback on both is thin', 'Feedback on both doubles', 'Testers only try the newer one', 'Nothing changes'], a: [0] },
    { u: 1, q: 'Which of these are done when sharing a beta? Select all that apply.',
      o: ['Say clearly that it is a beta', 'Say what is not built yet', 'Ask three specific questions', 'Reward feedback with something that costs nothing', 'Hide what is unfinished so testers are not put off'], a: [0, 1, 2, 3] },
    { u: 1, q: 'What is done just before the live link is posted?',
      o: ['Open it on the builder\'s own phone and check it is the intended version', 'Run RUN CLOSE-OUT', 'Delete the repository', 'Upload the handover document'], a: [0] },
    { u: 1, g: ['m3checks'], q: 'An app was built for an employer. What happens to it?',
      o: ['It stays private', 'It is shared as a beta', 'It is shared once tested', 'It is shared without its name'], a: [0] },
    { u: 2, q: 'Put the Sea Dogs reputation levels in order, as a player keeps breaking the law.', f: 's',
      order: ['Clean', 'Offender', 'Fugitive'] },
    { u: 2, q: 'Where is Sea Dogs hosted?',
      o: ['GitHub Pages', 'An app store', 'A paid web host', 'iCloud'], a: [0] },
    { u: 2, q: 'Which statements about the Sea Dogs build are true? Select all that apply.',
      o: ['It was built entirely with Claude', 'Ripley tested it on his iPhone', 'Its settings are labelled [TESTED] or [ASSUMED]', 'It was released to a club as a beta', 'Ripley wrote the code himself'], a: [0, 1, 2, 3] },
    { u: 2, q: 'How does Sea Dogs show the sharing module in use?',
      o: ['It was released to a club as a beta, with the unfinished parts listed openly', 'It was published on an app store', 'It was kept private as work-confidential', 'It was shared alongside a second beta'], a: [0] },
    { u: 2, q: 'What was reused to build Sea Dogs?',
      o: ['The engine from Ripley\'s earlier space trading game', 'The code of another pirate game', 'A paid game template', 'The handover document of another project'], a: [0] },
    { u: 2, q: 'Which part of Sea Dogs shows the tested, untested, assumed module in use?',
      o: ['Settings labelled [TESTED] or [ASSUMED], with dated notes', 'Its pirate battles', 'Its trading between ports', 'Its Home Screen icon'], a: [0] }
  ]
});
