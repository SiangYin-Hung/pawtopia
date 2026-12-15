const scene = document.querySelector('#scene');
const strengths = strengthGroups.flatMap(group => group.strengths.map(([id, name, description, example]) => ({ id, name, description, example, group: group.name })));
let strengthIndex = 0;
let companion;
let strength;
let career;
let feedingTimer;
let movementTimer;
let movementFrame;
let dialogueObserver;
const favorites = new Set();
const meals = ['早餐', '午餐', '晚餐'];
let journey = { fed: {}, earned: {}, visited: {}, partner: null };
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
try {
  const saved = JSON.parse(localStorage.getItem('pawtopia.dream.v1') || 'null');
  if (isRecord(saved) && isRecord(saved.fed) && isRecord(saved.earned)) {
    journey = { fed:saved.fed, earned:saved.earned, visited:isRecord(saved.visited) ? saved.visited : {}, partner:typeof saved.partner === 'string' ? saved.partner : null };
  }
} catch {}
function saveJourney() { try { localStorage.setItem('pawtopia.dream.v1', JSON.stringify(journey)); } catch {} }
function mealCount() { return companion ? companion.careers.filter(r => journey.fed[r.routeKey]).length : 0; }
function mealLabel() { const count = mealCount(); return meals.map((m,i) => (i<count ? '✓ ' : '○ ') + m).join('　') + ' · ' + count + '／3'; }

try {
  const saved = JSON.parse(localStorage.getItem('pawtopia.favorites') || '[]');
  if (Array.isArray(saved)) saved.filter(id => strengths.some(item => item.id === id)).slice(0, 3).forEach(id => favorites.add(id));
} catch {}
const explored = new Set();
function restoreExploration(route) {
  explored.clear();
  const saved = journey.visited[route.routeKey];
  if (Array.isArray(saved)) {
    for (const name of saved) if (route.stops.some(stop=>stop.name===name)) explored.add(name);
  }
}
function rememberStop(name) {
  if (!career.stops.some(stop=>stop.name===name)) return;
  explored.add(name);
  journey.visited[career.routeKey] = [...explored];
  saveJourney();
}

const workplaceAtlases = [
  ['training', 'service', 'social-work', 'graphic', 'logistics', 'events'],
  ['ux', 'research', 'qa', 'web', 'video', 'biz'],
  ['sales', 'pr', 'admin', 'buying', 'accounting', 'production'],
];
const cast = ['traveler', 'golden', 'border', 'poodle', 'shiba', 'corgi', 'shepherd', 'mayor'];

function element(tag, label = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = label;
  node.className = className;
  return node;
}

function button(parent, label, action, className = '') {
  const node = element('button', label, className);
  node.type = 'button';
  node.addEventListener('click', action);
  parent.append(node);
  return node;
}

function actor(kind, skin = '') {
  const sprite = element('div', '', 'sprite ' + kind);
  if (skin === 'golden') sprite.classList.add('golden-walk');
  if (skin.startsWith('new-')) {
    const number = Number(skin.slice(4));
    sprite.classList.add('new-dog', 'dog-sheet-' + Math.floor(number / 6));
    sprite.style.backgroundPosition = (number % 3) * 50 + '% ' + Math.floor(number % 6 / 3) * (100 / 3) + '%';
    sprite.style.setProperty('--dog-position', sprite.style.backgroundPosition);
    sprite.setAttribute('aria-hidden', 'true');
    return sprite;
  }
  const index = cast.indexOf(skin || kind);
  sprite.setAttribute('aria-hidden', 'true');
  sprite.style.backgroundPosition = (index % 4) * (100 / 3) + '% ' + Math.floor(index / 4) * 100 + '%';
  sprite.style.setProperty('--dog-position', sprite.style.backgroundPosition);
  return sprite;
}

function world(kind, sprite, route) {
  const stage = element('div', '', 'world ' + kind);
  const landscape = element('div', '', 'landscape');
  landscape.setAttribute('aria-hidden', 'true');
  if (route) {
    const sceneId = route.sceneId || route.id;
    const atlas = workplaceAtlases.findIndex(ids => ids.includes(sceneId));
    const index = workplaceAtlases[atlas].indexOf(sceneId);
    const tile = element('div', '', 'workplace-art');
    tile.style.backgroundImage = 'url("assets/workplaces' + ['', '-b', '-c'][atlas] + '.jpg")';
    tile.style.backgroundPosition = (index % 3) * 50 + '% ' + Math.floor(index / 3) * 100 + '%';
    landscape.append(tile);
  }
  stage.append(landscape, actor('traveler'), actor('dog', sprite));
  return stage;
}

