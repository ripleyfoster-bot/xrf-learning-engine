/* Module One: Foundations (reader chapters m1u0, m1u1, m1u2, m1u3).
   Source documents: D1 course transcript of Korbs' trading programme (revision not stated, 252 pages as rendered);
   D2 strategy study pack (revision not stated, 24 pages). Written from the reader chapters, in our own words.
   Made with Course Forge 0.2.0 to Content Pack Spec v0.4. RULE: add new items at the END of each list. */
window.COURSE_MODULES = window.COURSE_MODULES || [];
window.COURSE_MODULES.push({
  id: 'm1',
  title: 'Module One',
  subtitle: 'Foundations',
  noIntro: true,
  units: ['Unit 1: Why traders fail, and how not to', 'Unit 2: The path and the maths', 'Unit 3: Futures, contracts and micros', 'Unit 4: Balance, imbalance and what an edge is'],
  cards: [
    [0, 'What decides whether a trading goal is reached?', 'Cause and effect: the actions taken now produce the results that arrive later. It is not luck, talent or chance.'],
    [0, 'Why do so many traders go wrong with cause and effect?', 'Time separates the action from the result, and in that gap the memory of what caused the result fades.'],
    [0, 'Which three things decide which side of cause and effect a trader ends up on?', 'Understanding, memory and compounding.'],
    [0, 'What does compounding apply to?', 'Everything, not just money: every action and decision compounds over time.'],
    [0, 'What are the two common failures caused by the gap between action and result?', '1. Quitting too soon, before compounding can start. 2. Changing what works once results begin to arrive.'],
    [0, 'What is the farmer picture for quitting too soon?', 'A farmer who digs up the corn before it grows, plants beans, then digs those up too.'],
    [0, 'Why should results be tracked rather than remembered?', 'Memories feel accurate but are not. The stories people tell themselves about how they got somewhere are unreliable.'],
    [0, 'What is often behind undisciplined trading?', 'A personal problem showing up in the trading: an undisciplined life, such as the snooze button or the skipped workout.'],
    [0, 'What is the reverse of blaming others (the algorithm, the news, the market)?', 'Treat trading as a business with the trader as its chief executive, and take full responsibility.'],
    [1, 'What are the three steps of the path, in order?', '1. Finish learning the method on a simulator. 2. Pass one evaluation and get the first payout. 3. Scale up without changing anything.'],
    [1, 'What sample does step 1 of the path aim for on the simulator?', 'A positive P&L over 20 to 50 trades. It need not be a large amount; it just needs to be positive.'],
    [1, 'What is an evaluation?', 'A funded-account trial: trading someone else\'s money, with real risk and reward but a small, capped cost.'],
    [1, 'What is the purpose of the first evaluation?', 'Proof of concept and momentum, not wealth.'],
    [1, 'How many points a day does a good living need on 1 ES contract, and on 3?', 'About 10 points a day on 1 contract; just over 3 points a day on 3 contracts, on average.'],
    [1, 'What does a simulator result prove?', 'Making money on a simulator does not prove it will work live. However, failing on a simulator probably means failing live.'],
    [2, 'What is a futures contract?', 'A legal agreement to buy or sell something at a set price on a future date. Nothing is owned at the time.'],
    [2, 'Why is an ES contract called a derivative?', 'It has no value of its own. Its value comes from the S&P 500 index and moves with it.'],
    [2, 'What is the minimum move (tick) on ES, and its value?', '0.25 index point, worth 12.50 dollars per contract.'],
    [2, 'What is one full point worth on ES?', '50 dollars per contract.'],
    [2, 'What is a micro contract?', 'The same contract at one tenth of the size, with the same hours, settlement and expiry. An ES tick of 12.50 dollars is 1.25 dollars on the micro (MES).'],
    [2, 'Where is all the analysis done when trading micros?', 'On the full-size contract: charts, prep, profiles and ideas. Only the order goes to the micro.'],
    [2, 'What is margin in futures?', 'The money that must be in the account to open and keep a position. It is not a down payment and loan, as it is with shares.'],
    [2, 'When should an ES position be rolled to the next contract?', 'Around the week before expiry, or early in expiry week, once the next contract\'s volume is healthy.'],
    [3, 'What is an edge?', 'Repeatable action that has been seen before, where what is most likely to happen next is known.'],
    [3, 'What does the market exist to do?', 'Match buyers and sellers.'],
    [3, 'What happens when buyers and sellers agree, and when they do not?', 'When they agree, the market balances. When they do not, it moves into a trend.'],
    [3, 'Name the four parts of a high-quality trade.', 'The trade idea, the entry, the stop and the management.'],
    [3, 'What sets the stop?', 'The price action: where the trade is wrong. Never an arbitrary amount of dollars or points.'],
    [3, 'What does "every setup is a snowflake" mean?', 'The same idea shapes up differently every time, so each test of a level has to be read as it forms.'],
    [3, 'What is the active trader\'s weakness?', 'Right idea, wrong timing.']
  ],
  fills: [
    [0, 'Reaching a trading goal comes down to cause and ___.', 'effect', ['chance', 'talent', 'luck']],
    [0, 'Time compounds everything, not just ___.', 'money', ['losses', 'skill', 'volume']],
    [0, 'A trader stays a ___ for life.', 'student', ['beginner', 'gambler', 'mentor']],
    [0, 'Instead of trusting memory, a trader should ___ results by tracking the data.', 'verify', ['forget', 'guess', 'imagine']],
    [0, 'What is not possible in 1 to 3 months can be possible in 1 to 3 ___.', 'years', ['weeks', 'days', 'decades']],
    [1, 'Step 1 of the path aims for a positive P&L over a sample of 20 to ___ trades.', '50', ['10', '100', '200']],
    [1, 'One point on the S&P E-mini (ES) is worth ___ dollars per contract.', '50', ['5', '12.50', '100']],
    [1, 'A good living of about 500 dollars a day needs about ___ points a day on 1 ES contract.', '10', ['3', '4', '50']],
    [1, 'On a normal S&P day, capturing a box of just ___ points of the day\'s movement on 3 contracts is enough.', '4', ['2', '10', '20']],
    [2, 'The minimum move on ES is 0.25 index point, worth ___ dollars.', '12.50', ['1.25', '25', '50']],
    [2, 'Only about ___% of futures contracts are ever held to delivery.', '3', ['30', '50', '13']],
    [2, 'A micro contract is the same contract at one ___ of the size.', 'tenth', ['half', 'quarter', 'fifth']],
    [2, 'In the US, futures are overseen by the Commodity Futures Trading ___ (CFTC).', 'Commission', ['Council', 'Committee', 'Corporation']],
    [2, 'Exchange margins are based on ___: how far the contract could move in one session.', 'volatility', ['volume', 'price', 'liquidity']],
    [3, 'When buyers and sellers agree on price, the market ___.', 'balances', ['trends', 'gaps', 'stops']],
    [3, 'The stop is set by the price ___, never by an arbitrary amount.', 'action', ['target', 'volume', 'plan']],
    [3, 'Right idea, wrong ___ is the active trader\'s weakness.', 'timing', ['product', 'size', 'stop']]
  ],
  matches: [
    { u: 0, title: 'Failure pattern and what to do instead', pairs: [
      ['Overestimating the present', 'Think in years, not months'],
      ['Never mastering one method', 'Specialise in this method'],
      ['Watching the P&L', 'Focus on the process'],
      ['Struggling alone', 'Ask for help early'],
      ['Blaming others', 'Take full responsibility as chief executive']
    ] },
    { u: 1, title: 'The maths of a good living', pairs: [
      ['A good life, per month', 'About 10,000 dollars'],
      ['Per week', 'About 2,500 dollars'],
      ['Per trading day', 'About 500 dollars'],
      ['Points a day on 1 ES contract', 'About 10'],
      ['Points a day on 3 ES contracts', 'Just over 3']
    ] },
    { u: 2, title: 'ES contract specifications', pairs: [
      ['Contract unit', '50 dollars × the S&P 500 index'],
      ['Minimum move', '0.25 index point'],
      ['Contract months', 'March, June, September, December'],
      ['Settlement', 'Financial'],
      ['Expiry', '9:30 am Eastern, third Friday of the contract month']
    ] },
    { u: 3, title: 'The four parts of a high-quality trade', pairs: [
      ['Trade idea', 'The edge, context and analysis'],
      ['Entry', 'The timing, close to the stop'],
      ['Stop', 'Where the trade is wrong, known before entering'],
      ['Management', 'Taking the loss or the profit properly']
    ] }
  ],
  diagrams: [

  ],
  questions: [
    { u: 0, q: 'Which three things decide which side of cause and effect a trader ends up on?', o: ['Understanding, memory and compounding', 'Talent, luck and capital', 'Indicators, news and timing', 'Leverage, speed and volume'], a: [0] },
    { u: 0, g: ['m1fail'], q: 'A trader follows the method, sees no result yet, and stops. Which failure is this?', o: ['Quitting too soon', 'Changing what works', 'Over-leveraging', 'Blaming others'], a: [0] },
    { u: 0, g: ['m1fail'], q: 'A trader starts to get results, decides it is because they are special, and begins adding indicators and trading with discretion. Which failure is this?', o: ['Changing what works', 'Quitting too soon', 'Struggling alone', 'Never mastering one method'], a: [0] },
    { u: 0, q: 'Which are reversed failure patterns given in this unit? Select all that apply.', o: ['Specialise in this method', 'Ask for help early', 'Make mistakes early and track them', 'Take full responsibility for results', 'Add new indicators each month', 'Judge progress after 1 to 3 months'], a: [0, 1, 2, 3] },
    { u: 0, q: 'Why does breaking a risk rule matter even when it does little damage on the day?', o: ['It interrupts the compounding', 'It always causes a large loss the same day', 'It changes the market', 'It resets the simulator'], a: [0] },
    { u: 0, q: 'Put the three things to do about the gap between action and result in the order the unit gives them.', f: 's', order: ['Stay a lifelong student', 'Do not trust memory; verify by tracking the data', 'Accept that time compounds everything'] },
    { u: 1, q: 'Put the three steps of the path in order.', f: 's', order: ['Finish learning the method on a simulator', 'Pass one evaluation and get the first payout', 'Scale up without changing anything'] },
    { u: 1, q: 'After 20 trades on the simulator, the P&L is negative. What should happen next?', o: ['Stay at this step and find out why', 'Move on to an evaluation', 'Increase the size to win it back', 'Switch to a different method'], a: [0] },
    { u: 1, q: 'Which statements about evaluations are true? Select all that apply.', o: ['An evaluation trades someone else\'s money', 'Its cost is small and capped', 'The first one is for proof of concept and momentum', 'Focus on one at a time, or one to three at most', 'Stack as many as possible while they are discounted', 'The first one is for building wealth'], a: [0, 1, 2, 3] },
    { u: 1, q: 'A good living needs about 500 dollars a trading day. On 3 ES contracts, about how many points a day is that on average?', o: ['Just over 3', '10', '50', '1'], a: [0] },
    { u: 1, q: 'What does the unit say about trying to be impressive?', o: ['Trading on ego is where things go wrong', 'It is needed to reach the goal', 'It is how tops and bottoms are caught', 'It is the reason for scaling up'], a: [0] },
    { u: 1, q: 'Rank these by the money they represent, largest first.', f: 'r', order: ['A good life, per month', 'Per week', 'Per trading day', 'One ES point on one contract'] },
    { u: 2, q: 'Which are reasons the course gives for trading futures? Select all that apply.', o: ['Well regulated', 'Traded on a central exchange, so prices are transparent', 'Highly liquid', 'The pattern day trader rule does not apply', 'There is no risk from leverage', 'The venue trades against its customers'], a: [0, 1, 2, 3] },
    { u: 2, g: ['m1micro'], q: 'What is one tick on the micro S&P (MES) worth?', o: ['1.25 dollars', '12.50 dollars', '5 dollars', '0.25 dollars'], a: [0] },
    { u: 2, q: 'Crude oil (CL) moves from 100.00 to 100.03. How much is that per contract?', o: ['30 dollars', '3 dollars', '300 dollars', '0.30 dollars'], a: [0] },
    { u: 2, g: ['m1micro'], q: 'Which statements about micro contracts are true? Select all that apply.', o: ['Start on micros, whatever the capital or experience', 'Fees cost about three times more per tick', 'They are for learning and earning, not for scaling', 'Analysis is done on the full-size contract', 'Scale up by trading 40 micros instead of 4 full-size contracts', 'They have different trading hours from the full size'], a: [0, 1, 2, 3] },
    { u: 2, q: 'A position moves against the account and falls below the margin requirement. What happens?', o: ['The broker closes it', 'The exchange lends the difference', 'The position is kept until expiry', 'The margin requirement is lowered'], a: [0] },
    { u: 2, q: 'Which month letter does ES use for September?', o: ['U', 'H', 'M', 'Z'], a: [0] },
    { u: 3, q: 'What is an edge?', o: ['Repeatable action that has been seen before, where what is most likely to happen next is known', 'A trade that cannot lose', 'Any indicator signal', 'A level where price always turns'], a: [0] },
    { u: 3, q: 'Put the four parts of a high-quality trade in the order the unit gives them.', f: 's', order: ['The trade idea', 'The entry', 'The stop', 'The management'] },
    { u: 3, q: 'Which are common sources of frustration named in this unit? Select all that apply.', o: ['No idea or edge: chasing and overtrading', 'Entering too early or too late', 'No clear stop', 'Not taking the stop', 'Micromanaging a winner', 'Taking only trades with an edge'], a: [0, 1, 2, 3, 4] },
    { u: 3, q: 'The market only ever does which of these?', o: ['Balances, moves into imbalance, and balances again', 'Trends in one direction until expiry', 'Moves at random', 'Follows the news'], a: [0] },
    { u: 3, q: 'On one day, several low volume nodes were tested in turn, and each test played out differently. What does this show?', o: ['The same idea shapes up differently every time', 'Low volume areas never hold', 'Levels should be ignored after one test', 'Only the first test can be traded'], a: [0] },
    { u: 3, q: 'According to the unit, what is there to do most of the time?', o: ['Nothing: there are only small pockets with something to do', 'Look for a new trade every few minutes', 'Adjust the stop on every candle', 'Scan other products for setups'], a: [0] }
  ]
});
