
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
        shuffleAll: '🔀 SHUFFLE ALL TEAMS',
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
        shuffleAll: '🔀 خلط اللاعبين بين الفرق',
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

// Additional bilingual interface labels.
Object.assign(dictionary.en, {"settings": "⚙ Settings", "resume": "RESUME GAME", "editor": "QUESTION EDITOR", "undo": "Undo last action", "adjust": "Adjust score", "saveExit": "Leave this game? If auto-save is on, you can resume it.", "mode": "Game mode", "classic": "Classic", "quick": "Quick Play", "chaos": "Chaos", "rapid": "Rapid Fire", "custom": "Custom", "questionsPerTier": "Questions per difficulty", "pointValues": "Point values (ascending)", "presetSave": "Save teams", "presetLoad": "Load teams", "presetSaved": "Team preset saved.", "presetMissing": "No saved teams.", "scoreAmount": "Change in points (e.g. -200 or 200)", "scoreTeam": "Select team", "wrong": "No correct answer", "abilityLimit": "Uses per ability per team", "double": "Double points", "shield": "Shield", "extra": "Extra time +15s", "second": "Second chance", "steal": "Steal", "skip": "Replace question", "hint": "Hint", "challenge": "Challenge", "lock": "Team lock", "abilityHelp": "Abilities apply to the current question. Only the host selects the winner.", "pickTeam": "Select a team number", "noReserve": "No unused replacement in this difficulty.", "noHint": "No hint available for this question.", "secondNotice": "Allow the responding team another attempt before revealing.", "memoryNotice": "Memorize the image. The question appears after five seconds.", "showImage": "Reveal image", "hideImage": "Hide image", "guess": "Enter estimates before revealing the answer", "closestWinners": "Closest team(s)", "noGuesses": "Enter at least one valid estimate first.", "mysteryBonus": "Mystery bonus: +100 for a correct answer", "streakBonus": "Streak bonus: +100", "finalRound": "Final showdown", "tieRound": "Tie-breaker", "finishTie": "Keep tie", "playTie": "Play tie-breaker", "noFinal": "No unused question available for the extra round.", "stats": "Game statistics", "correctCount": "Correct answers", "mvp": "Most valuable player", "activePlayer": "Active player", "randomPlayer": "Random player", "invalidScore": "Enter a valid whole number.", "discardSave": "Start a new game? This replaces the saved game.", "saveUnavailable": "Saved game is unavailable or incompatible.", "mediaError": "Media unavailable. Check the media file.", "storageWarning": "Browser storage unavailable or full.", "logoLabel": "Team symbol or emoji", "modeHelp": "Quick: 3 tiles per category. Rapid: 15-second questions. Chaos: mystery tiles and abilities. Custom: choose counts and values.", "replay": "Replay media", "awardPlayer": "Credit player", "nonePlayer": "No individual credit", "eligible": "Eligible teams"});
Object.assign(dictionary.ar, {"settings": "⚙ الإعدادات", "resume": "استئناف اللعبة", "editor": "محرر الأسئلة", "undo": "تراجع عن آخر إجراء", "adjust": "تعديل النقاط", "saveExit": "هل تريد الخروج؟ إذا كان الحفظ التلقائي مفعلاً يمكنك الاستئناف.", "mode": "وضع اللعبة", "classic": "كلاسيكي", "quick": "لعب سريع", "chaos": "فوضى", "rapid": "إجابات سريعة", "custom": "مخصص", "questionsPerTier": "عدد الأسئلة لكل مستوى", "pointValues": "قيم النقاط (تصاعدياً)", "presetSave": "حفظ الفرق", "presetLoad": "تحميل الفرق", "presetSaved": "تم حفظ الفرق.", "presetMissing": "لا توجد فرق محفوظة.", "scoreAmount": "التغيير في النقاط (مثلاً -٢٠٠ أو ٢٠٠)", "scoreTeam": "اختر الفريق", "wrong": "لا توجد إجابة صحيحة", "abilityLimit": "مرات استخدام كل مساعدة لكل فريق", "double": "مضاعفة النقاط", "shield": "درع", "extra": "وقت إضافي ١٥ ثانية", "second": "فرصة ثانية", "steal": "سرقة السؤال", "skip": "استبدال السؤال", "hint": "تلميح", "challenge": "تحدي", "lock": "قفل فريق", "abilityHelp": "تطبق المساعدات على السؤال الحالي. يحدد المضيف الفائز.", "pickTeam": "اختر رقم الفريق", "noReserve": "لا يوجد سؤال بديل في هذا المستوى.", "noHint": "لا يوجد تلميح لهذا السؤال.", "secondNotice": "اسمح للفريق بمحاولة ثانية قبل إظهار الإجابة.", "memoryNotice": "احفظ الصورة. يظهر السؤال بعد خمس ثوان.", "showImage": "إظهار الصورة", "hideImage": "إخفاء الصورة", "guess": "أدخل التقديرات قبل إظهار الإجابة", "closestWinners": "أقرب الفرق", "noGuesses": "أدخل تقديراً صحيحاً واحداً على الأقل.", "mysteryBonus": "مكافأة غامضة: ١٠٠ نقطة للإجابة الصحيحة", "streakBonus": "مكافأة التتابع: ١٠٠ نقطة", "finalRound": "المواجهة النهائية", "tieRound": "كسر التعادل", "finishTie": "الإبقاء على التعادل", "playTie": "العب كسر التعادل", "noFinal": "لا يوجد سؤال غير مستخدم للجولة الإضافية.", "stats": "إحصائيات اللعبة", "correctCount": "الإجابات الصحيحة", "mvp": "أفضل لاعب", "activePlayer": "اللاعب الحالي", "randomPlayer": "لاعب عشوائي", "invalidScore": "أدخل رقماً صحيحاً.", "discardSave": "بدء لعبة جديدة؟ سيحل هذا محل اللعبة المحفوظة.", "saveUnavailable": "اللعبة المحفوظة غير متاحة أو غير متوافقة.", "mediaError": "الوسائط غير متاحة. تحقق من الملف.", "storageWarning": "مساحة التخزين غير متاحة أو ممتلئة.", "logoLabel": "رمز الفريق", "modeHelp": "سريع: ٣ أسئلة لكل فئة. إجابات سريعة: ١٥ ثانية. فوضى: مساعدات ومكافآت. مخصص: اختر العدد والقيم.", "replay": "إعادة الوسائط", "awardPlayer": "احتساب للاعب", "nonePlayer": "بدون احتساب فردي", "eligible": "الفرق المؤهلة"});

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
let fullBank = null;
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

// Game state and persistent settings (v3 storage keys are independent of v1).
const KEYS={prefs:'jeoBROdey-prefs-v3',save:'jeoBROdey-game-v3',history:'jeoBROdey-history-v3',seen:'jeoBROdey-seen-v3',preset:'jeoBROdey-preset-v3'};
let prefs=Core.prefs(Core.get(KEYS.prefs,{}));
let gameRules=Core.clone(prefs), undoStack=[], roundKind='normal', extraCategory=null, finalDone=false, tieDone=false, currentId='', startedAt=0, historySaved=false, memoryTimeout=null, lastSecond=null, lastStatus='', gameSeq=0;
let memoryUntil=0, pendingFetch=0, animatedScore=-1, introduceBoard=false, celebrationTimer=null;
let savedWarning=false;let scoreDeltas={};
let powerPicks=[],pickIndex=0, introTimer=null;
let classicSetupStep="teams";
function goClassicSetup(step){classicSetupStep=step;show("setup");renderSetup();}
function classicProgress(step){const root=el("nav","classic-progress503");root.setAttribute("aria-label",bi("Setup progress","خطوات التجهيز"));const labels=[["Teams","الفرق"],["Players","اللاعبون"],["Rules","القواعد"],["Power-ups","المساعدات"]];labels.forEach((x,i)=>{const n=el("span",i===step?"current":i<step?"complete":"",(i<step?"✓":String(i+1))+" · "+bi(...x));if(i===step)n.setAttribute("aria-current","step");root.append(n)});return root;}
function paintClassicProgress(id){const root=$(id);root.querySelector(":scope > .classic-progress503")?.remove();if(window.Connect50?.isHost()||!["setup","players","powerPick"].includes(id))return;const stage=id==="setup"?(classicSetupStep==="rules"?2:0):id==="players"?1:3;root.prepend(classicProgress(stage));root.querySelector(":scope > .screen-step")?.remove();if(id==="setup"){root.querySelector(":scope > h1").textContent=stage===2?bi("Game rules","قواعد اللعبة"):bi("Build your squad · Teams","جهز فريقك · الفرق");}if(id==="players")root.querySelector(":scope > h1").textContent=bi("Build your squad · Players","جهز فريقك · اللاعبون");}

const POWER_META={double:['2×','#e9b72c','Double the value for your team.','ضاعف قيمة السؤال لفريقك.'],shield:['🛡','#398af5','Block a point deduction.','امنع خصم النقاط.'],extra:['⏱','#21b97b','Add 15 seconds.','أضف ١٥ ثانية.'],second:['↻','#9b6de8','Allow another attempt; add 10 seconds if timed.','محاولة أخرى مع ١٠ ثوانٍ إضافية إن وجد مؤقت.'],steal:['⚡','#e34b59','An opponent with Steal can take the question.','يمكن لخصم يملك السرقة أخذ السؤال.'],skip:['⇄','#26b8c9','Replace with an unused question of equal difficulty.','استبدل السؤال بآخر غير مستخدم من نفس المستوى.'],hint:['💡','#e58a36','Show a hint if available.','أظهر تلميحاً إن توفر.'],challenge:['⚔','#dd65b5','Transfer the question to another team.','حوّل السؤال إلى فريق آخر.'],lock:['🔒','#8292b2','Prevent one opponent from scoring.','امنع خصماً من كسب النقاط.']};
POWER_META.fifty=['½','#bb9af1','Keep the correct choice and one other choice. Available on supported multiple-choice media.','أبقِ الإجابة الصحيحة وخياراً آخر. متاحة في أسئلة الوسائط ذات الخيارات.'];dictionary.en.fifty='50:50';dictionary.ar.fifty='٥٠:٥٠';
const bi=(en,ar)=>language==='ar'?ar:en;
function useCount(n){return language==='ar'?(n===1?'مرة واحدة':n===2?'مرتان':n>=3&&n<=10?`${n} مرات`:`${n} مرة`):`${n} ${n===1?'use':'uses'}`;}
function powerLabel(k){return POWER_META[k][0]+' '+t(k)}
function powerStyle(b,k){b.classList.add('power-card');Theme.mark(b,'power',POWER_META[k][1]);return b;}
function availablePowers(){return prefs.abilities?prefs.enabledAbilities:[];}
function powerCap(){return Math.min(prefs.powerCount,availablePowers().length);}
function normalizePicks(){powerPicks=teams.map((_,i)=>[...new Set(powerPicks[i]||[])].filter(k=>availablePowers().includes(k)).slice(0,powerCap()));}
const POWER_HELP503={
 double:['Your turn · before reveal','دور فريقك · قبل كشف الإجابة','If your team scores, the question is worth twice as much.','إذا فريقك جاوب صح، تتضاعف قيمة السؤال.'],
 shield:['Your turn · before reveal','دور فريقك · قبل كشف الإجابة','Protect your team from a point deduction if deductions are enabled.','يحمي فريقك من خصم النقاط إذا الخصم مفعّل.'],
 extra:['Your turn · timed questions only','دور فريقك · مع المؤقت','Add 15 seconds to the remaining timer.','يزيد الوقت المتبقي ١٥ ثانية.'],
 second:['Your turn · before reveal','دور فريقك · قبل كشف الإجابة','Allow another attempt. Add 10 seconds if the timer is active.','يعطي فريقك محاولة ثانية و١٠ ثواني إذا المؤقت شغال.'],
 steal:['Another team’s turn · before reveal','دور فريق ثاني · قبل كشف الإجابة','Take the question from the current team. Your team spends the use.','خذ السؤال من الفريق اللي عليه الدور. تنخصم المرة من فريقك.'],
 skip:['Your turn · before other abilities','دور فريقك · قبل باقي المساعدات','Replace the question with an unused one of the same difficulty, if available.','بدّل السؤال بسؤال غير مستخدم من نفس المستوى إذا متوفر.'],
 hint:['Your turn · when a hint exists','دور فريقك · إذا فيه تلميح','Show an available clue on the shared screen.','اعرض تلميح موجود على الشاشة الرئيسية.'],
 challenge:['Your turn · choose another team','دور فريقك · اختر فريق ثاني','Pass the question to another eligible team.','حوّل السؤال لفريق ثاني يقدر يجاوب.'],
 lock:['Your turn · choose an opponent','دور فريقك · اختر خصم','Prevent the selected opponent from scoring on this question.','امنع الخصم المحدد من أخذ نقاط هذا السؤال.'],
 fifty:['Your turn · supported choice questions','دور فريقك · أسئلة الخيارات المدعومة','Leave the correct choice and one incorrect choice.','خلّي الإجابة الصح وخيار غلط واحد.']};
