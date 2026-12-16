{
  // Drafting notes on/off (remembered in this browser). Turn them off before you present.
  const btn = document.querySelector('.notes-toggle');
  const key = 'portfolio-hide-notes';
  const apply = hide => {
    document.body.classList.toggle('hide-notes', hide);
    if (btn) btn.textContent = hide ? 'Notes off' : 'Notes on';
  };
  let hidden = false;
  try { hidden = localStorage.getItem(key) === '1'; } catch (e) {}
  if (new URLSearchParams(location.search).has('present')) hidden = true;
  apply(hidden);
  btn?.addEventListener('click', () => {
    hidden = !hidden; apply(hidden);
    try { localStorage.setItem(key, hidden ? '1' : '0'); } catch (e) {}
  });

  // Nav border + reading progress
  const nav = document.querySelector('.nav');
  const bar = document.querySelector('.progress');
  const onScroll = () => {
    nav?.classList.toggle('scrolled', scrollY > 8);
    if (bar) {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Gentle reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Click an image to zoom
  const box = document.createElement('div');
  box.className = 'lightbox'; box.hidden = true; box.innerHTML = '<img alt="">';
  document.body.appendChild(box);
  document.addEventListener('click', e => {
    const img = e.target.closest('figure.shot img, figure.duo img');
    if (!img) return;
    box.firstChild.src = img.src; box.firstChild.alt = img.alt; box.hidden = false;
  });
  box.addEventListener('click', () => (box.hidden = true));
  addEventListener('keydown', e => { if (e.key === 'Escape') box.hidden = true; });
}

// Page navigation: turns the pill list (.toc) into one sticky bar with a section menu and prev / next.
{
  const toc = document.querySelector('nav.toc');
  const links = toc ? [...toc.querySelectorAll('a[href^="#"]')] : [];
  const items = links.map(a => ({ id: a.getAttribute('href').slice(1), label: a.textContent.trim(), el: document.getElementById(a.getAttribute('href').slice(1)) })).filter(i => i.el);
  if (items.length > 2) {
    document.documentElement.classList.add('has-pnav');
    const bar = document.createElement('nav');
    bar.className = 'pnav'; bar.setAttribute('aria-label', 'On this page');
    bar.innerHTML = `<div class="wrap">
      <button class="pnav-btn" type="button" aria-expanded="false" aria-controls="pnav-list"><small>On this page</small><span></span></button>
      <div class="pnav-step"><span class="count" aria-live="polite"></span>
        <button type="button" class="prev" aria-label="Previous section">↑</button>
        <button type="button" class="next" aria-label="Next section">↓</button></div>
      <div class="pnav-panel" id="pnav-list" hidden><ol>${items.map((it, i) => `<li><a href="#${it.id}"><i aria-hidden="true"></i>${it.label}</a></li>`).join('')}</ol></div>
    </div>`;
    document.querySelector('.nav')?.after(bar);
    const btn = bar.querySelector('.pnav-btn'), label = btn.querySelector('span'), panel = bar.querySelector('.pnav-panel');
    const count = bar.querySelector('.count'), prev = bar.querySelector('.prev'), next = bar.querySelector('.next');
    const rows = [...panel.querySelectorAll('a')];
    let cur = -1;
    const open = v => { panel.hidden = !v; btn.setAttribute('aria-expanded', v); if (v) rows[Math.max(cur, 0)].focus(); };
    btn.addEventListener('click', () => open(panel.hidden));
    rows.forEach((r, k) => r.addEventListener('click', e => { e.preventDefault(); open(false); go(k); history.replaceState(null, '', '#' + items[k].id); }));
    document.addEventListener('click', e => { if (!bar.contains(e.target)) open(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
    // Images above the target can load while scrolling and push it down, so check once the scroll ends.
    const go = i => {
      const el = items[i] && items[i].el; if (!el) return;
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      let n = 0;
      const fix = () => { const off = el.getBoundingClientRect().top - 136; if (Math.abs(off) > 6 && n++ < 3 && innerHeight + scrollY < document.documentElement.scrollHeight - 4) { scrollBy({ top: off, behavior: 'auto' }); setTimeout(fix, 250); } };
      setTimeout(fix, 900);
    };
    prev.addEventListener('click', () => go(cur <= 0 ? 0 : cur - 1));
    next.addEventListener('click', () => go(cur + 1));
    const update = () => {
      const y = Math.max(150, innerHeight * 0.4);
      let i = 0;
      items.forEach((it, k) => { if (it.el.getBoundingClientRect().top <= y) i = k; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = items.length - 1;
      if (i === cur) return;
      cur = i;
      label.textContent = items[i].label;
      count.textContent = `${i + 1} of ${items.length}`;
      prev.disabled = i === 0; next.disabled = i === items.length - 1;
      rows.forEach((r, k) => { r.classList.toggle('on', k === i); r.classList.toggle('done', k < i); k === i ? r.setAttribute('aria-current', 'location') : r.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
  }
}
