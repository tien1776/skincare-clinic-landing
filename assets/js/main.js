(() => {
  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // Menu drawer
  const menu = document.getElementById('menu');
  const burger = document.querySelector('.nav__burger');
  const closeBtn = menu?.querySelector('.menu__close');
  const setMenu = (open) => {
    if (!menu || !burger) return;
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn?.focus();
    else burger.focus();
  };
  burger?.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  menu?.addEventListener('click', (e) => {
    if (e.target === menu || e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu && !menu.hidden) setMenu(false);
  });

  // Reviews track arrows
  const track = document.getElementById('reviewTrack');
  if (track) {
    const step = () => {
      const card = track.querySelector('.review');
      return card ? card.getBoundingClientRect().width + 14 : track.clientWidth * 0.8;
    };
    document.querySelectorAll('[data-review]').forEach((btn) => {
      btn.addEventListener('click', () => {
        track.scrollBy({ left: btn.dataset.review === 'next' ? step() : -step(), behavior: 'smooth' });
      });
    });
  }
})();
