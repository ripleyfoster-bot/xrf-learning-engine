/* Module 2: Running a build (reader chapters r4, r5 and r6).
   Source: "Building Apps with AI Without Writing Code", Ripley Foster, Claude Doc rev 11, 7 December 2026 (his own material),
   sections Module 3 (One chat, one job), Module 4 (Memory you control) and Module 5 (RUN CLOSE-OUT). Written from the reader chapters. */
window.COURSE_MODULES = window.COURSE_MODULES || [];
window.COURSE_MODULES.push({
  id: 'm2',
  title: 'Module Two',
  subtitle: 'Running a build',
  noIntro: true,
  units: ['Unit 1: One chat, one job', 'Unit 2: Memory you control', 'Unit 3: RUN CLOSE-OUT'],
  cards: [
    [0, 'What is the rule for each chat with the AI?', 'One chat, one job: each chat has one task.'],
    [0, 'What happens when a second job turns up partway through a chat?', 'It is written down as an open loop and built later, in its own chat.'],
    [0, 'What is an open loop?', 'A short note of an idea or task that is not part of the current job. It records what the idea is and where it belongs.'],
    [0, 'Why does a chat that mixes jobs cause problems?', 'It mixes decisions too, and some of them get lost.'],
    [0, 'How should each chat start?', 'By stating the one job, and what "done" looks like for it.'],
    [0, 'How did this course start?', 'As a separate job: the idea came up while Ripley was sharing Sea Dogs and was logged, not built in the same chat.'],
    [1, 'Why does an AI build need memory that the builder controls?', 'An AI does not hold a project in mind between chats the way a colleague would.'],
    [1, 'In which two places is the project\'s memory kept?', 'A rolling handover document and the project\'s knowledge files.'],
    [1, 'What goes in the rolling handover document?', 'Where the project stands now: current status, recent decisions and open loops.'],
    [1, 'What goes in the project knowledge files?', 'Settled rules and specifications that rarely change.'],
    [1, 'What happens to session close-out notes?', 'They are archived for reference and never uploaded again, so the AI does not work from old decisions.'],
    [1, 'What is the handover document like?', 'A shift handover on a building site: the incoming team reads the sheet and carries on without having been there the day before.'],
    [1, 'Why are settled rules and moving status kept apart?', 'They change at different speeds. If mixed, the AI may treat an old status as current, or miss a rule buried in session notes.'],
    [2, 'What does the trigger phrase RUN CLOSE-OUT do?', 'It ends a session by telling the AI to produce four structured parts, using that session only.'],
    [2, 'Name the four parts of a close-out.', 'A: handover note. B: project state update. C: system checklist. D: do this next.'],
    [2, 'What is the honesty rule in a close-out?', 'Only what happened in that session is used. Anything the AI does not know is marked "Not yet defined" instead of being guessed.'],
    [2, 'Why does Part D matter?', 'Large projects can feel overwhelming. A short list of next actions gives the next session a clear first step, and nothing important is missed.'],
    [2, 'Where does the close-out\'s project state update go?', 'Into the rolling handover document, which opens the next chat.'],
    [2, 'What habit keeps a proper ending one tap away?', 'Having the AI include RUN CLOSE-OUT as the last option whenever it offers options or next steps.']
  ],
  fills: [
    [0, 'A second job that turns up partway through a chat is logged as an open ___.', 'loop', ['ticket', 'thread', 'task list']],
    [0, 'Long, wandering chats are harder for both the builder and the ___ to keep straight.', 'AI', ['tester', 'client', 'browser']],
    [0, 'Before starting anything else, the builder finishes the ___ job.', 'current', ['largest', 'newest', 'easiest']],
    [0, 'An open loop means nothing is forgotten and nothing ___ the current session.', 'derails', ['speeds up', 'ends', 'repeats']],
    [1, 'The rolling handover document is uploaded at the ___ of every new chat.', 'start', ['end', 'middle', 'close-out']],
    [1, 'There is one handover document per ___.', 'project', ['chat', 'session', 'day']],
    [1, 'Anything that has become a fixed rule is moved into the project ___ files.', 'knowledge', ['handover', 'archive', 'close-out']],
    [1, 'Ripley keeps his handover documents on ___.', 'iCloud', ['GitHub', 'a USB stick', 'email']],
    [2, 'Part D of a close-out is called "Do this ___".', 'next', ['now', 'later', 'again']],
    [2, 'Anything the AI does not know is marked "Not yet ___".', 'defined', ['tested', 'built', 'known']],
    [2, 'A close-out has ___ structured parts.', 'four', ['three', 'five', 'six']],
    [2, 'Part C of a close-out is the system ___.', 'checklist', ['update', 'handover note', 'summary']]
  ],
  matches: [
    { u: 0, title: 'Why one job per chat', pairs: [
      ['A chat that mixes jobs', 'Mixes decisions, and some get lost'],
      ['Long, wandering chats', 'Harder to keep straight'],
      ['Large projects', 'Feel overwhelming'],
      ['One job at a time', 'Keeps projects manageable'],
      ['An open loop', 'Saves a new idea for later']
    ] },
    { u: 1, title: 'Where the memory lives', pairs: [
      ['Rolling handover document', 'Where the project stands now'],
      ['Project knowledge files', 'Settled rules that rarely change'],
      ['Session close-out notes', 'Archived, never uploaded again'],
      ['Shift handover sheet', 'The building-site comparison']
    ] },
    { u: 2, title: 'The four parts of a close-out', pairs: [
      ['Part A', 'Handover note'],
      ['Part B', 'Project state update'],
      ['Part C', 'System checklist'],
      ['Part D', 'Do this next']
    ] }
  ],
  diagrams: [
    // CHECK: drawing of the session loop (reader Figure 1); step order taken from the source diagram.
    { u: 2, title: 'The session loop',
      hint: 'Label the five steps of a session. The loop runs clockwise from start.',
      svg: '<rect x="12" y="30" width="90" height="38" rx="4" class="shape"/><rect x="125" y="30" width="90" height="38" rx="4" class="shape"/>' +
           '<rect x="238" y="30" width="90" height="38" rx="4" class="shape"/><rect x="238" y="140" width="90" height="38" rx="4" class="shape"/>' +
           '<rect x="125" y="140" width="90" height="38" rx="4" class="shape"/>' +
           '<line x1="102" y1="49" x2="125" y2="49" class="lead"/><line x1="215" y1="49" x2="238" y2="49" class="lead"/>' +
           '<line x1="283" y1="68" x2="283" y2="140" class="lead"/><line x1="238" y1="159" x2="215" y2="159" class="lead"/>' +
           '<path d="M125 159H57V68" class="lead" fill="none"/>' +
           '<text x="57" y="22" class="tx" text-anchor="middle">start</text><text x="91" y="176" class="tx" text-anchor="middle">next session</text>',
      marks: [ { x: 57, y: 49, l: 'Upload the handover document' }, { x: 170, y: 49, l: 'State the one job' }, { x: 283, y: 49, l: 'Build, then test on the device' },
               { x: 283, y: 159, l: 'RUN CLOSE-OUT' }, { x: 170, y: 159, l: 'Update the handover document' } ] }
  ],
  questions: [
    { u: 0, g: ['m2loop'], q: 'A new idea comes up halfway through a chat. What should happen to it?',
      o: ['Ask the AI to log it as an open loop, to build later in its own chat', 'Build it straight away in the same chat', 'Forget it until the project is finished', 'Start it alongside the current job in the same chat'], a: [0] },
    { u: 0, q: 'Which are reasons for keeping to one job per chat? Select all that apply.',
      o: ['A chat that mixes jobs mixes decisions, and some get lost', 'Long, wandering chats are harder to keep straight', 'One job at a time keeps large projects manageable', 'The AI can only answer one question per chat', 'Short chats always cost less'], a: [0, 1, 2] },
    { u: 0, q: 'Put the steps for applying "one chat, one job" in order.', f: 's',
      order: ['State the one job and what "done" looks like', 'Log any new idea as an open loop', 'Finish the current job before starting anything else'] },
    { u: 0, g: ['m2loop'], q: 'What does an open loop record?',
      o: ['What the idea is and where it belongs', 'Every message in the chat', 'The code for the new feature', 'The test results for the current job'], a: [0] },
    { u: 0, q: 'What should be stated at the start of each chat?',
      o: ['The one job, and what "done" looks like for it', 'Every open loop in the project', 'A list of all the features built so far', 'The names of the testers'], a: [0] },
    { u: 0, q: 'The idea for this course came up while Ripley was sharing Sea Dogs. What happened to it?',
      o: ['It was logged as a separate job', 'It was built in the same chat as Sea Dogs', 'It was dropped until Sea Dogs was finished', 'It was added to the Sea Dogs game'], a: [0] },
    { u: 1, g: ['m2mem'], q: 'Which item is never uploaded again once its session is over?',
      o: ['Session close-out notes', 'The rolling handover document', 'The project knowledge files', 'The app\'s index.html'], a: [0],
      x: 'Close-out notes are archived for reference and never uploaded again, so the AI does not work from old decisions.' },
    { u: 1, g: ['m2mem'], q: 'Which statements about the rolling handover document are true? Select all that apply.',
      o: ['There is one per project', 'It is uploaded at the start of every new chat', 'It is updated at the end of each session', 'It holds the current status, recent decisions and open loops', 'It is archived and never uploaded again'], a: [0, 1, 2, 3] },
    { u: 1, q: 'What can go wrong if settled rules and moving status are kept in one place?',
      o: ['The AI may treat an old status as current, or miss a rule buried in session notes', 'The app will not publish', 'The handover document becomes too short', 'The AI will refuse to answer'], a: [0],
      x: 'Settled rules and moving status change at different speeds, so they are kept apart.' },
    { u: 1, q: 'Put the steps for managing a project\'s memory in order.', f: 's',
      order: ['Create one handover document when the project starts', 'Upload it as the first thing in each new chat', 'Move anything that has become a fixed rule into the knowledge files', 'Archive the session notes and do not upload them again'] },
    { u: 1, q: 'Why does the builder keep the project\'s memory?',
      o: ['An AI does not hold a project in mind between chats the way a colleague would', 'The AI forgets everything within a single chat', 'GitHub deletes old files', 'Knowledge files can only hold one rule'], a: [0] },
    { u: 1, g: ['m2mem'], q: 'Where are settled rules and specifications that rarely change kept?',
      o: ['In the project knowledge files', 'In the session close-out notes', 'In the rolling handover document only', 'In the app\'s manifest.json'], a: [0] },
    { u: 2, g: ['m2parts'], q: 'Which part of a close-out is ready to go into the rolling handover document?',
      o: ['Part B, the project state update', 'Part A, the handover note', 'Part C, the system checklist', 'Part D, do this next'], a: [0] },
    { u: 2, q: 'Which statements about RUN CLOSE-OUT are true? Select all that apply.',
      o: ['It ends every session', 'It produces four structured parts', 'It uses only what happened in that session', 'Unknowns are marked "Not yet defined"', 'It fills unknowns with the AI\'s best guess', 'It is run at the start of each session'], a: [0, 1, 2, 3] },
    { u: 2, q: 'Put the steps of the session loop in order.', f: 's',
      order: ['Upload the handover document', 'State the one job', 'Build, then test on the device', 'RUN CLOSE-OUT', 'Update the handover document'] },
    { u: 2, g: ['m2parts'], q: 'What does Part D of a close-out contain?',
      o: ['Short, step-by-step bullet points the human can act on straight away', 'What happened in the session', 'The project\'s current status', 'A check that nothing in the build system has been missed'], a: [0] },
    { u: 2, q: 'The AI does not know something when writing a close-out. What should it do?',
      o: ['Mark it "Not yet defined"', 'Make its best guess', 'Leave the close-out unfinished', 'Copy it from an earlier close-out'], a: [0],
      x: 'The honesty rule: the close-out uses only what happened in that session, and nothing is guessed.' },
    { u: 2, q: 'Where should RUN CLOSE-OUT appear when the AI offers a list of options or next steps?',
      o: ['As the last option', 'As the first option', 'Only at the end of the project', 'Nowhere in the list'], a: [0] }
  ]
});
