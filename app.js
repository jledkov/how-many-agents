(function () {
  'use strict';

  const KEY = 'how-many-agents';
  const VERSION = '1.0.0';
  const SITE = 'how-many-agents.ledkov.design';
  const store = {
    get(k, d, session) {
      try {
        const v = (session ? sessionStorage : localStorage).getItem(KEY + '.' + k);
        return v === null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set(k, v, session) {
      try { (session ? sessionStorage : localStorage).setItem(KEY + '.' + k, JSON.stringify(v)); } catch (e) {}
    },
    del(k, session) {
      try { (session ? sessionStorage : localStorage).removeItem(KEY + '.' + k); } catch (e) {}
    }
  };

  const LADDER = [
    { name: 'Gated', agents: 0, zapier: null, shapiro: 'L0 · Spicy autocomplete' },
    { name: 'Assisted', agents: 1, zapier: 'Capable', shapiro: 'L1–2 · The junior developer' },
    { name: 'Parallel', agents: 10, zapier: 'Adoptive', shapiro: 'L3 · The developer' },
    { name: 'Supervised autonomy', agents: 100, zapier: 'Transformative', shapiro: 'L4 · The engineering team' },
    { name: 'AI-native', agents: 1000, zapier: 'Transformative', shapiro: 'L5 · The dark software factory' }
  ];
  const agentsLabel = (n) => n === 0 ? '0' : n === 1 ? '1' : n === 1000 ? '1000+' : '~' + n;
  const GENERAL_IDS = ['A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'];
  const ROLE_IDS = { d: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'], e: ['E1', 'E2', 'E3', 'E4', 'E5', 'E6'], m: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'] };
  const SOURCE_URLS = {
    cherny: 'https://claude.ai/artifact/QhDZmzvWmorjQD65d1Emxa',
    zapier: 'https://zapier.com/blog/ai-fluency-rubric/',
    shapiro: 'https://www.danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/',
    yegge: 'https://www.oreilly.com/radar/steve-yegge-wants-you-to-stop-looking-at-your-code/',
    nielsen: 'https://jakobnielsenphd.substack.com/p/ai-maturity',
    uxcel: 'https://uxcel.com/blog/ai-adoption-levels-for-product-teams-practical-guide',
    figma: 'https://www.figma.com/blog/measuring-the-impact-of-ai/',
    designlab: 'https://designlab.com/blog/ai-in-ux-product-design-trends-2026',
    notion: 'https://www.notion.com/a-new-shape-for-work'
  };

  const L10N = {
    en: {
      locale: 'en-GB',
      ui: {
        welcome: 'How much of your work does AI do without you?',
        welcomeNote: 'A 13-question quiz for designers, developers and managers. You get a step on Boris Cherny\'s ladder, a card to share, and three actions that move you up. Answers stay in this browser.',
        continue: 'Continue',
        langTitle: 'Choose your language',
        langHint: 'You can change this in settings.',
        title: 'How much of your work does AI do without you?',
        intro: '13 questions, about 3 minutes. Find your step on Boris Cherny\'s ladder and what it takes to climb higher.',
        who: 'Who are you',
        friendLabel: 'Someone sent you their result',
        friendLine: (n, name) => 'Your colleague — Step ' + n + ' · ' + name + '.',
        andYou: 'And you?',
        resume: 'Continue the test',
        resumeSub: (n) => 'Question ' + n + ' of 13',
        lastSub: (when) => 'Last result' + (when ? ' · ' + when : ''),
        back: 'Back',
        general: 'General',
        countLabel: 'agents working for you',
        counting: 'Working out your step…',
        yourResult: 'Your result',
        myCompany: (n) => 'My company — Step ' + n,
        ahead: (n) => 'I\'m ' + n + ' step' + (n === 1 ? '' : 's') + ' ahead of my company',
        almost: (n) => 'Almost Step ' + n,
        gate: (m, g) => 'Your answers put you closer to Step ' + m + ', but ' + (g === 'parallel' ? 'your tasks don\'t run in parallel yet' : 'your work doesn\'t run in the background yet') + '. That\'s what\'s holding you back — see the first step below.',
        stepsTo: (n) => '3 steps to Step ' + n,
        whereNext: 'Where to go from here',
        ladders: 'On other ladders',
        zapierSub: 'Zapier, AI Fluency Rubric',
        shapiroSub: 'Dan Shapiro, The Five Levels',
        progress: 'Progress',
        share: 'Share',
        saveImage: 'Save image',
        compare: 'Compare with a colleague',
        compareSeen: 'Compare with your colleague',
        compareSub: 'Your colleague takes the test from the link and sees the comparison.',
        read: 'Further reading',
        restart: 'Take it again',
        installSub: 'Add it to your home screen to compare your progress in a month.',
        install: 'Install',
        installIos: 'Share, then Add to Home Screen.',
        settings: 'Settings',
        toResult: 'Back to result',
        readTitle: 'Where this ladder comes from and what to read next',
        myResult: 'My result',
        youAndThem: 'You and your colleague',
        you: 'You', them: 'Colleague',
        yourCompany: 'your company', theirCompany: 'their company',
        diffs: 'Key differences', noDiffs: 'No differences', noDiffsText: 'You answered all the shared questions the same way.',
        youPrefix: 'You: ', themPrefix: 'Colleague: ',
        language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', auto: 'Auto',
        history: 'History', historyEmpty: 'Nothing yet — take the test.',
        exportData: 'Export', importData: 'Import',
        del: 'Delete my data', delConfirm: 'Sure? Tap again to delete', delSub: 'Language, theme and history are stored only in this browser.',
        about: 'About', aboutText: 'Made by Ivan Ledkov with Grok Build.',
        privacy: 'Your answers never leave your browser — we collect nothing.',
        tLinkCopied: 'Link copied — send it to a colleague',
        tImageCopied: 'Image copied — paste it into your post',
        tImageSaved: 'Image saved',
        tCopyFail: 'Couldn\'t copy',
        tDeleted: 'Data deleted',
        tExported: 'Data exported',
        tImported: 'Data imported',
        tImportFail: 'Couldn\'t import that file',
        today: 'today', yesterday: 'yesterday', daysAgo: (d) => d + ' days ago',
        post: (n, name, c) => 'My How Many Agents result — Step ' + n + ' · ' + name + '. My company — Step ' + c + '. How many agents work for you?',
        updated: 'Updated. Reload for the latest version.'
      },
      roles: {
        d: { title: 'Designer', hint: 'product, UX, UI, brand', block: 'Design', who: 'designer' },
        e: { title: 'Developer', hint: 'frontend, backend, mobile, infra', block: 'Engineering', who: 'developer' },
        m: { title: 'Manager', hint: 'product, project, team lead', block: 'Management', who: 'manager' }
      },
      q: {
        A2: ['What\'s AI access like at your company?', ['AI is banned, or there\'s only an approved chat and nowhere to put the output but your own computer', 'There\'s company access to assistants, one per person', 'Agents are allowed, with auto mode and parallel work', 'Agents are connected to internal data — wiki, code, tickets; there are shared skills', 'The company builds its processes around agents; most routine work is automated']],
        A3: ['What slows down your work with AI the most right now?', ['Getting access — it\'s not allowed at work', 'I have to check every answer and sit next to the AI while it works', 'I can\'t keep up reviewing everything AI produces', 'Not sure I can trust AI to work unsupervised; costs keep growing', 'Finding what else to automate']],
        A4: ['How do you look at what AI produces?', ['I barely use AI at work', 'I read and check every line and every edit', 'I only look at the final result: AI checked its own work first', 'I spot-check; when something\'s off, I ask what context was missing', 'I only look at exceptions and signals; everything else just runs']],
        A5: ['Does AI work when you\'re away from your computer?', ['No, there\'s barely any AI in my work', 'No, AI only works while I\'m in the chat', 'I kick off tasks and come back to finished work', 'Some tasks run on a schedule or a trigger, on their own', 'Agents launch other agents and tasks themselves']],
        A6: ['On a normal day, how many tasks does AI run for you at once?', ['None', 'One', 'Several in parallel, up to ~10', 'Dozens, including background ones', 'I don\'t count — it\'s a system']],
        A7: ['AI made a mistake. What do you do?', ['I finish it myself, without AI', 'I redo it myself or ask again in the chat', 'I refine the prompt and rerun', 'I fix the instructions, skill or context so it doesn\'t happen again', 'I add a check — an eval or a guardrail — so the system catches it next time']],
        A8: ['Are your AI setups shared with the team?', ['I don\'t have any', 'Yes, but only I use them', 'I share prompts', 'Shared skills and instructions', 'Shared “factories” with an owner and monitoring']],
        D1: ['How do you explore directions?', ['By hand in Figma', 'I ask AI for ideas and references in a chat', 'I run several AI generations or prototypes in parallel and pick the best', 'Agents generate options from a brief, within the design system', 'I set the intent and principles; agents make and polish, I review exceptions']],
        D2: ['How do you prototype?', ['Static mockups', 'One AI prototype, iterating in a chat', 'Several prototypes in parallel', 'Agents build prototypes from real design-system components', 'The path from prototype to production is automated']],
        D3: ['How are your design system and AI connected?', ['They aren\'t', 'I paste screenshots and rules into the chat', 'AI has access to tokens and components and checks itself', 'The design system is described as skills; agents find inconsistencies and update components', 'Agents evolve the system; I approve the principles']],
        D4: ['How do design QA and handoff work?', ['I check by hand', 'I ask AI to review a screen', 'An agent checks accessibility, contrast and spacing before my review', 'Agents regularly compare production with the designs in the background and file issues', 'Drift gets fixed automatically; I get a report']],
        D5: ['How do you handle research and copy?', ['All by myself', 'AI summarizes interviews when I ask', 'Parallel synthesis plus copy options', 'New interviews are synthesized into an insights repository on their own', 'Insights → hypotheses → design tasks flow on their own']],
        D6: ['Where do your taste and style live?', ['Only in my head', 'I explain them in every prompt', 'In saved instructions or a project', 'In a style-guide skill shared with the team', 'In criteria (evals): agents judge quality on their own']],
        E1: ['How many agent sessions run at the same time?', ['None', 'One', '5–10, each in its own worktree', 'Subagents and fan-out: loops, batches, routines', 'Most agents are launched by AI itself']],
        E2: ['How do you read agent code?', ['I write the code myself', 'I read every diff', 'I review final diffs after the agent has checked itself', '“Did I read the code?” has become “what context was missing?”', 'I monitor by exception']],
        E3: ['How does verification work?', ['By hand', 'I run the tests myself', 'The agent runs tests, lint, build and e2e itself', 'Automated code and security review by default', 'Guardrails by type of work: automated lanes kept apart from the ones that need a human']],
        E4: ['How are permissions set up?', ['No agents', 'I approve every action', 'Auto mode is always on', 'Sandbox and classifier tuned for the team', 'Different policies for different kinds of automation']],
        E5: ['What happens to the maintenance backlog?', ['It piles up', 'I work through it with AI when I have time', 'A week\'s backlog is one day of orchestration', 'Cleanup runs continuously in the background', 'A quarterly migration is a “kick it off and check in” workflow']],
        E6: ['How do agents get context?', ['They don\'t', 'I paste it into the chat', 'From instructions in the repo', 'They read code, wiki and discussions; standards live in skills', 'They find and update context themselves']],
        M1: ['How do you write docs — PRDs, status updates, emails?', ['I write them myself', 'AI drafts, I edit everything', 'Several drafts in parallel, AI checks them against data, I read the final', 'Weekly status updates assemble themselves from the workspace', 'I set goals; communication runs itself, I review exceptions']],
        M2: ['How do research and analytics work?', ['All by myself', 'I ask AI one question', 'Parallel research and data questions', 'A “data factory”: the team asks, an agent answers with sources, we spot-check', 'AI finds important signals and brings them to me']],
        M3: ['What happens with meetings?', ['Notes by hand', 'Summaries when I ask', 'Auto-notes and action items', 'Notes file themselves into projects; tasks get created and tracked', 'Agents prep meetings and run follow-ups']],
        M4: ['How do processes run — feedback triage, onboarding, reports?', ['By hand', 'AI helps now and then', 'A few processes are semi-automated', '“Factories” on a schedule or trigger that the team uses', 'Agents run most processes; I redesign them']],
        M5: ['How does your team work with AI?', ['No expectations', 'I encourage enthusiasts', 'Shared prompts and skills', 'Shared factories with owners and monitoring', 'The team structure is designed around agents']],
        M6: ['How do you make decisions?', ['Without AI', 'I ask AI for its opinion', 'AI prepares options with arguments in parallel', 'AI proactively flags risks and opportunities', 'I steer by intent; AI proposes and executes within guardrails']]
      },
      levels: [
        { role: 'Gated', unlock: 'Step 1 unlocks when you get an AI you can actually pair with.' },
        { role: 'You + one agent', unlock: 'Step 2 unlocks when AI checks its own work and you run several tasks at once.' },
        { role: 'Orchestrator', unlock: 'Step 3 unlocks when work runs in the background without you starting it.' },
        { role: 'Manager of managers', unlock: 'Step 4 unlocks when the system catches mistakes instead of you.' },
        { role: 'Steering by intent', unlock: 'There\'s no step above. The only question left is what else to hand off.' }
      ],
      ready: { name: 'Ready', role: 'Ready to start', unlock: 'You already have access. Step 1 is one task you do together with AI.' },
      company: ['AI access is limited by process', 'One assistant per person', 'Agents allowed, parallel work OK', 'Agents connected to internal data', 'Processes are built around agents'],
      step0: {
        access: ['Find a legit way in', 'Check which AI tools are already approved, or pitch a one-task pilot with a clear metric.'],
        first: ['Pick one task for a week', 'Take something you do every week and, for one week, do it only together with AI.']
      },
      steps: {
        d: [
          [null, ['Show AI your layout', 'Ask it to review a current screen: hierarchy, contrast, design-system breaks.'], ['Write your rules down', 'Put your grid, tone and key components in one note and start every chat with it.']],
          [['Explore in parallel', 'Instead of one prototype, spin up 3–5 directions at once and pick the best.'], ['Plug AI into your design system', 'Give it tokens and components so it checks itself, not your screenshots.'], ['Let AI check before you do', 'Accessibility, contrast and spacing get checked by the agent — you only see the final.']],
          [['Put an agent on background duty', 'Have it regularly compare production with your designs and file issues.'], ['Make your taste shared', 'Turn the design system and style guide into skills the whole team uses.'], ['Fix the context, not the output', 'When AI gets it wrong, ask what context was missing and fix the instructions.']],
          [['Turn taste into criteria', 'A set of checks agents use to judge design quality on their own.'], ['Automate the path to production', 'Design-system drift gets fixed automatically — you get a report.'], ['Review exceptions only', 'Decide which signals need you and leave everything else alone.']],
          [['Find the last manual step', 'What in your design process still runs through your hands? That\'s your next factory.'], ['Share your factories', 'Your design-review system will help other teams too.'], ['Revisit your exceptions', 'Which alerts haven\'t you opened in a while? Those can be automated.']]
        ],
        e: [
          [null, ['Give an agent one whole task', 'A small bug or a test — then read every diff to see how it thinks.'], ['Give the agent context', 'Write one file on how to build, how to test and what your conventions are.']],
          [['Run 3–5 sessions at once', 'Each in its own branch or worktree while you do something else.'], ['Make the agent verify itself', 'It runs tests, lint and build on its own — you only read the final diff.'], ['Stop approving every step', 'Turn on auto mode for safe actions.']],
          [['Schedule the chores', 'Backlog cleanup and dependency updates run in the background, not “when there\'s time”.'], ['Make automated review the default', 'Code and security review run on every change by themselves.'], ['Move standards into skills', 'Connect agents to code, wiki and discussions so they pull context themselves.']],
          [['Turn every mistake into a check', 'If a mistake repeats, add an eval or guardrail so the system catches it.'], ['Split the lanes', 'Separate fully automated work from work that needs a human (prod deploys), each with its own permissions.'], ['Let agents launch agents', 'A big migration becomes “kick it off and check in”, not a quarter of manual work.']],
          [['Count the cost', 'Which agents cost more than they save? Optimize them or turn them off.'], ['Find the last manual step', 'What in your dev cycle still waits for a human for no good reason?'], ['Teach your neighbors', 'Document your lanes and guardrails so another team can copy them in a week.']]
        ],
        m: [
          [null, ['Skip the blank page', 'Start your next PRD or status update from an AI draft and edit it.'], ['Debrief meetings with AI', 'After a meeting, hand AI your notes and ask for decisions and action items.']],
          [['Draft in parallel', 'Several versions at once, AI checks them against the data — you read the final.'], ['Ask in batches', 'Run several research questions and data queries at once, not one by one.'], ['Turn on auto-notes', 'Let meetings turn into notes with action items on their own.']],
          [['Let the status write itself', 'An agent builds the weekly update from your workspace — you just review it.'], ['Build your first “factory”', 'One process on a schedule or trigger — say, feedback triage — with an owner.'], ['Close the meeting loop', 'Notes land in the right projects, tasks get created and tracked without you.']],
          [['Set goals, not tasks', 'Agents prep meetings and run follow-ups — you set the direction.'], ['Let signals come to you', 'AI surfaces risks, data anomalies and slipping metrics on its own.'], ['Redesign the team around agents', 'Every “factory” has an owner and monitoring.']],
          [['Rethink the org chart', 'Which roles exist only because of manual processes?'], ['Find the last manual step', 'Which process does the team still run by hand? That\'s your next factory.'], ['Help your company catch up', 'If your company is lower on the ladder, your setup is its roadmap.']]
        ]
      },
      sources: [
        ['The original', [['Steps of AI Adoption', 'Boris Cherny · July 2026', 'cherny']]],
        ['Other ladders', [['AI Fluency Rubric', 'Zapier', 'zapier'], ['The Five Levels', 'Dan Shapiro · January 2026', 'shapiro'], ['The 8 levels of AI-assisted development', 'Steve Yegge · O’Reilly', 'yegge'], ['AI Maturity in Design', 'Jakob Nielsen', 'nielsen'], ['AI adoption levels for product teams', 'Uxcel', 'uxcel']]],
        ['Research', [['AI report 2026', 'Figma', 'figma'], ['AI in UX & Product Design 2026', 'Designlab', 'designlab'], ['A New Shape for Work', 'Notion', 'notion']]]
      ]
    },
    ru: {
      locale: 'ru-RU',
      ui: {
        welcome: 'How much of your work does AI do without you?',
        welcomeNote: '13 вопросов для дизайнеров, разработчиков и менеджеров. Ты узнаешь ступень на лестнице Boris Cherny, получишь карточку и три шага вверх. Ответы остаются в браузере.',
        continue: 'Дальше',
        langTitle: 'Выбери язык',
        langHint: 'Язык можно поменять в настройках.',
        title: 'Сколько работы AI делает без тебя?',
        intro: '13 вопросов, около 3 минут. Узнаешь свою ступень на лестнице Boris Cherny и что сделать, чтобы подняться.',
        who: 'Кто ты',
        friendLabel: 'Тебе прислали результат',
        friendLine: (n, name) => 'Коллега — Step ' + n + ' · ' + name + '.',
        andYou: 'А ты?',
        resume: 'Продолжить тест',
        resumeSub: (n) => 'Вопрос ' + n + ' из 13',
        lastSub: (when) => 'Последний результат' + (when ? ' · ' + when : ''),
        back: 'Назад',
        general: 'Общее',
        countLabel: 'агентов работает на тебя',
        counting: 'Считаем твою ступень…',
        yourResult: 'Твой результат',
        myCompany: (n) => 'Моя компания — Step ' + n,
        ahead: (n) => 'Я обогнал(а) свою компанию на ' + n + ' ступени',
        almost: (n) => 'Почти Step ' + n,
        gate: (m, g) => 'По ответам ты ближе к Step ' + m + ', но ' + (g === 'parallel' ? 'задачи пока не идут параллельно' : 'работа пока не идёт в фоне') + '. Это и держит — первый шаг ниже.',
        stepsTo: (n) => '3 шага до Step ' + n,
        whereNext: 'Куда расти дальше',
        ladders: 'На других лестницах',
        zapierSub: 'Zapier, AI Fluency Rubric',
        shapiroSub: 'Дэн Шапиро, The Five Levels',
        progress: 'Прогресс',
        share: 'Поделиться',
        saveImage: 'Сохранить картинку',
        compare: 'Сравнить с коллегой',
        compareSeen: 'Сравнение с коллегой',
        compareSub: 'Коллега пройдёт тест по ссылке и увидит сравнение.',
        read: 'Почитать',
        restart: 'Пройти заново',
        installSub: 'Сохрани на главный экран, чтобы через месяц сравнить прогресс.',
        install: 'Установить',
        installIos: 'Нажми «Поделиться», затем «На экран Домой».',
        settings: 'Настройки',
        toResult: 'К результату',
        readTitle: 'Откуда эта лестница и что почитать дальше',
        myResult: 'Мой результат',
        youAndThem: 'Ты и коллега',
        you: 'Ты', them: 'Коллега',
        yourCompany: 'твоя компания', theirCompany: 'компания коллеги',
        diffs: 'Главные различия', noDiffs: 'Различий нет', noDiffsText: 'Вы ответили одинаково на все общие вопросы.',
        youPrefix: 'Ты: ', themPrefix: 'Коллега: ',
        language: 'Язык', theme: 'Тема', light: 'Светлая', dark: 'Тёмная', auto: 'Авто',
        history: 'История', historyEmpty: 'Пока пусто — пройди тест.',
        exportData: 'Экспорт', importData: 'Импорт',
        del: 'Удалить мои данные', delConfirm: 'Точно удалить? Нажми ещё раз', delSub: 'Язык, тема и история хранятся только в этом браузере.',
        about: 'О проекте', aboutText: 'Сделал Иван Ледков вместе с Grok Build.',
        privacy: 'Ответы не покидают браузер — мы ничего не собираем.',
        tLinkCopied: 'Ссылка скопирована — отправь коллеге',
        tImageCopied: 'Картинка скопирована — вставь её в пост',
        tImageSaved: 'Картинка сохранена',
        tCopyFail: 'Не получилось скопировать',
        tDeleted: 'Данные удалены',
        tExported: 'Данные экспортированы',
        tImported: 'Данные импортированы',
        tImportFail: 'Не получилось импортировать файл',
        today: 'сегодня', yesterday: 'вчера', daysAgo: (d) => d + ' дн. назад',
        post: (n, name, c) => 'Мой результат в How Many Agents — Step ' + n + ' · ' + name + '. Моя компания — Step ' + c + '. А сколько агентов работает на тебя?',
        updated: 'Обновилось. Нажми, чтобы перезагрузить.'
      },
      roles: {
        d: { title: 'Дизайнер', hint: 'продукт, UX, UI, бренд', block: 'Дизайн', who: 'дизайнер' },
        e: { title: 'Разработчик', hint: 'фронт, бэк, мобайл, инфра', block: 'Разработка', who: 'разработчик' },
        m: { title: 'Менеджер', hint: 'продукт, проект, руководитель', block: 'Менеджмент', who: 'менеджер' }
      },
      q: {
        A2: ['Как в компании с доступом к AI?', ['AI запрещён или есть только одобренный чат, результат некуда деть, кроме своего компьютера', 'Есть корпоративный доступ к ассистентам, по одному на человека', 'Разрешены агенты, автоматический режим и параллельная работа', 'Агенты подключены к внутренним данным — вики, коду, задачам; есть общие скиллы', 'Компания строит процессы вокруг агентов, большая часть рутины автоматизирована']],
        A3: ['Что сейчас больше всего тормозит твою работу с AI?', ['Сложно получить доступ — на работе нельзя', 'Приходится проверять каждый ответ и сидеть рядом, пока AI работает', 'Не успеваю ревьюить всё, что AI нагенерил', 'Непонятно, можно ли доверить AI работу без присмотра; растут расходы', 'Сложно найти, что ещё отдать на автоматизацию']],
        A4: ['Как ты смотришь на результат работы AI?', ['Почти не использую AI в работе', 'Читаю и проверяю каждую строчку и правку', 'Смотрю только финал: AI сам проверил свою работу до меня', 'Проверяю выборочно; при ошибке думаю, какого контекста не хватило', 'Смотрю только исключения и сигналы, остальное идёт само']],
        A5: ['Работает ли AI, когда ты не за компьютером?', ['Нет, AI в работе почти нет', 'Нет, AI работает, только пока я в диалоге', 'Запускаю задачи и возвращаюсь к готовому', 'Есть задачи по расписанию или по событию, которые запускаются сами', 'Агенты сами запускают других агентов и задачи']],
        A6: ['Сколько задач AI делает для тебя одновременно в обычный день?', ['Ни одной', 'Одну', 'Несколько параллельно, до ~10', 'Десятки, включая фоновые', 'Не считаю — это система']],
        A7: ['AI ошибся. Что делаешь?', ['Дальше делаю сам, без AI', 'Переделываю сам или переспрашиваю в чате', 'Уточняю промпт и перезапускаю', 'Правлю инструкцию, скилл или контекст, чтобы ошибка не повторилась', 'Добавляю проверку — eval или гардрейл, — и система сама ловит такие ошибки']],
        A8: ['Твои AI-наработки общие с командой?', ['Наработок нет', 'Есть, но только у меня', 'Делюсь промптами', 'Общие скиллы и инструкции', 'Общие «фабрики» с владельцем и мониторингом']],
        D1: ['Как ты исследуешь направления?', ['Руками в Figma', 'Прошу у AI идеи и референсы в чате', 'Запускаю несколько AI-генераций или прототипов параллельно и выбираю лучшее', 'Агенты по брифу генерируют варианты в рамках дизайн-системы', 'Задаю намерение и принципы, агенты делают и доводят, я смотрю исключения']],
        D2: ['Как ты прототипируешь?', ['Статичные макеты', 'Один AI-прототип, итерирую в чате', 'Несколько прототипов параллельно', 'Агенты собирают прототипы из реальных компонентов дизайн-системы', 'Путь «прототип → прод» автоматизирован']],
        D3: ['Как связаны дизайн-система и AI?', ['Никак не связаны', 'Вставляю в чат скриншоты и правила', 'AI имеет доступ к токенам и компонентам и сам сверяется', 'Дизайн-система описана скиллами, агенты находят несоответствия и обновляют компоненты', 'Систему развивают агенты, я утверждаю принципы']],
        D4: ['Как проходят дизайн-QA и хэндофф?', ['Сверяю вручную', 'Прошу AI проверить экран', 'Агент сам проверяет доступность, контраст и отступы до моего ревью', 'Агенты регулярно в фоне сверяют прод с макетами и заводят задачи', 'Расхождения чинятся автоматически, я получаю отчёт']],
        D5: ['Как ты работаешь с исследованиями и текстами?', ['Всё сам', 'AI суммирует интервью по запросу', 'Параллельный синтез и варианты текстов', 'Новые интервью сами синтезируются в репозиторий инсайтов', 'Инсайты → гипотезы → задачи дизайна идут сами']],
        D6: ['Где живут твой вкус и стиль?', ['Только в голове', 'Объясняю в каждом промпте', 'В сохранённых инструкциях или проекте', 'В скилле со стайлгайдом, общем для команды', 'В критериях (evals): агенты сами оценивают качество']],
        E1: ['Сколько сессий агентов работает одновременно?', ['Ни одной', 'Одна', '5–10, каждая в своём worktree', 'Сабагенты и фан-аут: циклы, батчи, рутины', 'Большинство агентов запускает сам AI']],
        E2: ['Как ты читаешь код агента?', ['Пишу код сам', 'Читаю каждый дифф', 'Ревьюю финальные диффы после самопроверки агента', 'Вместо «читал ли я код» спрашиваю «какого контекста не хватило»', 'Мониторю по исключениям']],
        E3: ['Как устроена проверка?', ['Вручную', 'Сам запускаю тесты', 'Агент сам гоняет тесты, линт, сборку и e2e', 'Автоматические код- и security-ревью по умолчанию', 'Гардрейлы по типу работы: автоматические дорожки отдельно от тех, где нужен человек']],
        E4: ['Как настроены разрешения?', ['Агентов нет', 'Подтверждаю каждое действие', 'Автоматический режим включён постоянно', 'Песочница и классификатор настроены под команду', 'Разные политики для разных типов автоматизации']],
        E5: ['Что происходит с бэклогом обслуживания?', ['Копится', 'Разбираю с AI, когда есть время', 'Недельный бэклог — это день оркестрации', 'Чистка идёт постоянно в фоне', 'Квартальная миграция — воркфлоу «запустил и проверяешь»']],
        E6: ['Как агенты получают контекст?', ['Никак', 'Вставляю в чат', 'Из инструкций в репозитории', 'Читают код, вики и обсуждения; стандарты лежат в скиллах', 'Сами находят и обновляют контекст']],
        M1: ['Как ты готовишь документы — PRD, статусы, письма?', ['Пишу сам', 'AI делает черновик, я правлю всё', 'Несколько черновиков параллельно, AI сверяет с данными, я смотрю финал', 'Еженедельные статусы собираются автоматически из рабочего пространства', 'Задаю цели, коммуникация идёт сама, смотрю исключения']],
        M2: ['Как устроены ресёрч и аналитика?', ['Всё сам', 'Задаю AI один вопрос', 'Параллельные исследования и вопросы к данным', '«Фабрика данных»: команда спрашивает, агент отвечает с источниками, мы проверяем выборку', 'AI сам находит и приносит важные сигналы']],
        M3: ['Что происходит со встречами?', ['Заметки руками', 'Саммари по запросу', 'Автозаметки и экшн-айтемы', 'Заметки сами раскладываются по проектам, задачи создаются и отслеживаются', 'Агенты готовят встречи и ведут фоллоу-апы']],
        M4: ['Как идут процессы — триаж фидбэка, онбординг, отчёты?', ['Вручную', 'AI помогает в отдельных случаях', 'Несколько процессов полуавтоматизированы', '«Фабрики» по расписанию или триггеру, команда ими пользуется', 'Большинство процессов запускают агенты, я перепроектирую процессы']],
        M5: ['Как команда работает с AI?', ['Ожиданий нет', 'Поощряю энтузиастов', 'Общие промпты и скиллы', 'Общие фабрики с владельцами и мониторингом', 'Структура команды спроектирована вокруг агентов']],
        M6: ['Как ты принимаешь решения?', ['Без AI', 'Спрашиваю мнение AI', 'AI параллельно готовит варианты с аргументами', 'AI проактивно подсвечивает риски и возможности', 'Рулю намерением, AI предлагает и исполняет в рамках гардрейлов']]
      },
      levels: [
        { role: 'Ворота закрыты', unlock: 'Step 1 откроется, когда у тебя появится AI, с которым можно работать в паре.' },
        { role: 'Ты + агент', unlock: 'Step 2 откроется, когда AI начнёт проверять себя сам, а ты — запускать несколько задач сразу.' },
        { role: 'Оркестратор', unlock: 'Step 3 откроется, когда работа пойдёт в фоне — без твоего запуска.' },
        { role: 'Менеджер менеджеров', unlock: 'Step 4 откроется, когда ошибки начнёт ловить система, а не ты.' },
        { role: 'Рулишь намерением', unlock: 'Выше ступени нет. Осталось найти, что ещё отдать агентам.' }
      ],
      ready: { name: 'Ready', role: 'Всё открыто, осталось начать', unlock: 'Доступ уже есть. Step 1 — это одна задача, которую ты делаешь вместе с AI.' },
      company: ['Доступ к AI ограничен процессами', 'Ассистент у каждого, по одному', 'Агенты разрешены, можно параллельно', 'Агенты подключены к внутренним данным', 'Процессы строятся вокруг агентов'],
      step0: {
        access: ['Найди легальный вход', 'Узнай, какие AI-инструменты уже одобрены, или предложи пилот на одну задачу с понятной метрикой.'],
        first: ['Выбери одну задачу на неделю', 'Возьми то, что повторяется каждую неделю, и всю неделю делай это только в паре с AI.']
      },
      steps: {
        d: [
          [null, ['Покажи AI свой макет', 'Попроси разобрать текущий экран: иерархию, контраст, нарушения дизайн-системы.'], ['Запиши свои правила', 'Собери сетку, тон и ключевые компоненты в один текст и давай его в начале каждого диалога.']],
          [['Генерируй направления параллельно', 'Вместо одного прототипа запускай 3–5 вариантов сразу и выбирай лучший.'], ['Подключи AI к дизайн-системе', 'Дай доступ к токенам и компонентам, чтобы он сверялся сам, а не по скриншотам.'], ['Пусть AI проверяет себя до тебя', 'Доступность, контраст и отступы агент проверяет сам — ты смотришь уже финал.']],
          [['Поставь агента в фон', 'Пусть регулярно сверяет прод с макетами и сам заводит задачи на расхождения.'], ['Сделай вкус общим', 'Опиши дизайн-систему и стайлгайд скиллами, которыми пользуется вся команда.'], ['Чини контекст, а не результат', 'Когда AI ошибся, спроси себя, какого контекста не хватило, и поправь инструкцию.']],
          [['Запиши вкус в критерии', 'Набор проверок, по которым агенты сами оценивают качество макетов.'], ['Автоматизируй путь в прод', 'Расхождения с дизайн-системой чинятся сами — ты получаешь отчёт.'], ['Смотри только исключения', 'Договорись, какие сигналы требуют твоего внимания, остальное не открывай.']],
          [['Найди последнее ручное', 'Что в дизайн-процессе всё ещё идёт через тебя руками? Это следующая фабрика.'], ['Отдай фабрики другим командам', 'Твоя система проверки макетов пригодится соседям.'], ['Пересмотри исключения', 'Какие сигналы ты давно не открываешь? Их можно автоматизировать.']]
        ],
        e: [
          [null, ['Отдай агенту одну задачу целиком', 'Небольшой баг или тест — и прочитай каждый дифф, чтобы понять, как он думает.'], ['Дай агенту контекст', 'Опиши в одном файле, как собрать проект, как гонять тесты и какие у вас правила.']],
          [['Запусти 3–5 сессий сразу', 'Каждую в своей ветке или worktree, пока ты занят чем-то другим.'], ['Пусть агент проверяет себя сам', 'Тесты, линт и сборку агент гоняет сам — ты читаешь только финальный дифф.'], ['Перестань подтверждать каждый шаг', 'Включи автоматический режим для безопасных действий.']],
          [['Заведи задачи по расписанию', 'Чистка бэклога и обновления зависимостей идут в фоне, а не «когда будет время».'], ['Сделай автоматическое ревью дефолтом', 'Код- и security-ревью запускаются на каждое изменение сами.'], ['Перенеси стандарты в скиллы', 'Подключи агентов к коду, вики и обсуждениям, чтобы контекст они брали сами.']],
          [['Каждую ошибку — в проверку', 'Повторилась ошибка — добавь eval или гардрейл, чтобы система ловила её сама.'], ['Раздели дорожки', 'Где работа идёт автоматически, а где нужен человек (деплой в прод) — с разными правилами доступа.'], ['Пусть агенты запускают агентов', 'Большая миграция — это воркфлоу «запустил и проверяешь», а не квартал ручной работы.']],
          [['Посчитай стоимость', 'Какие агенты стоят дороже, чем экономят? Оптимизируй или выключи.'], ['Найди последнее ручное', 'Что в цикле разработки всё ещё ждёт человека без веской причины?'], ['Научи соседей', 'Опиши свои дорожки и гардрейлы так, чтобы другая команда повторила их за неделю.']]
        ],
        m: [
          [null, ['Не начинай с пустой страницы', 'Следующий PRD или статус начни с черновика от AI и правь его.'], ['Разбирай встречи с AI', 'После встречи отдай заметки AI и попроси список решений и экшн-айтемов.']],
          [['Пиши черновики параллельно', 'Несколько версий документа сразу, AI сверяет их с данными — ты читаешь финал.'], ['Задавай вопросы пачкой', 'Запускай несколько исследований и вопросов к данным одновременно, а не по одному.'], ['Включи автозаметки', 'Пусть встречи сами превращаются в заметки с экшн-айтемами.']],
          [['Пусть статус собирается сам', 'Еженедельный отчёт агент собирает из рабочего пространства — ты только проверяешь.'], ['Построй первую «фабрику»', 'Один процесс по расписанию или триггеру — например, триаж фидбэка — с владельцем.'], ['Замкни цикл встреч', 'Заметки сами раскладываются по проектам, задачи создаются и отслеживаются без тебя.']],
          [['Ставь цели, а не задачи', 'Агенты готовят встречи и ведут фоллоу-апы — ты задаёшь, куда идём.'], ['Пусть сигналы приходят сами', 'AI сам находит риски, аномалии в данных и просевшие метрики.'], ['Перестрой команду вокруг агентов', 'У каждой «фабрики» есть владелец и мониторинг.']],
          [['Пересобери оргструктуру', 'Какие роли в команде существуют только из-за ручных процессов?'], ['Найди последнее ручное', 'Какой процесс команда всё ещё ведёт руками? Это следующая фабрика.'], ['Помоги компании догнать тебя', 'Если компания ниже тебя по лестнице, твой опыт — готовый план для неё.']]
        ]
      },
      sources: [
        ['Оригинал', [['Steps of AI Adoption', 'Boris Cherny · июль 2026', 'cherny']]],
        ['Другие лестницы', [['AI Fluency Rubric', 'Zapier', 'zapier'], ['The Five Levels', 'Дэн Шапиро · январь 2026', 'shapiro'], ['8 уровней AI-разработки', 'Стив Йегге · O’Reilly', 'yegge'], ['AI Maturity in Design', 'Якоб Нильсен', 'nielsen'], ['AI adoption levels for product teams', 'Uxcel', 'uxcel']]],
        ['Исследования', [['AI report 2026', 'Figma', 'figma'], ['AI in UX & Product Design 2026', 'Designlab', 'designlab'], ['A New Shape for Work', 'Notion', 'notion']]]
      ]
    }
  };

  let lang = store.get('lang', 'en');
  if (lang !== 'ru' && lang !== 'en') lang = 'en';
  const D = () => L10N[lang] || L10N.en;
  const t = (k, ...a) => { const v = D().ui[k]; return typeof v === 'function' ? v(...a) : v; };
  const qText = (id) => D().q[id][0];
  const oText = (id, v) => D().q[id][1][v];
  const idsFor = (role) => GENERAL_IDS.concat(ROLE_IDS[role]);

  function score(role, ans) {
    const ids = ['A3', 'A4', 'A5', 'A6', 'A7'].concat(ROLE_IDS[role]);
    const vals = ids.map((id) => ans[id]).sort((a, b) => a - b);
    const median = vals[Math.floor(vals.length / 2)];
    let level = median, gate = null;
    if (level >= 2 && ans.A6 < 2) { level = 1; gate = 'parallel'; }
    if (level >= 3 && ans.A5 < 3) { level = 2; gate = 'background'; }
    const company = Math.round((Number(ans.A2) + Number(ans.A8)) / 2);
    return { level, median, gate, company };
  }
  function encode(role, ans) { return role + idsFor(role).map((id) => ans[id]).join(''); }
  function decode(code) {
    if (!code || !/^[dem][0-4]{13}$/.test(code)) return null;
    const role = code[0], ans = {};
    idsFor(role).forEach((id, i) => { ans[id] = Number(code[i + 1]); });
    return { role, ans };
  }
  function levelInfo(r) {
    const base = Object.assign({}, LADDER[r.level], D().levels[r.level]);
    if (r.level === 0 && r.company >= 1) Object.assign(base, D().ready);
    return base;
  }
  function stepsFor(role, r, ans) {
    const list = D().steps[role][r.level].slice();
    if (r.level === 0) list[0] = ans.A2 === 0 ? D().step0.access : D().step0.first;
    if (r.level === 4 && role === 'm' && r.company >= r.level) list[2] = null;
    return list.filter(Boolean);
  }

  let seed = store.get('seed', null, true);
  if (seed === null) { seed = Math.floor(Math.random() * 1e9); store.set('seed', seed, true); }
  function order(qid) {
    let h = seed;
    for (let i = 0; i < qid.length; i++) h = Math.imul(h ^ qid.charCodeAt(i), 2654435761) >>> 0;
    const idx = [0, 1, 2, 3, 4];
    for (let i = 4; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  }

  const welcome = document.getElementById('welcome');
  const app = document.getElementById('app');
  const S = {
    screen: 'welcome',
    role: store.get('role', null, true),
    qi: store.get('qi', 0, true),
    ans: store.get('ans', {}, true),
    friend: decode(new URLSearchParams(location.search).get('r')),
    code: store.get('last', null),
    confirmDelete: false,
    card: null,
    cardBlob: null
  };
  const saveProgress = () => { store.set('role', S.role, true); store.set('qi', S.qi, true); store.set('ans', S.ans, true); };
  const clearProgress = () => ['role', 'qi', 'ans'].forEach((k) => store.del(k, true));
  const inProgress = () => S.role && Object.keys(S.ans).length > 0 && Object.keys(S.ans).length < 13;
  let prevScreen = 'intro';
  let deferredInstall = null;

  function applyLang() {
    document.documentElement.lang = lang;
    const h1 = welcome.querySelector('h1');
    const note = welcome.querySelector('.ds-poster__note');
    const next = document.getElementById('welcomeNext');
    if (h1) h1.textContent = t('welcome');
    if (note) note.textContent = t('welcomeNote');
    if (next) next.textContent = t('continue');
  }

  function go(screen) {
    if (screen === 'result' && S.friend && S.screen === 'count') screen = 'compare';
    S.screen = screen;
    render();
    window.scrollTo(0, 0);
    const h = document.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  const screens = {
    lang() {
      return '<section>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('langTitle') + '</h1>' +
        '<div class="block">' +
        '<button class="ds-action ds-arrow" data-a="set-lang" data-v="en" lang="en">English</button>' +
        '<div class="block"><button class="ds-action ds-arrow" data-a="set-lang" data-v="ru" lang="ru">Русский</button></div>' +
        '</div>' +
        '<p class="ds-t-caption ds-muted block">' + t('langHint') + '</p>' +
        '</section>';
    },
    intro() {
      let top = '';
      if (S.friend) {
        const fr = score(S.friend.role, S.friend.ans);
        top = '<div class="ds-result result-card"><div class="ds-t-label">' + t('friendLabel') + '</div>' +
          '<div class="ds-result__title">' + t('friendLine', fr.level, levelInfo(fr).name) + '</div>' +
          '<div class="ds-result__title">' + t('andYou') + '</div></div>';
      } else if (inProgress()) {
        top = '<button class="ds-unit" data-a="resume"><div class="ds-unit__title ds-arrow">' + t('resume') + '</div><div class="ds-unit__sub">' + t('resumeSub', S.qi + 1) + '</div></button>';
      } else if (S.code && decode(S.code)) {
        const last = decode(S.code), r = score(last.role, last.ans), hist = store.get('history', []);
        const when = hist.length ? daysAgo(hist[hist.length - 1].date) : '';
        top = '<button class="ds-unit" data-a="open-last"><div class="ds-unit__title ds-arrow">Step ' + r.level + ' · ' + levelInfo(r).name + '</div><div class="ds-unit__sub">' + t('lastSub', when) + '</div></button>';
      }
      const roles = D().roles;
      return '<section>' + top +
        '<h1 class="ds-t-heading-l screen-title">' + t('title') + '</h1>' +
        '<p class="ds-t-body-l block">' + t('intro') + '</p>' +
        '<div class="ds-group"><div class="ds-t-label ds-muted">' + t('who') + '</div>' +
        Object.keys(roles).map((k) => '<button class="ds-unit" data-a="role" data-v="' + k + '"><div class="ds-unit__title ds-arrow">' + roles[k].title + '</div><div class="ds-unit__sub">' + roles[k].hint + '</div></button>').join('') +
        '</div></section>';
    },
    question() {
      const ids = idsFor(S.role), id = ids[S.qi];
      const block = S.qi < GENERAL_IDS.length ? t('general') : D().roles[S.role].block;
      return '<section>' +
        '<div class="topbar"><button class="ds-textbutton ds-arrow-start" data-a="q-back">' + t('back') + '</button>' +
        '<div class="ds-t-label ds-muted">' + block + ' · ' + (S.qi + 1) + ' / ' + ids.length + '</div></div>' +
        '<h1 class="ds-t-question q-block">' + qText(id) + '</h1>' +
        '<div class="options" role="list">' +
        order(id).map((v) => '<div role="listitem"><button class="ds-option ds-arrow" data-a="answer" data-v="' + v + '" aria-pressed="' + (S.ans[id] === v) + '">' + oText(id, v) + '</button></div>').join('') +
        '</div></section>';
    },
    count() {
      const r = score(S.role, S.ans);
      return '<section class="ds-poster count-screen">' +
        '<div class="ds-poster__label">How Many Agents</div>' +
        '<div class="ds-poster__body"><div class="ds-poster__number ds-trim-end" id="counter" aria-hidden="true">0</div>' +
        '<div class="ds-poster__label">' + t('countLabel') + '</div>' +
        '<h1 class="ds-sr-only">' + t('counting') + ' ' + agentsLabel(LADDER[r.level].agents) + '</h1></div>' +
        '<div class="ds-t-body-l-strong">' + t('counting') + '</div></section>';
    },
    result() {
      const role = S.role, r = score(role, S.ans), L = levelInfo(r), steps = stepsFor(role, r, S.ans);
      const hist = store.get('history', []), prev = hist.length > 1 ? hist[hist.length - 2] : null;
      const gap = r.level - r.company;
      return '<section>' +
        '<div class="ds-result result-card">' +
        '<div class="ds-t-label">' + t('yourResult') + '</div>' +
        '<div class="ds-result__number ds-trim-end">' + r.level + '</div>' +
        '<h1 class="ds-result__title">' + L.role + '</h1>' +
        '<p class="ds-result__note">' + L.unlock + '</p>' +
        '<div class="ds-result__company">' + t('myCompany', r.company) + '</div>' +
        '<div class="ds-t-caption">' + D().company[r.company] + '</div>' +
        (gap >= 2 ? '<p class="ds-result__note">' + t('ahead', gap) + '</p>' : '') +
        '</div>' +
        '<div class="share-block"><button class="ds-action ds-arrow" data-a="share">' + t('share') + '</button>' +
        '<div><button class="ds-textbutton" data-a="save">' + t('saveImage') + '</button></div></div>' +
        (r.gate ? '<div class="block"><div class="ds-t-label ds-accent-text">' + t('almost', r.level + 1) + '</div><p class="ds-t-body-l">' + t('gate', r.median, r.gate) + '</p></div>' : '') +
        '<div class="block"><div class="ds-t-label ds-muted">' + (r.level < 4 ? t('stepsTo', r.level + 1) : t('whereNext')) + '</div>' +
        steps.map((s, i) => '<div class="step-n"><div class="ds-t-heading-l' + (i === 0 && r.gate ? ' ds-accent' : '') + '">' + (i + 1) + '</div><div class="ds-t-body-l-strong">' + s[0] + '</div><p class="ds-t-body-l">' + s[1] + '</p></div>').join('') +
        '</div>' +
        '<div class="block"><div class="ds-t-label ds-muted">' + t('ladders') + '</div>' +
        (L.zapier ? '<div class="step-n"><div class="ds-t-heading-m">≈ ' + L.zapier + '</div><div class="ds-t-caption ds-muted">' + t('zapierSub') + '</div></div>' : '') +
        '<div class="step-n"><div class="ds-t-heading-m">≈ ' + L.shapiro + '</div><div class="ds-t-caption ds-muted">' + t('shapiroSub') + '</div></div></div>' +
        (prev ? '<div class="block"><div class="ds-t-label ds-muted">' + t('progress') + '</div><div class="ds-t-heading-m">Step ' + prev.level + ' → Step ' + r.level + '</div></div>' : '') +
        '<div class="block">' +
        (S.friend ? '<button class="ds-action ds-arrow" data-a="compare">' + t('compareSeen') + '</button>' : '<button class="ds-action ds-arrow" data-a="copy-link">' + t('compare') + '</button><p class="ds-t-caption ds-muted">' + t('compareSub') + '</p>') +
        '<div><button class="ds-textbutton ds-arrow" data-a="read">' + t('read') + '</button></div>' +
        '<div><button class="ds-textbutton ds-arrow" data-a="restart">' + t('restart') + '</button></div></div>' +
        installBlock() +
        '<div class="block"><button class="ds-textbutton" data-a="settings">' + t('settings') + '</button></div>' +
        '</section>';
    },
    read() {
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="result">' + t('toResult') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('readTitle') + '</h1>' +
        D().sources.map((g) => '<div class="ds-group"><div class="ds-t-label ds-muted">' + g[0] + '</div>' +
          g[1].map((it) => '<a class="ds-unit" href="' + SOURCE_URLS[it[2]] + '" target="_blank" rel="noopener"><div class="ds-unit__title ds-arrow">' + it[0] + '</div><div class="ds-unit__sub">' + it[1] + '</div></a>').join('') +
          '</div>').join('') +
        '<div class="block">' + (S.friend ? '<button class="ds-action ds-arrow" data-a="compare">' + t('compareSeen') + '</button>' : '<button class="ds-action ds-arrow" data-a="copy-link">' + t('compare') + '</button>') + '</div>' +
        '</section>';
    },
    compare() {
      const me = score(S.role, S.ans), fr = score(S.friend.role, S.friend.ans);
      const common = GENERAL_IDS.concat(S.role === S.friend.role ? ROLE_IDS[S.role] : []);
      const diffs = common.map((id) => ({ id, d: Math.abs(S.ans[id] - S.friend.ans[id]) })).filter((x) => x.d > 0).sort((a, b) => b.d - a.d).slice(0, 3);
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="result">' + t('myResult') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('youAndThem') + '</h1>' +
        '<div class="compare-grid">' +
        '<div><div class="ds-t-label ds-muted">' + t('you') + '</div><div class="ds-t-display-xl ds-trim-end">' + me.level + '</div><div class="ds-t-caption">' + levelInfo(me).name + '</div></div>' +
        '<div><div class="ds-t-label ds-muted">' + t('them') + '</div><div class="ds-t-display-xl ds-trim-end ds-accent">' + fr.level + '</div><div class="ds-t-caption">' + levelInfo(fr).name + '</div></div>' +
        '<div><div class="ds-t-heading-l">' + me.company + '</div><div class="ds-t-caption ds-muted">' + t('yourCompany') + '</div></div>' +
        '<div><div class="ds-t-heading-l">' + fr.company + '</div><div class="ds-t-caption ds-muted">' + t('theirCompany') + '</div></div>' +
        '</div>' +
        '<div class="block"><div class="ds-t-label ds-muted">' + (diffs.length ? t('diffs') : t('noDiffs')) + '</div>' +
        (diffs.length ? diffs.map((x) => '<div class="step-n"><div class="ds-t-body-l-strong">' + qText(x.id) + '</div><p class="ds-t-body-l">' + t('youPrefix') + oText(x.id, S.ans[x.id]) + '</p><p class="ds-t-body-l">' + t('themPrefix') + oText(x.id, S.friend.ans[x.id]) + '</p></div>').join('') : '<p class="ds-t-body-l">' + t('noDiffsText') + '</p>') +
        '</div>' +
        '<div class="share-block"><button class="ds-action ds-arrow" data-a="share">' + t('share') + '</button><div><button class="ds-textbutton" data-a="save">' + t('saveImage') + '</button></div></div>' +
        '</section>';
    },
    settings() {
      const hist = store.get('history', []).slice().reverse();
      const theme = store.get('theme', 'auto');
      const langBtn = (code, label) => '<button role="radio" data-a="set-lang" data-v="' + code + '" lang="' + code + '" aria-checked="' + (lang === code) + '">' + label + '</button>';
      const themeBtn = (code, label) => '<button role="radio" data-a="set-theme" data-v="' + code + '" aria-checked="' + (theme === code) + '">' + label + '</button>';
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="settings-back">' + t('back') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('settings') + '</h1>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('language') + '</span><span class="ds-toggle" role="radiogroup" aria-label="' + t('language') + '">' + langBtn('en', 'English') + langBtn('ru', 'Русский') + '</span></div>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('theme') + '</span><span class="ds-toggle" role="radiogroup" aria-label="' + t('theme') + '">' + themeBtn('light', t('light')) + themeBtn('dark', t('dark')) + themeBtn('auto', t('auto')) + '</span></div>' +
        '<div class="ds-group"><div class="ds-t-label ds-muted">' + t('history') + '</div>' +
        (hist.length ? hist.map((h) => '<div class="ds-unit ds-unit--static"><div class="ds-unit__title">Step ' + h.level + ' · ' + LADDER[h.level].name + '</div><div class="ds-unit__sub">' + fmtDate(h.date) + ' · ' + D().roles[h.role].who + '</div></div>').join('') : '<p class="ds-t-body-l">' + t('historyEmpty') + '</p>') +
        '</div>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('exportData') + '</span><button class="ds-textbutton ds-arrow" data-a="export">' + t('exportData') + '</button></div>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('importData') + '</span><button class="ds-textbutton ds-arrow" data-a="import">' + t('importData') + '</button></div>' +
        '<input class="file-input" id="importFile" type="file" accept="application/json">' +
        installSettings() +
        '<div class="block"><button class="ds-textbutton" data-a="delete">' + (S.confirmDelete ? t('delConfirm') : t('del')) + '</button><p class="ds-t-caption ds-muted">' + t('delSub') + '</p></div>' +
        '<div class="about"><div class="ds-t-label ds-muted">' + t('about') + '</div>' +
        '<p class="ds-t-body-l">' + t('aboutText') + '</p>' +
        '<p class="ds-t-body-l">' + t('privacy') + '</p>' +
        '<div class="about-links"><a class="ds-link" href="https://ledkov.design" target="_blank" rel="noopener">ledkov.design</a>' +
        '<a class="ds-link" href="https://github.com/jledkov/how-many-agents" target="_blank" rel="noopener">GitHub</a></div>' +
        '<div class="about-ver ds-tnum">v' + VERSION + '</div></div>' +
        '</section>';
    }
  };

  function standalone() {
    return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }
  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  }
  function installBlock() {
    if (standalone() || !store.get('history', []).length) return '';
    if (deferredInstall) return '<div class="block"><p class="ds-t-caption ds-muted">' + t('installSub') + '</p><button class="ds-textbutton" data-a="install">' + t('install') + '</button></div>';
    if (isIos()) return '<div class="block"><p class="ds-t-caption ds-muted">' + t('installSub') + '</p><p class="install-steps">' + t('installIos') + '</p></div>';
    return '';
  }
  function installSettings() {
    if (standalone()) return '';
    if (deferredInstall) return '<div class="ds-row" id="installRow"><span class="ds-row__label">' + t('install') + '</span><button class="ds-textbutton ds-arrow" data-a="install">' + t('install') + '</button></div>';
    if (isIos()) return '<div class="block"><p class="install-steps">' + t('installIos') + '</p></div>';
    return '';
  }

  function render() {
    applyLang();
    if (S.screen === 'welcome') {
      welcome.hidden = false;
      app.hidden = true;
      return;
    }
    welcome.hidden = true;
    app.hidden = false;
    if (S.screen !== 'settings') prevScreen = S.screen;
    app.innerHTML = screens[S.screen]();
    if (S.screen === 'count') runCounter();
    if (S.screen === 'result' || S.screen === 'compare') prepareCard();
    const file = document.getElementById('importFile');
    if (file) file.addEventListener('change', onImport);
  }

  function runCounter() {
    const r = score(S.role, S.ans), target = LADDER[r.level].agents, el = document.getElementById('counter');
    const done = () => { el.textContent = agentsLabel(target); setTimeout(() => go('result'), 700); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || target === 0) { done(); return; }
    const t0 = performance.now(), dur = 1200;
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick); else done();
    })(t0);
  }

  function finish() {
    S.code = encode(S.role, S.ans); store.set('last', S.code);
    const r = score(S.role, S.ans), hist = store.get('history', []);
    hist.push({ date: new Date().toISOString(), level: r.level, role: S.role, company: r.company });
    store.set('history', hist.slice(-20));
    clearProgress();
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  function wrap(ctx, text, maxW) {
    const lines = []; let cur = '';
    text.split(' ').forEach((w) => { const s = cur ? cur + ' ' + w : w; if (ctx.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; });
    if (cur) lines.push(cur); return lines;
  }
  async function drawCard() {
    try { await document.fonts.ready; } catch (e) {}
    const r = score(S.role, S.ans), L = levelInfo(r), n = String(r.level);
    const fill = cssVar('--accent') || '#20641c';
    const ink = cssVar('--on-accent') || '#f4f3ee';
    const c = document.createElement('canvas'); c.width = 1200; c.height = 630;
    const x = c.getContext('2d'), F = (w, s) => w + ' ' + s + 'px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif';
    x.fillStyle = fill; x.fillRect(0, 0, 1200, 630); x.fillStyle = ink; x.textBaseline = 'alphabetic';
    if ('letterSpacing' in x) x.letterSpacing = '2.8px';
    x.font = F(700, 14); x.fillText('HOW MANY AGENTS', 64, 76);
    x.textAlign = 'right'; x.fillText('STEP ' + n + ' / 4', 1136, 76); x.textAlign = 'left';
    if ('letterSpacing' in x) x.letterSpacing = '-16px';
    x.font = F(900, 320); const yN = 470;
    x.fillText(n, 64, yN); const nw = x.measureText(n).width;
    const colX = 64 + nw + 48, colW = 1136 - colX;
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = F(400, 24); const ul = wrap(x, L.unlock, Math.min(640, colW));
    if ('letterSpacing' in x) x.letterSpacing = '-2.9px';
    x.font = F(900, 72); const rl = wrap(x, L.role, colW);
    let y = yN - (ul.length * 32 + 16 + rl.length * 72 + 8 + 40);
    if ('letterSpacing' in x) x.letterSpacing = '-1.2px';
    x.font = F(800, 40); x.fillText('Step ' + n + ' · ' + L.name, colX, y + 32); y += 48;
    if ('letterSpacing' in x) x.letterSpacing = '-2.9px';
    x.font = F(900, 72); rl.forEach((line) => { x.fillText(line, colX, y + 60); y += 72; }); y += 16;
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = F(400, 24); ul.forEach((line) => { x.fillText(line, colX, y + 24); y += 32; });
    if ('letterSpacing' in x) x.letterSpacing = '-1px';
    x.font = F(700, 32); x.fillText(t('myCompany', r.company), 64, 566);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = F(600, 18); x.textAlign = 'right'; x.fillText(SITE, 1136, 566);
    return new Promise((res) => c.toBlob(res, 'image/png'));
  }
  function prepareCard() { S.card = drawCard(); S.card.then((b) => { S.cardBlob = b; }); }
  const fileName = () => 'how-many-agents-step-' + score(S.role, S.ans).level + '.png';
  const postText = () => { const r = score(S.role, S.ans); return t('post', r.level, levelInfo(r).name, r.company) + ' https://' + SITE; };
  function saveImage(blob) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  async function share() {
    const touch = matchMedia('(pointer: coarse)').matches;
    if (touch && S.cardBlob && navigator.canShare) {
      const file = new File([S.cardBlob], fileName(), { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], text: postText() }); go('read'); } catch (e) {}
        return;
      }
    }
    if (navigator.clipboard && window.ClipboardItem) {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': S.card })]); toast(t('tImageCopied')); return; } catch (e) {}
    }
    saveImage(S.cardBlob || await S.card); toast(t('tImageSaved'));
  }

  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(D().locale, { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } }
  function daysAgo(iso) { const d = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5); return d <= 0 ? t('today') : d === 1 ? t('yesterday') : t('daysAgo', d); }
  const shareUrl = () => location.href.split('?')[0] + '?r=' + S.code;
  async function copyText(text, msg) { try { await navigator.clipboard.writeText(text); toast(msg); } catch (e) { toast(t('tCopyFail')); } }

  function exportData() {
    const payload = {
      lang: store.get('lang', 'en'),
      theme: store.get('theme', 'auto'),
      last: store.get('last', null),
      history: store.get('history', [])
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'how-many-agents.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(t('tExported'));
  }
  function onImport(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.lang === 'ru' || data.lang === 'en') { lang = data.lang; store.set('lang', lang); }
        if (data.theme === 'light' || data.theme === 'dark' || data.theme === 'auto') setTheme(data.theme);
        if (data.last) store.set('last', data.last);
        if (Array.isArray(data.history)) store.set('history', data.history.slice(-20));
        S.code = store.get('last', null);
        toast(t('tImported'));
        render();
      } catch (err) { toast(t('tImportFail')); }
    };
    reader.readAsText(file);
  }
  function setTheme(v) {
    store.set('theme', v);
    if (v === 'light' || v === 'dark') document.documentElement.setAttribute('data-theme', v);
    else document.documentElement.removeAttribute('data-theme');
  }

  document.getElementById('welcomeNext').addEventListener('click', () => {
    if (!store.get('lang', null)) go('lang');
    else go('intro');
  });

  document.body.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a, v = b.dataset.v;
    switch (a) {
      case 'set-lang':
        lang = v; store.set('lang', v);
        if (S.screen === 'lang') go('intro'); else render();
        break;
      case 'set-theme': setTheme(v); render(); break;
      case 'settings': S.confirmDelete = false; go('settings'); break;
      case 'settings-back': go(prevScreen === 'count' ? 'result' : (prevScreen === 'welcome' ? 'intro' : prevScreen)); break;
      case 'role': S.role = v; S.qi = 0; S.ans = {}; saveProgress(); go('question'); break;
      case 'resume': go('question'); break;
      case 'open-last': { const l = decode(S.code); S.role = l.role; S.ans = l.ans; go('result'); break; }
      case 'q-back': if (S.qi === 0) go('intro'); else { S.qi--; saveProgress(); go('question'); } break;
      case 'answer': {
        const id = idsFor(S.role)[S.qi]; S.ans[id] = Number(v); b.setAttribute('aria-pressed', 'true');
        setTimeout(() => {
          if (S.qi < idsFor(S.role).length - 1) { S.qi++; saveProgress(); go('question'); }
          else { finish(); go('count'); }
        }, 250);
        break;
      }
      case 'result': go('result'); break;
      case 'share': await share(); break;
      case 'save': saveImage(S.cardBlob || await S.card); toast(t('tImageSaved')); break;
      case 'copy-link': await copyText(shareUrl(), t('tLinkCopied')); break;
      case 'compare': go('compare'); break;
      case 'read': go('read'); break;
      case 'restart': clearProgress(); S.role = null; S.ans = {}; S.qi = 0; go('intro'); break;
      case 'install':
        if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; render(); }
        break;
      case 'export': exportData(); break;
      case 'import': document.getElementById('importFile').click(); break;
      case 'delete':
        if (!S.confirmDelete) { S.confirmDelete = true; render(); break; }
        ['lang', 'theme', 'history', 'last'].forEach((k) => store.del(k));
        clearProgress();
        S.code = null; S.confirmDelete = false; lang = 'en';
        document.documentElement.removeAttribute('data-theme');
        toast(t('tDeleted')); go('welcome'); break;
    }
  });

  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; if (S.screen === 'result' || S.screen === 'settings') render(); });

  applyLang();
  if (store.get('theme', 'auto') === 'light' || store.get('theme', 'auto') === 'dark') setTheme(store.get('theme', 'auto'));
})();
