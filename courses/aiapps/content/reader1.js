/* Reader chapters for Building Apps with AI (10 chapters, r1 to r10).
   Source: "Building Apps with AI Without Writing Code", Ripley Foster, Claude Doc rev 11, 7 December 2026 (his own material).
   Rewritten in our own words with our own tables and drawing (Course Forge 0.2.0, Content Pack Spec v0.3.1). */
self.COURSE_READER = self.COURSE_READER || { title: 'Course material', subtitle: 'Read the course notes, or have them read to you', chapters: [] };

self.COURSE_READER.chapters.push({
  id: 'r1',
  title: 'About this course',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'This course sets out a repeatable system for building working apps with AI without being able to write code. It is written by Ripley, who has built several apps this way without writing a line of code himself.'],
    ['h', 'Who it is for'],
    ['p', 'People exploring what AI can do who have no coding background. No technical knowledge is assumed.'],
    ['h', 'Why it exists'],
    ['p', 'AI is very good at writing code. However, most non-coders do not fail on the code. They fail because a big build turns into a pile of half-remembered decisions spread across many chats. This course is about keeping hold of the thread.'],
    ['h', 'What a learner can do by the end'],
    ['ol', [
      'Explain what the AI does in a build and what the human must do.',
      'Name the free tools used to host an app and to install it on a phone.',
      'Run a build with one job per chat, and log new ideas as open loops.',
      'Keep the project\'s memory in a handover document and project knowledge files.',
      'End a session with a structured close-out.',
      'Sort any feature into tested, untested or assumed.',
      'Share a beta safely, and decide what should not be shared.'
    ]]
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r2',
  title: 'Who does what',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'In an AI build, the AI writes the code, and the human decides, instructs and tests. Getting this split right is the foundation of everything else in the course.'],
    ['h', 'The AI\'s job'],
    ['ul', [
      'Turn clear decisions into working code.',
      'Explain the options and their trade-offs when asked.',
      'Fix problems when shown exactly what went wrong, such as a screenshot or an error message.'
    ]],
    ['h', 'The human\'s job'],
    ['ul', [
      'Decide what the app is for and what "done" looks like.',
      'Make the design calls: what feels right, what is too fiddly and what matters most.',
      'Test every change on their own device.',
      'Keep track of decisions across sessions.'
    ]],
    ['note', 'The AI cannot decide what the human wants. Clear thinking and clear instructions are the human\'s contribution, and they decide the quality of the result.'],
    ['h', 'Example: Sea Dogs'],
    ['p', 'In the Sea Dogs game, Ripley decided how the sailing controls should feel, how reputation should work and what happens when a ship sinks. Claude wrote the code for each of those decisions.']
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r3',
  title: 'The toolkit',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'Three things are needed, and all three can be used free from a web browser: an AI assistant, a GitHub account and GitHub Pages.'],
    { fig: 'table', cap: 'Table 1: the three tools',
      head: ['Tool', 'Its job', 'The builder\'s part'],
      rows: [
        ['Claude (an AI assistant)', 'Writes the code for the app', 'Describes what is wanted, tests the result and gives feedback'],
        ['GitHub', 'Stores the app\'s files online in a repository', 'Uploads the files Claude provides, in the browser'],
        ['GitHub Pages', 'Turns a repository into a live web address', 'Switches it on once, in the repository\'s settings']
      ] },
    ['p', 'A repository is a folder of project files stored on GitHub. GitHub Pages is a free GitHub feature that publishes a repository as a website.'],
    ['h', 'What a PWA is'],
    ['p', 'A Progressive Web App (PWA) is a website that can be installed like an app. No app store is needed. To install one on an iPhone:'],
    ['ol', [
      'Open the link in Safari.',
      'Tap Share.',
      'Tap Add to Home Screen.'
    ]],
    ['p', 'The app then opens full screen, with its own icon.'],
    ['h', 'The files involved'],
    ['ul', [
      'index.html: the app itself.',
      'manifest.json: gives the app its name, colour and icon.',
      'sw.js, the service worker: a small file that lets the app install and load reliably.',
      'Icon images: give the Home Screen tile its picture.'
    ]],
    ['note', 'Icon images are cosmetic. A missing icon will not stop the app loading.'],
    ['h', 'Publishing on GitHub'],
    ['ol', [
      'Create a new repository with the + icon.',
      'Upload the files using the "uploading an existing file" link.',
      'Go to Settings, then Pages, choose "Deploy from a branch", pick main and / (root), and save.',
      'Wait a minute or two. The live address appears at the top of the Pages screen.'
    ]],
    ['h', 'A real lesson'],
    ['p', 'One of Ripley\'s apps failed to publish because the file was named "index .html", with an accidental space. Small mistakes like this are common. A screenshot shown to the AI is usually the fastest way to find them.']
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r4',
  title: 'One chat, one job',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'Each chat with the AI has one task. However, a second job can turn up partway through. When it does, it is written down as an open loop and built later, in its own chat.'],
    ['p', 'An open loop is a short note of an idea or task that is not part of the current job. It records what the idea is and where it belongs, so nothing is forgotten and nothing derails the current session.'],
    ['h', 'Why it matters'],
    ['ul', [
      'A chat that mixes jobs also mixes decisions, and some of them get lost.',
      'Long, wandering chats are harder for both the builder and the AI to keep straight.',
      'Large projects feel overwhelming. One job at a time keeps them manageable.'
    ]],
    ['h', 'How to apply it'],
    ['ol', [
      'Start each chat by stating the one job, and what "done" looks like for it.',
      'When a new idea appears, ask the AI to log it as an open loop.',
      'Finish the current job before starting anything else.'
    ]],
    ['h', 'Example'],
    ['p', 'While sharing Sea Dogs, Ripley had the idea of a demo course for his training-app engine. It was not built in the same chat. It was logged as a separate job, and that is how this course started.']
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r5',
  title: 'Memory you control',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'An AI does not hold a project in mind between chats the way a colleague would. The builder therefore keeps the project\'s memory in two places: a rolling handover document and the project\'s knowledge files.'],
    ['p', 'The idea is the same as a shift handover on a building site. The incoming team reads the handover sheet and carries on, without needing to have been there the day before.'],
    { fig: 'table', cap: 'Table 2: where the project\'s memory is kept',
      head: ['Where', 'What it holds', 'How it is used'],
      rows: [
        ['Rolling handover document', 'Where the project stands now: current status, recent decisions and open loops', 'One per project, kept on the builder\'s own storage (Ripley uses iCloud). Uploaded at the start of every new chat and updated at the end of each session.'],
        ['Project knowledge files', 'Settled rules and specifications that rarely change', 'Kept permanently in the AI project\'s knowledge, so every chat can see them'],
        ['Session close-out notes', 'The record of one session', 'Archived for reference. Never uploaded again, so the AI does not work from old decisions.']
      ] },
    ['h', 'Why they are kept separate'],
    ['p', 'Settled rules and moving status change at different speeds. If they are mixed, the AI may treat an old status as current, or miss a rule buried in session notes.'],
    ['h', 'How to apply it'],
    ['ol', [
      'Create one handover document when a project starts.',
      'Upload it as the first thing in each new chat.',
      'Move anything that has become a fixed rule into the project knowledge files.',
      'Archive the session notes. Do not upload them again.'
    ]]
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r6',
  title: 'RUN CLOSE-OUT',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'Every session ends with the trigger phrase RUN CLOSE-OUT. It tells the AI to produce four structured parts, using that session only.'],
    // CHECK: desc. Our own drawing of the source's session-loop diagram; the step numbers 1 to 5 are ours, added to show the order.
    { fig: 'diagram', alt: 'Loop of five session steps, from uploading the handover doc to updating it',
      cap: 'Figure 1: the session loop',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" font-family="Helvetica, Arial, sans-serif" font-size="10"><defs><marker id="lp-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2b2b2b"/></marker></defs><rect x="1" y="1" width="358" height="198" rx="8" fill="#ffffff" stroke="#d6d2c8"/><g fill="#ffffff" stroke="#2b2b2b" stroke-width="0.8"><rect x="14" y="30" width="96" height="40" rx="4"/><rect x="132" y="30" width="96" height="40" rx="4"/><rect x="250" y="30" width="96" height="40" rx="4"/><rect x="132" y="120" width="96" height="40" rx="4"/></g><rect x="250" y="120" width="96" height="40" rx="4" fill="#ffffff" stroke="#1f4e8c" stroke-width="2"/><g fill="none" stroke="#2b2b2b" stroke-width="0.8" marker-end="url(#lp-a)"><path d="M110 50H131"/><path d="M228 50H249"/><path d="M298 70V119"/><path d="M250 140H229"/><path d="M132 140H62V71"/></g><g fill="#2b2b2b" text-anchor="middle"><text x="62" y="47">1. Upload the</text><text x="62" y="60">handover doc</text><text x="180" y="47">2. State the</text><text x="180" y="60">one job</text><text x="298" y="47">3. Build, then</text><text x="298" y="60">test on device</text><text x="180" y="137">5. Update the</text><text x="180" y="150">handover doc</text></g><g fill="#1f4e8c" text-anchor="middle" font-weight="bold"><text x="298" y="137">4. RUN</text><text x="298" y="150">CLOSE-OUT</text></g><text x="97" y="156" text-anchor="middle" fill="#5d6878" font-size="9">next session</text><text x="180" y="186" text-anchor="middle" fill="#5d6878" font-size="9">Each session starts from the handover doc and ends by updating it</text></svg>',
      desc: 'Five boxes joined by arrows to form a loop. Along the top, left to right: 1, upload the handover doc; 2, state the one job; 3, build, then test on device. An arrow runs down from step 3 to step 4, RUN CLOSE-OUT, which is highlighted in blue. An arrow runs left from step 4 to step 5, update the handover doc. From step 5 an arrow runs left and back up to step 1, labelled next session. The caption line under the loop reads: each session starts from the handover doc and ends by updating it.' },
    ['p', 'The close-out feeds the next session. Its project state update goes into the handover document, and that document opens the next chat.'],
    { fig: 'table', cap: 'Table 3: the four parts of a close-out',
      head: ['Part', 'Name', 'What it holds'],
      rows: [
        ['A', 'Handover note', 'What happened in this session, for the next session to pick up'],
        ['B', 'Project state update', 'The project\'s current status, ready to go into the rolling handover document'],
        ['C', 'System checklist', 'A check that nothing in the build system has been missed'],
        ['D', 'Do this next', 'Short, step-by-step bullet points the human can act on straight away']
      ] },
    ['note', 'The honesty rule: the close-out uses only what happened in that session. Anything the AI does not know is marked "Not yet defined" instead of being guessed.'],
    ['h', 'Why Part D matters'],
    ['p', 'Large projects can feel overwhelming. A short list of next actions means the next session starts with a clear first step, and nothing important is missed.'],
    ['h', 'A useful habit'],
    ['p', 'Whenever the AI offers a list of options or next steps, the builder has it include RUN CLOSE-OUT as the last option, so ending properly is always one tap away.']
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r7',
  title: 'Tested, untested, assumed',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'Every feature is placed in one of three boxes. Nothing counts as confirmed until the builder has seen it run on their own device.'],
    { fig: 'table', cap: 'Table 4: the three boxes',
      head: ['Box', 'Meaning', 'Example'],
      rows: [
        ['Tested', 'Seen working by the builder on their own device', '"I docked at a port on my iPhone and it worked"'],
        ['Built but untested', 'The code exists, but nobody has checked it on a real device', '"The repair screen was added in the last version"'],
        ['Assumed', 'Believed to be true, but not built or checked', '"It should work on Android too"']
      ] },
    ['h', 'Why it matters'],
    ['p', 'An AI will often say a change "should work". However, that is not the same as it working. Without this split, assumptions quietly turn into facts, and problems appear later, when they are harder to trace.'],
    ['h', 'In practice'],
    ['p', 'Sea Dogs marks its own settings as [TESTED] or [ASSUMED], with dated notes. Anyone looking at the build can see what is proven and what is not.'],
    ['h', 'How to apply it'],
    ['ol', [
      'After each change, test it on the builder\'s own phone or computer before moving on.',
      'Ask the AI to label the features in the handover document using the three boxes.',
      'Only move a feature to Tested once the builder has seen it run.'
    ]]
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r8',
  title: 'Shipping and sharing safely',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'Sharing a beta brings real feedback. However, only some apps are safe to share, so each one is checked against five questions first.'],
    ['p', 'A beta is an early version shared for feedback, not yet finished. An API key is a private code that lets an app use an AI service; usage is billed to the key\'s owner.'],
    { fig: 'table', cap: 'Table 5: five checks before sharing',
      head: ['Check', 'Why it matters'],
      rows: [
        ['Does the content belong to the builder?', 'Course material, company work or someone else\'s text is not the builder\'s to publish.'],
        ['Does the name belong to someone else?', 'Existing game titles, book titles and trademarks can cause problems once an app is shared widely.'],
        ['Does the app hold an AI key on the device?', 'An API key in a web app can be copied by anyone who looks, and every use is billed to the builder.'],
        ['Could people trust it with something serious?', 'A password tool or trading tool built without expert review should not be relied on by strangers.'],
        ['Is it work-confidential?', 'Anything built for an employer stays private.']
      ] },
    ['h', 'Getting useful feedback'],
    ['ul', [
      'Share one beta at a time. Two at once tends to give thin feedback on both.',
      'Say clearly that it is a beta, and what is not built yet.',
      'Ask three specific questions, such as: did it load, what was confusing, and what made the tester stop?',
      'Reward feedback with something that costs nothing, such as naming a port in the game after a tester.'
    ]],
    ['note', 'Before posting the link, open it on the builder\'s own phone and check that the version people will see is the one meant to be shared.']
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r9',
  title: 'Case study: Sea Dogs',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    ['p', 'Sea Dogs is a pirate sailing game built entirely with Claude and hosted on GitHub Pages. It shows every module in this course in use.'],
    ['ul', [
      'The concept: the player captains a ship, sails between ports, trades, and fights broadsides against pirates. Breaking the law moves the player\'s reputation from Clean to Offender to Fugitive.',
      'Who does what (Module 1): Ripley made the design decisions and tested on his iPhone. Claude wrote the code.',
      'Toolkit (Module 2): a GitHub repository, published with GitHub Pages and installed as a PWA from Safari.',
      'Reuse: the game runs on the same engine as Ripley\'s earlier space trading game, reworked for ships and open water.',
      'Tested, untested, assumed (Module 6): settings in the build are labelled [TESTED] or [ASSUMED], with dated notes.',
      'Sharing (Module 7): released to a club as a beta, with what is unfinished listed openly.'
    ]]
  ]
});

self.COURSE_READER.chapters.push({
  id: 'r10',
  title: 'Glossary',
  source: 'Source: Building Apps with AI Without Writing Code, rev 11, 7 December 2026, rewritten in our own words',
  blocks: [
    { fig: 'table', cap: 'Table 6: terms used in this course',
      head: ['Term', 'Meaning'],
      rows: [
        ['API key', 'A private code that lets an app use an AI service. Usage is billed to the key\'s owner.'],
        ['Beta', 'An early version shared for feedback, not yet finished.'],
        ['GitHub Pages', 'A free GitHub feature that publishes a repository as a website.'],
        ['Open loop', 'A logged idea or task outside the current job, saved for later.'],
        ['PWA', 'Progressive Web App: a website that installs like an app.'],
        ['Repository', 'A folder of project files stored on GitHub.'],
        ['RUN CLOSE-OUT', 'The trigger phrase that ends a session with a four-part summary.'],
        ['Service worker', 'A small file (sw.js) that helps a PWA install and load.']
      ] }
  ]
});
