// Tiny dependency-free slide engine
(() => {
  const stage = document.getElementById('stage');
  const slides = [...stage.querySelectorAll('.slide')];
  const bar = document.getElementById('bar');
  const count = document.getElementById('count');
  const overview = document.getElementById('overview');
  const ovGrid = document.getElementById('ovGrid');
  const lightbox = document.getElementById('lightbox');
  let current = 0;

  // Scale the 1920×1080 canvas to fit any screen
  const fit = () => {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${s})`;
  };
  addEventListener('resize', fit);
  fit();

  const go = (i, push = true) => {
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, n) => {
      s.classList.toggle('active', n === current);
      s.classList.toggle('before', n < current);
      s.setAttribute('aria-hidden', n !== current);
    });
    bar.style.width = `${((current + 1) / slides.length) * 100}%`;
    count.textContent = `${current + 1} / ${slides.length}`;
    document.title = `${slides[current].dataset.title} · Nabila Fauziah`;
    if (push) history.replaceState(null, '', `#${current + 1}`);
  };
  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  // Overview grid
  slides.forEach((s, n) => {
    const b = document.createElement('button');
    b.className = 'ov-item';
    b.innerHTML = `<small>${String(n + 1).padStart(2, '0')}</small>${s.dataset.title}`;
    b.onclick = () => { toggleOverview(false); go(n); };
    ovGrid.appendChild(b);
  });
  const toggleOverview = (show = overview.hidden) => {
    overview.hidden = !show;
    [...ovGrid.children].forEach((b, n) => b.classList.toggle('current', n === current));
  };

  // Lightbox for images
  stage.addEventListener('click', e => {
    const img = e.target.closest('figure img, .trio img');
    if (!img) return;
    lightbox.querySelector('img').src = img.src;
    lightbox.querySelector('img').alt = img.alt;
    lightbox.hidden = false;
  });
  lightbox.onclick = () => (lightbox.hidden = true);

  // Keyboard
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!lightbox.hidden && (e.key === 'Escape' || e.key === ' ')) { lightbox.hidden = true; return; }
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter':
        e.preventDefault(); if (overview.hidden) next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace':
        e.preventDefault(); if (overview.hidden) prev(); break;
      case 'Home': go(0); break;
      case 'End': go(slides.length - 1); break;
      case 'g': case 'G': toggleOverview(); break;
      case 'Escape': toggleOverview(false); break;
      case 'f': case 'F':
        document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {});
        break;
    }
  });

  // Buttons
  document.getElementById('next').onclick = next;
  document.getElementById('prev').onclick = prev;
  document.getElementById('gridBtn').onclick = () => toggleOverview();

  // In-deck links like href="#5"
  addEventListener('hashchange', () => {
    const n = parseInt(location.hash.slice(1), 10);
    if (n && n - 1 !== current) go(n - 1, false);
  });

  // Touch swipe
  let x0 = null;
  addEventListener('touchstart', e => (x0 = e.touches[0].clientX), { passive: true });
  addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    x0 = null;
  });

  // Start on the slide in the URL, e.g. …/#8
  go((parseInt(location.hash.slice(1), 10) || 1) - 1, false);
})();
