/* Module 1: Foundations (reader chapters r2 and r3).
   Source: "Building Apps with AI Without Writing Code", Ripley Foster, Claude Doc rev 11, 7 December 2026 (his own material),
   sections Module 1 (Who does what), Module 2 (The toolkit) and the glossary. Written from the reader chapters, in our own words. */
window.COURSE_MODULES = window.COURSE_MODULES || [];
window.COURSE_MODULES.push({
  id: 'm1',
  title: 'Module One',
  subtitle: 'Foundations',
  noIntro: true,
  units: ['Unit 1: Who does what', 'Unit 2: The toolkit'],
  cards: [
    [0, 'In an AI build, who writes the code?', 'The AI.'],
    [0, 'In an AI build, what three things does the human do?', 'Decides, instructs and tests.'],
    [0, 'Name the AI\'s three jobs in a build.', 'Turn clear decisions into working code; explain options and trade-offs when asked; fix problems when shown exactly what went wrong.'],
    [0, 'Name the human\'s four jobs in a build.', 'Decide what the app is for and what "done" looks like; make the design calls; test every change on their own device; keep track of decisions across sessions.'],
    [0, 'What decides the quality of the result in an AI build?', 'Clear thinking and clear instructions, which are the human\'s contribution.'],
    [0, 'What helps the AI fix a problem?', 'Being shown exactly what went wrong, such as a screenshot or an error message.'],
    [0, 'In Sea Dogs, which decisions did Ripley make?', 'How the sailing controls should feel, how reputation should work and what happens when a ship sinks.'],
    [1, 'Name the three things needed to build and host an app this way.', 'An AI assistant, a GitHub account and GitHub Pages. All three can be used free from a web browser.'],
    [1, 'What does GitHub do?', 'Stores the app\'s files online in a repository.'],
    [1, 'What does GitHub Pages do?', 'Turns a repository into a live web address. It is a free GitHub feature.'],
    [1, 'What is a PWA?', 'A Progressive Web App: a website that can be installed like an app, with no app store needed.'],
    [1, 'What does manifest.json do?', 'Gives the app its name, colour and icon.'],
    [1, 'What is sw.js?', 'The service worker: a small file that lets the app install and load reliably.'],
    [1, 'What is index.html?', 'The app itself.'],
    [1, 'Why did one of Ripley\'s apps fail to publish?', 'The file was named "index .html", with an accidental space.'],
    [1, 'What is a repository?', 'A folder of project files stored on GitHub.']
  ],
  fills: [
    [0, 'In an AI build, the AI writes the ___ and the human decides, instructs and tests.', 'code', ['design', 'tests', 'plan']],
    [0, 'The AI cannot decide what the human ___.', 'wants', ['tests', 'uploads', 'names']],
    [0, 'Testing every change on their own ___ is part of the human\'s job.', 'device', ['schedule', 'budget', 'server']],
    [0, 'The AI fixes problems best when shown exactly what went wrong, such as a ___ or an error message.', 'screenshot', ['summary', 'guess', 'rating']],
    [1, 'A missing icon image will not stop the app ___.', 'loading', ['saving', 'updating', 'syncing']],
    [1, 'On an iPhone, a PWA is installed from ___, using Share and then Add to Home Screen.', 'Safari', ['the App Store', 'Settings', 'GitHub']],
    [1, 'GitHub Pages is switched on once, in the repository\'s ___.', 'settings', ['readme', 'manifest', 'service worker']],
    [1, 'After publishing, the live address appears at the top of the ___ screen.', 'Pages', ['Settings', 'Code', 'Upload']],
    [1, 'The file that lets a PWA install and load reliably is ___.', 'sw.js', ['index.html', 'manifest.json', 'app.css']]
  ],
  matches: [
    { u: 0, title: 'Complete the jobs', pairs: [
      ['Turn clear decisions into', 'working code'],
      ['Explain options and', 'trade-offs'],
      ['Fix problems when shown', 'exactly what went wrong'],
      ['Decide what the app is for and', 'what "done" looks like'],
      ['Keep track of decisions', 'across sessions']
    ] },
    { u: 1, title: 'What each part does', pairs: [
      ['index.html', 'The app itself'],
      ['manifest.json', 'Name, colour and icon'],
      ['sw.js', 'Install and load reliably'],
      ['Icon images', 'Home Screen tile picture'],
      ['GitHub Pages', 'Live web address']
    ] }
  ],
  diagrams: [],
  questions: [
    { u: 0, g: ['m1who'], q: 'In an AI build, which of these is the AI\'s job?',
      o: ['Turn clear decisions into working code', 'Decide what "done" looks like', 'Test every change on a device', 'Keep track of decisions across sessions'], a: [0] },
    { u: 0, g: ['m1who'], q: 'Which of these are the human\'s jobs in an AI build? Select all that apply.',
      o: ['Decide what the app is for', 'Make the design calls', 'Test every change on their own device', 'Keep track of decisions across sessions', 'Write the code', 'Explain trade-offs when asked'], a: [0, 1, 2, 3] },
    { u: 0, q: 'What decides the quality of the result in an AI build?',
      o: ['Clear thinking and clear instructions from the human', 'The speed of the AI', 'The number of chats used', 'The size of the app'], a: [0],
      x: 'The AI cannot decide what the human wants. Clear thinking and clear instructions are the human\'s contribution, and they decide the quality of the result.' },
    { u: 0, q: 'What should the human show the AI so that it can fix a problem?',
      o: ['Exactly what went wrong, such as a screenshot or an error message', 'A general feeling that something is off', 'Nothing: the AI finds problems by itself', 'A list of features still to build'], a: [0] },
    { u: 0, q: 'In Sea Dogs, who wrote the code for each design decision?',
      o: ['Claude', 'Ripley', 'A club of testers', 'GitHub'], a: [0],
      x: 'Ripley decided how the sailing controls should feel, how reputation should work and what happens when a ship sinks. Claude wrote the code for each decision.' },
    { u: 0, g: ['m1who'], q: 'Which statements about the split of work are true? Select all that apply.',
      o: ['The AI writes the code', 'The human decides, instructs and tests', 'Getting the split right is the foundation of everything else', 'The AI decides what the human wants', 'The human writes the code and the AI tests it'], a: [0, 1, 2] },
    { u: 1, q: 'Which file gives a PWA its name, colour and icon?',
      o: ['manifest.json', 'index.html', 'sw.js', 'The icon images'], a: [0] },
    { u: 1, q: 'Which of these are needed for this way of building? Select all that apply.',
      o: ['An AI assistant', 'A GitHub account', 'GitHub Pages', 'An app store account', 'A paid web host'], a: [0, 1, 2],
      x: 'Three things are needed, and all three can be used free from a web browser: an AI assistant, a GitHub account and GitHub Pages.' },
    { u: 1, q: 'Put the steps for publishing on GitHub in order.', f: 's',
      order: ['Create a new repository with the + icon', 'Upload the files using the "uploading an existing file" link', 'In Settings, then Pages, choose "Deploy from a branch", pick main and / (root), and save', 'Wait a minute or two for the live address to appear'] },
    { u: 1, q: 'Put the steps for installing a PWA on an iPhone in order.', f: 's',
      order: ['Open the link in Safari', 'Tap Share', 'Tap Add to Home Screen', 'Open the app full screen from its own icon'] },
    { u: 1, q: 'An icon image is missing from a PWA. What happens?',
      o: ['The app still loads: icons are cosmetic', 'The app will not load', 'The app cannot be installed', 'GitHub Pages will not publish it'], a: [0],
      x: 'Icon images give the Home Screen tile its picture. They are cosmetic, so a missing icon will not stop the app loading.' },
    { u: 1, g: ['m1space'], q: 'One of Ripley\'s apps failed to publish. What was the cause?',
      o: ['The file was named "index .html", with an accidental space', 'GitHub Pages had not been paid for', 'The icon images were missing', 'The app was not installed from Safari'], a: [0] },
    { u: 1, g: ['m1space'], q: 'What is usually the fastest way to find a small mistake such as a mistyped file name?',
      o: ['Show the AI a screenshot', 'Start the repository again', 'Wait a day and try again', 'Rename every file'], a: [0] },
    { u: 1, q: 'When switching on GitHub Pages, which branch and folder are picked?',
      o: ['main and / (root)', 'main and /docs', 'gh-pages and / (root)', 'dev and / (root)'], a: [0] }
  ]
});
