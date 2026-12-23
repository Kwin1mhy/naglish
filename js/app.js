// ---------- ค่าที่ต้องจำ ----------
let lang = localStorage.getItem('lang') || 'th';
let user = localStorage.getItem('user') || '';
let category = 'all';     // หมวดที่เลือกในคลังข้อสอบ
let bankAnswers = {};     // คำตอบในคลังข้อสอบ { ลำดับข้อ: ตัวเลือก }
let mockAnswers = {};     // คำตอบในหน้าลองสอบ
let mockDone = false;

const $ = id => document.getElementById(id);
const t = key => TEXT[lang][key];

// สร้าง element พร้อมข้อความ ใช้ textContent เพื่อไม่ให้ข้อความกลายเป็น HTML
function el(tag, text = '', className = '') {
  const e = document.createElement(tag);
  e.textContent = text;
  e.className = className;
  return e;
}

// ---------- เปลี่ยนหน้า ----------
const PAGES = ['home', 'about', 'books', 'login', 'bank', 'learn', 'mock', 'game'];
const NEED_LOGIN = ['bank', 'learn', 'mock', 'game'];

function showPage() {
  let page = location.hash.slice(1);
  if (!PAGES.includes(page)) page = 'home';
  if (NEED_LOGIN.includes(page) && !user) page = 'login';

  PAGES.forEach(p => $(p).hidden = p !== page);
  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#' + page));
}

// ---------- ภาษา ----------
function showText() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('langBtn').textContent = lang === 'th' ? 'EN' : 'ไทย';
  $('loginLink').hidden = !!user;
  $('logoutBtn').hidden = !user;
  showBooks();
  showBank();
  showLessons();
  showMock();
}

// ---------- หนังสือ ----------
function showBooks() {
  $('bookList').replaceChildren(...BOOKS.map(b =>
    el('li', `${b.name} – ${b.by} (${t(b.cat)})`)));
}

// ---------- ข้อสอบ ----------
// ใช้ร่วมกันทั้งคลังข้อสอบและลองสอบ
// chosen = ข้อที่เลือก, reveal = แสดงเฉลยหรือยัง, onPick = ทำอะไรเมื่อกดเลือก
function questionBox(item, number, chosen, reveal, onPick) {
  const box = el('div', '', 'question');
  box.append(el('p', `${number}. ${item.q}`));

  item.options.forEach((text, i) => {
    const btn = el('button', text, 'option');
    btn.disabled = reveal;
    if (reveal && i === item.answer) btn.classList.add('correct');
    else if (reveal && i === chosen) btn.classList.add('wrong');
    else if (i === chosen) btn.classList.add('selected');
    btn.onclick = () => onPick(i);
    box.append(btn);
  });

  if (reveal) {
    const result = chosen === item.answer ? t('correct') : t('wrong');
    box.append(el('p', `${result}: ${item[lang]}`, 'explain'));
  }
  return box;
}

function showBank() {
  $('catBtns').replaceChildren(...['all', 'grammar', 'vocab', 'talk'].map(c => {
    const btn = el('button', t(c), c === category ? 'active' : '');
    btn.onclick = () => { category = c; showBank(); };
    return btn;
  }));

  const boxes = [];
  QUESTIONS.forEach((item, i) => {
    if (category !== 'all' && item.cat !== category) return;
    boxes.push(questionBox(item, i + 1, bankAnswers[i], i in bankAnswers, choice => {
      bankAnswers[i] = choice;
      showBank();
    }));
  });
  $('quiz').replaceChildren(...boxes);
}

// ---------- ลองสอบ ----------
function showMock() {
  const boxes = QUESTIONS.map((item, i) =>
    questionBox(item, i + 1, mockAnswers[i], mockDone, choice => {
      mockAnswers[i] = choice;
      showMock();
    }));

  const btn = el('button', mockDone ? t('again') : t('submit'), 'btn');
  btn.onclick = () => {
    if (mockDone) mockAnswers = {};
    mockDone = !mockDone;
    showMock();
    scrollTo(0, 0);
  };

  if (mockDone) {
    const score = QUESTIONS.filter((item, i) => mockAnswers[i] === item.answer).length;
    boxes.unshift(el('h3', `${t('score')} ${score}/${QUESTIONS.length}`));
  }
  $('mockBox').replaceChildren(...boxes, btn);
}

// ---------- บทเรียน ----------
function showLessons() {
  $('lessons').replaceChildren(...LESSONS.map(l => {
    const box = el('div', '', 'question');
    const list = el('ul');
    list.append(...l.examples.map(x => el('li', x)));
    box.append(el('h3', l.title), el('p', l[lang]), el('p', l.form, 'explain'), list);
    return box;
  }));
}

// ---------- เกมจับคู่ ----------
let cards = [], opened = [];

function newGame() {
  opened = [];
  cards = WORDS.flatMap(([en, th], pair) => [{ pair, text: en }, { pair, text: th }]);
  // สลับไพ่แบบ Fisher–Yates
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  showGame();
}

function showGame() {
  const items = cards.map((card, i) => {
    const open = card.done || opened.includes(i);
    const btn = el('button', open ? card.text : '?', card.done ? 'done' : open ? 'open' : '');
    btn.onclick = () => openCard(i);
    return btn;
  });
  if (cards.every(c => c.done)) {
    const again = el('button', `${t('win')} – ${t('again')}`, 'full');
    again.onclick = newGame;
    items.push(again);
  }
  $('pairs').replaceChildren(...items);
}

function openCard(i) {
  if (opened.length === 2 || opened.includes(i) || cards[i].done) return;
  opened.push(i);
  if (opened.length === 2) {
    const [a, b] = opened.map(n => cards[n]);
    if (a.pair === b.pair) {
      a.done = b.done = true;
      opened = [];
    } else {
      setTimeout(() => { opened = []; showGame(); }, 800);
    }
  }
  showGame();
}

// ---------- ปุ่มต่างๆ ----------
$('langBtn').onclick = () => {
  lang = lang === 'th' ? 'en' : 'th';
  localStorage.setItem('lang', lang);
  showText();
  showGame();
};

$('loginForm').onsubmit = e => {
  e.preventDefault();
  user = $('nick').value.trim();
  if (!user) return;
  localStorage.setItem('user', user);
  showText();
  if (location.hash === '#login' || !location.hash) location.hash = 'bank';
  else showPage();
};

$('logoutBtn').onclick = () => {
  user = '';
  localStorage.removeItem('user');
  showText();
  location.hash = 'home';
};

window.addEventListener('hashchange', showPage);

// ---------- เริ่มทำงาน ----------
newGame();
showText();
showPage();
