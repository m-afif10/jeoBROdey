
const $ = id => document.getElementById(id);

const translations = {
    en: {
        tagline: "Knowledge. Strategy. Bragging rights.",
        play: "PLAY GAME",
        rules: "HOW TO PLAY",
        setup: "Game Setup",
        teams: "Number of teams",
        timer: "Question timer",
        next: "CONTINUE",
        choose: "Choose Categories",
        start: "START GAME",
        reveal: "REVEAL ANSWER",
        correct: "Which team answered correctly?",
        winner: "WINNER",
        again: "PLAY AGAIN",
        close: "CLOSE",
        team: "Team",
        turn: "Current turn",
        points: "points",
        none: "Nobody",
        selected: "categories selected",
        exit: "Exit",
        exitConfirm: "Leave this game? Your progress will be lost.",
        chooseAlert: "Select at least one category.",
        timeUp: "TIME'S UP!",
        tie: "TIE",
        loadError: "Could not load questions. Check questions.json.",
        instructions:
            "Create your teams and choose categories. " +
            "Teams take turns selecting questions worth 200, 400 or 600 points. " +
            "Answer aloud before the timer ends. Reveal the answer, then select " +
            "the team that answered correctly. The team with the most points wins."
    },

    ar: {
        tagline: "معرفة. استراتيجية. تحدي.",
        play: "ابدأ اللعب",
        rules: "طريقة اللعب",
        setup: "إعداد اللعبة",
        teams: "عدد الفرق",
        timer: "وقت السؤال",
        next: "متابعة",
        choose: "اختر الفئات",
        start: "ابدأ التحدي",
        reveal: "إظهار الإجابة",
        correct: "أي فريق أجاب بشكل صحيح؟",
        winner: "الفائز",
        again: "العب مجدداً",
        close: "إغلاق",
        team: "الفريق",
        turn: "دور",
        points: "نقطة",
        none: "لا أحد",
        selected: "فئات مختارة",
        exit: "خروج",
        exitConfirm: "هل تريد الخروج؟ سيتم فقدان تقدم اللعبة.",
        chooseAlert: "اختر فئة واحدة على الأقل.",
        timeUp: "انتهى الوقت!",
        tie: "تعادل",
        loadError: "تعذر تحميل الأسئلة. تحقق من ملف الأسئلة.",
        instructions:
            "أنشئ الفرق واختر الفئات. تختار الفرق الأسئلة بالتناوب " +
            "بقيمة ٢٠٠ أو ٤٠٠ أو ٦٠٠ نقطة. أجب قبل انتهاء الوقت. " +
            "أظهر الإجابة واختر الفريق الذي أجاب بشكل صحيح. " +
            "يفوز الفريق صاحب أعلى مجموع من النقاط."
    }
};

let language = localStorage.getItem("jeoBROdey-language") === "ar"
    ? "ar"
    : "en";

let teamCount = 2;
let teams = [];
let questionBank = [];
let selectedCategories = [];
let gameCategories = [];
let turn = 0;
let activeQuestion = null;
let countdown = null;
let currentScreen = "home";
let timerSeconds = 30;

const teamColors = [
    "#4d91ff",
    "#ff6666",
    "#4bd69b",
    "#ffc947",
    "#ad83ff",
    "#ff81c2",
    "#38cbd6",
    "#ff9857"
];

const t = key => translations[language][key] || key;
const localized = value => value?.[language] || value?.en || "";

function make(tag, className, text) {
    const el = document.createElement(tag);

    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;

    return el;
}

function stopTimer() {
    clearInterval(countdown);
    countdown = null;
}

function showScreen(id) {
    stopTimer();

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    $(id).classList.add("active");
    currentScreen = id;
    $("homeBtn").hidden = id === "home";

    window.scrollTo(0, 0);
}

function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.dir = document.documentElement.dir;

    document.querySelectorAll("[data-t]").forEach(el => {
        el.textContent = t(el.dataset.t);
    });

    $("languageBtn").textContent = language === "en" ? "العربية" : "English";
    $("rulesText").textContent = t("instructions");
    $("homeBtn").textContent = t("exit");

    if (currentScreen === "setup") renderTeamInputs();
    if (currentScreen === "categories") renderCategories();
    if (currentScreen === "board") renderBoard();
    if (currentScreen === "question") renderQuestionContent();
    if (currentScreen === "results") renderResults();
}