function render({ kind, title, narrator, line, sprite = 'mayor', route, focus = true }) {
  townMusic.stopEffects();
  clearTimeout(feedingTimer);
  clearTimeout(movementTimer);
  cancelAnimationFrame(movementFrame);
  dialogueObserver?.disconnect();
  const stage = world(kind, sprite, route);
  const hud = element('div', 'Pawtopia · 汪汪小鎮', 'hud');
  const talk = element('div', '', 'dialogue');
  const heading = element('h1', title);
  heading.id = 'scene-title';
  heading.tabIndex = -1;
  const caption = element('p', line);
  const actions = element('div', '', 'actions');
  talk.append(element('div', narrator, 'speaker'), heading, caption, actions);
  scene.replaceChildren(stage, hud, talk);
  if (companion && !kind.includes('dream')) {
    const progress = element('div', '', 'meal-progress');
    progress.setAttribute('aria-label', '回家任務進度');
    progress.setAttribute('aria-live', 'polite');
    progress.textContent = mealLabel();
    scene.append(progress);
  }
  const fitCharacters = () => scene.style.setProperty('--dialogue-height', talk.getBoundingClientRect().height + 'px');
  fitCharacters();
  if (typeof ResizeObserver !== 'undefined') {
    dialogueObserver = new ResizeObserver(fitCharacters);
    dialogueObserver.observe(talk);
  }
  if (focus) heading.focus({ preventScroll: true });
  return { stage, actions };
}

function welcome(focus = true) {
  const { actions } = render({
    kind: 'gate dream', title: '汪汪小鎮', narrator: '一場尋找回家路的夢',
    line: '陪一隻狗狗探索三份工作，為牠準備三餐。回家的路上，也認識更不一樣的自己。', focus,
  });
  button(actions, '走進夢裡', () => prologue(0));
  if (journey.partner && companionPlans[journey.partner]) button(actions, '接續我的冒險', () => meet(strengths.find(s=>s.id===journey.partner)), 'secondary');
  const notice = document.createElement('dialog');
  notice.className = 'story-notice';
  notice.setAttribute('aria-labelledby', 'dream-title');
  notice.append(element('div', '前情提要', 'speaker'));
  const title = element('h2', '如果夢裡，也有一條回家的路？'); title.id = 'dream-title';
  notice.append(title,
    element('p', '某個晚上，你想著「我喜歡做什麼？我能做些什麼？」漸漸睡著了。\n再睜開眼時，你竟迷路在一座住滿狗狗的小鎮……'),
    element('p', '一位忙著準備慶典的村長告訴你：鎮上的狗狗都認得回家的路。找一位個性像你的夥伴，陪牠一起準備三餐，吃飽後，牠就會帶你回家。'),
    element('p', '旅途中，你們會走進三份不同的工作，看看工作的人每天在忙什麼。也許，你會從狗狗身上認出自己的長處，發現一份想再多了解的工作。'));
  button(notice, '我怎麼會在這裡？', () => { notice.close(); notice.remove(); prologue(0); });
  if (journey.partner && companionPlans[journey.partner]) button(notice, '接續上次的夢', () => { notice.close(); notice.remove(); meet(strengths.find(s=>s.id===journey.partner)); }, 'secondary');
  notice.addEventListener('cancel', event => { event.preventDefault(); notice.close(); notice.remove(); });
  scene.append(notice); notice.showModal();
}