function renderPowerPick(){normalizePicks();const root=$('powerPickContent');root.replaceChildren();paintClassicProgress('powerPick');const chosen=powerPicks[pickIndex];const heading=el('h2','power-team-name',teamName(pickIndex));Theme.mark(heading,'team',colors[pickIndex]);heading.style.color=Theme.identity(colors[pickIndex],Theme.get(prefs).bg);
const summary=el('div','power-summary503');summary.append(el('strong','',bi('Team','فريق')+' '+(pickIndex+1)+' / '+teams.length),el('strong','',chosen.length+' / '+powerCap()+' '+bi('selected','مختارة')),el('small','',bi('Tap a card to select or remove it. You can choose fewer than the maximum.','اضغط على البطاقة عشان تختارها أو تلغيها. تقدر تختار أقل من الحد الأقصى.')));summary.setAttribute('aria-live','polite');root.append(el('h1','',bi('Choose power-ups','اختر المساعدات')),heading,summary);
function makeGrid(keys){const grid=el('div','power-grid');for(const k of keys){const b=powerStyle(button('',()=>{if(chosen.includes(k))chosen.splice(chosen.indexOf(k),1);else if(chosen.length<powerCap())chosen.push(k);renderPowerPick();root.querySelector('[data-power503="'+k+'"]')?.focus({preventScroll:true});}),k);b.dataset.power503=k;b.classList.toggle('picked',chosen.includes(k));b.setAttribute('aria-pressed',String(chosen.includes(k)));b.disabled=!chosen.includes(k)&&chosen.length>=powerCap();const h=POWER_HELP503[k];b.append(el('span','power-selection-mark',chosen.includes(k)?'✓':'+'),el('span','power-icon',POWER_META[k][0]),el('strong','',t(k)),el('small','power-when503',bi(h[0],h[1])),el('small','power-desc503',bi(h[2],h[3])),usage38(k,prefs.powerUses[k]||prefs.abilityLimit));grid.append(b)}return grid;}
root.append(el('h3','power-section503',bi('Your selected power-ups','مساعداتك المختارة')));if(chosen.length)root.append(makeGrid(chosen));else root.append(el('p','muted',bi('None selected yet.','ما اخترت مساعدات للحين.')));root.append(el('h3','power-section503',bi('Available power-ups','المساعدات المتاحة')),makeGrid(availablePowers().filter(k=>!chosen.includes(k))));
root.append(button(bi('⚄ Random abilities','⚄ مساعدات عشوائية'),()=>{powerPicks[pickIndex]=shuffle(availablePowers()).slice(0,powerCap());renderPowerPick()},'random-abilities big'),button(pickIndex===teams.length-1?t('continue'):bi('Confirm & next team','تأكيد والفريق التالي'),()=>Pro42.confirmPowers(chosen,pickIndex,()=>{if(pickIndex<teams.length-1){pickIndex++;renderPowerPick();window.scrollTo(0,0)}else if(window.Connect50?.isHost())Connect50.powerDone();else if(!loading)loadCategories()}),'gold big'),button(t('back'),()=>{if(pickIndex>0){pickIndex--;renderPowerPick()}else if(window.Connect50?.isHost()){show('categories');renderCategories()}else goClassicSetup('rules')}));}

function beginPowerPick(){normalizePicks();if(!powerCap()){loadCategories();return;}pickIndex=0;show('powerPick');renderPowerPick();}

function saveLocal(k,v){if(!Core.set(k,v)&&!savedWarning){savedWarning=true;console.warn(t('storageWarning'));}}
function readArray(k){const a=Core.get(k,[]);return Array.isArray(a)?a:[];}
function labelCategory(c){return `${prefs.emoji?c.icon||'':''} ${localized(c.name)}`.trim();}
function actualValue(q){return q.value??q.points;}
function gameCount(){return gameRules.mode==='quick'?1:gameRules.mode==='custom'?gameRules.perTier:2;}
function liveCount(){return prefs.mode==='quick'?1:prefs.mode==='custom'?prefs.perTier:2;}
function inGame(){return ['board','question','results'].includes(screen)&&gameCategories.length>0;}
function rule(k){return inGame()?gameRules[k]:prefs[k];}
function settingsSave(){saveLocal(KEYS.prefs,prefs);}
function newStats(team){team.stats={correct:0,wrong:0,streak:0,playerIndex:0,players:namedPlayers(team).map(name=>({name,score:0,correct:0}))};team.uses=Object.fromEntries(Core.abilities.map(k=>[k,gameRules.abilities&&gameRules.enabledAbilities.includes(k)&&team.powers?.includes(k)?gameRules.powerUses[k]||gameRules.abilityLimit:0]));}
function initTeam(t){return {name:String(t.name||'').slice(0,40),players:Array.isArray(t.players)?t.players.filter(p=>typeof p==='string').map(p=>p.slice(0,40)).slice(0,200):[],logo:String(t.logo||'').slice(0,12),score:0};}
function playerName(i){const list=teams[i].stats?.players||[];return list.length?list[teams[i].stats.playerIndex%list.length]?.name:'';}
function applyPreferences(){
 const r=document.documentElement,b=document.body;
 Theme.apply(prefs);
 for(const [k,v] of Object.entries({width:prefs.width+'px',gap:prefs.gap+'px',point:prefs.pointSize+'px',question:prefs.questionSize+'px',glow:String(prefs.glow/100)}))r.style.setProperty('--user-'+k,v);
 for(const [k,v] of Object.entries({style:prefs.style,focus:prefs.focus,contrast:prefs.contrast,reduced:prefs.reduced,rosters:prefs.rosters,turn:rule('turnIndicator'),theme:prefs.theme,tv:prefs.tv}))b.dataset[k]=String(v);
 (inGame()?gameRules.colors:prefs.colors).forEach((v,i)=>colors[i]=v);GameAudio.configure(prefs);$('questionMedia').querySelectorAll('audio,video').forEach(m=>{try{m.volume=prefs.volume/100}catch{}});settingsSave();if(screen==='setup'&&classicSetupStep==='rules'&&!window.Connect50?.isHost())$('toPlayers').textContent=powerCap()?bi('Next: power-ups','التالي: المساعدات'):bi('Next: categories','التالي: التصنيفات');
}
function refreshUI(){applyPreferences();if(screen==='setup')renderSetup();if(screen==='players')renderPlayers();if(screen==='categories')renderCategories();if(screen==='powerPick')renderPowerPick();if(screen==='board')renderBoard();if(screen==='question'&&active){renderQuestionText();paintTimer(remaining);if(active.revealed)renderAwards();else renderAbilities();}if(screen==='results')renderResults();if(screen==='home')window.Live?.localize();window.Pro42?.refresh();updateResume();}
function updateResume(){Core.remove(KEYS.save);}
function clearMemory(){clearTimeout(memoryTimeout);memoryTimeout=null;memoryUntil=0;}
function safeTime(){if(!active||!timerSeconds)return 0;if(active.pauseMs!==undefined)return active.pauseMs;if(active.revealed)return active.frozenMs||0;if(active.phase==='ready'||active.phase==='countdown')return active.total||timerSeconds*1000;if(active.memoryPending)return active.total||timerSeconds*1000;return Math.max(0,active.deadline-Date.now());}
function snapshot(){return {pro42:window.Pro42?.snapshot(),version:3,id:currentId,startedAt,teams:Core.clone(teams),rules:Core.clone(gameRules),turn,timerSeconds,roundKind,finalDone,tieDone,remaining,screen:screen==='question'?'question':'board',categories:gameCategories.map(c=>({id:c.id,questions:c.questions.map(q=>({id:q.id,used:!!q.used,value:actualValue(q),mystery:!!q.mystery,event:q.event||null,partyReverse:!!q.partyReverse,partyMemory:!!q.partyMemory,eventBase:q.eventBase||null,sourceCategory:q.sourceCategory||null,eventItems:q.eventItems||null}))})),extra:extraCategory?{id:extraCategory.id,questions:extraCategory.questions.map(q=>({id:q.id,used:!!q.used,value:actualValue(q)}))}:null,active:active?{category:active.category.id,id:active.question.id,revealed:active.revealed,phase:active.phase||'live',ms:safeTime(),total:active.total||timerSeconds*1000,flags:Core.clone(active.flags||{}),guesses:Core.clone(active.guesses||[]),memoryDone:!active.memoryPending,credits:Core.clone(active.credits||{}),mcq:active.mcq?Core.clone(active.mcq):null}:null};}
function saveGame(){window.Connect50?.publish();} // Active matches exist only in memory; undo still uses snapshots.
function recordSeen(id){if(!prefs.questionHistory)return;const a=readArray(KEYS.seen).filter(x=>typeof x==='string');if(!a.includes(id))saveLocal(KEYS.seen,[...a,id]);window.Pro42?.markCycle(id);}
function rememberUndo(){undoStack.push(snapshot());if(undoStack.length>20)undoStack.shift();}
function gameBankQuestion(c,id){return c.questions.find(q=>q.id===id);}
function hydrateCategory(item){const original=bank.find(c=>c.id===item.id);if(!original||!Array.isArray(item.questions)||!item.questions.length)throw Error('Unknown saved category');return {...original,questions:item.questions.map(ref=>{const source=ref.sourceCategory?bank.find(c=>c.id===ref.sourceCategory):original;const q=source&&gameBankQuestion(source,ref.id);if(!q)throw Error('Unknown question');if(!ref||!Number.isInteger(ref.value)||ref.value<1||ref.value>10000)throw Error('Invalid saved points');return {...q,used:!!ref.used,value:ref.value,mystery:!!ref.mystery,partyReverse:!!ref.partyReverse&&!!q.reversePrompt,partyMemory:!!ref.partyMemory&&q.type==='image',event:["double","duel","all","quick","bonus","mystery"].includes(ref.event)?ref.event:null,eventBase:ref.eventBase||null,sourceCategory:ref.sourceCategory||null,eventItems:ref.eventItems||null}})};}
function restoreState(s){
 if(!s||s.version!==3||!Array.isArray(s.teams)||s.teams.length<2||s.teams.length>8||!Array.isArray(s.categories)||!s.categories.length||!Number.isInteger(s.turn)||s.turn<0||s.turn>=s.teams.length||![0,15,30,45,60,90].includes(s.timerSeconds))throw Error('Invalid save');
 if(s.categories.length>500||s.categories.some(c=>!c||typeof c.id!=='string'||!Array.isArray(c.questions)||c.questions.length>30)||new Set(s.categories.map(c=>c.id)).size!==s.categories.length)throw Error('Invalid saved board');
 if(s.active){const a=s.active;if(typeof a.id!=='string'||typeof a.category!=='string'||typeof a.revealed!=='boolean'||!Number.isFinite(a.ms)||a.ms<0||a.ms>180000||!Number.isFinite(a.total)||a.total<0||a.total>180000||a.guesses&&!Array.isArray(a.guesses)||a.guesses?.length>8)throw Error('Invalid saved question');if(a.flags&&(!['object'].includes(typeof a.flags)||Array.isArray(a.flags)||Object.keys(a.flags).some(k=>!Core.abilities.includes(k))||['challenge','steal','lock'].some(k=>a.flags[k]!==undefined&&(!Number.isInteger(a.flags[k])||a.flags[k]<0||a.flags[k]>=s.teams.length))))throw Error('Invalid saved ability');if(a.credits&&typeof a.credits!=='object')throw Error('Invalid player credit');}
 const rebuilt=s.categories.map(hydrateCategory), extra=s.extra?hydrateCategory(s.extra):null;
 const nextTeams=s.teams.map(x=>{if(!x||typeof x.name!=='string'||!Array.isArray(x.players)||!x.players.every(p=>typeof p==='string')||!Number.isFinite(x.score))throw Error('Invalid team');return Core.clone(x)});
 let cat=null,q=null;if(s.active){cat=(s.roundKind!=='normal'&&extra&&extra.id===s.active.category?extra:rebuilt.find(c=>c.id===s.active.category));q=cat?.questions.find(x=>x.id===s.active.id);if(!q||q.used)throw Error('Invalid active question');}
 stopTimer();clearMemory();teams=nextTeams;gameRules=Core.prefs(s.rules);teams.forEach(team=>{if(!team.stats||!Array.isArray(team.stats.players)||!team.stats.players.every(p=>p&&typeof p.name==='string'&&Number.isFinite(p.score)&&Number.isFinite(p.correct))||!['correct','wrong','streak','playerIndex'].every(k=>Number.isSafeInteger(team.stats[k])&&team.stats[k]>=0)||!team.uses||!Core.abilities.every(k=>Number.isInteger(team.uses[k])&&team.uses[k]>=0))newStats(team)});gameCategories=rebuilt;extraCategory=extra;turn=s.turn;timerSeconds=s.timerSeconds;roundKind=['normal','final','tie'].includes(s.roundKind)?s.roundKind:'normal';finalDone=!!s.finalDone;tieDone=!!s.tieDone;currentId=String(s.id||Date.now());startedAt=Number(s.startedAt)||Date.now();historySaved=false;active=null;
 window.Pro42?.restore(s.pro42);selected=new Set(gameCategories.map(c=>c.id));
 if(s.active&&q){openQuestion(cat,q,s.active);}else{show('board');renderBoard();}saveGame();
}

