/**
 * Mobile tab bar — glass shell + equal-slot sliding glider.
 * Desktop: Crafted DockIsland (assets/dock-island/dock-island.js).
 */
(function () {
  const ITEMS = [
    {
      id: 'hero',
      label: 'Home',
      href: '#hero',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    },
    {
      id: 'about',
      label: 'About',
      href: '#about',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    },
    {
      id: 'expertise',
      label: 'Skills',
      href: '#expertise',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    },
    {
      id: 'projects',
      label: 'Work',
      href: '#projects',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    },
    {
      id: 'resume',
      label: 'Resume',
      href: '#resume',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '#contact',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    },
  ];

  const SECTION_IDS = new Set(ITEMS.map((item) => item.id));
  const REDUCE_MOTION =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const USER_NAV_LOCK_MS = 1400;

  function sectionFromScroll() {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return 'hero';
    const scrollPos =
      (window.pageYOffset || document.documentElement.scrollTop || 0) + 140;
    let current = 'hero';
    sections.forEach((section) => {
      if (!SECTION_IDS.has(section.id)) return;
      if (
        scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight
      ) {
        current = section.id;
      }
    });
    return current;
  }

  function indexForId(id) {
    const idx = ITEMS.findIndex((item) => item.id === id);
    return idx >= 0 ? idx : 0;
  }

  function init() {
    if (document.querySelector('.dock-mobile-root')) return;

    const root = document.createElement('div');
    root.className = 'dock-mobile-root';
    root.setAttribute('aria-label', 'Mobile navigation');

    const pill = document.createElement('nav');
    pill.className = 'dock-mobile-pill tabbar';
    pill.setAttribute('aria-label', 'Primary');

    const track = document.createElement('div');
    track.className = 'dock-pill-track';

    const glider = document.createElement('span');
    glider.className = 'dock-pill-glider';
    glider.setAttribute('aria-hidden', 'true');
    track.appendChild(glider);

    let userNavLockUntil = 0;

    const links = ITEMS.map((item, index) => {
      const a = document.createElement('a');
      a.href = item.href;
      a.className = 'dock-pill-item';
      a.dataset.id = item.id;
      a.dataset.index = String(index);
      a.setAttribute('aria-label', item.label);
      a.innerHTML =
        `<span class="dock-pill-item__icon">${item.icon}</span>` +
        `<span class="dock-pill-item__label">${item.label}</span>`;
      a.addEventListener('click', (e) => {
        const el = document.querySelector(item.href);
        if (!el) return;
        e.preventDefault();
        userNavLockUntil = performance.now() + USER_NAV_LOCK_MS;
        setActive(index, { animate: true });
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', item.href);
      });
      track.appendChild(a);
      return a;
    });

    pill.appendChild(track);
    root.appendChild(pill);
    document.body.appendChild(root);

    let activeIndex = 0;
    let gliderReady = false;
    let resizeTimer = 0;

    function layoutSlots() {
      const first = links[0];
      if (!first) return null;
      const w = first.offsetWidth;
      const h = first.offsetHeight;
      const x0 = first.offsetLeft;
      const y0 = first.offsetTop;
      return { w, h, x0, y0 };
    }

    function moveGlider(index, instant) {
      const slot = links[index];
      if (!slot) return;

      const metrics = layoutSlots();
      if (metrics) {
        glider.style.width = `${metrics.w}px`;
        glider.style.height = `${metrics.h}px`;
      }

      const x = slot.offsetLeft;
      const y = slot.offsetTop;
      const target = `translate3d(${x}px, ${y}px, 0)`;
      const snap = instant || REDUCE_MOTION;

      if (snap) {
        glider.classList.add('dock-pill-glider--instant');
        glider.style.transform = target;
        void glider.offsetWidth;
        glider.classList.remove('dock-pill-glider--instant');
        return;
      }

      if (!gliderReady) {
        glider.classList.add('dock-pill-glider--instant');
        glider.style.transform = target;
        requestAnimationFrame(() => {
          glider.classList.remove('dock-pill-glider--instant');
          gliderReady = true;
        });
        return;
      }

      glider.style.transform = target;
    }

    function setActive(index, options) {
      const animate = !options || options.animate !== false;
      activeIndex = index;
      links.forEach((link, i) => {
        const on = i === index;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      moveGlider(index, !animate);
    }

    let scrollRaf = 0;
    function syncFromScroll() {
      if (performance.now() < userNavLockUntil) return;
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const id = sectionFromScroll();
        const next = indexForId(id);
        if (next === activeIndex) return;
        setActive(next, { animate: true });
      });
    }

    function relayout(instant) {
      moveGlider(activeIndex, instant);
    }

    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => relayout(true), 100);
      },
      { passive: true },
    );

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        if (!gliderReady) return;
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => relayout(true), 100);
      });
      ro.observe(track);
    }

    setActive(indexForId(sectionFromScroll()), { animate: false });
    requestAnimationFrame(() => {
      gliderReady = true;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();