// Portrait order matches the 6 × 4 companion atlas.
const dogPersonality = {
  creativity:'我喜歡想出新做法', curiosity:'我總想多問一個為什麼', judgment:'我會多方比較再判斷', learning:'學會新東西讓我很開心', perspective:'我會試著看事情的全貌',
  bravery:'重要的事，害怕也願意做', perseverance:'遇到困難，我願意再試試', honesty:'我願意說實話、負責任', zest:'我做喜歡的事很有活力',
  love:'我珍惜彼此關心的關係', kindness:'我願意關心和幫助別人', social:'我會留意彼此的感受',
  teamwork:'我喜歡和夥伴一起完成', fairness:'我希望大家有合理機會', leadership:'我願意協調大家往前走',
  forgiveness:'我願意放下報復的念頭', humility:'我也看見別人的貢獻', prudence:'我會先想後果再行動', regulation:'我會調整情緒與行動',
  appreciation:'我容易注意到美好事物', gratitude:'我會記得並感謝別人的好', hope:'我相信能改善，也會行動', humor:'我喜歡用善意帶來笑容', spirituality:'我會思考生活的意義'
};
function prologue(index = 0) {
  const pages = [
    ['我怎麼會在這裡？', '你', '剛才不是還躺在床上嗎？這裡怎麼到處都是狗狗……咦，那位戴著徽章的，是村長嗎？', '向村長問路'],
    ['歡迎來到汪汪小鎮', '柯基村長', '你迷路了呀？別擔心！我正忙著準備今晚的慶典，暫時走不開。不過，鎮上的狗狗都認得回家的路，牠們很樂意陪你走一段。', '那我要找誰呢？'],
    ['找一位像你的夥伴', '柯基村長', '這裡有 24 隻個性不同的狗狗。有的愛問問題，有的喜歡幫忙，有的總能想出新點子。先看看誰像平常的你，收藏一到三位，再挑一位同行吧！', '牠會帶我回家嗎？'],
    ['先一起把肚子填飽', '柯基村長', '當然！只是回家的路有點長，牠得先吃好早餐、午餐和晚餐。每隻狗狗都能帶你體驗三份工作；每完成一份，就能領一罐餐點。三份工作、三餐，吃飽就出發！', '打開狗狗圖鑑']
  ];
  const page = pages[index];
  const {actions} = render({kind:'gate dream', title:page[0], narrator:page[1] + ' · ' + (index+1) + '／' + pages.length, line:page[2]});
  button(actions,page[3],()=>index===pages.length-1?showDogGuide(true):prologue(index+1));
  if(index) button(actions,'上一段',()=>prologue(index-1),'secondary');
}

function showDogGuide(fromStory = false) {
  townMusic.stopEffects(); clearTimeout(feedingTimer); clearTimeout(movementTimer);
  cancelAnimationFrame(movementFrame); dialogueObserver?.disconnect();
  const guide = element('article','','dog-guide');
  const header = element('header','','guide-heading');
  const title = element('h1','24 隻狗狗，24 種強項'); title.id='scene-title'; title.tabIndex=-1;
  header.append(element('div','汪汪小鎮・認識狗狗夥伴','guide-eyebrow'),title,
    element('p','每隻狗狗都有自己的個性，也代表一種「強項」——像是樂於幫忙、喜歡學習，都是生活中能用上的長處。'),
    element('p','看看牠們怎麼介紹自己，找找誰像平常的你。你也可以同時擁有好幾隻狗狗的強項！'));
  const groups=element('div','','guide-groups');
  let portraitIndex=0;
  for(const group of strengthGroups) {
    const section=element('section','','guide-group'); section.append(element('h2',group.name));
    const dogs=element('div','','guide-dogs');
    dogs.style.setProperty('--dog-count',group.strengths.length);
    for(const [id,label] of group.strengths) {
      const portrait=element('span','','guide-portrait'); portrait.setAttribute('aria-hidden','true');
      portrait.style.backgroundPosition=(portraitIndex%6)*20+'% '+Math.floor(portraitIndex/6)*(100/3)+'%'; portraitIndex++;
      const dog=button(dogs,'',()=>{strengthIndex=strengths.findIndex(s=>s.id===id);showStrength();},'guide-dog');
      dog.setAttribute('aria-label',companionPlans[id][0]+'，'+label+'，'+dogPersonality[id]+'。點選認識牠');
      dog.append(portrait,element('strong',companionPlans[id][0]),element('span',label,'guide-strength'),element('span',dogPersonality[id],'guide-personality'));
    }
    section.append(dogs);groups.append(section);
  }
  const footer=element('footer','','guide-footer');
  const hint=element('div');hint.append(element('strong','哪幾隻狗狗的個性，讓你想到自己？'),element('p','點狗狗聽牠介紹，收藏 1～3 位，再選一位出發。沒有標準答案，也可以隨時改變想法。'));
  const actions=element('div','','actions');
  button(actions,'尋找像我的狗狗 →',showStrength);
  if(fromStory)button(actions,'再聽聽村長說',()=>prologue(3),'secondary');
  else button(actions,'我的夥伴收藏（'+favorites.size+'／3）',showFavorites,'secondary');
  footer.append(hint,actions);guide.append(header,groups,footer);scene.replaceChildren(guide);title.focus({preventScroll:true});
}