function toggleLanguage() {
    language = language === "en" ? "ar" : "en";
    localStorage.setItem("jeoBROdey-language", language);
    applyLanguage();
}

function renderTeamInputs() {
    const oldNames = [...$("teamInputs").querySelectorAll("input")]
        .map(input => input.value);

    $("teamCount").textContent = teamCount;
    $("teamInputs").replaceChildren();

    for (let i = 0; i < teamCount; i++) {
        const input = make("input");
        input.type = "text";
        input.maxLength = 30;
        input.placeholder = `${t("team")} ${i + 1}`;
        input.value = oldNames[i] || "";
        input.style.borderColor = teamColors[i];

        $("teamInputs").appendChild(input);
    }

    $("minusTeam").disabled = teamCount <= 2;
    $("plusTeam").disabled = teamCount >= 8;
}

function openSetup() {
    showScreen("setup");
    renderTeamInputs();
}

async function openCategories() {
    teams = [...$("teamInputs").querySelectorAll("input")]
        .map((input, i) => ({
            name: input.value.trim() || `${t("team")} ${i + 1}`,
            score: 0,
            color: teamColors[i]
        }));

    timerSeconds = Number($("timerSetting").value);

    try {
        const response = await fetch("./questions.json");

        if (!response.ok) throw new Error("Question file unavailable");

        const data = await response.json();

        questionBank = data.categories.filter(category =>
            Array.isArray(category.questions) &&
            category.questions.length > 0
        );

        if (!questionBank.length) throw new Error("Empty question bank");

    } catch (error) {
        alert(t("loadError"));
        console.error(error);
        return;
    }

    selectedCategories = [];
    showScreen("categories");
    renderCategories();
}

function renderCategories() {
    $("categoryGrid").replaceChildren();

    questionBank.forEach(category => {
        const button = make("button", "category-card");

        if (selectedCategories.includes(category.id)) {
            button.classList.add("selected");
        }

        button.append(
            make("span", "category-icon", category.icon),
            make("span", "", localized(category.name))
        );

        button.onclick = () => {
            if (selectedCategories.includes(category.id)) {
                selectedCategories = selectedCategories.filter(
                    id => id !== category.id
                );
            } else {
                selectedCategories.push(category.id);
            }

            renderCategories();
        };

        $("categoryGrid").appendChild(button);
    });

    $("categoryCount").textContent =
        `${selectedCategories.length} ${t("selected")}`;

    $("startBtn").disabled = selectedCategories.length === 0;
}

function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function startGame() {
    if (!selectedCategories.length) {
        alert(t("chooseAlert"));
        return;
    }

    teams.forEach(team => team.score = 0);
    turn = 0;
    activeQuestion = null;

    gameCategories = questionBank
        .filter(category => selectedCategories.includes(category.id))
        .map(category => {
            const questions = [200, 400, 600].flatMap(points =>
                shuffle(category.questions.filter(q => q.points === points))
                    .slice(0, 2)
                    .map(q => ({
                        ...q,
                        used: false
                    }))
            );

            return { ...category, questions };
        });

    showScreen("board");
    renderBoard();
}

function renderBoard() {
    $("scoreboard").replaceChildren();

    teams.forEach((team, i) => {
        const card = make(
            "div",
            "team-card" + (turn === i ? " current" : "")
        );

        const name = make("strong", "", team.name);
        name.style.color = team.color;

        card.append(
            name,
            make("span", "team-score", team.score)
        );

        $("scoreboard").appendChild(card);
    });

    $("currentTurn").textContent =
        `${t("turn")}: ${teams[turn].name}`;

    $("gameBoard").replaceChildren();

    gameCategories.forEach(category => {
        const column = make("div", "board-column");

        column.appendChild(
            make(
                "div",
                "board-heading",
                `${category.icon} ${localized(category.name)}`
            )
        );

        category.questions.forEach(question => {
            const button = make(
                "button",
                "point-tile" + (question.used ? " used" : ""),
                question.used ? "✓" : question.points
            );

            button.disabled = question.used;

            button.onclick = () => openQuestion(category, question);

            column.appendChild(button);
        });

        $("gameBoard").appendChild(column);
    });
}

