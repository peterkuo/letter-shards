'use strict';

// Letter Shards — minimal laid-paper stationery deck with full-cycle Fisher-Yates shuffle,
// local bookmarks, #id deep linking, soft stationery unfold sound, and 18-language shell.
const STORAGE_KEY = 'letter-shards:state:v1';
const SCHEMA_VERSION = 1;
const HISTORY_LIMIT = 200;
const LETTERS = typeof LETTER_SHARDS !== 'undefined' ? LETTER_SHARDS : [];
const LETTER_BY_ID = new Map(LETTERS.map(item => [item.id, item]));

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'en';
let activeLetterId = '';
let historyTrail = [];
let forwardTrail = [];
let activeTag = '';
let tagDeck = [];
let tagCursor = 0;
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function shuffledIds(avoidFirstId, pool = LETTERS) {
  const arr = pool.map(item => item.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== LETTERS.length) return null;
  const seen = new Set();
  for (const id of deck) {
    if (!LETTER_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && LETTER_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && LETTERS.length) {
    state.deck = shuffledIds();
    state.cursor = 0;
    if (saved) writeStorage();
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' ? 'zh' : 'en';
}

function padIndex(n, total) {
  const width = Math.max(4, String(total || 0).length);
  return String(n).padStart(width, '0');
}

function hideToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
  toast.hidden = true;
  undoAction = null;
  if (typeof toast.hidePopover === 'function') {
    try { toast.hidePopover(); } catch {}
  }
}

function mountToastToLayer(toast) {
  const dlg = document.getElementById('helpDialog');
  const host = dlg?.open ? dlg : document.body;
  if (toast.parentElement !== host) host.append(toast);
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  mountToastToLayer(toast);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  if (typeof toast.showPopover === 'function') {
    try { toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toastTimer = setTimeout(() => {
    hideToast();
  }, undoAction ? 4200 : 2100);
}

// Gentle two-stage filtered rustle evoking unfolding heavier laid letter paper.
function playStationerySound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;
    const duration = 0.145;
    const sampleRate = audioCtx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const p = i / frameCount;
      const env = Math.sin(Math.PI * p) * (0.65 + 0.35 * Math.sin(Math.PI * 2 * p));
      data[i] = (Math.random() * 2 - 1) * env * 0.18;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1120, now);
    filter.frequency.exponentialRampToValueAtTime(720, now + duration);
    filter.Q.value = 0.78;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    source.start(now);
    source.stop(now + duration + 0.01);
  } catch {
    // Softly ignore autoplay or audio hardware restrictions.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v003';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=letter-shards&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function formatFromTo(letter, gk) {
  const joiner = gk === 'zh' ? ' 致 ' : ' to ';
  return letter.sender[gk] + joiner + letter.recipient[gk];
}

function formatMeta(letter, gk) {
  const parts = [];
  const yearText = (letter.year?.[gk] || '').trim();
  const badgeText = (letter.year?.badge || '').trim();
  const hasPlaceOrSource = Boolean(letter.place?.[gk] || letter.source?.[gk]);
  if (yearText && (yearText !== badgeText || !hasPlaceOrSource)) {
    parts.push(yearText);
  }
  if (letter.place?.[gk]) parts.push(letter.place[gk]);
  if (letter.source?.[gk]) parts.push(letter.source[gk]);
  return parts.join(' · ');
}

function updatePrevButton() {
  const prevBtn = document.getElementById('prevBtn');
  if (!prevBtn) return;
  prevBtn.disabled = historyTrail.length === 0;
  prevBtn.setAttribute('aria-label', messages[currentLang].prevCard);
}

function pushHistory(id) {
  if (!id || !LETTER_BY_ID.has(id)) return;
  if (historyTrail[historyTrail.length - 1] === id) return;
  historyTrail.push(id);
  if (historyTrail.length > HISTORY_LIMIT) historyTrail.shift();
  updatePrevButton();
}

function syncTagDeck(tag, currentId) {
  const filtered = state.deck.filter(id => LETTER_BY_ID.get(id)?.tag === tag);
  tagDeck = filtered.length ? filtered : LETTERS.filter(item => item.tag === tag).map(item => item.id);
  const idx = currentId ? tagDeck.indexOf(currentId) : 0;
  tagCursor = idx >= 0 ? idx : 0;
}

function renderCard(letter, animate) {
  if (!letter) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeLetterId = letter.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const isTagFiltered = Boolean(activeTag && activeTag === letter.tag && tagDeck.length);
    const activeList = isTagFiltered ? tagDeck : state.deck;
    const totalCount = isTagFiltered ? tagDeck.length : LETTERS.length;
    const deckPos = activeList.indexOf(letter.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;

    document.getElementById('cardIndex').textContent = padIndex(idxNum, LETTERS.length) + ' / ' + padIndex(totalCount, LETTERS.length);
    document.getElementById('cardYear').textContent = letter.year.badge;

    const tagEl = document.getElementById('cardTag');
    if (tagEl) {
      const tagLabel = t['tag_' + letter.tag] || '';
      tagEl.textContent = isTagFiltered ? tagLabel + ' ×' : tagLabel;
      tagEl.setAttribute('aria-pressed', String(isTagFiltered));
      const ariaTemplate = isTagFiltered ? t.tagClearAria : t.tagFilterAria;
      tagEl.setAttribute('aria-label', ariaTemplate.replaceAll('{tag}', tagLabel));
    }

    const quoteEl = document.getElementById('letterQuote');
    quoteEl.lang = gk === 'zh' ? 'zh-Hant' : 'en';
    quoteEl.textContent = letter.quote[gk];

    const altEl = document.getElementById('letterQuoteAlt');
    if (state.bilingual) {
      altEl.lang = altKey === 'zh' ? 'zh-Hant' : 'en';
      altEl.textContent = letter.quote[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    document.getElementById('letterFromTo').textContent = formatFromTo(letter, gk);
    document.getElementById('letterMeta').textContent = formatMeta(letter, gk);
    document.getElementById('letterContext').textContent = letter.context[gk] || '';

    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(letter.query));
    }

    const isSaved = state.bookmarks.includes(letter.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
    updatePrevButton();
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 120);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const letter = LETTER_BY_ID.get(id);
    if (!letter) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = formatFromTo(letter, gk) + ' (' + letter.year.badge + ')';
    const sub = document.createElement('span');
    sub.textContent = letter.quote[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      if (activeLetterId && activeLetterId !== id) {
        pushHistory(activeLetterId);
        forwardTrail = [];
      }
      if (activeTag && letter.tag !== activeTag) {
        activeTag = '';
        tagDeck = [];
        tagCursor = 0;
      } else if (activeTag) {
        const tIdx = tagDeck.indexOf(id);
        if (tIdx >= 0) tagCursor = tIdx;
      }
      const idx = state.deck.indexOf(id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(letter, true);
      updateHash(id);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + formatFromTo(letter, gk));
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key].replaceAll('{count}', String(LETTERS.length));
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  renderBookmarks();

  const currentLetter = LETTER_BY_ID.get(activeLetterId) || LETTER_BY_ID.get(state.deck[state.cursor]) || LETTERS[0];
  renderCard(currentLetter, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !LETTER_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function toggleTagFilter() {
  const letter = LETTER_BY_ID.get(activeLetterId);
  if (!letter) return;
  const t = messages[currentLang];
  forwardTrail = [];
  if (activeTag === letter.tag) {
    activeTag = '';
    tagDeck = [];
    tagCursor = 0;
    const idx = state.deck.indexOf(letter.id);
    if (idx >= 0) {
      state.cursor = idx;
      writeStorage();
    }
    renderCard(letter, false);
    showToast(t.tagFilterOff);
  } else {
    activeTag = letter.tag;
    syncTagDeck(activeTag, letter.id);
    renderCard(letter, false);
    const tagLabel = t['tag_' + activeTag] || activeTag;
    showToast(t.tagFilterOn
      .replaceAll('{tag}', tagLabel)
      .replaceAll('{count}', String(tagDeck.length)));
  }
}

function drawNext() {
  if (!LETTERS.length) return;
  const lastId = activeLetterId || state.deck[state.cursor];

  while (forwardTrail.length) {
    const nextForwardId = forwardTrail.pop();
    const forwardLetter = LETTER_BY_ID.get(nextForwardId);
    if (forwardLetter && (!activeTag || forwardLetter.tag === activeTag)) {
      pushHistory(lastId);
      if (activeTag) {
        const tIdx = tagDeck.indexOf(forwardLetter.id);
        if (tIdx >= 0) tagCursor = tIdx;
      } else {
        const dIdx = state.deck.indexOf(forwardLetter.id);
        if (dIdx >= 0) {
          state.cursor = dIdx;
          writeStorage();
        }
      }
      playStationerySound();
      renderCard(forwardLetter, true);
      updateHash(forwardLetter.id);
      return;
    }
  }

  pushHistory(lastId);
  let nextLetter;
  if (activeTag) {
    if (!tagDeck.length) syncTagDeck(activeTag, lastId);
    let nextTagCursor = tagCursor + 1;
    if (nextTagCursor >= tagDeck.length) {
      const pool = LETTERS.filter(item => item.tag === activeTag);
      tagDeck = shuffledIds(lastId, pool);
      nextTagCursor = 0;
      showToast(messages[currentLang].cycleDone);
    }
    tagCursor = nextTagCursor;
    nextLetter = LETTER_BY_ID.get(tagDeck[tagCursor]) || LETTERS[0];
  } else {
    let nextCursor = state.cursor + 1;
    if (nextCursor >= state.deck.length) {
      state.deck = shuffledIds(lastId);
      nextCursor = 0;
      showToast(messages[currentLang].cycleDone);
    }
    state.cursor = nextCursor;
    nextLetter = LETTER_BY_ID.get(state.deck[state.cursor]) || LETTERS[0];
    writeStorage();
  }
  playStationerySound();
  renderCard(nextLetter, true);
  updateHash(nextLetter.id);
}

function drawPrev() {
  if (!historyTrail.length) return;
  let prevLetter = null;
  while (historyTrail.length && !prevLetter) {
    const prevId = historyTrail.pop();
    const candidate = LETTER_BY_ID.get(prevId);
    if (candidate && candidate.id !== activeLetterId) prevLetter = candidate;
  }
  updatePrevButton();
  if (!prevLetter) return;

  if (activeLetterId && LETTER_BY_ID.has(activeLetterId)) {
    forwardTrail.push(activeLetterId);
    if (forwardTrail.length > HISTORY_LIMIT) forwardTrail.shift();
  }

  if (activeTag && prevLetter.tag !== activeTag) {
    activeTag = '';
    tagDeck = [];
    tagCursor = 0;
  } else if (activeTag) {
    const tIdx = tagDeck.indexOf(prevLetter.id);
    if (tIdx >= 0) tagCursor = tIdx;
  }

  if (!activeTag) {
    const idx = state.deck.indexOf(prevLetter.id);
    if (idx >= 0) {
      state.cursor = idx;
      writeStorage();
    }
  }

  playStationerySound();
  renderCard(prevLetter, true);
  updateHash(prevLetter.id);
}

function toggleBookmark() {
  if (!activeLetterId || !LETTER_BY_ID.has(activeLetterId)) return;
  const idx = state.bookmarks.indexOf(activeLetterId);
  if (idx >= 0) {
    removeBookmark(activeLetterId);
  } else {
    state.bookmarks.unshift(activeLetterId);
    writeStorage();
    renderBookmarks();
    renderCard(LETTER_BY_ID.get(activeLetterId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeLetterId === id) {
    renderCard(LETTER_BY_ID.get(activeLetterId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && LETTER_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeLetterId === id) {
        renderCard(LETTER_BY_ID.get(activeLetterId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(letter) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(letter.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/letter-shards/#' + encodeURIComponent(letter.id);
}

async function shareCurrentCard() {
  const letter = LETTER_BY_ID.get(activeLetterId);
  if (!letter) return;
  updateHash(letter.id);
  const url = buildShareURL(letter);
  const gk = glossKey(currentLang);
  const text = letter.quote[gk] + ' — ' + formatFromTo(letter, gk) + ' (' + letter.year.badge + ')';
  const clipboardText = gk === 'zh'
    ? '「' + letter.quote.zh + '」\n——' + formatFromTo(letter, 'zh') + '（' + letter.year.badge + '）\n' + url
    : '“' + letter.quote.en + '”\n— ' + formatFromTo(letter, 'en') + ' (' + letter.year.badge + ')\n' + url;

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(clipboardText);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(clipboardText)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

function readHashLetter() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && LETTER_BY_ID.has(raw)) return LETTER_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('prevBtn')?.addEventListener('click', drawPrev);
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('cardTag')?.addEventListener('click', toggleTagFilter);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('helpDialog')?.addEventListener('close', () => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    if (toast.parentElement !== document.body) document.body.append(toast);
    if (!toast.hidden && typeof toast.showPopover === 'function') {
      try { toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playStationerySound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const letter = LETTER_BY_ID.get(activeLetterId);
    if (letter) renderCard(letter, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      hideToast();
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashLetter();
    if (target && target.id !== activeLetterId) {
      if (activeLetterId) {
        pushHistory(activeLetterId);
        forwardTrail = [];
      }
      if (activeTag && target.tag !== activeTag) {
        activeTag = '';
        tagDeck = [];
        tagCursor = 0;
      }
      const idx = state.deck.indexOf(target.id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'ArrowLeft' || event.key === 'p' || event.key === 'P') {
      event.preventDefault();
      drawPrev();
    } else if (event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashLetter();
  if (hashed) {
    activeLetterId = hashed.id;
    const idx = state.deck.indexOf(hashed.id);
    if (idx >= 0) state.cursor = idx;
  } else {
    activeLetterId = state.deck[state.cursor] || LETTERS[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
