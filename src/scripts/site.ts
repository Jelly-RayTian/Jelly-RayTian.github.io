const root = document.documentElement;
const lang = root.dataset.lang;

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// theme toggle: a circle grows from the button where view transitions exist
const themeBtn = document.getElementById('theme');
themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
  };
  root.classList.remove('theme-anim');
  void root.offsetWidth;
  root.classList.add('theme-anim');
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
  if (reduce || !doc.startViewTransition) return apply();
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theme-vt');
  const vt = doc.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
      { duration: 560, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => {});
  vt.finished.finally(() => root.classList.remove('theme-vt'));
});

// mobile menu
const mb = document.getElementById('menu-btn');
const nav = document.getElementById('site-nav');
mb?.addEventListener('click', () => {
  const open = mb.getAttribute('aria-expanded') !== 'true';
  mb.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('open', open);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mb?.getAttribute('aria-expanded') === 'true') {
    mb.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('open');
    mb.focus();
  }
});

// highlight the section link for the part of the page in view
document.querySelectorAll<HTMLElement>('[data-spy]').forEach((spy) => {
  const links = [...spy.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
  const update = () => {
    const y = scrollY + innerHeight * 0.3;
    let cur = targets[0]?.id;
    for (const t of targets) if (t.offsetTop <= y) cur = t.id;
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = targets[targets.length - 1]?.id;
    links.forEach((a) => a.classList.toggle('on', a.hash.slice(1) === cur));
    moveInd();
  };
  // a single indicator that slides to the current link
  const box = (spy.querySelector('ol') ?? spy.querySelector('.wrap')) as HTMLElement | null;
  const vertical = spy.classList.contains('index');
  const ind = document.createElement('span');
  ind.className = 'spy-ind';
  ind.setAttribute('aria-hidden', 'true');
  box?.append(ind);
  spy.classList.add('has-ind');
  let placed = false;
  function moveInd() {
    const a = links.find((l) => l.classList.contains('on'));
    if (!a) { ind.style.opacity = '0'; return; }
    if (!placed) ind.style.transition = 'none';
    if (vertical) { ind.style.transform = `translateY(${a.offsetTop}px)`; ind.style.height = a.offsetHeight + 'px'; }
    else { ind.style.transform = `translateX(${a.offsetLeft}px)`; ind.style.width = a.offsetWidth + 'px'; }
    ind.style.opacity = '1';
    if (!placed) { void ind.offsetWidth; ind.style.transition = ''; placed = true; }
  }
  addEventListener('resize', moveInd, { passive: true });
  addEventListener('scroll', update, { passive: true });
  update();
});

// numbers count up once when they come into view
const countUp = (el: HTMLElement) => {
  const text = el.textContent ?? '';
  const m = text.match(/^(\d[\d,]*)(.*)$/s);
  if (!m) return;
  const end = Number(m[1].replace(/,/g, ''));
  if (!Number.isFinite(end) || end < 10) return;
  const commas = m[1].includes(',');
  const fmt = (n: number) => (commas ? n.toLocaleString('en-US') : String(n)) + m[2];
  const t0 = performance.now(), dur = Math.min(1400, 700 + Math.log10(end) * 120);
  el.style.fontVariantNumeric = 'tabular-nums';
  el.textContent = fmt(0);
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
    else { el.textContent = text; el.style.fontVariantNumeric = ''; }
  };
  requestAnimationFrame(step);
};

// snappy settle for cards below the fold (pre-triggered early, never hides text at opacity 0)
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      io.unobserve(el);
      if (el.matches('.stats b, .cstats b')) { countUp(el); continue; }
      el.classList.add('in');
      setTimeout(() => { el.classList.remove('rv', 'in'); }, 400);
    }
  }, { rootMargin: '160px 0px 140px 0px' });
  const sel = '.pcard, .repo, .honours>div, .contact-grid>a, .case, .wallbox';
  document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight * 1.05) return;
    el.classList.add('rv');
    io.observe(el);
  });
  document.querySelectorAll<HTMLElement>('.stats b, .cstats b').forEach((el) => io.observe(el));
}

// top scroll progress bar
if (!reduce) {
  const bar = document.createElement('div');
  bar.className = 'scroll-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  const updateBar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
  };
  addEventListener('scroll', updateBar, { passive: true });
  addEventListener('resize', updateBar, { passive: true });
  updateBar();
}

// subtle pointer spotlight on interactive cards
if (!reduce && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('.pcard, .repo, .honours>div, .contact-grid>a').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  });
}

// PR wall tooltip
const tip = document.getElementById('tip');
document.querySelectorAll<HTMLElement>('.tile').forEach((t) => {
  const show = (e: Event) => {
    if (!tip) return;
    tip.textContent = '';
    tip.append(t.dataset.title ?? '');
    const s = document.createElement('small');
    s.textContent = t.dataset.meta ?? '';
    tip.append(s);
    tip.style.opacity = '1';
    const r = t.getBoundingClientRect();
    const me = e as MouseEvent;
    const x = me.clientX ?? r.left, y = me.clientY ?? r.top;
    tip.style.left = Math.min(x + 14, innerWidth - 310) + 'px';
    tip.style.top = y + 18 + 'px';
  };
  const hide = () => { if (tip) tip.style.opacity = '0'; };
  t.addEventListener('mouseenter', show); t.addEventListener('mousemove', show); t.addEventListener('mouseleave', hide);
  t.addEventListener('focus', show); t.addEventListener('blur', hide);
});

// Old single-page anchors (#education, #systems, ...) -> new pages.
const legacy: Record<string, string> = {
  about: '/about/', achievements: '/about/#honours', leadership: '/experience/#leadership',
  cases: '/open-source/#cases', explorer: '/open-source/#all-prs', wall: '/open-source/', community: '/experience/#volunteering',
  systems: '/systems/', creative: '/about/#creative', papers: '/#research', competitions: '/experience/#competitions',
  writing: '/#research', yc: '/about/#contact',
};
const path = location.pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
const target = legacy[location.hash.slice(1)];
if (path === '/' && target) location.replace((lang === 'zh' ? '/zh' : '') + target);

