
'use strict';

const $ = id => document.getElementById(id);

const dictionary = {
    en: {
        tagline: 'Knowledge. Strategy. Bragging rights.',
        play: 'PLAY GAME',
        rules: 'HOW TO PLAY',
        setup: 'Game Setup',
        teams: 'Number of teams',
        timer: 'Question timer',
        continue: 'CONTINUE',
        players: 'Player Setup',
        player: 'Player',
        add: 'Add player',
        remove: 'Remove player',
        shuffle: 'Shuffle order',
        shuffleAll: 'SHUFFLE ALL TEAMS',
        back: 'Back',
        choose: 'Choose Categories',
        randomOne: '🎲 Random Category',
        randomAll: '🔀 Random All (6)',
        clear: 'Clear selection',
        search: 'Search categories…',
        selected: 'categories selected',
        start: 'START GAME',
        turn: 'Current turn',
        team: 'Team',
        points: 'Points',
        reveal: 'REVEAL ANSWER',
        correct: 'Which team answered correctly?',
        none: 'Nobody',
        winner: 'WINNER',
        tie: 'TIE',
        again: 'PLAY AGAIN',
        exit: 'Exit',
        cancel: 'Cancel',
        exitConfirm: 'Leave this game? Your progress will be lost.',
        timeUp: "TIME’S UP!",
        loadError: 'Could not load questions.json. Check the filename and file contents, then try again.',
        empty: 'No players added',
        instructions: 'Create teams, enter player names and select categories. Teams take turns selecting questions worth 200, 400 or 600 points. Answer aloud. Reveal the answer and select the correct team. The highest score wins. Player lists do not change the team scoring rules.',
        close: 'Close'
    },
    ar: {
        tagline: 'معرفة. استراتيجية. تحدي.',
        play: 'ابدأ اللعب',
        rules: 'طريقة اللعب',
        setup: 'إعداد اللعبة',
        teams: 'عدد الفرق',
        timer: 'وقت السؤال',
        continue: 'متابعة',
        players: 'إعداد اللاعبين',
        player: 'لاعب',
        add: 'إضافة لاعب',
        remove: 'حذف اللاعب',
        shuffle: 'خلط ترتيب اللاعبين',
        shuffleAll: 'خلط اللاعبين بين الفرق',
        back: 'رجوع',
        choose: 'اختر الفئات',
        randomOne: '🎲 فئة عشوائية',
        randomAll: '🔀 اختر ٦ فئات عشوائية',
        clear: 'مسح الاختيار',
        search: 'ابحث عن فئة…',
        selected: 'فئات مختارة',
        start: 'ابدأ التحدي',
        turn: 'دور',
        team: 'الفريق',
        points: 'نقطة',
        reveal: 'إظهار الإجابة',
        correct: 'أي فريق أجاب بشكل صحيح؟',
        none: 'لا أحد',
        winner: 'الفائز',
        tie: 'تعادل',
        again: 'العب مجدداً',
        exit: 'خروج',
        cancel: 'إلغاء',
        exitConfirm: 'هل تريد الخروج؟ سيتم فقدان تقدم اللعبة.',
        timeUp: 'انتهى الوقت!',
        loadError: 'تعذر تحميل ملف الأسئلة. تحقق من اسم الملف ومحتواه ثم حاول مرة أخرى.',
        empty: 'لم تتم إضافة لاعبين',
        instructions: 'أنشئ الفرق وأدخل أسماء اللاعبين واختر الفئات. تختار الفرق الأسئلة بالتناوب بقيمة ٢٠٠ أو ٤٠٠ أو ٦٠٠ نقطة. أجب شفهياً ثم أظهر الإجابة واختر الفريق الذي أجاب بشكل صحيح. يفوز الفريق صاحب أعلى مجموع نقاط. لا تغير قوائم اللاعبين نظام النقاط.',
        close: 'إغلاق'
    }
};

const colors = [
    '#4d91ff',
    '#ff6666',
    '#4bd69b',
    '#ffc947',
    '#ad83ff',
    '#ff81c2',
    '#38cbd6',
    '#ff9857'
];

let language = 'en';

try {
    if (localStorage.getItem('jeoBROdey-language') === 'ar')
        language = 'ar';
} catch (e) {}

const t = k => dictionary[language][k] || k;