function introduction(index = 0, returnTo = showStrength) {
  const pages = [
    ['先找一位像你的狗狗', '用左右箭頭看看每隻狗狗的個性。覺得「這有點像我」就收藏起來，最多三位。到收藏裡挑一位夥伴，就能一起出發。'],
    ['到了工作場所，四處看看吧', '點前面的走道，你就會走過去；點微微發光的物件，狗狗會陪你看看工作怎麼進行。三個物件都看過後，和牠聊聊發現，就能領到一罐餐點。'],
    ['吃好三餐，一起回家', '把罐罐餵給狗狗，再選另一份工作。三份不同的工作各能領一罐，早餐、午餐、晚餐都吃好後，牠就會帶你回家。路上發現的長處與好奇心，也能一起帶回去。']
  ];
  const {actions} = render({kind:'gate',title:pages[index][0],narrator:'柯基村長 · ' + (index+1) + '／' + pages.length,line:pages[index][1]});
  button(actions,index===pages.length-1?'我知道了，去找夥伴':'接著呢？',()=>index===pages.length-1?returnTo():introduction(index+1,returnTo));
  if(index)button(actions,'上一段',()=>introduction(index-1,returnTo),'secondary');
  button(actions,'回到狗狗廣場',returnTo,'secondary');
}

function changeStrength(delta) {
  strengthIndex = (strengthIndex + delta + strengths.length) % strengths.length;
  showStrength();
}

function showStrength() {
  const current = strengths[strengthIndex];
  const { stage, actions } = render({
    kind: 'square', title: '我是' + companionPlans[current.id][0] + '！',
    narrator: companionPlans[current.id][1] + ' · ' + (strengthIndex + 1) + '／' + strengths.length,
    line: dogPersonality[current.id] + '。這份個性裡藏著「' + current.name + '」的強項。像這樣的時候，你也會有同感嗎？' + current.example + '　我可以陪你體驗：' + careersFor(current.id).careers.map(r=>r.title).join('、') + '。',
    sprite: companionPlans[current.id]?.[2] ?? 'corgi',
  });
  stage.dataset.pose = String(strengthIndex % 3);
  button(actions, favorites.has(current.id) ? '移出收藏' : '這有點像我・收藏', () => {
    if (favorites.has(current.id)) favorites.delete(current.id);
    else if (favorites.size < 3) favorites.add(current.id);
    else {
      scene.querySelector('.dialogue p').textContent = '已收藏三位夥伴。可以先到收藏袋移除一位，再邀請這隻狗狗。';
      return;
    }
    try { localStorage.setItem('pawtopia.favorites', JSON.stringify([...favorites])); } catch {}
    showStrength();
  });
  button(actions, '收藏袋（' + favorites.size + '／3）', showFavorites, 'secondary');
  button(actions, '24 隻狗狗圖鑑', () => showDogGuide(), 'secondary');
  button(actions, '怎麼一起回家？', () => introduction(0), 'secondary');
  const previous = button(stage, '‹', () => changeStrength(-1), 'arrow previous');
  previous.setAttribute('aria-label', '上一隻狗狗');
  const next = button(stage, '›', () => changeStrength(1), 'arrow next');
  next.setAttribute('aria-label', '下一隻狗狗');
}

