// Slide controller. Runs via double-click (file://): no modules, no fetch.
// Touch: swipe or tap right/left = next/back. Phones in portrait: slides stack and scroll (reading mode).
// Keys: → Space PgDn = next · ← PgUp = back · Home/End · N notes · S presenter view · D details (presenter view) · F fullscreen · T pause timer · P reset timer · Z time per slide · B or . black screen · + / - notes size (presenter view) · O overview · ? keys (presenter view)
//       Shift+E / Shift+G / Shift+D / Shift+K = theme eu / gruene / did / eurosky (src/<theme>.style.css)
//       digits + Enter = jump to slide (1 5 Enter -> slide 15), Esc cancels, Backspace deletes a digit
// On-screen labels stay German: they are part of the talk.
(() => {
  'use strict';
  const W = 1920, H = 1080;
  const TARGET_MIN = Number(document.body.dataset.duration) || 0; // from "duration" in deck.toml, 0 = no target
  const presenter = new URLSearchParams(location.search).has('presenter');
  // Reading mode (phones in portrait): slides stack and scroll, see style.css. Same media query there.
  const READING = matchMedia('screen and (orientation: portrait) and (max-width: 900px)');
  const reading = () => !presenter && READING.matches;
  const deck = document.querySelector('.deck');
  const slides = [...deck.children];
  const last = slides.length - 1;

  // Steps: statement: struck text (~~…~~), then the text after the heading; procon columns;
  // otherwise top-level list items
  for (const s of slides) {
    if (!s.hasAttribute('data-steps')) continue;
    const cols = s.querySelectorAll('.col');
    (s.classList.contains('layout-statement') ? s.querySelectorAll('.content del, .content > h2 ~ p')
      : cols.length ? cols : s.querySelectorAll('.content > ul > li, .content > ol > li'))
      .forEach(e => e.classList.add('step'));
  }
  // Diagrams (layout: diagram): keep the Mermaid source before the presenter view clones the deck,
  // render after the font has loaded (text is measured) and again on every theme switch.
  document.querySelectorAll('pre.mermaid').forEach(d => { d.dataset.src = d.textContent; });
  function renderDiagrams() {
    const nodes = [...document.querySelectorAll('pre.mermaid')];
    if (!nodes.length || !window.mermaid) return;
    const css = getComputedStyle(document.documentElement), v = n => css.getPropertyValue(n).trim();
    mermaid.initialize({ startOnLoad: false, theme: 'base', flowchart: { wrappingWidth: 400, subGraphTitleMargin: { top: 8, bottom: 16 } }, themeVariables: {
      fontFamily: getComputedStyle(document.body).fontFamily, fontSize: '22px', background: v('--bg'),
      primaryColor: v('--panel'), primaryTextColor: v('--ink'), primaryBorderColor: v('--accent'), textColor: v('--ink'),
      lineColor: v('--muted'), clusterBkg: v('--bg'), clusterBorder: v('--rule'), edgeLabelBackground: v('--bg') } });
    nodes.forEach(d => { d.removeAttribute('data-processed'); d.textContent = d.dataset.src; });
    // Mermaid measures labels on screen: render unscaled and unzoomed, or boxes come out too small
    [deck, nextDeck].forEach(d => { if (d) { d.style.transform = 'none'; d.classList.add('measure'); } });
    return mermaid.run({ nodes }).finally(() => {
      [deck, nextDeck].forEach(d => d && d.classList.remove('measure'));
      // natural width for reading mode: wide diagrams scroll sideways instead of shrinking
      document.querySelectorAll('pre.mermaid svg').forEach(s => s.style.setProperty('--w', s.viewBox.baseVal.width + 'px'));
      fitAll();
    });
  }

  const stepsOf = i => (slides[i] ? slides[i].querySelectorAll('.step').length : 0);

  let idx = 0, step = 0, other = null, nextDeck = null;
  // Timer: ms run before (acc) plus the current run since `since` (null = paused). Kept in both windows,
  // so a reopened presenter view gets it back from the slides window. Starts on the first step forward
  // from slide 1; jumps, back and test clicks elsewhere do not start it.
  let timer = { acc: 0, since: null };
  const idle = () => timer.acc === 0 && timer.since === null;
  const elapsed = () => timer.acc + (timer.since === null ? 0 : Date.now() - timer.since);
  let slideStart = 0; // elapsed() when the current slide was entered: time per slide, paused with the timer

  function show(d, i, st) {
    [...d.children].forEach((s, k) => {
      s.classList.toggle('active', k === i);
      if (k === i) s.querySelectorAll('.step').forEach((e, j) => e.classList.toggle('shown', j < st));
    });
  }

  function fit(d) {
    const r = d.parentElement.getBoundingClientRect();
    const top = presenter ? 26 : -1; // presenter: both slides at the top, below their labels, level
    const s = Math.min(r.width / W, (r.height - Math.max(0, top)) / H);
    d.style.transform = `translate(${(r.width - W * s) / 2}px, ${top < 0 ? (r.height - H * s) / 2 : top}px) scale(${s})`;
  }
  const fitAll = () => { fit(deck); if (nextDeck) fit(nextDeck); };

  function go(i, st, { remote = false } = {}) {
    const from = idx;
    idx = Math.max(0, Math.min(last, i));
    if (idx !== from) slideStart = elapsed();
    step = Math.max(0, Math.min(stepsOf(idx), st));
    show(deck, idx, step);
    document.querySelector('.progress span').style.width = `${(idx / Math.max(1, last)) * 100}%`;
    if (presenter) updatePresenter();
    else if (location.hash !== `#${idx + 1}`) {
      history.replaceState(null, '', `#${idx + 1}`);
    }
    if (!remote && other && !other.closed) other.postMessage({ idx, step }, '*');
  }
  const next = () => {
    if (idx === 0 && idle()) toggleTimer();
    if (step < stepsOf(idx)) go(idx, step + 1); else if (idx < last) go(idx + 1, 0); };
  const prev = () => { if (step > 0) go(idx, step - 1); else if (idx > 0) go(idx - 1, stepsOf(idx - 1)); };
  function setTimer(t, remote) {
    timer = t;
    if (idle()) slideStart = 0;
    if (presenter) tick();
    if (!remote && other && !other.closed) other.postMessage({ timer }, '*');
  }
  function setSlideTime(off, remote) { // opt-out: Z hides the time per slide, mirrored to the other window
    document.body.classList.toggle('no-slide-time', off);
    if (presenter) tick();
    if (!remote && other && !other.closed) other.postMessage({ noSlideTime: off }, '*');
  }
  // Black screen (B or ., the "blank" button of most clickers): the audience sees black, the presenter view goes on
  function setBlack(on, remote) {
    document.body.classList.toggle('black', on);
    if (!remote && other && !other.closed) other.postMessage({ black: on }, '*');
  }
  // Notes size in the presenter view: + / -, kept for the next talk (localStorage)
  function notesSize(d) {
    const px = Math.max(14, Math.min(48, (Number(localStorage.getItem('pv-notes')) || 24) + d));
    if (d) localStorage.setItem('pv-notes', px);
    document.documentElement.style.setProperty('--pv-notes', px + 'px');
  }
  // Overview (O): all slides as small copies in a grid; a click jumps there, O or Esc closes. Only in this window.
  let overview = null;
  function toggleOverview() {
    if (overview) { overview.remove(); overview = null; return; }
    overview = document.body.appendChild(document.createElement('div'));
    overview.className = 'overview';
    slides.forEach((s, i) => {
      const t = overview.appendChild(document.createElement('button'));
      t.className = 'ov-tile' + (i === idx ? ' cur' : '');
      t.dataset.no = i + 1;
      const c = s.cloneNode(true);
      c.classList.add('active');
      c.querySelectorAll('.step').forEach(e => e.classList.add('shown'));
      const d = t.appendChild(document.createElement('div')); // same frame as the deck, scaled to the tile
      d.className = 'deck';
      d.append(c);
      t.addEventListener('click', () => { toggleOverview(); go(i, 0); });
    });
    overview.querySelector('.cur').scrollIntoView({ block: 'center' });
  }
  // Key overview in the presenter view (?), grouped; ? or Esc closes
  const HELP = [
    ['Blättern', [['→ Leertaste', 'weiter'], ['←', 'zurück'], ['Pos1 / Ende', 'erste / letzte Folie'], ['Nummer + Enter', 'zu Folie springen'], ['O', 'Übersicht aller Folien']]],
    ['Zeit', [['T', 'Timer anhalten / weiter'], ['P', 'Timer zurücksetzen'], ['Z', 'Zeit pro Folie ein / aus']]],
    ['Referentenansicht', [['D', 'Details unter den Notizen'], ['+ / −', 'Notizen größer / kleiner'], ['?', 'diese Übersicht']]],
    ['Publikum', [['B / .', 'Bild schwarz'], ['F', 'Vollbild'], ['⇧E / ⇧G / ⇧D / ⇧K', 'Farben EU / Grüne / DI.DAY / Eurosky']]],
  ];
  let help = null;
  function toggleHelp() {
    if (help) { help.remove(); help = null; return; }
    help = document.body.appendChild(document.createElement('div'));
    help.className = 'pv-help';
    help.innerHTML = HELP.map(([g, rows]) => `<section><h3>${g}</h3>${rows.map(([k, a]) => `<p><kbd>${k}</kbd> ${a}</p>`).join('')}</section>`).join('');
    help.addEventListener('click', toggleHelp);
  }
  const resetTimer = () => setTimer({ acc: 0, since: null });
  const toggleTimer = () => setTimer(timer.since === null ? { acc: timer.acc, since: Date.now() } : { acc: elapsed(), since: null });

  // ---- Presenter view (same file with ?presenter, synced via postMessage) ----
  function updatePresenter() {
    const [ni, ns] = step < stepsOf(idx) ? [idx, step + 1] : [idx + 1, 0];
    document.querySelector('.pv-next').classList.toggle('end', ni > last);
    if (ni <= last) show(nextDeck, ni, ns);
    const n = slides[idx].querySelector('.notes'), d = slides[idx].querySelector('.details');
    document.querySelector('.pv-notes').innerHTML = (n ? n.innerHTML : '<p class="none">Keine Notizen</p>') +
      (d && document.body.classList.contains('show-details') ? `<div class="pv-details">${d.innerHTML}</div>` : '');
    document.querySelectorAll('.pv-chapters span').forEach(c => {
      c.classList.toggle('done', +c.dataset.to < idx);
      c.classList.toggle('cur', +c.dataset.from <= idx && idx <= +c.dataset.to);
    });
    document.querySelector('.pv-here').style.left = `${(idx + 0.5) / slides.length * 100}%`;
    slideLabel = `Folie ${idx + 1} / ${slides.length}` + (stepsOf(idx) ? ` · Schritt ${step} / ${stepsOf(idx)}` : '');
    tick();
  }
  // Chapter bar: one segment per chapter (from each section slide), as wide as its slides; name from the section footer
  function chapterBar() {
    const starts = slides.map((s, i) => (s.classList.contains('layout-section') ? i : -1)).filter(i => i > 0);
    return [0, ...starts].map((from, k, a) => {
      const to = k + 1 < a.length ? a[k + 1] - 1 : last;
      const f = slides[Math.min(from + 1, last)].querySelector('footer span'); // section slides have no footer text
      const name = k === 0 && !slides[0].classList.contains('layout-section') ? 'Einstieg' : (f ? f.textContent.replace(/^\d+ · /, '') : '');
      return `<span data-from="${from}" data-to="${to}" style="flex: ${to - from + 1}" title="Folie ${from + 1} · ${name}"><b>${from + 1}</b> ${name}</span>`;
    }).join('');
  }
  let slideLabel = '';
  function tick() {
    const sec = Math.floor(elapsed() / 1000);
    const mm = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const el = document.querySelector('.pv-time');
    const paused = timer.since === null && !idle();
    el.textContent = (paused ? '⏸ ' : '') + (TARGET_MIN ? `${mm(sec)} / ${mm(TARGET_MIN * 60)}` : mm(sec));
    el.classList.toggle('paused', paused);
    const SLIDE_MAX = 120; // ponytail: rule of thumb, 2 min per slide; a deck.toml key if a talk needs another value
    const onSlide = Math.floor((elapsed() - slideStart) / 1000);
    document.querySelector('.pv-label').firstChild.textContent = slideLabel;
    const st = document.querySelector('.pv-st'); // time on this slide, orange after 2 min
    st.textContent = document.body.classList.contains('no-slide-time') ? '' : ` · ${mm(onSlide)} / ${mm(SLIDE_MAX)}`;
    st.classList.toggle('slow', onSlide > SLIDE_MAX);
    el.classList.toggle('over', TARGET_MIN > 0 && sec > TARGET_MIN * 60);
    // Forecast from the pace so far (time to reach this slide / slides passed); changes on each click, after 20 % of the slides (slide 10 of 46)
    const end = document.querySelector('.pv-end'), done = idx - 1, reached = Math.floor(slideStart / 1000);
    const eta = Math.max(sec, Math.round(reached + reached / Math.max(1, done) * (slides.length - idx)));
    end.textContent = TARGET_MIN && !idle() && idx + 1 >= Math.ceil(slides.length * 0.2) ? `Ende ca. ${mm(eta)}` : '';
    end.classList.toggle('over', !!end.textContent && eta > TARGET_MIN * 60);
    document.querySelector('.pv-now').textContent = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr';
    const plan = document.querySelector('.pv-plan'); // where the time says you should be
    plan.hidden = !TARGET_MIN || idle();
    plan.style.left = `${Math.min(1, sec / (TARGET_MIN * 60 || 1)) * 100}%`;
  }
  if (presenter) {
    document.body.classList.add('presenter');
    document.title = 'Referentenansicht – ' + document.title;
    document.body.insertAdjacentHTML('afterbegin',
      '<div class="pv"><div class="pv-bar"><span class="pv-time"></span><span class="pv-end"></span><span class="pv-now" title="Uhrzeit"></span>' +
      '<span class="pv-keys" title="Tastenübersicht">? Tasten</span>' +
      `<div class="pv-chapters">${chapterBar()}<i class="pv-plan" title="laut Zeit"></i><i class="pv-here" title="aktuelle Folie"></i></div></div>` +
      '<div class="pv-cur"><div class="pv-label"><span></span><span class="pv-st"></span></div></div><div class="pv-next" data-label="Als Nächstes"></div><div class="pv-notes"></div></div>');
    document.querySelector('.pv-cur').append(deck);
    document.querySelector('.pv-time').addEventListener('click', toggleTimer);
    document.querySelector('.pv-keys').addEventListener('click', toggleHelp);
    document.querySelectorAll('.pv-chapters span').forEach(c => c.addEventListener('click', () => go(+c.dataset.from, 0))); // jump to the chapter slide
    nextDeck = deck.cloneNode(true);
    document.querySelector('.pv-next').append(nextDeck);
    other = window.opener;
    if (other) other.postMessage({ hello: true }, '*');
    notesSize(0);
    setInterval(tick, 500);
    tick();
  }

  // Themes: CSS custom properties per <html data-theme>, mirrored to the other window.
  const THEME_KEYS = { e: 'eu', g: 'gruene', d: 'did', k: 'eurosky' };
  function setTheme(t, remote) {
    document.documentElement.dataset.theme = t;
    renderDiagrams();
    if (!remote && other && !other.closed) other.postMessage({ theme: t }, '*');
  }

  addEventListener('message', e => {
    const m = e.data || {};
    if (m.theme) setTheme(m.theme, true);
    if (m.timer) setTimer(m.timer, true);
    if ('noSlideTime' in m) setSlideTime(m.noSlideTime, true);
    if ('black' in m) setBlack(m.black, true);
    if (m.hello) {
      other = e.source;
      other.postMessage({ idx, step, timer, noSlideTime: document.body.classList.contains('no-slide-time'), black: document.body.classList.contains('black'), theme: document.documentElement.dataset.theme }, '*');
    }
    else if ('idx' in m) go(m.idx, m.step, { remote: true });
  });

  // Jump to a slide: type its number, then Enter. Typed digits show bottom right and expire after 2 s.
  const jumpEl = document.body.appendChild(document.createElement('div'));
  jumpEl.className = 'jump';
  let jump = '', jumpTimer;
  function setJump(v) {
    jump = v;
    jumpEl.textContent = v ? `→ ${v}` : '';
    jumpEl.classList.toggle('on', !!v);
    clearTimeout(jumpTimer);
    if (v) jumpTimer = setTimeout(() => setJump(''), 2000);
  }

  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (e.shiftKey && THEME_KEYS[k]) setTheme(THEME_KEYS[k]);
    else if (/^[0-9]$/.test(k)) setJump((jump + k).slice(-3));
    else if (jump && k === 'Enter') { const n = parseInt(jump, 10); setJump(''); if (n > 0) go(Math.min(n, slides.length) - 1, 0); }
    else if (jump && k === 'Backspace') setJump(jump.slice(0, -1));
    else if (jump && k === 'Escape') setJump('');
    else if (overview && k === 'Escape') toggleOverview();
    else if (help && k === 'Escape') toggleHelp();
    else if (presenter && k === '?') toggleHelp();
    else if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) next();
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) prev();
    else if (k === 'Home') go(0, 0);
    else if (k === 'End') go(last, stepsOf(last));
    else if (k === 'n') document.body.classList.toggle('show-notes');
    else if (k === 'd' && presenter) { document.body.classList.toggle('show-details'); updatePresenter(); }
    else if (k === 's' && !presenter) other = open(location.href.split(/[?#]/)[0] + '?presenter', 'presenter', 'width=1400,height=850');
    else if (k === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    else if (k === 't') toggleTimer();
    else if (k === 'p') resetTimer();
    else if (k === 'z') setSlideTime(!document.body.classList.contains('no-slide-time'));
    else if (k === 'b' || k === '.') setBlack(!document.body.classList.contains('black'));
    else if (k === 'o') toggleOverview();
    else if (presenter && (k === '+' || k === '-')) notesSize(k === '+' ? 2 : -2);
    else return;
    e.preventDefault();
  });

  // Touch: swipe left/right or tap the right/left part of the screen. Not when zoomed in.
  // Reading mode: swipe left/right jumps one slide (up/down scrolls, see style.css); taps do nothing,
  // and a swipe on something that scrolls sideways (code, table, wide diagram) scrolls it instead.
  let touch = null;
  addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  addEventListener('touchend', e => {
    const t0 = touch; touch = null;
    if (!t0 || e.touches.length || (window.visualViewport && visualViewport.scale > 1.01) || e.target.closest('a')) return;
    const t = e.changedTouches[0], dx = t.clientX - t0.clientX, dy = t.clientY - t0.clientY;
    const swipe = Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy);
    if (reading()) {
      for (let el = e.target; el && el !== document.body; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 1) return;
      const k = idx + (dx < 0 ? 1 : -1);
      if (swipe && slides[k]) slides[k].scrollIntoView({ behavior: 'smooth' });
    }
    else if (swipe) dx < 0 ? next() : prev();
    else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) t.clientX > innerWidth / 3 ? next() : prev();
  });

  // Reading mode: the slide at the middle of the screen is the current one (URL hash, slide after rotating)
  const toView = () => { if (reading()) slides[idx].scrollIntoView(); };
  // (the deck is the scroller there, see style.css)
  deck.addEventListener('scroll', () => {
    const s = reading() && document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    const k = s ? slides.indexOf(s.closest('.slide')) : -1;
    if (k >= 0 && k !== idx) go(k, stepsOf(k));
  }, { passive: true });
  READING.addEventListener('change', () => { fitAll(); toView(); });

  addEventListener('hashchange', () => { go(parseInt(location.hash.slice(1), 10) - 1 || 0, 0); toView(); });
  // Keep the screen on during the talk, e.g. a long discussion on one slide (Screen Wake Lock API; skipped where
  // unsupported). The browser drops the lock when the window is hidden, so ask again when it is visible.
  const wake = () => { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').catch(() => {}); };
  wake();
  document.addEventListener('visibilitychange', wake);
  addEventListener('resize', fitAll);
  fitAll();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1, 0, { remote: true }); // presenter: wait for the slides window's position
  toView();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { fitAll(); return renderDiagrams(); }).then(toView);
})();