const localized = v =>
    typeof v === 'string' ? v : v?.[language] || v?.en || '';

let teams = Array.from({length: 2}, () => ({
    name: '',
    players: [''],
    score: 0
}));

let bank = [];
let selected = new Set();
let gameCategories = [];
let turn = 0;
let active = null;
let screen = 'home';
let timerSeconds = 30;
let interval = null;
let remaining = 100;
let modalAction = null;
let loading = false;

function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
}

function button(text, fn, cls) {
    const b = el('button', cls, text);
    b.type = 'button';
    b.onclick = fn;
    return b;
}

function teamName(i) {
    return teams[i].name.trim() || `${t('team')} ${i + 1}`;
}

function namedPlayers(team) {
    return team.players.map(p => p.trim()).filter(Boolean);
}

function shuffle(a) {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
}

function stopTimer() {
    clearInterval(interval);
    interval = null;
}

function stopMedia() {
    $('questionMedia').querySelectorAll('audio,video')
        .forEach(m => m.pause());
}

function show(id) {
    if (id !== 'question') {
        stopTimer();
        stopMedia();
        $('questionMedia').replaceChildren();
    }

    document.querySelectorAll('.screen').forEach(s => {
        s.hidden = s.id !== id;
    });

    screen = id;
    $('exit').hidden = id === 'home';
    window.scrollTo(0, 0);
}

function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-t]').forEach(n => {
        n.textContent = t(n.dataset.t);
    });

    $('language').textContent =
        language === 'ar' ? 'English' : 'العربية';

    $('search').placeholder = t('search');

    if (screen === 'setup') renderSetup();
    if (screen === 'players') renderPlayers();
    if (screen === 'categories') renderCategories();
    if (screen === 'board') renderBoard();

    if (screen === 'question' && active) {
        renderQuestionText();
        if (active.revealed) renderAwards();
        paintTimer(remaining);
    }

    if (screen === 'results') renderResults();
}

function renderSetup() {
    $('count').textContent = teams.length;
    $('minus').disabled = teams.length <= 2;
    $('plus').disabled = teams.length >= 8;

    $('teamInputs').replaceChildren();

    teams.forEach((team, i) => {
        const input = el('input');
        input.value = team.name;
        input.placeholder = `${t('team')} ${i + 1}`;
        input.setAttribute('aria-label', input.placeholder);
        input.maxLength = 40;
        input.style.borderColor = colors[i];
        input.oninput = () => team.name = input.value;

        $('teamInputs').append(input);
    });
}

function renderPlayers() {
    const root = $('playerInputs');
    root.replaceChildren();

    teams.forEach((team, i) => {
        const box = el('div', 'player-team');
        box.style.setProperty('--team-color', colors[i]);

        const heading = el('h2', '', teamName(i));
        const count = el(
            'p',
            '',
            `${namedPlayers(team).length} · ${t('players')}`
        );

        box.append(heading, count);

        team.players.forEach((p, j) => {
            const row = el('div', 'player-row');
            const input = el('input');

            input.value = p;
            input.placeholder = `${t('player')} ${j + 1}`;
            input.setAttribute(
                'aria-label',
                `${teamName(i)} — ${input.placeholder}`
            );

            input.maxLength = 40;

            input.oninput = () => {
                team.players[j] = input.value;
                count.textContent =
                    `${namedPlayers(team).length} · ${t('players')}`;
            };

            const remove = button('×', () => {
                team.players.splice(j, 1);
                renderPlayers();
            }, 'red');

            remove.setAttribute('aria-label', t('remove'));

            row.append(
                el('strong', '', j + 1),
                input,
                remove
            );

            box.append(row);
        });

        const actions = el('div', 'player-actions');

        actions.append(
            button(`+ ${t('add')}`, () => {
                team.players.push('');
                renderPlayers();

                const fresh =
                    root.children[i].querySelectorAll('input');

                fresh[fresh.length - 1]?.focus();
            }),

            button(`🔀 ${t('shuffle')}`, () => {
                team.players = shuffle(team.players);
                renderPlayers();
            })
        );

        box.append(actions);
        root.append(box);
    });
}

function shuffleTeams() {
    const all = shuffle(teams.flatMap(namedPlayers));

    if (!all.length) return;

    teams.forEach(team => team.players = []);

    all.forEach((p, i) => {
        teams[i % teams.length].players.push(p);
    });

    renderPlayers();
}

