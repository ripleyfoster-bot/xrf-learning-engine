/* Reader chapters for Volume Profile Edges (m4u0, m4u1, m4u2, m4u3).
   Source documents: D1 course transcript of Korbs' trading programme (revision not stated, 252 pages as rendered);
   D2 strategy study pack (revision not stated, 24 pages). Facts from these only.
   Rewritten in our own words, order, tables and drawings by Ripley Foster (XRF Systems).
   Made with Course Forge 0.2.0 to Content Pack Spec v0.4. */
self.COURSE_READER = self.COURSE_READER || { title: 'Course notes', subtitle: 'Read the notes, or have them read to you', chapters: [] };

self.COURSE_READER.chapters.push({
  id: 'm4u0', mod: 'm4', unit: 0,
  title: 'The shape of the day and the morning prep',
  blocks: [
    ['p', 'A trading day is not an endless stream of chances. It has four parts. The setup, the range extension and the end of day each usually offer about one thing to do; the afternoon lull offers little. However, knowing the parts of the day is what lets a trader wait for that one thing and ignore the rest.'],
    ['h', 'The four parts of the day'],
    // CHECK: desc. times from transcript pp 176-178.
    { fig: 'diagram', alt: 'The four parts of a trading day', cap: 'Figure 1: The four parts of the S&P day (Eastern time).',
      desc: 'A white panel with a timeline across the top marked 9:30, 11, 12, 2, 3:30 and 4. Below it, four boxes in steps. "Setup" from 9:30, with the note "9:30 to 11:00 at latest". "Extension", overlapping the end of setup, with the note "Range extension, about 10:30 to 12:00". "Afternoon lull" from 12 to 2, with the note "12:00 to 2:00, careful". "End of day" from 2 to 3:30, with the note "2:00 to 3:30". A dashed red box from 3:30 to 4 is labelled "3:30 to 4: off screens".',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" font-family="system-ui, sans-serif"><rect x="1" y="1" width="358" height="198" rx="8" fill="#ffffff" stroke="#d6d2c8"/><rect x="20.0" y="40" width="73.8" height="24" rx="4" fill="#e6ebea" stroke="#2b2b2b" stroke-width=".8"/><text x="24.0" y="55" font-size="9" fill="#2b2b2b">Setup</text><text x="97.8" y="55" font-size="8" fill="#5d6878">9:30 to 11:00 at latest</text><rect x="69.2" y="76" width="73.8" height="24" rx="4" fill="#e6ebea" stroke="#2b2b2b" stroke-width=".8"/><text x="73.2" y="91" font-size="8" fill="#2b2b2b">Extension</text><text x="147.1" y="91" font-size="8" fill="#5d6878">Range extension, about 10:30 to 12:00</text><rect x="143.1" y="112" width="98.5" height="24" rx="4" fill="#f4f6f6" stroke="#2b2b2b" stroke-width=".8"/><text x="147.1" y="127" font-size="9" fill="#2b2b2b">Afternoon lull</text><text x="245.5" y="127" font-size="8" fill="#5d6878">12:00 to 2:00, careful</text><rect x="241.5" y="148" width="73.8" height="24" rx="4" fill="#e6ebea" stroke="#2b2b2b" stroke-width=".8"/><text x="245.5" y="163" font-size="9" fill="#2b2b2b">End of day</text><text x="182.3" y="163" font-size="8" fill="#5d6878">2:00 to 3:30</text><rect x="315.4" y="148" width="24.6" height="24" rx="4" fill="none" stroke="#b3261e" stroke-width=".8" stroke-dasharray="3 2"/><text x="262" y="186" font-size="8" fill="#b3261e">3:30 to 4: off screens</text><line x1="20" y1="30" x2="340" y2="30" stroke="#2b2b2b" stroke-width=".6"/><line x1="20.0" y1="27" x2="20.0" y2="33" stroke="#2b2b2b" stroke-width=".6"/><text x="14.0" y="22" font-size="8.5" fill="#2b2b2b">9:30</text><line x1="93.8" y1="27" x2="93.8" y2="33" stroke="#2b2b2b" stroke-width=".6"/><text x="87.8" y="22" font-size="8.5" fill="#2b2b2b">11</text><line x1="143.1" y1="27" x2="143.1" y2="33" stroke="#2b2b2b" stroke-width=".6"/><text x="137.1" y="22" font-size="8.5" fill="#2b2b2b">12</text><line x1="241.5" y1="27" x2="241.5" y2="33" stroke="#2b2b2b" stroke-width=".6"/><text x="235.5" y="22" font-size="8.5" fill="#2b2b2b">2</text><line x1="315.4" y1="27" x2="315.4" y2="33" stroke="#2b2b2b" stroke-width=".6"/><text x="309.4" y="22" font-size="8.5" fill="#2b2b2b">3:30</text><line x1="340.0" y1="27" x2="340.0" y2="33" stroke="#2b2b2b" stroke-width=".6"/><text x="334.0" y="22" font-size="8.5" fill="#2b2b2b">4</text></svg>' },
    { fig: 'table', cap: 'Table 1: The parts of the day (S&P, Eastern time)', head: ['Part', 'When', 'What usually happens'], rows: [['Setup', 'First 15 to 90 minutes; often the first 30 to 45; clear by 9:45 to 11:00 at the latest', 'The open shows whether anyone is driving: a trend forming, or two-sided chop. If there is a driver, be very careful fighting it. Often one good idea surfaces here.'], ['Range extension', 'From about the first hour to two and a half hours (about 10:30 to 12:00)', 'It is uncommon for the whole day\'s range to be set in the first hour, so the early range usually extends. Once a trend is clear it is usually not over: expect more continuation, or a dramatic reversal. Often another opportunity.'], ['Afternoon lull', 'About 12:00 to 2:00', 'The morning has done its work. Volume drops, and 90 minutes to 2 hours of hard-to-read chop is normal. Little edge. Be careful.'], ['End of day', 'About 2:00 to 3:30', 'Volume returns, with end-of-day positioning into the close. Usually another opportunity.'], ['The close', '3:30 to 4:00', 'No reason to be trading: wild moves and no edge.']] },
    ['p', 'One or two trades a day is normal. Any day can be different, of course. It is fine to trade only the morning or only the afternoon; trading the whole session just means being careful in the lull.'],
    ['h', 'The daily workload'],
    ['p', 'Pressing the buttons while the market is open is not most of the work. Every day also needs a pre-market prep, real-time observations, a reflection after the session, and a process for tracking the numbers. Without them, a lot of valuable information is lost.'],
    ['h', 'The morning prep'],
    ['p', 'How something begins is how it tends to go. Doing random things in a random order before the open, or no prep at all, carries into the session. A fixed routine sets the tone for a focused, structured day.'],
    ['ol', ['Date and today\'s focus: one performance objective, not a P&L target. For example, if overtrading is the issue, take only high-quality trades and be patient. When starting out, the focus is simply to track data and observe. A focus can stay the same for weeks.', 'News events: check the economic calendar and note the times that matter (see the next unit).', 'Analysis, in order: overnight, monthly, weekly, then the most recent sessions. The prep screen has six panels: overnight, regular hours (for microcomposites), composite profile, monthly, weekly and daily.', 'Mark the trigger levels on the chart, not on paper.', 'Write the general notes and the trade ideas for the day.']],
    ['note', 'Stay open-minded while gathering the information. A brain that finds something it wants to be true looks for support and ignores the rest. Observe first; only then form views and trade ideas.'],
    ['h', 'Reading each timeframe'],
    ['ul', ['Overnight: how big was the range, where did it start and where is it now, and was it bullish, bearish, balanced, wide or muted? If there is nothing important, note "muted" and move on. Do not force importance.', 'Monthly and weekly: where is price relative to value? Exploring new prices, holding value, or pushing away?', 'Most recent sessions (regular hours): what has the market actually been doing?']],
    ['p', 'Write a short code for who is in control on each timeframe: L for longs, S for shorts, B for balance, or a mix such as "B, slightly L". Then compare them for alignment.'],
    ['h', 'Worked example: a Monday'],
    { fig: 'table', cap: 'Table 2: A Monday prep', head: ['Timeframe', 'Observation', 'Code'], rows: [['Overnight', 'Muted, only a 23-point range, slightly bullish', 'L'], ['Monthly', 'Very bullish: blasted out of last month\'s value, exploring higher', 'L'], ['Weekly', 'Week just begun; outside last week\'s value, exploring higher', 'L'], ['Recent sessions', 'A big gap and go, another gap and go, opened straight up again; first small dip in a while; nothing given back below the open', 'L']] },
    ['p', 'Everything points the same way: longs in control. Then the levels go on the chart: the weekly value area high being explored above, the previous month\'s value, any significant LVNs or HVNs from the composite, and important daily levels. Mark each as a small area about 2 points tall, not a single price. Keep the chart uncluttered.'],
    ['h', 'Three questions before every trade'],
    ['ol', ['What is the trade idea? If it cannot be named and explained, or is not one of the edges, stop. A mistake is coming.', 'Where is the stop?', 'Where is the entry?']],
    ['p', 'In the trade-ideas notes, short codes save space: for example VF for VWAP Flow or PR for POC Return, with a line such as "enter at VAL, take it to VWAP".'],
    ['h', 'During and after the session'],
    ['ul', ['Real-time observations: number them (O1, O2, and T1, T2 for trades) and mark the time on the chart (a hotkey date marker works). Note feelings as well as trades: the urge to trade with no idea, fear, entering late or early, a perfect trade. It keeps the trader present and builds a record that memory will not.', 'End-of-day ritual: a short recap, two or three victories, the struggles, and the plan for tomorrow: what to change so today\'s mistake is not repeated.']]
  ]
});

self.COURSE_READER.chapters.push({
  id: 'm4u1', mod: 'm4', unit: 1,
  title: 'News and the economic calendar',
  blocks: [
    ['p', 'This method does not trade the news. However, medium and high-impact news moves the market, so its timing must be known every day. The aim is never to be caught in a trade when it hits.'],
    ['h', 'The calendar'],
    ['ul', ['A free economic calendar is used (tradingeconomics.com/calendar). Bookmark it and check it every day.', 'Impact filter: one star shows everything, two stars show medium and high, three stars show high only. Low-impact events are plain text, medium are bold, high are red.', 'Set the time zone to the trader\'s own.']],
    ['h', 'Filtering it down'],
    ['ol', ['Ignore low-impact events.', 'Ignore events outside the hours actually traded. The exception: high-impact US data at 8:30 am Eastern, such as Friday\'s jobs report (non-farm payrolls). It can turn the overnight picture upside down, so finish the day\'s plan only after it is out.', 'Note the times of what is left on the morning prep. Group repeats, for example "10:15, 10:45, 11:00, 1:30: Fed speakers". Fed speakers can also cause volatility, so their times need the same care.']],
    ['p', 'Most days that leaves none, one or a small handful of times to watch.'],
    ['h', 'The weekly look-ahead'],
    ['p', 'On Monday, look over the whole week, then refresh each day. The two biggest events to know in advance are FOMC (Wednesdays at 2 pm Eastern) and the jobs data (Fridays at 8:30). The days before them can trade strangely, so a Wednesday FOMC can make Monday and Tuesday a little off.'],
    ['h', 'Around a release'],
    ['ol', ['Five to ten minutes before a medium or high-impact release (especially high), be flat: no open positions and no new entries.', 'Markets often go quiet just before a release, so a trade put on then rarely gets going, and the release itself is a coin toss. That is not a strategy.', 'Wait for the release, then a good minute more. The reaction is usually fast but can take up to about a minute.', 'A non-event: trade normally. A dramatic move: wait for the volatility to die down, then trade the normal edges.']],
    ['p', 'The size of the reaction depends on the event\'s importance and on the number itself, compared with the forecast and the previous figure. A big miss or beat can cause a huge move. A number in line with expectations is usually already priced in.'],
    ['note', 'There are ways to trade news volatility, but they are more advanced and not part of this method. Consistent results do not need them.'],
    ['p', 'Energy news (around 11:00 on some days) matters most to anyone trading crude oil.']
  ]
});

self.COURSE_READER.chapters.push({
  id: 'm4u2', mod: 'm4', unit: 2,
  title: 'Reviews, observations and KPIs',
  blocks: [
    ['p', 'Trading is a business, and every business tracks a few key numbers. However, the numbers guide behaviour after the fact. They are never something to trade for in the moment.'],
    ['h', 'Six key performance indicators'],
    { fig: 'table', cap: 'Table 1: The six KPIs', head: ['KPI', 'Meaning'], rows: [['P&L', 'Money won or lost'], ['Win percentage', 'Share of trades that win (the loss rate is the rest: 70% wins means 30% losses)'], ['Average winner', 'Average size of a winning trade'], ['Average loser', 'Average size of a losing trade'], ['Largest win', 'Single biggest winning trade'], ['Largest loss', 'Single biggest losing trade']] },
    ['p', 'More can be tracked (time of day, average size, time held), but these six are the minimum. Too many metrics overwhelm most people, and then nothing gets tracked at all.'],
    ['h', 'Where the data comes from'],
    ['p', 'The charting package keeps the trade history (in Sierra Chart, the trade activity log under the Trade menu). It is clunky to read there, so use a spreadsheet, pen and paper, or a trade journal such as the one in the Trading Assistant app. The method matters less than sticking to it.'],
    ['h', 'How often'],
    ['p', 'Look at the numbers in samples, not trade by trade. Once a week is a good rhythm, even if trades are uploaded daily.'],
    ['h', 'Reading the numbers'],
    ['ul', ['P&L: positive means the right direction; negative needs looking into.', 'Win rate: for this style, over 40%, usually somewhere between 40% and the mid-60s. High 70s or 80s is unlikely.', 'Win rate and average win trade off: taking profits sooner raises the win rate and shrinks the average win; holding longer does the opposite. Both styles work.', 'The average winner must be bigger than the average loser. Example: average win 200 dollars, average loss 180. Too close, so hold winners longer or cut losers smaller. Cutting winners short is very common.', 'The largest loss can wipe out everything else. Example: 68% wins, average win 400 dollars, average loss 150, largest win 600, largest loss 3,000. One trade crushes the progress, so look at the risk plan and execution.', 'A win rate of 30% where the style needs over 60% points to overtrading, bad trades, missed good trades or impatience.']],
    ['note', 'Do not trade with the statistics in mind, for example cutting winners early to lift the win rate. Perform as well as possible, then use the numbers to decide what to change, as an athlete would.'],
    ['h', 'The four-minute trade review'],
    ['p', 'A short review of one trade a day, in three to five minutes. Small, consistent actions outperform occasional big efforts: dew dripping every morning wears away iron.'],
    { fig: 'table', cap: 'Table 2: The four-minute review', head: ['Section', 'What goes in'], rows: [['Product', 'What was traded'], ['Risk taken', 'The most the trade actually went against the position, in dollars, not the risk planned. A trade that never went red took 0 risk.'], ['Outcome', 'The result in dollars'], ['Context', 'A couple of lines on why the trade was taken. If there was no context, the idea was poor.'], ['Trade idea', 'Which edge, and the plan'], ['Success', 'One thing to be proud of'], ['Improvement', 'One thing to do better next time'], ['Screenshot', 'The chart, marked up in the charting package; a standard HD screenshot fits']] },
    ['p', 'Example of risk taken: 3 contracts that went 2 points against before working is 300 dollars of risk taken, whatever the planned stop was. If only one of the three numbers is tracked, it should be risk taken.'],
    ['ul', ['Do it for 30 trades or 30 days and judge the difference.', 'Mostly review trades done well, to do more of what worked.', 'On a day that was simply awful, skipping occasionally is fine. However, it should be rare. When things go wrong is exactly when the review helps most.']]
  ]
});

self.COURSE_READER.chapters.push({
  id: 'm4u3', mod: 'm4', unit: 3,
  title: 'Personal performance',
  blocks: [
    ['p', 'Trading is a performance, and results follow how well the trader performs as a person. However, the basics that matter most (sleep, movement, meditation, diet) are simple to name and very hard to do every day. Top performers have whole teams to make them do it.'],
    ['h', 'Sleep'],
    ['p', 'Good sleep brings sharper attention, less anxiety and fewer missed details. Poor sleep, even for one night, brings scattered focus, a quicker slide into tilt and reacting, and more missed details. Most people believe they sleep well without any data to show it. Track it: a sleep tracker such as an Oura ring gives a readiness score. Under 80, expect those problems; 80 and above, the benefits.'],
    ['ol', ['No caffeine after 1 pm. It stays in the system for many hours.', 'Sleep cool: around 65°F (about 18°C) or below, nearer 60°F (about 16°C) is better. Being even slightly hot harms sleep.', 'At least seven hours actually asleep; eight is usually better. That can take nearly eight hours in bed.', 'Go to bed with an empty stomach: no food in the two to three hours before bed, so the body can do its repair work. For a 10 pm bedtime, stop eating at 7.']],
    ['h', 'Stressing the body'],
    ['p', 'Long hours at a desk, often tense, cause stiffness and odd pains, and a sluggish mind. A short daily routine of stretching and simple exercise, with no equipment, gets the blood flowing and the brain working. Three to five sessions a week build mobility, posture and fitness.'],
    ['h', 'Meditation'],
    ['p', 'Every action starts as an impulse: to jump into a trade, to get out of a good one, to stay in a failed one. Impulses cannot be removed, but they can be caught before acting. Meditation trains exactly that, and also raises general awareness. Even experienced traders still feel the urge to exit working trades; the skill is not acting on it.'],
    ['ol', ['Twenty minutes every day. Sit comfortably, not reclined. Set a timer and close the eyes.', 'Focus on the tip of the nose and the breath.', 'Ignore the itches and urges. Do not move.', 'When the mind drifts, catch it and bring it back to the nose. The aim is not a mind that never wanders, but catching it ever faster.', 'If twenty minutes is too hard, start with keeping the body completely still for twenty minutes, whatever the mind does.']],
    ['p', 'It cannot be practised while trading. It has to be trained off the screens.'],
    ['h', 'Diet'],
    ['ul', ['Eat clean: what goes in decides energy, focus and attention.', 'Alcohol: limit it, or cut it out if stopping at one is hard. A heavy Saturday can mean a wasted Sunday and a foggy mind until about Thursday; poor Mondays and Tuesdays can trace back to it.', 'Sugar: it brings brain fog much like alcohol, often into the next day.', 'Lean meat such as chicken, plenty of vegetables, and enough protein, allowing for any personal dietary needs.']],
    ['h', 'The 30-day tracker'],
    { fig: 'table', cap: 'Table 1: Daily performance tracker', head: ['Column', 'Record'], rows: [['Date', 'The day'], ['Wake time', 'When the day started'], ['Exercise', 'Yes or no'], ['Clean diet', 'Yes or no'], ['Meditation', 'Minutes'], ['Screen time', 'Time spent on the trading business: reviews, chart replay, study'], ['Performance', 'How the day went, on the screens and in life'], ['Mindset', 'Something positive fed to the mind: a book, scripture, audio, goals'], ['Bed time', 'When the day ended']] },
    ['p', 'Fill it in for 30 days, whatever the mood. Most people stop after three or four days without noticing. Do not be hard on that; just fight to keep going. Thirty days of it builds the discipline a trading business needs. Someone without the discipline to get up at a set time will not have the discipline to run a successful trading business.'],
    ['h', 'With thanks'],
    ['p', 'The method in this course was learned from Korbs. Sincere thanks for his teaching and mentorship, which shaped everything in these notes.']
  ]
});