function undoAction(){if(!undoStack.length)return;window.Pro42?.beforeUndo();const old=undoStack.pop();if(historySaved){saveLocal(KEYS.history,readArray(KEYS.history).filter(x=>x?.id!==currentId));historySaved=false;}try{restoreState(old)}catch(e){console.error(e);alert(t('saveUnavailable'));}}
function adjustScore(i){const raw=prompt(t('scoreAmount'),'200');if(raw===null)return;const n=Number(raw);if(!Number.isSafeInteger(n)||!raw.trim()||Math.abs(n)>100000){alert(t('invalidScore'));return;}rememberUndo();teams[i].score+=n;scoreDeltas[i]=n;animatedScore=i;renderBoard();saveGame();}
async function fetchBank(){if(bank.length)return bank;const resp=await fetch('./questions.json',{cache:'no-cache'});if(!resp.ok)throw Error('HTTP '+resp.status);const data=await resp.json();const check=Core.validate(data);if(check.errors.length)throw Error(check.errors[0]);fullBank=data;bank=data.categories.filter(validCategory);if(!bank.length)throw Error('No playable categories');return bank;}
function eligibleTeams(){if(['quick','bonus'].includes(active?.question?.event)&&roundKind==='normal')return [turn];if(active?.question?.event==='duel'&&roundKind==='normal')return [turn,(turn+1)%teams.length];if(active?.question?.event==='all'&&roundKind==='normal')return teams.map((_,i)=>i);if(roundKind==='tie'){const top=Core.ranks(teams)[0].score;return teams.map((x,i)=>i).filter(i=>teams[i].score===top);}if(active?.flags?.steal!==undefined)return [active.flags.steal].filter(i=>i!==active.flags.lock);if(active?.flags?.challenge!==undefined)return [active.flags.challenge].filter(i=>i!==active.flags.lock);return teams.map((_,i)=>i).filter(i=>i!==active?.flags?.lock);}
function respondingTeam(){return active?.flags?.steal??active?.flags?.challenge??turn;}
function pickTeam(exclude=[]){const options=teams.map((_,i)=>i).filter(i=>!exclude.includes(i));const input=prompt(t('pickTeam')+'\n'+options.map(i=>`${i+1}. ${teamName(i)}`).join('\n'));if(input===null)return null;const i=Number(input)-1;return Number.isInteger(i)&&options.includes(i)?i:null;}
function stealCandidates(){return teams.map((_,i)=>i).filter(i=>i!==turn&&i!==active?.flags?.lock&&(teams[i].uses?.steal||0)>0);}
function questionHint(q){const explicit=localized(q.hint).trim();if(explicit)return explicit;const a=localized(q.answer).trim();if(!a||/^(true|false|yes|no|صح|خطأ|نعم|لا)\b/i.test(a)||['true_false','closest','price'].includes(active?.category?.id)||a.length<4||!/^\p{L}/u.test(a))return '';return language==='ar'?`تبدأ الإجابة بالحرف «${Array.from(a)[0]}».`:`The answer starts with “${Array.from(a)[0]}”.`;}
function canAbility(k){if(!active||active.question?.event||active.phase!=='live'||active.revealed||active.memoryPending||roundKind!=='normal'||!gameRules.abilities||!gameRules.enabledAbilities.includes(k)||active.flags[k]!==undefined)return false;const f=active.flags;if(active.question.partyReverse&&['hint','fifty'].includes(k))return false;if(k==='steal')return f.challenge===undefined&&f.double===undefined&&stealCandidates().length>0;if(!teams[turn].uses?.[k])return false;if(k==='extra'&&!timerSeconds)return false;if(k==='hint'&&!questionHint(active.question))return false;if(k==='fifty')return !!window.Party50?.canFifty()||!!window.Pro42?.fiftyChoices(active.question,active.category.id);if(k==='skip')return !Object.keys(f).length&&!!replacementPool().length;if(k==='challenge')return f.steal===undefined&&f.double===undefined&&teams.some((_,i)=>i!==turn&&i!==f.lock);if(k==='lock')return teams.some((_,i)=>i!==turn&&i!==f.challenge&&i!==f.steal);if(k==='double')return f.challenge===undefined&&f.steal===undefined;return true;}
function replacementPool(){if(!active)return [];const original=bank.find(c=>c.id===active.category.id);const ids=new Set(gameCategories.flatMap(c=>c.questions.map(q=>q.id)));return (original?.questions||[]).filter(q=>q.points===active.question.points&&!ids.has(q.id));}
function useAbility(k){if(!canAbility(k))return;const f=active.flags;let target=null;if(['challenge','lock','steal'].includes(k)){const excludes=[turn];if(k==='lock'){if(f.challenge!==undefined)excludes.push(f.challenge);if(f.steal!==undefined)excludes.push(f.steal);}if(k==='challenge'&&f.lock!==undefined)excludes.push(f.lock);if(k==='steal')teams.forEach((_,i)=>{if(!stealCandidates().includes(i))excludes.push(i)});target=pickTeam(excludes);if(target===null)return;}
 rememberUndo();const owner=k==='steal'?target:turn;teams[owner].uses[k]--;f[k]=target??true;window.Live?.ability(k);
 if(k==='extra'||k==='second'){if(timerSeconds){const left=safeTime(),more=k==='extra'?15000:10000;active.total+=more;startTimer(left+more);}if(k==='second'){$('questionNotice').textContent=t('secondNotice');window.Party50?.retry();}}
 if(k==='hint')$('questionNotice').textContent=questionHint(active.question);if(k==='fifty'&&window.Party50?.canFifty())Party50.fifty();else if(k==='fifty'){const set=Pro42.fiftyChoices(active.question,active.category.id);if(set){f.fifty=set;Pro42.applyFifty();}}
 if(k==='skip'){const old=active.question,c=active.category;const fresh=Core.choose({questions:replacementPool()},1,readArray(KEYS.seen),true)[0];if(!fresh)return;const pos=c.questions.indexOf(old);const q={...fresh,value:actualValue(old),mystery:old.mystery};recordSeen(old.id);c.questions[pos]=q;openQuestion(c,q,{flags:{skip:true},memoryDone:false});return;}
 if(k==='challenge'||k==='steal')window.Party50?.retry();if(k==='challenge'||k==='steal'||k==='lock')$('questionNotice').textContent=`${t(k)}: ${teamName(target)}`;
 active.lastActivated41=k;renderAbilities();active.lastActivated41=null;renderGuesses();renderAnsweringTeam();paintTimer(remaining);saveGame();
}
function renderAbilities(){const root=$('abilityActions');root.replaceChildren();root.hidden=true;if(!active||active.question?.event||active.phase!=='live'||active.revealed||roundKind!=='normal'||!gameRules.abilities)return;root.hidden=false;const owner=turn,responder=respondingTeam();
 const group=(i,label)=>{const g=el('div','ability-group41'),h=el('div','ability-heading41'),name=el('strong','ability-team',teamName(i)),row=el('div','ability-buttons41');Theme.mark(name,'team',colors[i]);h.append(el('span','',label),name);g.append(h,row);root.append(g);return row;};
 const add=(row,k,count,control,label=powerLabel(k),isActive=false,why='')=>{const wrap=el('div','ability-control41'),b=powerStyle(control,k);abilityContents38(b,k,count,label);b.classList.toggle('ability-active',isActive);if(why)b.title+=' · '+why;const tip=el('div','ability-tip41',b.title);tip.setAttribute('role','tooltip');const info=button('ⓘ',()=>{const open=wrap.classList.toggle('tip-open41');info.setAttribute('aria-expanded',String(open));},'ability-info41');info.setAttribute('aria-label',bi('About ','عن ')+label);info.setAttribute('aria-expanded','false');wrap.append(b,info,tip);row.append(wrap);if(isActive&&active.lastActivated41===k)b.classList.add('activated41');};
 let row=group(responder,bi('Abilities for','مساعدات فريق'));if(responder!==owner){for(const k of gameRules.enabledAbilities){if(!teams[responder].powers?.includes(k)&&!teams[responder].uses?.[k])continue;add(row,k,teams[responder].uses?.[k]||0,el('div','ability-inventory-item'),powerLabel(k),k==='steal'&&active.flags.steal===responder);}row=group(owner,bi('Original turn controls:','مساعدات فريق الدور الأصلي:'));}
 for(const k of gameRules.enabledAbilities){if(k==='steal')continue;if(!teams[owner].powers?.includes(k)&&!teams[owner].uses?.[k]&&active.flags[k]===undefined)continue;const b=button('',()=>requestAbility(k));b.disabled=!canAbility(k);add(row,k,teams[owner].uses?.[k]||0,b,powerLabel(k),active.flags[k]!==undefined,b.disabled?bi('Not available now','غير متاحة الآن'):'');}
 if(teams[owner].powers?.includes('steal')){const b=button('',()=>{});b.disabled=true;add(row,'steal',teams[owner].uses?.steal||0,b,powerLabel('steal'),false,bi('Use on another team’s turn','تُستخدم في دور فريق آخر'));}const count=stealCandidates().reduce((n,i)=>n+(teams[i].uses?.steal||0),0);if(gameRules.enabledAbilities.includes('steal')&&(count||active.flags.steal!==undefined)){const b=button('',()=>requestAbility('steal'));b.disabled=!canAbility('steal');add(row,'steal',count,b,bi('Opponent steal','سرقة الخصم'),active.flags.steal!==undefined);}if(!row.children.length)row.append(el('small','',bi('No abilities available','لا توجد مساعدات متاحة')));fitQuestion37();}

function requestAbility(k){if(!canAbility(k))return;if(rule('confirmAbility'))modal(bi('Use ability?','استخدام المساعدة؟'),powerLabel(k),bi('Use','استخدم'),()=>useAbility(k));else useAbility(k);}