function openQuestion(category, question) {
    if (question.used) return;

    activeQuestion = {
        category,
        question,
        revealed: false
    };

    showScreen("question");

    $("answerArea").hidden = true;
    $("revealBtn").hidden = false;

    renderQuestionContent();
    startTimer();
}

function renderQuestionContent() {
    if (!activeQuestion) return;

    const { category, question } = activeQuestion;

    $("questionCategory").textContent = localized(category.name);
    $("questionPoints").textContent = `${question.points} ${t("points")}`;
    $("questionText").textContent = localized(question.question);
    $("answerText").textContent = localized(question.answer);

    $("questionMedia").replaceChildren();

    if (question.media) {
        const tag = {
            image: "img",
            audio: "audio",
            video: "video"
        }[question.type];

        if (tag) {
            const media = make(tag);

            media.src = question.media;

            if (tag === "img") {
                media.alt = localized(question.question);
            } else {
                media.controls = true;
                media.preload = "metadata";
            }

            $("questionMedia").appendChild(media);
        }
    }

    if (activeQuestion.revealed) renderAwardButtons();
}

function startTimer() {
    stopTimer();

    if (timerSeconds === 0) {
        $("timerDisplay").textContent = "∞";
        return;
    }

    const deadline = Date.now() + timerSeconds * 1000;

    function update() {
        const remaining = Math.max(
            0,
            Math.ceil((deadline - Date.now()) / 1000)
        );

        $("timerDisplay").textContent =
            remaining > 0 ? remaining : t("timeUp");

        if (remaining === 0) stopTimer();
    }

    update();
    countdown = setInterval(update, 200);
}

function revealAnswer() {
    if (!activeQuestion || activeQuestion.revealed) return;

    stopTimer();

    activeQuestion.revealed = true;
    $("revealBtn").hidden = true;
    $("answerArea").hidden = false;

    $("questionMedia").querySelectorAll("audio, video").forEach(media => {
        media.pause();
    });

    renderAwardButtons();
}

function renderAwardButtons() {
    $("awardButtons").replaceChildren();

    teams.forEach((team, i) => {
        const button = make("button", "", team.name);
        button.style.borderColor = team.color;
        button.onclick = () => awardPoints(i);

        $("awardButtons").appendChild(button);
    });

    const nobody = make("button", "", t("none"));
    nobody.onclick = () => awardPoints(-1);

    $("awardButtons").appendChild(nobody);
}

function awardPoints(teamIndex) {
    if (!activeQuestion || !activeQuestion.revealed) return;

    const question = activeQuestion.question;

    if (question.used) return;

    if (teamIndex >= 0 && teams[teamIndex]) {
        teams[teamIndex].score += question.points;
    }

    question.used = true;
    activeQuestion = null;
    $("questionMedia").replaceChildren();

    turn = (turn + 1) % teams.length;

    const finished = gameCategories.every(category =>
        category.questions.every(question => question.used)
    );

    if (finished) {
        showScreen("results");
        renderResults();
    } else {
        showScreen("board");
        renderBoard();
    }
}

function renderResults() {
    const ranked = [...teams].sort((a, b) => b.score - a.score);

    const winners = ranked.filter(team =>
        team.score === ranked[0].score
    );

    $("winnerName").textContent = winners.length > 1
        ? `${t("tie")}: ${winners.map(team => team.name).join(" & ")}`
        : winners[0].name;

    $("finalScores").replaceChildren();

    ranked.forEach((team, i) => {
        const row = make("div", "result-row");

        row.append(
            make("strong", "", `${i + 1}. ${team.name}`),
            make("strong", "", `${team.score} ${t("points")}`)
        );

        $("finalScores").appendChild(row);
    });
}

function exitGame() {
    if (["board", "question"].includes(currentScreen)) {
        if (!confirm(t("exitConfirm"))) return;
    }

    activeQuestion = null;
    $("questionMedia").replaceChildren();

    showScreen("home");
}

async function toggleFullscreen() {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
        }
    } catch (error) {
        console.warn("Fullscreen unavailable", error);
    }
}

