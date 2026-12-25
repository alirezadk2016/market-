/* The written detail beneath the timepiece, and the two small controls beside
   it. Everything the three-dimensional study itself does stays in
   timepiece-journey.js; this file only owns the tabs, the save mark and the
   enquiry hand-off. */
(() => {
  const section = document.getElementById('timepieceJourney');
  if (!section) return;

  /* ---------- tabs ---------- */
  const list = section.querySelector('.tp-tablist');
  const tabs = list ? [...list.querySelectorAll('[role="tab"]')] : [];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  function show(index, moveFocus) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (panels[i]) panels[i].hidden = !on;
    });
    if (moveFocus && tabs[index]) tabs[index].focus();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i, false));
    tab.addEventListener('keydown', event => {
      // A tablist answers the arrow keys; which arrow moves which way follows
      // the writing direction, so the Persian page reads the same gesture.
      const rtl = getComputedStyle(section).direction === 'rtl';
      const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl ? 'ArrowRight' : 'ArrowLeft';
      let next = null;
      if (event.key === forward) next = (i + 1) % tabs.length;
      else if (event.key === back) next = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      show(next, true);
    });
  });

  /* ---------- the save mark ---------- */
  // Kept in this browser alone, so it survives a reload and reaches nobody.
  const KEY = 'az.timepiece.saved';
  const save = document.getElementById('timepieceSave');
  if (save) {
    const read = () => { try { return localStorage.getItem(KEY) === '1'; } catch (_) { return false; } };
    const write = value => { try { localStorage.setItem(KEY, value ? '1' : '0'); } catch (_) {} };
    const paint = on => {
      save.setAttribute('aria-pressed', on ? 'true' : 'false');
      const heart = save.querySelector('.tp-heart');
      if (heart) heart.textContent = on ? '\u2665' : '\u2661';
    };
    paint(read());
    save.addEventListener('click', () => {
      const on = !read();
      write(on); paint(on);
    });
  }

  /* ---------- the enquiry hand-off ---------- */
  // The study is not a piece anyone can buy, so the action opens the enquiry
  // with the timepieces already chosen rather than pretending at a basket.
  const ask = document.getElementById('timepieceAsk');
  if (ask) {
    ask.addEventListener('click', () => {
      const select = document.getElementById('salonCollection');
      if (select && [...select.options].some(option => option.value === 'watches')) {
        select.value = 'watches';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      const target = document.getElementById('private-enquiry');
      if (!target) return;
      const motion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: motion ? 'auto' : 'smooth', block: 'start' });
      const field = document.getElementById('salonPreferences');
      if (field) setTimeout(() => field.focus({ preventScroll: true }), motion ? 0 : 620);
    });
  }

  /* ---------- the written detail follows the language ---------- */
  // Switching language rewrites the tab labels in place; the chosen tab is an
  // attribute on the buttons, so nothing here has to be restored.
  document.addEventListener('az:languagechange', () => {
    const chosen = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    if (chosen > -1) show(chosen, false);
  });
})();