function validCategory(c) {
    return c &&
        typeof c.id === 'string' &&
        c.name &&
        Array.isArray(c.questions) &&
        [200, 400, 600].every(p =>
            c.questions.filter(q =>
                q.points === p &&
                q.question &&
                q.answer
            ).length >= 2
        );
}

async function loadCategories() {
    if (loading) return;

    loading = true;
    $('toCategories').disabled = true;

    try {
        const response = await fetch(
            './questions.json',
            {cache: 'no-cache'}
        );

        if (!response.ok)
            throw Error(`HTTP ${response.status}`);

        const data = await response.json();

        if (!Array.isArray(data.categories))
            throw Error('Missing categories array');

        bank = data.categories.filter(validCategory);

        if (!bank.length)
            throw Error('No playable categories');

        selected = new Set(
            [...selected].filter(id =>
                bank.some(c => c.id === id)
            )
        );

        $('loadError').textContent = '';

        show('categories');
        renderCategories();

    } catch (e) {
        console.error(e);
        alert(t('loadError'));

    } finally {
        loading = false;
        $('toCategories').disabled = false;
    }
}

function renderCategories() {
    const root = $('categoryGrid');
    root.replaceChildren();

    const query =
        $('search').value.trim().toLowerCase();

    bank.filter(c =>
        !query ||
        [
            localized(c.name),
            c.name?.en,
            c.name?.ar
        ].some(n =>
            String(n || '').toLowerCase().includes(query)
        )
    ).forEach(c => {
        const b = button('', () => {
            if (selected.has(c.id))
                selected.delete(c.id);
            else
                selected.add(c.id);

            renderCategories();

        }, 'category-card' +
            (selected.has(c.id) ? ' selected' : '')
        );

        b.setAttribute(
            'aria-pressed',
            String(selected.has(c.id))
        );

        b.append(
            el('span', 'category-icon', c.icon || '❓'),
            el('span', '', localized(c.name))
        );

        root.append(b);
    });

    $('categoryCount').textContent =
        `${selected.size} ${t('selected')} · ${selected.size * 6} ${language === 'ar' ? 'سؤال' : 'questions'}`;

    $('start').disabled = !selected.size;
    $('randomOne').disabled = selected.size >= bank.length;
    $('randomAll').disabled = !bank.length;
}

function startGame() {
    if (!selected.size) return;

    teams.forEach(team => team.score = 0);

    turn = 0;
    active = null;

    gameCategories = bank
        .filter(c => selected.has(c.id))
        .map(c => ({
            ...c,
            questions: [200, 400, 600].flatMap(p =>
                shuffle(
                    c.questions.filter(q =>
                        q.points === p &&
                        q.question &&
                        q.answer
                    )
                )
                .slice(0, 2)
                .map(q => ({...q, used: false}))
            )
        }));

    if (!gameCategories.length) return;

    show('board');
    renderBoard();
}

function scoreCard(i) {
    const unit = el('div', 'score-unit');

    const card = el(
        'div',
        'team-card' + (i === turn ? ' current' : '')
    );

    card.style.setProperty('--team-color', colors[i]);

    card.append(
        el('strong', '', teamName(i)),
        el('span', 'team-score', teams[i].score)
    );

    unit.append(card);

    return unit;
}

function roster(i) {
    const box = el('div', 'roster');

    box.style.setProperty('--team-color', colors[i]);

    box.append(el('h3', '', t('players')));

    const list = el('ol');
    const names = namedPlayers(teams[i]);

    if (names.length) {
        names.forEach(p =>
            list.append(el('li', '', p))
        );

        box.append(list);

    } else {
        box.append(el('small', '', t('empty')));
    }

    return box;
}

function metalNumber(value, cracked = false) {
    const outer = el('span', 'metal-number');

    outer.append(el('span', 'metal-ink', value));

    if (cracked) {
        const cracks = el('span', 'cracks', value);
        cracks.setAttribute('aria-hidden', 'true');
        outer.append(cracks);
    }

    return outer;
}