function showFavorites() {
  const { actions } = render({
    kind: 'square', title: '我的夥伴收藏', narrator: '柯基村長',
    line: favorites.size ? '誰的個性最像你？誰介紹的工作讓你好奇？選一位夥伴一起準備三餐吧，想換人時也可以再回來。' : '先用左右箭頭認識狗狗，收藏一到三位個性像你的夥伴。',
  });
  for (const id of favorites) {
    const item = strengths.find(entry => entry.id === id);
    const row = element('div', '', 'favorite-row');
    button(row, companionPlans[id][0] + '・' + item.name + '・出發', () => meet(item));
    button(row, '移除' + companionPlans[id][0], () => {
      favorites.delete(id);
      try { localStorage.setItem('pawtopia.favorites', JSON.stringify([...favorites])); } catch {}
      showFavorites();
    }, 'secondary');
    actions.append(row);
  }
  button(actions, '繼續認識狗狗', showStrength, 'secondary');
}

function exploreTraining() {
  const stops = career.stops;
  const { stage, actions } = render({
    kind: 'work exploring', title: career.title + '的一天', narrator: companion.name,
    line: '來到' + career.place + '。點前景走道左右走動，點發光物件探索。先看哪一個，由你決定。',
    sprite: companion.sprite, route: career,
  });
  stage.classList.add('side-exploration');
  if (career.id === 'training') stage.classList.add('office-side');
  const player = stage.querySelector('.traveler');
  const dog = stage.querySelector('.dog');
  const status = element('div', '', 'exploration-status');
  stage.append(status);
  let activeStop = null;
  let page = 0;

  let playerX = 43;
  let dogX = 34;
  let destination = playerX;
  let arrival = null;
  let travelDirection = 1;
  let lastTime = 0;
  let startedAt = 0;
  function move(x, arrived) {
    destination = Math.max(12, Math.min(88, x));
    travelDirection = Math.sign(destination - playerX) || travelDirection;
    arrival = arrived;
    startedAt = performance.now();
    lastTime = startedAt;
    cancelAnimationFrame(movementFrame);
    movementFrame = requestAnimationFrame(walk);
  }
  function walk(now) {
    const dt = Math.min((now - lastTime) / 1000, .05);
    lastTime = now;
    const direction = Math.sign(destination - playerX);
    const distance = Math.abs(destination - playerX);
    const moving = distance > .15;
    playerX += direction * Math.min(distance, dt * 20);
    const dogTarget = Math.max(6, Math.min(94, destination - travelDirection * 9));
    const dogDistance = Math.abs(dogTarget - dogX);
    const dogMoving = now - startedAt > 220 && dogDistance > .2;
    if (dogMoving) dogX += Math.sign(dogTarget - dogX) * Math.min(dogDistance, dt * 21);
    for (const [node, xPos, walking, facing] of [[player, playerX, moving, direction], [dog, dogX, dogMoving, Math.sign(dogTarget - dogX)]]) {
      node.style.left = xPos + '%';
      node.classList.toggle('stepping', walking);
      if (walking) node.style.setProperty('--facing', facing < 0 ? '-1' : '1');
      if (walking) node.style.setProperty('--frame', (Math.floor(now / 140) % 4) * (100 / 3) + '%');
    }
    for (const marker of stage.querySelectorAll('.explore-marker')) {
      marker.classList.toggle('nearby', Math.abs(Number(marker.style.left.replace('%','')) - playerX) < 10);
    }
    if (moving || dogDistance > .2) movementFrame = requestAnimationFrame(walk);
    else if (arrival) { const callback = arrival; arrival = null; callback(); }
  }

  function updateProgress() {
    status.textContent = '已探索 ' + explored.size + '／3';
    for (const marker of stage.querySelectorAll('.explore-marker')) {
      const stop = stops[Number(marker.dataset.index)];
      marker.classList.toggle('visited', explored.has(stop.name));
    }
  }

  function idle() {
    arrival = null;
    activeStop = null;
    scene.querySelector('h1').textContent = '繼續自由探索';
    scene.querySelector('.dialogue p').textContent = explored.size === 3
      ? '三個工作環節都看過了！隨時可以再看看，或和' + companion.name + '聊聊今天的發現。'
      : '可以點另一個工作物件，也可以點地面走動。';
    actions.replaceChildren();
    if (explored.size === 3) button(actions, '和' + companion.name + '回顧強項', trainingReview);
    button(actions, '了解這份工作與強項', careerBrief, 'secondary');
    button(actions, '回小鎮看三餐任務', crossroads, 'secondary');
  }

  function showPage() {
    scene.querySelector('h1').textContent = activeStop.title + '・' + activeStop.type;
    scene.querySelector('.dialogue p').textContent = activeStop.lines[page];
    actions.replaceChildren();
    if (page + 1 < activeStop.lines.length) {
      button(actions, '看看接下來的工作', () => { page++; showPage(); });
    } else {
      button(actions, '看工作成果', () => {
        rememberStop(activeStop.name);
        updateProgress();
        scene.querySelector('.dialogue p').textContent = activeStop.result;
        actions.replaceChildren();
        button(actions, '回到自由探索', idle);
      });
    }
    button(actions, '先看看別處', idle, 'secondary');
  }

  stage.addEventListener('click', event => {
    if (event.target.closest('button')) return;
    const rect = stage.getBoundingClientRect();
    if ((event.clientY - rect.top) / rect.height < .56) return;
    arrival = null;
    move((event.clientX - rect.left) / rect.width * 100);
  });
  for (const [index, stop] of stops.entries()) {
    const marker = button(stage, '', () => {
      activeStop = stop; page = 0;
      actions.replaceChildren();
      button(actions, '回小鎮看三餐任務', crossroads, 'secondary');
      scene.querySelector('.dialogue p').textContent = '走到' + stop.name + '旁邊…';
      move(stop.x, showPage);
    }, 'explore-marker');
    marker.setAttribute('aria-label', stop.name);
    if (career.id !== 'training') {
      const prop = element('span', '', 'work-object object-' + stop.icon);
      prop.setAttribute('aria-hidden','true');
      marker.append(prop);
    }
    marker.append(element('span', stop.name, 'object-label'));
    marker.dataset.index = String(index);
    marker.style.left = stop.x + '%';
    marker.style.top = stop.y + '%';
  }
  updateProgress();
  if (explored.size === 3) idle();
  else {
    button(actions, '了解這份工作與強項', careerBrief, 'secondary');
    button(actions, '回小鎮看三餐任務', crossroads, 'secondary');
  }
}