function isEstimate(){return !!active&&(['closest','price'].includes(active.category.id)||active.question.mechanic==='closest')&&Core.numeric(active.question)!==null&&roundKind!=='tie';}
function renderGuesses(){const root=$('guessInputs');root.replaceChildren();if(!isEstimate()||active.phase!=='live'||active.revealed)return;root.append(el('p','',t('guess')));eligibleTeams().forEach(i=>{const row=el('div','guess-row');const label=el('label','',teamName(i));const input=el('input');input.type='number';input.step='any';input.id='guess-'+i;label.htmlFor=input.id;input.value=active.guesses[i]??'';input.oninput=()=>{active.guesses[i]=input.value;saveGame()};row.append(label,input);root.append(row)});}
function launchExtra(kind){const ids=new Set(gameCategories.flatMap(c=>c.questions.flatMap(q=>[q.id,...(q.eventItems||[])])));if(extraCategory)extraCategory.questions.forEach(q=>ids.add(q.id));const pool=bank.flatMap(c=>c.questions.filter(q=>!ids.has(q.id)&&q.type==='text'&&!q.challenge&&q.mechanic!=='closest'&&!['closest','price'].includes(c.id)).map(q=>({c,q})));if(!pool.length){alert(t('noFinal'));finishGame();return;}const fresh=pool.filter(x=>!readArray(KEYS.seen).includes(x.q.id));const options=fresh.length?fresh:pool;const hard=options.filter(x=>x.q.points===600);const {c,q}=shuffle(hard.length?hard:options)[0];roundKind=kind;if(kind==='final')finalDone=true;else tieDone=true;const value=kind==='tie'?1:gameRules.values[2];extraCategory={...c,questions:[{...q,used:false,value}]};if(kind==='final'&&window.Pro42){Pro42.prepareFinal(extraCategory,extraCategory.questions[0]);return;}openQuestion(extraCategory,extraCategory.questions[0]);}
function celebrate(){clearTimeout(celebrationTimer);document.querySelector('.confetti-layer')?.remove();if(prefs.reduced||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const layer=el('div','confetti-layer');layer.setAttribute('aria-hidden','true');for(let i=0;i<36;i++){const bit=el('i');bit.style.left=(i*37%100)+'%';bit.style.setProperty('--confetti-color',['var(--accent)','var(--button)','var(--success-bg)','var(--accent-bg)'][i%4]);bit.style.animationDelay=(i%9)*.07+'s';bit.style.setProperty('--drift',((i*23)%110-55)+'px');layer.append(bit)}document.body.append(layer);celebrationTimer=setTimeout(()=>layer.remove(),2200);}
function finishGame(){active=null;show('results');renderResults();celebrate();GameAudio.event('victory');Core.remove(KEYS.save);updateResume();if(!historySaved){const entry={id:currentId,date:new Date().toISOString(),mode:gameRules.mode,teams:teams.map((x,i)=>({name:teamName(i),score:x.score,correct:x.stats?.correct||0,players:(x.stats?.players||[]).map(p=>({name:p.name,score:p.score,correct:p.correct}))}))};saveLocal(KEYS.history,[entry,...readArray(KEYS.history).filter(x=>x?.id!==currentId)].slice(0,100));historySaved=true;}}
function endRound(){if(roundKind==='normal'&&gameRules.final&&!finalDone){launchExtra('final');return;}finishGame();}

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
 if(id!=='question'){if($('mcq50'))$('mcq50').replaceChildren();clearPressure37();resetStage38('normal');$('mediaZoom').open&&$('mediaZoom').close();cancelIntro();stopTimer();stopMedia();clearMemory();$('questionMedia').replaceChildren();GameAudio.silence(false);GameAudio.setPhase(id==='results'?'results':'background');}
 document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!==id);screen=id;if(id==='question')positionStage38();(inGame()?gameRules.colors:prefs.colors).forEach((v,i)=>colors[i]=v);document.body.dataset.screen=id;const entering=$(id);if(['home','modes50','connectLobby50','setup','categories','powerPick'].includes(id)&&!prefs.reduced){entering.classList.remove('enter501');requestAnimationFrame(()=>entering.classList.add('enter501'));}$('homeTools').hidden=id!=='home';document.body.dataset.turn=String(rule('turnIndicator'));$('exit').hidden=id==='home';if(id==='home')updateResume();window.Live?.screen(id);window.Pro42?.screen(id);window.Party50?.screen(id);window.Connect50?.screen(id);window.Party502?.screen(id);if(id!=='results'){clearTimeout(celebrationTimer);document.querySelector('.confetti-layer')?.remove();}window.scrollTo(0,0);
}

function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    const brand = language === 'ar' ? ['جيو','برو','دي'] : ['jeo','BRO','dey'];
    document.querySelectorAll('.logo,.hero-logo').forEach(n => {
        n.replaceChildren(document.createTextNode(brand[0]),el('span','',brand[1]),document.createTextNode(brand[2]));
    });
    const brandName=brand.join('');
    document.title=brandName;
    $('versionLabel').textContent=brandName+' • 5.0.3';
    for(const [id,tip,en,ar] of [['rules','rulesTip','How to play','طريقة اللعب'],['editorBtn','editorTip','Question editor','محرر الأسئلة']]){
        const label=bi(en,ar);$(id).setAttribute('aria-label',label);$(tip).textContent=label;
    }


    document.querySelectorAll('[data-t]').forEach(n => {
        n.textContent = t(n.dataset.t);
    });

    $('language').textContent =
        language === 'ar' ? 'English' : 'العربية';

    $('search').placeholder = t('search');
    if(typeof refreshSettingsLanguage==='function')refreshSettingsLanguage();

    if (screen === 'setup') renderSetup();
    if (screen === 'players') renderPlayers();
    if (screen === 'categories') renderCategories();
    if (screen === 'powerPick') renderPowerPick();
    if (screen === 'board') renderBoard();

    if (screen === 'question' && active) {
        renderQuestionText();
        if (active.revealed) renderAwards();
        else {renderAbilities();renderGuesses();}
        paintTimer(remaining);
    }

    if (screen === 'results') renderResults();
    window.Live?.localize();window.Party50?.localize();window.Connect50?.localize();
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

        const card=el('div','setup-team');Theme.mark(card,'team',colors[i]);const heading=el('div','team-setup-heading');const tools=el('div','team-setup-tools');tools.append(TeamTools.colorButton(i,card,input),symbolButton(i));heading.append(el('label','',`${t('team')} ${i+1}`),tools);card.append(heading,input,el('small','',bi('Team symbol is optional','رمز الفريق اختياري')));$('teamInputs').append(card);
    });
    const m=$('modeSetup');m.replaceChildren(el('label','',t('mode')));const sel=el('select');sel.setAttribute('aria-label',t('mode'));Core.modes.forEach(k=>{const o=el('option','',t(k));o.value=k;sel.append(o)});sel.value=prefs.mode;sel.onchange=()=>{prefs.mode=sel.value;settingsSave();renderSetup()};m.append(sel,el('small','',t('modeHelp')));
    if(prefs.mode==='custom'){const n=el('input');n.type='number';n.min=1;n.max=10;n.value=prefs.perTier;n.setAttribute('aria-label',t('questionsPerTier'));n.onchange=()=>{prefs.perTier=Math.min(10,Math.max(1,Math.round(Number(n.value)||2)));n.value=prefs.perTier;settingsSave()};m.append(el('label','',t('questionsPerTier')),n);}
    if(typeof SettingsUI!=='undefined')SettingsUI.renderSetupRules();
    $('presetControls').replaceChildren(button(bi('Team presets','قوالب الفرق'),()=>TeamTools.manager()));window.Connect50?.setupRoster();
    if(!window.Connect50?.isHost()){TeamTools.quick();paintClassicProgress('setup');}else{$('setup').querySelector('.quick-presets503')?.remove();$('setup').querySelector('.classic-progress503')?.remove();}
}