$("playBtn").onclick = openSetup;
$("categoryBtn").onclick = openCategories;
$("startBtn").onclick = startGame;
$("revealBtn").onclick = revealAnswer;
$("againBtn").onclick = openSetup;
$("homeBtn").onclick = exitGame;
$("languageBtn").onclick = toggleLanguage;
$("fullscreenBtn").onclick = toggleFullscreen;

$("plusTeam").onclick = () => {
    if (teamCount < 8) {
        teamCount++;
        renderTeamInputs();
    }
};

$("minusTeam").onclick = () => {
    if (teamCount > 2) {
        teamCount--;
        renderTeamInputs();
    }
};

$("rulesBtn").onclick = () => $("rulesDialog").showModal();
$("closeRules").onclick = () => $("rulesDialog").close();

applyLanguage();

/* =================================
   jeoBROdey 1.1 - Visual Update
================================= */

/* IMPROVED GAME BOARD */

const originalRenderBoard = renderBoard;

renderBoard = function () {
    originalRenderBoard();

    const turnDisplay = $("currentTurn");

    const teamName = document.createElement("span");

    teamName.className = "current-team-name";
    teamName.textContent = teams[turn].name;

    turnDisplay.replaceChildren(
        document.createTextNode(t("turn") + ": "),
        teamName
    );
};


/* IMPROVED QUESTION HEADER */

const originalRenderQuestion =
    renderQuestionContent;

renderQuestionContent = function () {

    originalRenderQuestion();

    if (!activeQuestion) return;

    const points =
        activeQuestion.question.points;

    const pointContainer =
        $("questionPoints");

    const pointValue =
        document.createElement("span");

    pointValue.className = "point-value";
    pointValue.textContent = points;
    pointValue.dataset.value = points;

    const pointLabel =
        document.createElement("span");

    pointLabel.className = "point-label";
    pointLabel.textContent = t("points");

    pointContainer.replaceChildren(
        pointValue,
        pointLabel
    );
};


/* CREATE TIMER PROGRESS BAR */

function getTimerBar() {

    let track = $("timerTrack");

    if (!track) {

        track = document.createElement("div");
        track.id = "timerTrack";
        track.className = "timer-track";

        const fill =
            document.createElement("div");

        fill.id = "timerFill";
        fill.className = "timer-fill";

        track.appendChild(fill);

        $("timerDisplay").after(track);
    }

    return track;
}


/* IMPROVED TIMER */

startTimer = function () {

    stopTimer();

    const timer = $("timerDisplay");
    const points = $("questionPoints");

    const track = getTimerBar();
    const fill = $("timerFill");

    points.dataset.stage = "safe";

    points.style.setProperty(
        "--crack-strength",
        "0"
    );

    /* UNLIMITED TIME */

    if (timerSeconds === 0) {

        timer.textContent = "∞";

        timer.dataset.state = "unlimited";

        track.hidden = true;

        return;
    }

    track.hidden = false;

    const totalTime = timerSeconds * 1000;

    const deadline = Date.now() + totalTime;

    function update() {

        const timeLeft = Math.max(
            0,
            deadline - Date.now()
        );

        const percentage =
            (timeLeft / totalTime) * 100;

        const seconds =
            Math.ceil(timeLeft / 1000);

        let color;
        let state;
        let crackStrength;

        /* GREEN: 100% - 60% */

        if (percentage >= 60) {

            state = "safe";
            color = "#39ff88";
            crackStrength = 0;

        /* YELLOW: BELOW 60% - 15% */

        } else if (percentage >= 15) {

            state = "warning";
            color = "#ffd447";

            crackStrength =
                ((60 - percentage) / 45) * 0.65;

        /* RED: BELOW 15% */

        } else {

            state = "critical";
            color = "#ff354d";

            crackStrength =
                0.65 +
                ((15 - percentage) / 15) * 0.35;
        }

        timer.dataset.state = state;
        points.dataset.stage = state;

        points.style.setProperty(
            "--crack-strength",
            String(crackStrength)
        );

        timer.textContent =
            seconds > 0
                ? seconds
                : t("timeUp");

        fill.style.width =
            percentage + "%";

        fill.style.backgroundColor = color;

        if (timeLeft <= 0) {

            points.dataset.stage = "expired";

            stopTimer();
        }
    }

    update();

    countdown = setInterval(update, 100);
};