function careerBrief() {
  const notice = element('dialog', '', 'story-notice career-brief');
  notice.setAttribute('aria-labelledby', 'career-brief-title');
  const title = element('h2', career.title); title.id = 'career-brief-title';
  notice.append(title, element('p', '在' + career.place + '，我們會看到：' + career.stops.map(s=>s.title).join('、') + '。'),
    element('p', '「' + strength.name + '」可以這樣運用：' + career.reflection),
    element('p', '這是一種探索角度，不代表具備這個強項就一定適合這份工作。' + career.entryNote));
  const details = element('details');
  details.append(element('summary', '職務資料與配對依據'), element('p', career.evidenceNote + career.taiwanEvidence + '。'));
  for (const source of career.sources) {
    const paragraph = element('p');
    const link = element('a', source.label);
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    paragraph.append(link, element('span', ' — ' + source.use));
    details.append(paragraph);
  }
  details.append(element('p', '畫面狀態：' + career.visualStatus + '。'));
  notice.append(details);
  button(notice, '繼續探索', () => { notice.close(); notice.remove(); });
  notice.addEventListener('close', () => notice.remove());
  scene.append(notice); notice.showModal();
}

function trainingReview() {
  const { actions } = render({
    kind: 'work', title: '今天，' + strength.name + '用在哪裡？', narrator: companion.name,
    line: '剛才我們看見「' + career.stops.map(s=>s.title).join('」、「') + '」。' + career.reflection + '這是「' + strength.name + '」在這份工作中的一種運用；也需要其他強項與專業技能。',
    sprite: companion.sprite, route: career,
  });
  button(actions, journey.fed[career.routeKey] ? '回到小鎮' : '領取這份工作的餐點罐罐', () => { if (!journey.fed[career.routeKey]) { journey.earned[career.routeKey] = true; saveJourney(); reward(); } else crossroads(); });
  button(actions, '再逛逛工作場所', exploreTraining, 'secondary');
}