function renderPlayers() {
    const root = $('playerInputs');
    root.replaceChildren();paintClassicProgress('players');$('toCategories').textContent=bi('Next: rules','التالي: القواعد');

    teams.forEach((team, i) => {
        const box = el('div', 'player-team');
        Theme.mark(box,'team',colors[i]);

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

            // Enter moves down within this team. Do not interrupt IME composition.
            input.addEventListener('keydown', event => {
                if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229 || event.repeat) return;
                event.preventDefault();
                const next = box.querySelectorAll('.player-row input')[j + 1];
                if (next) {
                    next.focus();
                } else if (input.value.trim()) {
                    team.players.push('');
                    renderPlayers();
                    root.children[i].querySelectorAll('.player-row input')[j + 1]?.focus();
                }
            });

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

            button(`↕ ${t('shuffle')}`, () => {
                team.players = shuffle(team.players);
                renderPlayers();
            }, 'shuffle-order')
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

function validCategory(c){return c&&typeof c.id==='string'&&Array.isArray(c.questions)&&Core.tiers.every(p=>c.questions.some(q=>q.points===p&&q.question&&q.answer));}

async function loadCategories(){if(loading)return;loading=true;$('toCategories').disabled=true;$('toPlayers').disabled=true;const token=++pendingFetch,origin=screen,step=classicSetupStep;try{await fetchBank();if(token!==pendingFetch||screen!==origin||screen==='setup'&&classicSetupStep!==step)return;selected=new Set([...selected].filter(id=>bank.some(c=>c.id===id)));$('loadError').textContent='';show('categories');renderCategories();}catch(e){console.error(e);alert(t('loadError'));}finally{loading=false;$('toCategories').disabled=false;$('toPlayers').disabled=false;}}

let categoryFilter='all';
const CAT_GROUPS={all:['All','الكل'],standard:['Written questions','أسئلة نصية'],picture:['Pictures','صور'],audio:['Audio','صوتيات'],challenge:['Challenges','تحديات'],mixed:['Mixed media','وسائط متنوعة']};
function categoryGroup(c){if(['memory','difference','closest','price','riddles','emoji','true_false','logic_deduction','arithmetic_arena','code_trace','sequence_lab'].includes(c.id)||c.questions.some(q=>['closest','memory','reveal','difference'].includes(q.mechanic)))return 'challenge';const types=new Set(c.questions.map(q=>q.type||'text'));return types.size>1||types.has('video')?'mixed':types.has('image')?'picture':types.has('audio')?'audio':'standard';}
function categoryPool(){if(window.Live)return Live.pool();const query=$('search').value.trim().toLowerCase();return bank.filter(c=>(categoryFilter==='all'||categoryGroup(c)===categoryFilter)&&(!query||[localized(c.name),c.name?.en,c.name?.ar].some(n=>String(n||'').toLowerCase().includes(query))));}
function renderCategories(){if(window.Live)return Live.library();const root=$('categoryGrid');root.replaceChildren();const pool=categoryPool(),filters=$('categoryFilters');filters.replaceChildren();for(const [k,n] of Object.entries(CAT_GROUPS)){const b=button(n[language==='ar'?1:0],()=>{categoryFilter=k;renderCategories()},categoryFilter===k?'gold':'');b.setAttribute('aria-pressed',String(k===categoryFilter));filters.append(b);}for(const k of Object.keys(CAT_GROUPS).slice(1)){const group=pool.filter(c=>categoryGroup(c)===k);if(!group.length)continue;const section=el('section','category-section'),grid=el('div','category-group-grid');section.append(el('h2','',CAT_GROUPS[k][language==='ar'?1:0]));for(const c of group){const b=button('',()=>{if(selected.has(c.id))selected.delete(c.id);else selected.add(c.id);renderCategories()},'category-card'+(selected.has(c.id)?' selected':''));b.setAttribute('aria-pressed',String(selected.has(c.id)));b.append(el('span','category-icon',prefs.emoji?c.icon||'❓':''),el('span','',localized(c.name)),el('small','category-media', [...new Set(c.questions.map(q=>({image:'▧',audio:'♫',video:'▶'}[q.type]||'')))].filter(Boolean).join(' ')));grid.append(b);}section.append(grid);root.append(section);}if(!pool.length)root.append(el('p','muted',bi('No matching categories','لا توجد فئات مطابقة')));$('categoryCount').textContent=`${selected.size} ${t('selected')} · ${bank.filter(c=>selected.has(c.id)).reduce((n,c)=>n+Core.tiers.reduce((sum,p)=>sum+Math.min(liveCount(),c.questions.filter(q=>q.points===p).length),0),0)} ${bi('questions','سؤال')}`;$('start').disabled=!selected.size;$('randomOne').disabled=!pool.some(c=>!selected.has(c.id));$('randomAll').disabled=!pool.length;$('randomAll').textContent=bi(`🔀 Random All (${Math.min(6,pool.length)})`,`🔀 اختيار ${Math.min(6,pool.length)} عشوائياً`);}

function startGame(confirmed=false){if(!selected.size)return;gameRules=Core.clone(prefs);if(gameRules.mode==='chaos'){gameRules.mystery=true;gameRules.streak=true;}if(gameRules.mode==='rapid')timerSeconds=15;else timerSeconds=Number($('timerSetting').value);normalizePicks();teams=teams.map((team,i)=>({...initTeam(team),powers:[...powerPicks[i]]}));teams.forEach(newStats);turn=gameRules.randomStart?Math.floor(Math.random()*teams.length):0;active=null;undoStack=[];roundKind='normal';extraCategory=null;finalDone=false;tieDone=false;currentId=String(Date.now())+'-'+(++gameSeq);startedAt=Date.now();historySaved=false;window.Pro42?.resetMatch();const seen=readArray(KEYS.seen);gameCategories=bank.filter(c=>selected.has(c.id)).map(c=>({...c,questions:(window.Pro42?Pro42.choose(c,gameCount(),seen,gameRules.questionHistory&&gameRules.avoidRepeats):Core.choose(c,gameCount(),seen,gameRules.questionHistory&&gameRules.avoidRepeats)).map(q=>({...q,value:gameRules.mode==='custom'?gameRules.values[Core.tiers.indexOf(q.points)]:q.points,mystery:gameRules.mystery&&Math.random()<.15}))}));if(!gameCategories.length)return;window.Pro42?.assignEvents();window.Party502?.prepareMatch();Core.remove(KEYS.save);introduceBoard=true;show('board');renderBoard();GameAudio.event('start');saveGame();window.Live?.newGame();}

// 3.8: accessible ability displays and theme-aware studio.
let studioFinalTimer=0, studioMode='normal';
function reduced38(){return prefs.reduced||matchMedia('(prefers-reduced-motion: reduce)').matches;}
function usage38(k,n){const tag=el('span','usage38'+(n===0?' depleted38':''),useCount(n));Theme.mark(tag,'power',POWER_META[k][1]);return tag;}
function abilityContents38(node,k,n,label=powerLabel(k)){node.append(el('span','ability-label38',label),usage38(k,n));node.classList.toggle('depleted38',n===0);node.dataset.ability=k;const detail=POWER_DETAIL38[k]?.[language==='ar'?1:0]||'';node.title=label+' · '+useCount(n)+' — '+detail;node.setAttribute('aria-label',node.title);}
const POWER_DETAIL38={double:['Use on your team’s turn. If your team receives the points, the normal question value is doubled.','تُستخدم في دور فريقك. إذا حصل فريقك على النقاط تتضاعف قيمة السؤال الأساسية.'],shield:['Use on your team’s turn to protect your team from the point deduction for this question when negative scoring is enabled.','تُستخدم في دور فريقك لمنع خصم نقاط هذا السؤال عند تفعيل النقاط السالبة.'],extra:['Adds 15 seconds to the current timer when timed questions are enabled.','تضيف ١٥ ثانية إلى المؤقت الحالي عندما يكون التوقيت مفعلاً.'],second:['Allows another attempt and adds 10 seconds to the timer if the question is timed.','تتيح محاولة أخرى وتضيف ١٠ ثوانٍ إذا كان السؤال مؤقتاً.'],steal:['Use during another team’s turn to take over the question. Only the eligible stealing team can score.','تُستخدم في دور فريق آخر للاستحواذ على السؤال. الفريق السارق المؤهل هو الذي يستطيع كسب النقاط.'],skip:['Replace the current question with an unused question of the same difficulty when one is available.','استبدل السؤال الحالي بسؤال غير مستخدم من المستوى نفسه عند توفره.'],hint:['Displays the available hint for this question without revealing the full answer.','تعرض التلميح المتاح للسؤال دون كشف الإجابة كاملة.'],challenge:['Choose another eligible team to answer the current question.','اختر فريقاً آخر مؤهلاً للإجابة عن السؤال الحالي.'],lock:['Choose one opposing team to prevent it from receiving points for this question.','اختر فريقاً خصماً لمنعه من كسب نقاط هذا السؤال.']};
function abilityBadge38(k,n){const box=el('span','ability-badge-wrap38');const b=powerStyle(button('',()=>{const open=box.classList.contains('pinned38');document.querySelectorAll('.pinned38').forEach(e=>{e.classList.remove('pinned38');e.querySelector('button').setAttribute('aria-expanded','false');});box.classList.toggle('pinned38',!open);b.setAttribute('aria-expanded',String(!open));},'power-chip'),k);abilityContents38(b,k,n);b.setAttribute('aria-expanded','false');const tip=el('span','ability-tip38');tip.setAttribute('role','tooltip');tip.id='ability-tip-'+(++abilityTipId38);tip.append(el('strong','',t(k)),el('span','',(POWER_DETAIL38[k]?.[language==='ar'?1:0]||POWER_META[k][language==='ar'?3:2])),el('small','',bi('Remaining uses: ','الاستخدامات المتبقية: ')+n));b.setAttribute('aria-describedby',tip.id);b.onkeydown=e=>{if(e.key==='Escape'){box.classList.remove('pinned38');b.setAttribute('aria-expanded','false');b.blur();}};box.append(b,tip);return box;}
let abilityTipId38=0;
document.addEventListener('pointerdown',e=>{document.querySelectorAll('.ability-badge-wrap38.pinned38').forEach(w=>{if(!w.contains(e.target)){w.classList.remove('pinned38');w.querySelector('button').setAttribute('aria-expanded','false');}})});
function positionStage38(){const stage=$('studioStage');if(stage)stage.style.top=Math.max(0,document.querySelector('header').getBoundingClientRect().bottom)+'px';}
function categoryAura38(c){const palette=['#ed9349','#40b1ff','#b784ff','#43d8a0','#f6769b','#26d8db','#f1d34b','#e96767','#92a7cf','#cc99ee','#9bcf66','#e99ac3'];let index=gameCategories.findIndex(x=>x.id===c.id);if(index<0)index=Math.max(0,bank.findIndex(x=>x.id===c.id));return palette[index%palette.length];}
function stage38(mode,phase=0,ratio=0){const stage=$('studioStage');if(!stage)return;studioMode=mode;stage.dataset.mode=mode;const reduced=reduced38();for(const lamp of stage.querySelectorAll('.studio-lamp')){const i=Number(lamp.dataset.index);const wave=(1+Math.cos(phase-i*.49))/2;lamp.style.setProperty('--lamp-level',String(reduced?.72:(.24+.76*Math.pow(wave,2.8))));}stage.style.setProperty('--stage-wave',String(reduced?.35:.24+.63*(1+Math.cos(phase))/2));}
function resetStage38(mode='normal'){const stage=$('studioStage');if(!stage)return;clearTimeout(studioFinalTimer);studioFinalTimer=0;stage.classList.remove('finale38','finale-static38');stage.dataset.mode=mode;studioMode=mode;stage.style.removeProperty('--stage-wave');stage.style.removeProperty('--studio-light');stage.querySelectorAll('.studio-lamp').forEach(l=>l.style.removeProperty('--lamp-level'));positionStage38();}
function finalStage38(){resetStage38('expired');const stage=$('studioStage');const cls=reduced38()?'finale-static38':'finale38';stage.classList.add(cls);studioFinalTimer=setTimeout(()=>{stage.classList.remove(cls);studioFinalTimer=0;},1100);}

// 3.7 responsive question, warning edge and physical fracture.
let pressureFrame=0, pressurePhase=0, pressureAt=0, pressurePercent=100, questionFitFrame=0;
let pressureColor41=null;
function clearPressure37(){cancelAnimationFrame(pressureFrame);pressureFrame=0;pressurePhase=0;pressureAt=0;pressureColor41=null;const edge=$('pressureEdge');if(edge)edge.hidden=true;const state=screen==='question'&&active?.revealed?'revealed':screen==='question'&&active?.expired?'expired':'normal';if(state!=='expired')resetStage38(state);}
function updatePressure37(p){if(!timerSeconds||active?.revealed||active?.memoryPending||active?.phase!=='live'||p<=0){clearPressure37();return;}pressurePercent=Math.max(0,Math.min(100,p));const edge=$('pressureEdge');edge.hidden=false;positionStage38();edge.style.top=document.querySelector('header').getBoundingClientRect().bottom+'px';if(!pressureFrame){pressureAt=performance.now();pressureFrame=requestAnimationFrame(drawPressure37);}}
function drawPressure37(now){const edge=$('pressureEdge');if(screen!=='question'||active?.revealed||active?.expired||active?.phase!=='live'||edge.hidden){clearPressure37();return;}const ratio=(100-pressurePercent)/100,reduced=reduced38(),dt=Math.min(100,Math.max(0,now-pressureAt));const hz=.20+.48*Math.pow(ratio,1.25);pressurePhase=(pressurePhase+dt*hz*2*Math.PI/1000)%(2*Math.PI);pressureAt=now;const mode=pressurePercent>=60?'green':pressurePercent>=15?'yellow':'red';const target=mode==='green'?[52,232,138]:mode==='yellow'?[255,213,47]:[244,75,96];if(!pressureColor41||reduced)pressureColor41=target.slice();else pressureColor41=pressureColor41.map((v,i)=>v+(target[i]-v)*Math.min(1,dt/90));const color='rgb('+pressureColor41.map(Math.round).join(',')+')';const wave=(1+Math.cos(pressurePhase))/2;edge.style.setProperty('--edge-color',color);$('studioStage').style.setProperty('--studio-light',color);edge.style.opacity=String(reduced?(mode==='green'?.15:.45):mode==='green'?.07+.19*wave:mode==='yellow'?.17+(.30+.16*ratio)*wave:.24+.49*wave);stage38(mode,pressurePhase,ratio);pressureFrame=requestAnimationFrame(drawPressure37);}
function resetQuestion37(){resetStage38('normal');const panel=$('question').querySelector('.question-panel');panel.classList.remove('compact-question','tight-question','revealed-question');}
function fitQuestion37(){cancelAnimationFrame(questionFitFrame);questionFitFrame=requestAnimationFrame(()=>{if(screen!=='question'||!active)return;const panel=$('question').querySelector('.question-panel'),section=$('question'),trim=$('studioStage').querySelector('.studio-trim');positionStage38();const top=Math.max(0,document.querySelector('header').getBoundingClientRect().bottom),available=Math.max(240,innerHeight-top);section.style.setProperty('--studio-available41',available+'px');section.style.setProperty('--question-height503',Math.max(0,innerHeight-panel.getBoundingClientRect().top-20)+'px');section.style.setProperty('--studio-clearance41',(Math.ceil(trim.getBoundingClientRect().height+parseFloat(getComputedStyle(trim).top)+Math.max(16,Math.min(24,innerHeight*.022))))+'px');panel.classList.toggle('revealed-question',!!active.revealed);panel.classList.remove('compact-question','tight-question','overflow-question41');if(active.phase!=='live')return;const limit=innerHeight-16;const tooTall=()=>panel.getBoundingClientRect().bottom>limit+1;if(active.revealed||tooTall())panel.classList.add('compact-question');if(tooTall())panel.classList.add('tight-question');if(tooTall())panel.classList.add('overflow-question41');});}
function isMemoryQuestion(c,q){return !!q&&q.type==='image'&&(c?.id==='memory'||q.partyMemory===true)}
function zoom37(m){if(!m||m.hidden||!active||isMemoryQuestion(active.category,active.question))return;const dlg=$('mediaZoom');$('zoomedMedia').src=m.src;$('zoomedMedia').alt=m.alt; if(!dlg.open)dlg.showModal();}
function snap37(animate){const holder=$('pointValue');if(holder.querySelector('.snap-number'))return;const val=actualValue(active.question),wrap=el('span','snap-number snap38'+(animate?' snap-animate':''));wrap.setAttribute('aria-label',String(val));const base=el('span','snap-measure',val);base.setAttribute('aria-hidden','true');wrap.append(base);for(const side of ['left','right']){const mask=el('span','snap-mask snap-mask-'+side);const half=el('span','snap-half snap-'+side);half.setAttribute('aria-hidden','true');half.append(el('span','snap-stone',val));mask.append(half);wrap.append(mask);}const dust=el('span','snap-dust');dust.setAttribute('aria-hidden','true');for(let i=0;i<5;i++){const shard=el('i');shard.style.setProperty('--shard-x',((i-2)*13)+'px');shard.style.setProperty('--shard-delay',(i*20+300)+'ms');dust.append(shard);}wrap.append(dust);holder.replaceChildren(wrap);}

function scoreCard(i){const unit=el('div','score-unit');const card=el('div','team-card'+(i===turn?' current':''));Theme.mark(card,'team',colors[i]);card.append(el('strong','',`${teams[i].logo||''} ${teamName(i)}`.trim()),el('span','team-score'+(animatedScore===i?' score-changed':''),teams[i].score));if(scoreDeltas[i])card.append(el('small','score-delta'+(scoreDeltas[i]<0?' negative':''),(scoreDeltas[i]>0?'+':'')+scoreDeltas[i]));if((gameRules.rotate||teams[i].stats?.randomPicked)&&playerName(i))card.append(el('small','',`${t('activePlayer')}: ${playerName(i)}`));if(gameRules.abilities){const inv=el('div','power-inventory');for(const k of gameRules.enabledAbilities){if(!(teams[i].powers?.includes(k)||teams[i].uses?.[k]>0))continue;const chip=abilityBadge38(k,teams[i].uses?.[k]||0);inv.append(chip)}card.append(inv)}unit.append(card);return unit;}

function roster(i){const box=el('div','roster');Theme.mark(box,'team',colors[i]);box.append(el('h3','',language==='ar'?'اللاعبون':'Players'));const list=el('ol');const names=teams[i].stats?.players||namedPlayers(teams[i]).map(name=>({name}));if(names.length){names.forEach((p,j)=>{const li=el('li','',p.name+(gameRules.individual?` · ${p.score||0} ${t('points')}`:''));if((gameRules.rotate||teams[i].stats?.randomPicked)&&j===teams[i].stats?.playerIndex)li.classList.add('active-player');list.append(li)});box.append(list,button(t('randomPlayer'),()=>{rememberUndo();teams[i].stats.playerIndex=Math.floor(Math.random()*names.length);teams[i].stats.randomPicked=true;renderBoard();saveGame()}));}else box.append(el('small','',t('empty')));return box;}

function metalNumber(value, cracked = false) {
    const outer = el('span', 'metal-number');

    outer.append(el('span', 'metal-ink', value));

    if (cracked) {
        for(let i=0;i<3;i++){const cracks=el('span','cracks crack-'+i,value);cracks.setAttribute('aria-hidden','true');outer.append(cracks);}
    }

    return outer;
}

function renderBoard(){const score=$('scoreboard');score.replaceChildren();score.classList.toggle('two-teams',teams.length===2&&prefs.rosters);if(teams.length===2&&prefs.rosters)score.append(roster(0),scoreCard(0),scoreCard(1),roster(1));else teams.forEach((_,i)=>{const unit=scoreCard(i);if(prefs.rosters)unit.append(roster(i));score.append(unit)});$('currentTurn').replaceChildren(document.createTextNode(t('turn')+': '),el('span','current-team-name',teamName(turn)));const undo=button(t('undo'),undoAction);undo.disabled=!undoStack.length;$('boardActions').replaceChildren(button(bi('⚙ Host tools','⚙ أدوات المضيف'),()=>hostTools()));$('questionsLeft').textContent=bi('Questions left: ','الأسئلة المتبقية: ')+gameCategories.reduce((n,c)=>n+c.questions.filter(q=>!q.used).length,0);const root=$('gameBoard');root.replaceChildren();root.style.setProperty('--columns',gameCategories.length);root.dataset.fitRows='1';root.dataset.autoFit=String(prefs.autoFit);const maxRows=Core.tiers.reduce((sum,p)=>sum+Math.max(...gameCategories.map(c=>c.questions.filter(q=>q.points===p).length)),0);root.style.setProperty('--rows',Core.tiers.reduce((sum,p)=>sum+Math.ceil(Math.max(...gameCategories.map(c=>c.questions.filter(q=>q.points===p).length))/2),0));const palette=['#ed9349','#40b1ff','#b784ff','#43d8a0','#f6769b','#26d8db','#f1d34b','#e96767','#92a7cf','#cc99ee','#9bcf66','#e99ac3'];gameCategories.forEach((c,i)=>{const col=el('div','board-column');Theme.mark(col,'column',palette[i%palette.length]);if(introduceBoard&&!prefs.reduced){col.classList.add('category-intro');col.style.animationDelay=Math.min(i,12)*45+'ms';}col.append(el('div','board-heading',labelCategory(c)));for(const p of Core.tiers){const group=c.questions.filter(q=>q.points===p);const rows=Math.max(...gameCategories.map(x=>x.questions.filter(q=>q.points===p).length));const tierRow=el('div','rarity-row tier-'+p);for(let n=0;n<rows;n++){const q=group[n];if(!q){const blank=el('div','point-tile blank');blank.setAttribute('aria-hidden','true');tierRow.append(blank);continue;}const b=button('',()=>openQuestion(c,q),'point-tile tier-'+q.points+(q.used?' used':''));b.disabled=q.used;b.setAttribute('aria-label',`${localized(c.name)} ${actualValue(q)}`);b.append(q.used?document.createTextNode('✓'):metalNumber(q.eventBase||actualValue(q)));if(q.event&&!q.used){b.classList.add('event-tile42');b.append(el('span','event-icon42','✦'));b.setAttribute('aria-label',`${localized(c.name)} ${q.eventBase||actualValue(q)} · ${bi('Special event','حدث خاص')}`);}tierRow.append(b);}if(rows%2)tierRow.append(el('div','point-tile blank'));col.append(tierRow);}root.append(col);});introduceBoard=false;animatedScore=-1;fitBoard();window.Live?.scores();scoreDeltas={};const labels=Array.from(score.querySelectorAll('.score-delta'));if(labels.length)setTimeout(()=>labels.forEach(n=>n.remove()),2000);}

function fitBoard(){if(screen!=='board')return;const root=$('gameBoard'),count=gameCategories.length;if(!count)return;const avail=root.clientWidth||root.parentElement.clientWidth;const between=Math.max(avail<540?8:12,Math.min(30,Math.max(prefs.gap,Math.round(avail*.012))));const min=Math.min(avail,Math.max(avail<540?148:176,prefs.autoFit?176:prefs.width));const columns=Math.max(1,Math.min(count,Math.floor((avail+between)/(min+between))));const rows=Math.ceil(count/columns),tiles=Number(root.style.getPropertyValue('--rows'))||3;const width=Math.max(0,Math.floor((avail-(columns-1)*between)/columns));const area=Math.max(0,innerHeight-root.getBoundingClientRect().top-24),gap=Math.max(6,Math.min(10,Math.round(innerHeight*.008)));const heading=Math.max(46,Math.min(76,Math.floor(area/(rows*(tiles+1))*.67)));const tile=Math.max(42,Math.min(144,Math.floor((area-(rows-1)*between-rows*(heading+tiles*gap+28))/(rows*tiles))));root.dataset.fitRows=String(rows);root.style.setProperty('--fit-columns',columns);root.style.setProperty('--wrap-card',width+'px');root.style.setProperty('--wrap-gap',between+'px');root.style.setProperty('--fit-head',heading+'px');root.style.setProperty('--fit-tile',tile+'px');root.style.setProperty('--fit-vertical-gap',gap+'px');root.style.setProperty('--fit-size',Math.max(16,Math.min(prefs.pointSize,Math.floor(tile*.80),Math.floor((width-30)/5.3)))+'px');}
window.addEventListener('resize',()=>{if(screen==='board')fitBoard();if(screen==='question'){fitQuestion37();positionStage38()}});document.addEventListener('fullscreenchange',()=>{if(screen==='board')fitBoard();if(screen==='question'){positionStage38();fitQuestion37()}});if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(screen==='board')fitBoard()}).observe($('gameBoard').parentElement);$('closeMediaZoom').onclick=()=>$('mediaZoom').close();$('mediaZoom').addEventListener('close',()=>{$('zoomedMedia').removeAttribute('src')});document.fonts?.ready.then(()=>{if(screen==='board')fitBoard();if(screen==='question')fitQuestion37()});
function cancelIntro(){clearTimeout(introTimer);introTimer=null;$('goSignal').hidden=true;}
function renderAnsweringTeam(){if(!active)return;const root=$('answeringTeam');root.replaceChildren();let ids=roundKind==='tie'||roundKind==='final'||active.question.event==='duel'||active.question.event==='all'?eligibleTeams():[respondingTeam()];root.append(el('span','answering-label',bi('Answering team','الفريق المجيب')));for(const i of ids){const n=el('strong','answering-name',teamName(i));Theme.mark(n,'team',colors[i]);root.append(n);}}
function renderReadyLabels(){if(!active)return;$('readyPrompt').textContent=bi('Get ready. The timer starts after the countdown.','استعدوا. يبدأ المؤقت بعد العد التنازلي.');$('revealQuestion').textContent=bi('READY','استعد');if(active.phase==='ready'){$('questionCountdown').textContent=active.question.event?Pro42.eventLabel(active.question.event):bi('READY?','مستعدون؟');raceLights(-1);}}
function openQuestion(c,q,resume=null){
 if(q.used)return;clearPressure37();resetQuestion37();$('timerDisplay').hidden=true;cancelIntro();stopTimer();clearMemory();stopMedia();GameAudio.silence(false);GameAudio.setPhase('quiet');
 if(resume&&resume.phase!=='ready'&&resume.phase!=='countdown'&&Number.isFinite(resume.ms)){beginQuestion(c,q,resume);return;}
 active={category:c,question:q,phase:'ready',revealed:false,deadline:0,total:resume?.total||timerSeconds*1000,flags:resume?.flags||{},guesses:resume?.guesses||[],credits:resume?.credits||{},memoryPending:false};remaining=100;lastSecond=null;show('question');
 if($('mcq50'))$('mcq50').replaceChildren();$('questionLive').hidden=true;$('questionReady').hidden=false;$('questionReady').className='';$('questionCountdown').className='';$('questionMedia').replaceChildren();$('questionText').textContent='';$('answerText').textContent='';$('questionNotice').textContent='';$('abilityActions').replaceChildren();$('abilityActions').hidden=true;$('guessInputs').replaceChildren();$('awardButtons').replaceChildren();$('answerArea').hidden=true;$('revealQuestion').disabled=false;$('revealQuestion').hidden=false;$('questionPoints').className='tier-'+q.points;$('questionPoints').style.setProperty('--crack','0');$('pointValue').replaceChildren(metalNumber(actualValue(q),true));renderQuestionText();renderReadyLabels();fitQuestion37();if(!resume){if(roundKind==='final')GameAudio.event('final');else if(roundKind==='tie')GameAudio.event('tie');else if(q.points===600)GameAudio.event('gold');}saveGame();
}
function startIntro(){if(!active||active.phase!=='ready')return;if(window.Pro42?.fast()){beginQuestion(active.category,active.question,{flags:active.flags,guesses:active.guesses,credits:active.credits,total:active.total});return;}const pending=active;pending.phase='countdown';$('revealQuestion').hidden=true;$('revealQuestion').disabled=true;saveGame();let n=3;
 const tick=()=>{if(active!==pending||screen!=='question')return;const display=$('questionCountdown');display.textContent=String(n);display.className='countdown-digit stage-'+n;raceLights(n);display.classList.remove('countdown-pop');void display.offsetWidth;display.classList.add('countdown-pop');GameAudio.cue(n===3?'three':n===2?'two':'one');if(n>1){n--;introTimer=setTimeout(tick,1000);}else introTimer=setTimeout(()=>{if(active!==pending||screen!=='question')return;beginQuestion(pending.category,pending.question,{flags:pending.flags,guesses:pending.guesses,credits:pending.credits,total:pending.total});GameAudio.cue('go');const signal=$('goSignal');signal.textContent=bi('GO!','ابدأ!');signal.dataset.style=prefs.countdownStyle;signal.hidden=false;signal.classList.remove('go-signal-pop');void signal.offsetWidth;signal.classList.add('go-signal-pop');introTimer=setTimeout(()=>{signal.hidden=true;},650);},1000);};tick();
}

