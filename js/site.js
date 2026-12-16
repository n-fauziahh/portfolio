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