function renderBoard() {
    const score = $('scoreboard');

    score.replaceChildren();

    score.classList.toggle(
        'two-teams',
        teams.length === 2
    );

    if (teams.length === 2) {
        score.append(
            roster(0),
            scoreCard(0),
            scoreCard(1),
            roster(1)
        );

    } else {
        teams.forEach((_, i) => {
            const unit = scoreCard(i);
            unit.append(roster(i));
            score.append(unit);
        });
    }

    $('currentTurn').replaceChildren(
        document.createTextNode(t('turn') + ': '),
        el('span', 'current-team-name', teamName(turn))
    );

    const root = $('gameBoard');

    root.replaceChildren();

    root.style.setProperty(
        '--columns',
        gameCategories.length
    );

    gameCategories.forEach(c => {
        const col = el('div', 'board-column');

        col.append(
            el(
                'div',
                'board-heading',
                `${c.icon || ''} ${localized(c.name)}`.trim()
            )
        );

        c.questions.forEach(q => {
            const b = button(
                '',
                () => openQuestion(c, q),
                'point-tile tier-' + q.points +
                (q.used ? ' used' : '')
            );

            b.disabled = q.used;

            b.append(
                q.used
                    ? document.createTextNode('✓')
                    : metalNumber(q.points)
            );

            col.append(b);
        });

        root.append(col);
    });
}

function openQuestion(c, q) {
    if (q.used) return;

    active = {
        category: c,
        question: q,
        revealed: false,
        deadline: 0
    };

    remaining = 100;

    show('question');

    $('answerArea').hidden = true;
    $('reveal').hidden = false;

    $('questionPoints').className =
        'tier-' + q.points;

    $('pointValue').replaceChildren(
        metalNumber(q.points, true)
    );

    renderQuestionText();
    renderMedia(q);
    startTimer();
}

function renderQuestionText() {
    if (!active) return;

    const {category: c, question: q} = active;

    $('questionCategory').textContent =
        `${c.icon || ''} ${localized(c.name)}`.trim();

    $('pointLabel').textContent = t('points');
    $('questionText').textContent = localized(q.question);
    $('answerText').textContent = localized(q.answer);
}

function renderMedia(q) {
    const root = $('questionMedia');

    root.replaceChildren();

    const tag = {
        image: 'img',
        audio: 'audio',
        video: 'video'
    }[q.type];

    if (!tag || !q.media) return;

    const m = el(tag);

    m.src = q.media;

    if (tag === 'img') {
        m.alt = localized(q.question);
    } else {
        m.controls = true;
        m.preload = 'metadata';
    }

    root.append(m);
}

function paintTimer(p) {
    const unlimited = timerSeconds === 0;

    const color = unlimited
        ? '#ffffff'
        : p >= 60
            ? '#39ff88'
            : p >= 15
                ? '#ffd447'
                : '#ff354d';

    const points = $('questionPoints');

    const crack = unlimited || p >= 60
        ? 0
        : p >= 15
            ? (60 - p) / 45 * .65
            : .65 + (15 - p) / 15 * .35;

    points.style.setProperty(
        '--crack',
        String(crack)
    );

    points.classList.toggle(
        'critical',
        !unlimited &&
        p > 0 &&
        p < 15 &&
        !active?.revealed
    );

    $('timerDisplay').style.setProperty(
        '--timer-color',
        color
    );

    $('timerDisplay').textContent = unlimited
        ? '∞'
        : p <= 0
            ? t('timeUp')
            : Math.ceil(p / 100 * timerSeconds);

    $('timerTrack').hidden = unlimited;

    $('timerFill').style.setProperty(
        '--timer-color',
        color
    );

    $('timerFill').style.width = p + '%';
}

function startTimer() {
    stopTimer();

    remaining = 100;

    if (!timerSeconds) {
        paintTimer(100);
        return;
    }

    active.deadline =
        Date.now() + timerSeconds * 1000;

    function tick() {
        remaining = Math.max(
            0,
            Math.min(
                100,
                (active.deadline - Date.now()) /
                (timerSeconds * 1000) * 100
            )
        );

        paintTimer(remaining);

        if (!remaining) stopTimer();
    }

    tick();

    if (remaining > 0)
        interval = setInterval(tick, 100);
}

function reveal() {
    if (!active || active.revealed) return;

    stopTimer();
    stopMedia();

    active.revealed = true;

    paintTimer(remaining);

    $('answerArea').hidden = false;
    $('reveal').hidden = true;

    renderAwards();
}