function expireVisual(){if(!active||active.revealed||active.expired)return;active.expired=true;window.Party50?.render();window.Connect50?.publish();stopMedia();GameAudio.setPhase('quiet');GameAudio.silence(false);clearPressure37();$('questionLive').classList.add('expired');finalStage38();if(rule('cracking'))snap37(true);GameAudio.cue(rule('cracking')?'snap':'expiry');}
function beginQuestion(c,q,resume=null){if(q.used)return;clearPressure37();resetQuestion37();$('timerDisplay').hidden=false;cancelIntro();clearMemory();$('questionReady').hidden=true;$('questionLive').hidden=false;$('questionLive').classList.remove('expired');GameAudio.silence(false);GameAudio.setProgress(1);GameAudio.setPhase(resume?.revealed?'quiet':roundKind==='tie'?'tie':'question');active={phase:'live',category:c,question:q,revealed:!!resume?.revealed,deadline:0,total:resume?.total||timerSeconds*1000,flags:resume?.flags||{},guesses:resume?.guesses||[],credits:resume?.credits||{},frozenMs:resume?.ms||0,memoryPending:isMemoryQuestion(c,q)&&!resume?.memoryDone&&!resume?.revealed};remaining=100;lastSecond=null;show('question');$('answerArea').hidden=!active.revealed;$('reveal').hidden=false;setRevealFace(active.revealed);$('questionNotice').textContent=q.partyMemory?bi('✦ MEMORY RUSH','✦ تحدي الذاكرة'):q.event?Pro42.eventLabel(q.event):q.mystery?t('mysteryBonus'):roundKind==='final'?t('finalRound'):roundKind==='tie'?t('tieRound'):'';$('questionPoints').className='tier-'+q.points;$('pointValue').replaceChildren(metalNumber(actualValue(q),true));renderQuestionText();renderMedia(q);window.Pro42?.renderChallenge(q);window.Pro42?.renderEventSequence(q);window.Party50?.begin(q,resume);window.Party502?.begin(q);renderGuesses();renderAbilities();if(active.revealed){if(isMemoryQuestion(c,q))$('questionMedia').hidden=true;GameAudio.silence(false);remaining=timerSeconds?Math.min(100,(resume?.ms||0)/Math.max(1,active.total)*100):100;paintTimer(remaining);renderAwards();}else if(isMemoryQuestion(c,q)&&!resume?.memoryDone){const img=$('questionMedia').querySelector('img');const begin=()=>{if(!active||active.phase!=='live'||active.question!==q||active.revealed)return;memoryUntil=Date.now()+5000;active.memoryPending=true;renderAbilities();paintTimer(100);$('timerTrack').hidden=true;$('questionText').textContent=t('memoryNotice');$('reveal').disabled=true;memoryTimeout=setTimeout(()=>{if(active?.question!==q)return;memoryUntil=0;active.memoryPending=false;$('questionMedia').hidden=true;$('reveal').disabled=false;renderQuestionText();startTimer(resume?.memoryDone?resume?.ms:undefined);renderAbilities();saveGame()},5000);};if(img&&!img.complete){paintTimer(100);$('timerTrack').hidden=true;$('reveal').disabled=true;$('questionText').textContent=t('memoryNotice');img.addEventListener('load',begin,{once:true});img.addEventListener('error',()=>{if(active?.question===q){active.memoryPending=false;$('reveal').disabled=false;renderQuestionText();startTimer();renderAbilities();saveGame()}},{once:true});}else begin();}else{if(isMemoryQuestion(c,q)&&resume?.memoryDone)$('questionMedia').hidden=true;startTimer(resume?.ms);}recordSeen(q.id);if(active.revealed&&timerSeconds&&remaining===0&&rule('cracking'))snap37(false);fitQuestion37();saveGame();}