function meet(current) {
  strength = current;
  if (!companionPlans[current.id]) {
    const { actions } = render({
      kind: 'square', title: '你選了「' + current.name + '」', narrator: '柯基村長',
      line: '這個強項的代表狗狗還在準備中。你可以先聽其他故事，再選一位夥伴出發。',
    });
    button(actions, '回到狗狗廣場', showStrength);
    return;
  }
  companion = careersFor(current.id);
  journey.partner = current.id; saveJourney();
  const { actions } = render({
    kind: 'square', title: '遇見' + companion.name, narrator: companion.name,
    line: mealCount()===3 ? '三餐都吃好了，謝謝你陪我體驗這三份工作！準備好了嗎？現在換我帶你回家。' : '我是' + companion.name + '，一隻' + companion.breed + '！你覺得我們的個性有點像，對嗎？我認得回家的路。今天我們可以一起體驗' + companion.careers.map(r=>r.title).join('、') + '。陪我準備三餐，晚餐後我就帶你回家。',
    sprite: companion.sprite,
  });
  button(actions, mealCount()===3 ? '跟著' + companion.name + '回家' : '和' + companion.name + '一起準備三餐', mealCount()===3 ? homecoming : crossroads);
  if (mealCount()===3) button(actions, '回小鎮重訪工作', crossroads, 'secondary');
  button(actions, '換一位狗狗夥伴', showStrength, 'secondary');
}

function crossroads() {
  const { stage, actions } = render({
    kind: 'crossroads', title: mealCount()===3 ? '三餐都吃好了，準備回家！' : '為' + companion.name + '準備' + meals[mealCount()], narrator: companion.name,
    line: '已完成 ' + mealCount() + '／3 餐。點選你有興趣的工作，自由決定順序。每份不同的工作可領一罐，重訪可以回味，但不會重複領餐。', sprite: companion.sprite,
  });
  const paths = element('div', '', 'paths');
  paths.setAttribute('role', 'group');
  paths.setAttribute('aria-label', '三條職涯路線');
  for (const route of companion.careers) {
    const destination = button(paths, '', () => {
      career = route;
      if (journey.earned[route.routeKey] && !journey.fed[route.routeKey]) { reward(); return; }
      restoreExploration(route); exploreTraining();
    }, 'destination');
    destination.append(element('span', '', 'house'), element('strong', route.title),
      element('span', journey.fed[route.routeKey] ? '✓ 已供應一餐・可重訪' : journey.earned[route.routeKey] ? '罐罐待餵食' : Array.isArray(journey.visited[route.routeKey]) && journey.visited[route.routeKey].length ? '已探索 ' + route.stops.filter(stop=>journey.visited[route.routeKey].includes(stop.name)).length + '／3 · 繼續體驗' : route.place + ' · 可領一罐', 'place'));
  }
  stage.append(paths);
  if (mealCount()===3) button(actions, '跟著' + companion.name + '回家', homecoming);
  button(actions, '回到夥伴身邊', () => meet(strength), 'secondary');
}

function storageKey(route) {
  return 'pawtopia.route.v2.' + route.routeKey + '.completed';
}

function isComplete(route) {
  try {
    return localStorage.getItem(storageKey(route)) === 'true'
      ;
  } catch {
    return false;
  }
}