function renderAwards() {
    const root = $('awardButtons');
    root.replaceChildren();

    teams.forEach((_, i) => {
        const b = button(
            teamName(i),
            () => award(i),
            'award-team'
        );

        b.style.setProperty(
            '--team-color',
            colors[i]
        );

        root.append(b);
    });
}

function award(i) {
    if (!active?.revealed || active.question.used)
        return;

    const q = active.question;

    if (i >= 0 && teams[i])
        teams[i].score += q.points;

    q.used = true;

    active = null;

    turn = (turn + 1) % teams.length;

    if (
        gameCategories.every(c =>
            c.questions.every(q => q.used)
        )
    ) {
        show('results');
        renderResults();
    } else {
        show('board');
        renderBoard();
    }
}

function renderResults() {
    const ranked = teams
        .map((team, i) => ({
            i,
            score: team.score
        }))
        .sort((a, b) => b.score - a.score);

    const winners = ranked.filter(
        r => r.score === ranked[0].score
    );

    $('resultTitle').textContent =
        t(winners.length > 1 ? 'tie' : 'winner');

    $('winnerName').textContent =
        winners.map(r => teamName(r.i)).join(' & ');

    $('finalScores').replaceChildren();

    ranked.forEach(r => {
        const row = el('div', 'result-row');

        row.append(
            el('strong', '', teamName(r.i)),
            el('strong', '', `${r.score} ${t('points')}`)
        );

        $('finalScores').append(row);
    });
}

function modal(title, text, confirmText, action = null) {
    $('modalTitle').textContent = title;
    $('modalText').textContent = text;

    $('modalConfirm').textContent = confirmText;
    $('modalConfirm').className = action ? 'red' : 'gold';

    $('modalCancel').hidden = !action;
    $('modalCancel').textContent = t('cancel');

    modalAction = action;

    $('modal').showModal();
}

function exit() {
    if (screen === 'board' || screen === 'question') {
        modal(
            t('exit'),
            t('exitConfirm'),
            t('exit'),
            () => {
                active = null;
                show('home');
            }
        );
    } else {
        show('home');
    }
}

$('play').onclick = () => {
    show('setup');
    renderSetup();
};

$('again').onclick = $('play').onclick;

$('plus').onclick = () => {
    if (teams.length < 8) {
        teams.push({
            name: '',
            players: [''],
            score: 0
        });

        renderSetup();
    }
};

$('minus').onclick = () => {
    if (teams.length > 2) {
        const removed = teams.pop();

        teams[teams.length - 1].players.push(
            ...namedPlayers(removed)
        );

        renderSetup();
    }
};

$('toPlayers').onclick = () => {
    timerSeconds = Number($('timerSetting').value);

    show('players');
    renderPlayers();
};

$('backSetup').onclick = () => {
    show('setup');
    renderSetup();
};

$('shuffleAll').onclick = shuffleTeams;

$('toCategories').onclick = loadCategories;

$('backPlayers').onclick = () => {
    show('players');
    renderPlayers();
};

$('search').oninput = renderCategories;

$('clear').onclick = () => {
    selected.clear();
    renderCategories();
};

$('randomOne').onclick = () => {
    const pool = bank.filter(
        c => !selected.has(c.id)
    );

    if (pool.length) {
        selected.add(shuffle(pool)[0].id);
        renderCategories();
    }
};

$('randomAll').onclick = () => {
    selected = new Set(
        shuffle(bank)
            .slice(0, 6)
            .map(c => c.id)
    );

    renderCategories();
};

$('start').onclick = startGame;
$('reveal').onclick = reveal;
$('nobody').onclick = () => award(-1);
$('exit').onclick = exit;

$('rules').onclick = () => {
    modal(
        t('rules'),
        t('instructions'),
        t('close')
    );
};

$('modalCancel').onclick = () => {
    $('modal').close();
};

$('modalConfirm').onclick = () => {
    const fn = modalAction;

    $('modal').close();

    modalAction = null;

    fn?.();
};

$('language').onclick = () => {
    language = language === 'en' ? 'ar' : 'en';

    try {
        localStorage.setItem(
            'jeoBROdey-language',
            language
        );
    } catch (e) {}

    applyLanguage();
};

$('fullscreen').onclick = async () => {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else if (
            document.documentElement.requestFullscreen
        ) {
            await document.documentElement.requestFullscreen();
        }
    } catch (e) {
        console.warn('Fullscreen unavailable', e);
    }
};

applyLanguage();