/* STOP SHAKING WHEN ANSWER IS REVEALED */

const originalRevealAnswer = revealAnswer;

revealAnswer = function () {

    originalRevealAnswer();

    const points = $("questionPoints");

    if (points.dataset.stage === "critical") {

        points.dataset.stage = "revealed";
    }
};

$("revealBtn").onclick = revealAnswer;


/* IMPROVED TEAM AWARD BUTTONS */

renderAwardButtons = function () {

    const container = $("awardButtons");

    container.replaceChildren();

    teams.forEach((team, i) => {

        const button =
            document.createElement("button");

        button.className = "award-team";

        button.textContent = team.name;

        button.style.setProperty(
            "--team-color",
            team.color
        );

        button.onclick = () => {
            awardPoints(i);
        };

        container.appendChild(button);
    });

    /* NOBODY BUTTON */

    const nobody =
        document.createElement("button");

    nobody.className = "award-nobody";

    nobody.textContent = t("none");

    nobody.onclick = () => {
        awardPoints(-1);
    };

    container.appendChild(nobody);
};
/* =================================
   jeoBROdey 1.2 - Layout + Points Fix
================================= */

/* ---------- BOARD RENDER FIX ---------- */

const previousRenderBoardFix = renderBoard;

renderBoard = function () {
    previousRenderBoardFix();

    /* force equal number of board columns */
    $("gameBoard").style.setProperty(
        "--board-columns",
        String(gameCategories.length || 6)
    );

    /* fix current turn styling */
    const turnDisplay = $("currentTurn");
    const teamName = document.createElement("span");
    teamName.className = "current-team-name";
    teamName.textContent = teams[turn].name;

    turnDisplay.replaceChildren(
        document.createTextNode(t("turn") + ": "),
        teamName
    );

    /* make point tiles color-coded */
    [...document.querySelectorAll(".point-tile")].forEach((tile, index) => {
        const text = tile.textContent.trim();

        tile.classList.remove("points-200", "points-400", "points-600");

        if (text === "200") tile.classList.add("points-200");
        if (text === "400") tile.classList.add("points-400");
        if (text === "600") tile.classList.add("points-600");
    });
};

/* ---------- QUESTION HEADER FIX ---------- */

const previousRenderQuestionFix = renderQuestionContent;

renderQuestionContent = function () {
    previousRenderQuestionFix();

    if (!activeQuestion) return;

    const { category, question } = activeQuestion;
    const points = question.points;

    /* top-right category with emoji */
    $("questionCategory").textContent =
        `${category.icon || ""} ${localized(category.name)}`.trim();

    /* top-left point display */
    const pointContainer = $("questionPoints");
    pointContainer.classList.remove("tier-200", "tier-400", "tier-600");

    if (points === 200) pointContainer.classList.add("tier-200");
    if (points === 400) pointContainer.classList.add("tier-400");
    if (points === 600) pointContainer.classList.add("tier-600");

    const pointValue = document.createElement("span");
    pointValue.className = "point-value";
    pointValue.textContent = points;
    pointValue.dataset.value = points;

    const pointLabel = document.createElement("span");
    pointLabel.className = "point-label";
    pointLabel.textContent = t("points");

    pointContainer.replaceChildren(pointValue, pointLabel);
};

/* ---------- TEAM BUTTON LAYOUT FIX ---------- */

renderAwardButtons = function () {
    const container = $("awardButtons");
    container.replaceChildren();

    teams.forEach((team, i) => {
        const button = document.createElement("button");
        button.className = "award-team";
        button.textContent = team.name;
        button.style.setProperty("--team-color", team.color);

        button.onclick = () => awardPoints(i);
        container.appendChild(button);
    });

    /* force Nobody onto its own centered row */
    const breakEl = document.createElement("div");
    breakEl.className = "award-nobody-break";
    container.appendChild(breakEl);

    const nobody = document.createElement("button");
    nobody.className = "award-nobody";
    nobody.textContent = t("none");
    nobody.onclick = () => awardPoints(-1);

    container.appendChild(nobody);
};