function reward() {
  if (!journey.earned[career.routeKey] || journey.fed[career.routeKey]) { crossroads(); return; }
  const { stage, actions } = render({
    kind: 'celebrate', title: '賺到' + meals[mealCount()] + '罐罐了！', narrator: companion.name,
    line: '你和' + companion.name + '一起體驗了「' + career.title + '」的工作，工作站送你一罐餐點作為參與的謝禮。現在一起吃' + meals[mealCount()] + '吧！',
    sprite: companion.sprite,
  });
  const can = element('div', '', 'food-can');
  can.setAttribute('aria-label', '狗狗的罐頭');
  can.append(element('i', '', 'can-lid'), element('i', '', 'can-food'), element('span', '肉肉', 'can-label'));
  stage.append(can);
  const eatIndex = ['golden', 'border', 'poodle', 'shiba', 'corgi', 'shepherd'].indexOf(companion.sprite);
  const eating = element('div', '', 'eating-dog');
  eating.style.backgroundPosition = (eatIndex % 3) * 50 + '% ' + Math.floor(eatIndex / 3) * 100 + '%';
  if (companion.sprite.startsWith('new-')) {
    const number = Number(companion.sprite.slice(4));
    eating.classList.add('new-dog', 'dog-sheet-' + Math.floor(number / 6));
    eating.style.backgroundPosition = (number % 3) * 50 + '% ' + (2 + Math.floor(number % 6 / 3)) * (100 / 3) + '%';
  }
  eating.setAttribute('aria-hidden', 'true');
  stage.append(eating);
  const caption = scene.querySelector('.dialogue p');
  const feed = button(actions, '餵' + companion.name + '罐罐', () => {
    feed.disabled = true;
    feed.textContent = '開罐中…';
    stage.classList.add('feeding');
    void townMusic.effect('can');
    caption.textContent = '啵！罐罐打開了，' + companion.name + '聞到香味，靠了過來。';
    feedingTimer = setTimeout(() => {
      stage.classList.add('eating');
      void townMusic.effect('eat');
      feed.textContent = '正在吃罐罐…';
      caption.textContent = companion.name + '低下頭，一口一口吃著罐罐。';
      feedingTimer = setTimeout(() => {
        stage.classList.remove('eating');
        stage.classList.add('satisfied');
        journey.fed[career.routeKey] = true; saveJourney();
        scene.querySelector('.meal-progress').textContent = mealLabel();
        caption.textContent = companion.name + '吃完' + meals[mealCount()-1] + '，開心地抬起頭！' + (mealCount()===3 ? '三餐完成，我們可以回家了！' : '再探索 ' + (3-mealCount()) + ' 份工作，就能準備好回家的體力。');
        try {
          localStorage.setItem(storageKey(career), 'true');
        } catch {
          // The story can finish even when storage is unavailable.
        }
        actions.replaceChildren();
        button(actions, '看看探索成果', ending);
      }, 3600);
    }, 1500);
  });
}

function ending() {
  const count = mealCount();
  const { actions } = render({
    kind:'celebrate', title:count===3 ? '回家的約定，準備實現' : meals[count-1] + '完成！', narrator:companion.name,
    line:count===3 ? '謝謝你陪我度過這一天。三份工作都不一樣，但我們在每個地方都看見了「' + strength.name + '」的用處。現在換我陪你走回家！' : '謝謝你的餐點！剛才在「' + career.title + '」看見的工作，有讓你好奇的地方嗎？接下來去另一個工作站，準備' + meals[count] + '吧。',
    sprite:companion.sprite
  });
  button(actions,count===3 ? '跟著狗狗回家' : '找下一份感興趣的工作',count===3 ? homecoming : crossroads);
}

function homecoming() {
  if (mealCount() !== 3) { crossroads(); return; }
  const {actions} = render({
    kind:'gate homecoming', title:'帶著發現，回到日常', narrator:companion.name,
    line:'謝謝你陪我走過今天。下次見面，再告訴我你的新發現吧！', sprite:companion.sprite
  });
  button(actions,'重看夢境紀念卡',homecoming);
  button(actions,'再認識一位狗狗夥伴',showStrength,'secondary');
  const card = document.createElement('dialog');
  card.className = 'story-notice ending-card';
  card.setAttribute('aria-labelledby','ending-title');
  const title = element('h2','夢醒了，發現留了下來');
  title.id = 'ending-title';
  const summary = element('dl','','ending-summary');
  summary.append(element('dt','一起探索的強項'),element('dd',strength.name),
    element('dt','走進的三份工作'),element('dd',companion.careers.map(r=>r.title).join('、')));
  card.append(element('div','來自' + companion.name + '的夢境紀念卡','speaker'),title,
    element('p','跟著' + companion.name + '走出小鎮，你從夢中醒來。回想這趟旅程，你們一起探索了一個強項，也看見它在不同工作中的樣子。'),summary,
    element('p','回想這三份工作，哪一份讓你想再多了解一點？','ending-reflection'),
    element('p','不妨從這份好奇開始，在生活中找個機會問一問、試一試。你不必急著決定未來，每一次探索，都能讓你更認識自己。'));
  button(card,'帶著發現醒來',()=>{card.close();card.remove();scene.querySelector('h1').focus();});
  scene.append(card); card.showModal();
}

document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || !scene.querySelector('.world.square .arrow')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  changeStrength(event.key === 'ArrowLeft' ? -1 : 1);
});

welcome(false);