function renderQuestionText(){if(!active)return;if(active.phase==='live')setRevealFace(active.revealed);const {category:c,question:q}=active;$('questionCategory').textContent=labelCategory(q.sourceCategory?bank.find(x=>x.id===q.sourceCategory)||c:c);const studio=$('studioStage');studio.style.setProperty('--category-aura',categoryAura38(c));$('questionCategory').classList.add('studio-category');$('questionCategory').style.setProperty('--category-aura',categoryAura38(c));$('pointLabel').textContent=t('points');renderAnsweringTeam();if(active.phase!=='live'){renderReadyLabels();return;}$('questionText').textContent=active.memoryPending?t('memoryNotice'):localized(q.question);$('answerText').textContent=localized(q.answer);window.Party50?.render();window.Party502?.questionText();}

function renderMedia(q){if(q.mediaParts?.length&&window.Pro42){Pro42.renderMedia(q,$('questionMedia'));return;}const root=$('questionMedia');root.replaceChildren();root.hidden=false;$('reveal').disabled=!!active?.revealed;const tag={image:'img',audio:'audio',video:'video'}[q.type];GameAudio.silence(false);if(!tag||!q.media)return;if(!Core.safeMedia(q.media,q.type)){root.append(el('p','',t('mediaError')));return;}const m=el(tag);m.onerror=()=>{if(m.isConnected)root.append(el('p','media-error',t('mediaError')))};if(tag==='img'){m.alt=localized(q.question);if(!isMemoryQuestion(active?.category,active?.question)){m.tabIndex=0;m.classList.add('zoomable');m.setAttribute('role','button');m.setAttribute('aria-label',bi('Enlarge image','تكبير الصورة'));m.onclick=()=>zoom37(m);m.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom37(m)}};}m.addEventListener('load',fitQuestion37,{once:true});if(q.mechanic==='imageReveal'){m.hidden=true;root.append(button(t('showImage'),()=>{m.hidden=!m.hidden;fitQuestion37()}))}}else{m.controls=true;m.preload='metadata';m.addEventListener('loadedmetadata',fitQuestion37,{once:true});m.addEventListener('play',()=>GameAudio.silence(true));for(const event of ['pause','ended','error'])m.addEventListener(event,()=>GameAudio.silence(false));try{m.volume=prefs.volume/100}catch{}root.append(button(t('replay'),()=>{m.currentTime=0;m.play().catch(()=>{})}));}root.append(m);m.src=q.media;fitQuestion37();}

function paintTimer(p){if(active?.phase!=='live')return;const unlimited=!timerSeconds;const color=unlimited?'var(--panel-text)':p>=60?'var(--success)':p>=15?'var(--warn)':'var(--danger)';const points=$('questionPoints');const crack=unlimited||!rule('cracking')||p>=60?0:p>=15?(60-p)/45*.65:.65+(15-p)/15*.35;points.style.setProperty('--crack',String(crack));points.classList.toggle('critical',rule('cracking')&&!prefs.reduced&&!unlimited&&p>0&&p<15&&!active?.revealed);$('timerDisplay').style.setProperty('--timer-color',color);const seconds=active?.revealed?Math.ceil(p/100*(active.total||timerSeconds*1000)/1000):Math.ceil(safeTime()/1000);$('timerDisplay').textContent=unlimited?'∞':p<=0?t('timeUp'):seconds;$('timerTrack').hidden=unlimited||!rule('progress')||!!active?.memoryPending;$('timerFill').style.setProperty('--timer-color',color);$('timerFill').style.width=p+'%';$('timerTrack').classList.toggle('time-dead',!unlimited&&p<=0);updatePressure37(p);}

function startTimer(ms){stopTimer();delete active.pauseMs;remaining=100;active.expired=false;resetStage38('normal');const pv=$('pointValue');if(pv.querySelector('.snap-number'))pv.replaceChildren(metalNumber(actualValue(active.question),true));$('questionLive').classList.remove('expired');if(!timerSeconds){GameAudio.setProgress(1);GameAudio.setPhase(roundKind==='tie'?'tie':'question');paintTimer(100);return;}GameAudio.setPhase(roundKind==='tie'?'tie':'question');active.total=active.total||timerSeconds*1000;active.deadline=Date.now()+Math.max(0,ms===undefined?active.total:ms);const tick=()=>{if(!active||active.revealed){stopTimer();return;}const left=safeTime();remaining=Math.min(100,left/Math.max(1,active.total)*100);paintTimer(remaining);GameAudio.setProgress(remaining/100);const sec=Math.ceil(left/1000);if(sec!==lastSecond){if(sec===0)expireVisual();else if(sec<=5)GameAudio.cue('countdown');lastSecond=sec;saveGame();}if(!left)stopTimer()};tick();if(remaining>0)interval=setInterval(tick,100);}

function reveal(){if(!active||active.phase!=='live'||active.revealed||$('reveal').disabled)return;window.Connect50?.importNumbers502?.();if(isEstimate()&&!Core.closest(active.guesses.map((v,i)=>eligibleTeams().includes(i)?v:null),Core.numeric(active.question)).length){alert(t('noGuesses'));return;}active.frozenMs=safeTime();if(timerSeconds)remaining=Math.min(100,active.frozenMs/Math.max(1,active.total)*100);stopTimer();stopMedia();clearMemory();active.revealed=true;window.Party50?.render();window.Connect50?.publish();window.Pro42?.finishChallenge();delete active.pauseMs;clearPressure37();resetStage38('revealed');GameAudio.setPhase('quiet');GameAudio.silence(false);paintTimer(remaining);$('answerArea').hidden=false;setRevealFace(true);$('questionLive').classList.remove('expired');$('guessInputs').replaceChildren();renderAbilities();renderAwards();fitQuestion37();saveGame();}

function renderAwards(){const root=$('awardButtons');root.replaceChildren();if(!active)return;if(roundKind==='final'&&window.Pro42){Pro42.finalAwards(root);window.Connect50?.awardSummary(root);return;}if(['quick','bonus'].includes(active.question.event)){Pro42.sequenceAwards(root);return;}if(active.question.event==='all'&&!isEstimate()){Pro42.allPlayAwards(root);window.Connect50?.awardSummary(root);return;}let candidates=eligibleTeams();if(isEstimate()){const guesses=$('guessInputs');guesses.replaceChildren();for(const i of candidates){const v=active.guesses[i];if(v!==''&&v!=null)guesses.append(el('span','guess-summary',teamName(i)+': '+v));}const winners=Core.closest(active.guesses.map((v,i)=>candidates.includes(i)?v:null),Core.numeric(active.question));candidates=candidates.filter(i=>winners.includes(i));$('questionNotice').textContent=t('closestWinners')+': '+candidates.map(teamName).join(' & ');}candidates.forEach(i=>{const b=button(teamName(i),()=>award(i),'award-team');Theme.mark(b,'team',colors[i]);if(gameRules.individual&&teams[i].stats.players.length){const box=el('div','award-credit');box.append(b);const sel=el('select');sel.setAttribute('aria-label',`${t('awardPlayer')}: ${teamName(i)}`);const none=el('option','',t('nonePlayer'));none.value='-1';sel.append(none);teams[i].stats.players.forEach((p,j)=>{const o=el('option','',p.name);o.value=j;sel.append(o)});sel.value=String(active.credits[i]??(gameRules.rotate||teams[i].stats.randomPicked?teams[i].stats.playerIndex:-1));sel.onchange=()=>{active.credits[i]=Number(sel.value);saveGame()};box.append(sel);root.append(box)}else root.append(b)});$('nobody').hidden=roundKind==='tie';window.Party50?.awardSummary(root);window.Connect50?.awardSummary(root);}

function award(i){if(!active?.revealed||active.question.used||i>=0&&!eligibleTeams().includes(i))return;if(i>=0&&isEstimate()&&!Core.closest(active.guesses.map((v,j)=>eligibleTeams().includes(j)?v:null),Core.numeric(active.question)).includes(i))return;rememberUndo();const q=active.question,flags=active.flags||{},responder=respondingTeam(),kind=roundKind;let amount=actualValue(q);if(i>=0){const team=teams[i];if(i===turn&&flags.double)amount*=2;if(q.mystery)amount+=100;team.stats.correct++;team.stats.streak++;if(gameRules.streak&&team.stats.streak%3===0)amount+=100;team.score+=amount;scoreDeltas[i]=amount;animatedScore=i;if(gameRules.individual&&team.stats.players.length){const j=active.credits[i]??(gameRules.rotate||team.stats.randomPicked?team.stats.playerIndex:-1);if(team.stats.players[j]){team.stats.players[j].score+=amount;team.stats.players[j].correct++;}}GameAudio.event('correct');}else GameAudio.cue('incorrect');if(i!==responder&&kind==='normal'){const loser=teams[responder];loser.stats.wrong++;loser.stats.streak=0;if((gameRules.negative||(gameRules.mcqPenalty&&active.mcq))&&!(responder===turn&&flags.shield)){loser.score-=actualValue(q);scoreDeltas[responder]=-actualValue(q);}}if(gameRules.rotate&&teams[turn].stats.players.length)teams[turn].stats.playerIndex=(teams[turn].stats.playerIndex+1)%teams[turn].stats.players.length;teams[turn].stats.randomPicked=false;q.used=true;recordSeen(q.id);window.Pro42?.record(i,q,amount,responder);active=null;turn=(turn+1)%teams.length;if(kind!=='normal'||gameCategories.every(c=>c.questions.every(q=>q.used))){endRound();return;}show('board');renderBoard();saveGame();window.Pro42?.scoreMoment();}

function renderResults(){const ranked=Core.ranks(teams),winners=ranked.filter(r=>r.score===ranked[0].score);$('resultTitle').textContent=t(winners.length>1?'tie':'winner');$('winnerName').textContent=winners.map(r=>teamName(r.i)).join(' & ');const root=$('finalScores');root.replaceChildren();ranked.forEach((r,j)=>{const row=el('div','result-row podium-'+Math.min(j+1,4));row.append(el('strong','',`${j+1}. ${teamName(r.i)}`),el('strong','',`${r.score} ${t('points')}`));root.append(row)});const stats=$('finalStats');stats.replaceChildren(el('h3','',t('stats')));ranked.forEach(r=>stats.append(el('p','',`${teamName(r.i)} · ${t('correctCount')}: ${teams[r.i].stats?.correct||0}`)));if(gameRules.individual){const players=teams.flatMap((x,i)=>(x.stats?.players||[]).map(p=>({...p,team:teamName(i)}))).sort((a,b)=>b.score-a.score);if(players.length){stats.append(el('h3','',t('mvp')+': '+players.filter(p=>p.score===players[0].score).map(p=>p.name).join(' & ')));players.forEach(p=>stats.append(el('p','',`${p.name} (${p.team}) · ${p.score}`)));}}if(winners.length>1&&!tieDone)stats.append(button(t('playTie'),()=>{saveLocal(KEYS.history,readArray(KEYS.history).filter(x=>x?.id!==currentId));historySaved=false;launchExtra('tie')},'gold'));$('undoFinal').disabled=!undoStack.length;window.Live?.results(ranked,winners);window.Pro42?.results();window.Party502?.results();}

function modal(title, text, confirmText, action = null) {
    $('modalTitle').textContent = title;
    $('modalText').textContent = text; $('modal').querySelector('.confirm-power-grid42')?.remove();

    $('modalConfirm').textContent = confirmText;
    $('modalConfirm').className = action && confirmText===t('exit') ? 'red' : 'gold';

    $('modalCancel').hidden = !action;
    $('modalCancel').textContent = t('cancel');

    modalAction = action;

    $('modal').showModal();
}

function exit(){++pendingFetch;const go=()=>{if(['board','question'].includes(screen))saveGame();active=null;gameCategories=[];undoStack=[];show('home');};if(['board','question'].includes(screen)&&rule('confirmExit'))modal(t('exit'),bi('End this match? Progress will not be saved.','إنهاء المباراة؟ لن يُحفظ التقدم.'),t('exit'),go);else go();}

$('play').onclick = () => {
    // A stale settings script must not make the Play button fail silently.
    if (typeof SettingsUI === 'undefined' || typeof SettingsUI.startSetup !== 'function' || typeof SettingsUI.renderSetupRules !== 'function' || typeof TeamTools === 'undefined') {
        alert(bi('Game files are out of date. Install the matching update and reload the page.', 'ملفات اللعبة غير محدثة. ثبّت التحديث المتوافق وأعد تحميل الصفحة.'));
        return;
    }
    selected=new Set();powerPicks=[];pickIndex=0;categoryFilter='all';classicSetupStep='teams';window.Live?.resetLibrary();$('search').value='';SettingsUI.startSetup();
    $('timerSetting').value=String(prefs.defaultTimer);
    show('setup');
    renderSetup();
};

$('again').onclick = $('play').onclick;

$('undoFinal').onclick=undoAction;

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
    if(window.Connect50?.isHost()){Connect50.setupNext();return;}
    if(classicSetupStep==='rules'){timerSeconds=Number($('timerSetting').value);prefs.defaultTimer=timerSeconds;settingsSave();beginPowerPick();return;}
    show('players');
    renderPlayers();
};

$('backSetup').onclick = () => goClassicSetup('teams');

dictionary.en.teamPresets='Team presets';dictionary.ar.teamPresets='قوالب الفرق';
$('playerPresets').onclick=()=>TeamTools.manager();
$('shuffleAll').onclick = shuffleTeams;
new MutationObserver(()=>{if(screen==='question')fitQuestion37()}).observe($('abilityActions'),{childList:true,subtree:true});

$('toCategories').onclick = () => goClassicSetup('rules');

$('backPlayers').onclick = () => {
    if(window.Connect50?.isHost()){show('setup');renderSetup();return;}
    if(powerCap()){pickIndex=teams.length-1;show('powerPick');renderPowerPick();return;}
    goClassicSetup('rules');
};

$('search').oninput = renderCategories;

$('clear').onclick = () => {
    selected.clear();
    renderCategories();
};

$('randomOne').onclick = () => {
    const pool = categoryPool().filter(
        c => !selected.has(c.id)
    );

    if (pool.length) {
        selected.add(shuffle(pool)[0].id);
        renderCategories();
    }
};

$('randomAll').onclick = () => {
    selected = new Set(
        (window.Live?Live.randomMix(categoryPool()):shuffle(categoryPool()).slice(0,6))
            .map(c => c.id)
    );

    renderCategories();
};

$('start').onclick = ()=>{if(window.Connect50?.isHost())Connect50.categoryNext();else startGame();};
$('revealQuestion').onclick=startIntro;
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

const SYMBOLS={animals:['🦁','🐺','🦅','🐉','🐯','🦈','🐻','🦊','🦉','🐍','🦍','🐆','🐊','🦂','🦏','🐬','🐸','🦆'],symbols:['🔥','⚡','👑','💎','🛡️','⚔️','🎯','💀','⭐','🌙','☀️','🏆','🚀','💥','🔱','🌈','❄️','🎵'],sports:['⚽','🏀','🏈','🎾','🏐','🏓','🥊','🏎️','🏅','🎱','🏏','🏸','⛳','🏒','🥋'],fun:['🗿','🤡','👽','👻','🤖','🥔','🍔','🌮','🍌','🧀','😎','🍕','🥸','🐙','🍿']};
const symbolNames={animals:['lion','wolf','eagle','dragon','tiger','shark','bear','fox','owl','snake','gorilla','leopard','crocodile','scorpion','rhino','dolphin','frog','duck'],symbols:['fire','lightning','crown','diamond','shield','swords','target','skull','star','moon','sun','trophy','rocket','boom','trident','rainbow','snow','music'],sports:['football','basketball','american football','tennis','volleyball','table tennis','boxing','race car','medal','pool','cricket','badminton','golf','hockey','martial arts'],fun:['stone','clown','alien','ghost','robot','potato','burger','taco','banana','cheese','cool','pizza','disguise','octopus','popcorn']};
const symbolArabic={animals:['أسد','ذئب','نسر','تنين','نمر','قرش','دب','ثعلب','بومة','ثعبان','غوريلا','فهد','تمساح','عقرب','وحيد القرن','دلفين','ضفدع','بطة'],symbols:['نار','برق','تاج','ألماس','درع','سيوف','هدف','جمجمة','نجمة','قمر','شمس','كأس','صاروخ','انفجار','رمح','قوس قزح','ثلج','موسيقى'],sports:['كرة قدم','كرة سلة','كرة أمريكية','تنس','طائرة','تنس طاولة','ملاكمة','سيارة سباق','ميدالية','بلياردو','كريكيت','ريشة','غولف','هوكي','فنون قتالية'],fun:['حجر','مهرج','فضائي','شبح','روبوت','بطاطس','برغر','تاكو','موز','جبن','نظارات','بيتزا','تنكر','أخطبوط','فشار']};
function symbolButton(i){const b=button(teams[i].logo||'☺',()=>symbolPicker(i,b),'symbol-button');b.setAttribute('aria-label',bi('Team symbol (optional)','رمز الفريق (اختياري)'));return b;}
function toolsDialog(id,title){let d=$(id);if(!d){d=el('dialog','tool-dialog');d.id=id;document.body.append(d);}d.replaceChildren(el('h2','',title));return d;}
function symbolPicker(i,trigger){if(inGame()||screen!=='setup')return;const d=toolsDialog('symbolDialog',bi('Team symbol (optional)','رمز الفريق (اختياري)'));let draft=teams[i].logo||'',group='all';const search=el('input');search.type='search';search.placeholder=bi('Search emojis','ابحث عن رمز');const filters=el('div','symbol-filters'),grid=el('div','symbol-grid'),sample=el('p','symbol-preview');const names={all:['All','الكل'],animals:['Animals','حيوانات'],symbols:['Symbols','رموز'],sports:['Sports','رياضة'],fun:['Fun','مرح']};function draw(){sample.textContent=draft||bi('No symbol','بدون رمز');filters.replaceChildren();for(const [k,n] of Object.entries(names))filters.append(button(n[language==='ar'?1:0],()=>{group=k;draw()},group===k?'gold':''));grid.replaceChildren();const query=search.value.trim().toLowerCase();for(const [k,arr] of Object.entries(SYMBOLS))if(group==='all'||group===k)arr.forEach((emoji,j)=>{const name=symbolNames[k][j],ar=symbolArabic[k][j];if(query&&!`${name} ${ar} ${emoji}`.includes(query))return;const b=button(emoji,()=>{draft=emoji;draw()},'symbol-cell');b.title=language==='ar'?ar:name;b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(draft===emoji));grid.append(b);});}search.oninput=draw;const a=el('div','tool-actions');a.append(button(bi('None','بدون رمز'),()=>{draft='';draw()}),button(bi('⚄ Random','⚄ عشوائي'),()=>{const opts=[...grid.children];if(opts.length){draft=opts[Math.floor(Math.random()*opts.length)].textContent;draw()}}),button(t('cancel'),()=>d.close()),button(bi('Done','تم'),()=>{if(!inGame()&&screen==='setup'){teams[i].logo=draft;trigger.textContent=draft||'☺';}d.close()},'gold'));d.append(sample,search,filters,grid,a);draw();d.showModal();}
function hostTools(){if(screen!=='board')return;const d=toolsDialog('hostDialog',bi('Host tools','أدوات المضيف'));const u=button(t('undo'),()=>{d.close();undoAction()});u.disabled=!undoStack.length;d.append(u,el('h3','',bi('Adjust score','تعديل النقاط')));teams.forEach((_,i)=>{const b=button(teamName(i)+' · '+teams[i].score,()=>{d.close();adjustScore(i)});d.append(b);});d.append(el('h3','',bi('Game statistics','إحصاءات اللعبة')));teams.forEach((tm,i)=>d.append(el('p','',`${teamName(i)} · ${bi('Correct','صحيح')}: ${tm.stats?.correct||0} · ${bi('Wrong','خطأ')}: ${tm.stats?.wrong||0}`)));d.append(button(bi('Done','تم'),()=>d.close(),'gold'));d.showModal();}
function raceLights(n){$('questionReady').dataset.countdownStyle=prefs.countdownStyle;const box=$('raceLights');box.hidden=prefs.countdownStyle!=='racing'||n<0;box.dataset.stage=String(n);}
function setRevealFace(revealed){const b=$('reveal');b.removeAttribute('data-t');b.textContent=revealed?bi('ANSWER REVEALED ✓','ظهرت الإجابة ✓'):t('reveal');b.classList.toggle('revealed',!!revealed);b.setAttribute('aria-label',revealed?bi('Answer revealed','ظهرت الإجابة'):t('reveal'));b.disabled=!!revealed||!!active?.memoryPending;}
window.addEventListener('keydown',e=>{if(!prefs.shortcuts||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,button,[contenteditable]')||document.querySelector('dialog[open]'))return;if(screen==='question'&&e.code==='Space'){if(active?.phase==='ready'){$('revealQuestion').click();e.preventDefault()}else if(active?.phase==='live'&&!active.revealed){$('reveal').click();e.preventDefault()}}else if(screen==='board'&&e.key.toLowerCase()==='u'){undoAction();e.preventDefault()}});

applyLanguage();
applyPreferences();
updateResume();
window.addEventListener('pagehide',saveGame);
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js?v=5.0.3').catch(e=>console.warn('Offline setup failed',e));
