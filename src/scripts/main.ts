/**
 * Global, dependency-free interactions. Every feature is guarded so a missing
 * element never throws and breaks the rest of the page.
 */

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Scroll reveal ---------------- */
function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || reduceMotion()) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
  // Safety net: anything still hidden after load + 3s (e.g. printed, odd viewports) is shown.
  window.addEventListener('load', () => setTimeout(() => els.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-visible');
  }), 3000));
}

/* ---------------- Number counters ---------------- */
function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!els.length) return;
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix ?? '';
    if (reduceMotion()) { el.textContent = `${target}${suffix}`; return; }
    const dur = 1600;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); }
  }, { threshold: 0.5 });
  els.forEach((el) => io.observe(el));
}

/* ---------------- Button water ripple ---------------- */
function initRipples() {
  document.addEventListener('pointerdown', (ev) => {
    if (reduceMotion()) return;
    const btn = (ev.target as Element | null)?.closest<HTMLElement>('.btn');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const span = document.createElement('span');
    span.className = 'ripple';
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${ev.clientX - rect.left - size / 2}px`;
    span.style.top = `${ev.clientY - rect.top - size / 2}px`;
    btn.appendChild(span);
    span.addEventListener('animationend', () => span.remove(), { once: true });
    setTimeout(() => span.remove(), 1000);
  }, { passive: true });
}

/* ---------------- Header state ---------------- */
function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------------- Desktop dropdown (click/touch + keyboard) ---------------- */
function initDropdowns() {
  const drops = document.querySelectorAll<HTMLElement>('[data-dropdown]');
  const closeAll = (except?: HTMLElement) => drops.forEach((d) => {
    if (d === except) return;
    d.removeAttribute('data-open');
    d.querySelector('[data-dropdown-trigger]')?.setAttribute('aria-expanded', 'false');
  });
  drops.forEach((d) => {
    const trigger = d.querySelector<HTMLButtonElement>('[data-dropdown-trigger]');
    trigger?.addEventListener('click', () => {
      const open = !d.hasAttribute('data-open');
      closeAll(d);
      d.toggleAttribute('data-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
    d.addEventListener('mouseenter', () => trigger?.setAttribute('aria-expanded', 'true'));
    d.addEventListener('mouseleave', () => { if (!d.hasAttribute('data-open')) trigger?.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('[data-dropdown]')) closeAll();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const open = document.querySelector<HTMLElement>('[data-dropdown][data-open], [data-dropdown]:focus-within');
      closeAll();
      if (open) {
        (document.activeElement as HTMLElement | null)?.blur();
        open.querySelector<HTMLElement>('[data-dropdown-trigger]')?.focus();
      }
    }
  });
}

/* ---------------- Mobile menu (native <dialog>) ---------------- */
function initMobileMenu() {
  const dlg = document.getElementById('mobile-menu') as HTMLDialogElement | null;
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  openBtn?.addEventListener('click', () => {
    dlg.showModal();
    openBtn.setAttribute('aria-expanded', 'true');
  });
  dlg.addEventListener('close', () => openBtn?.setAttribute('aria-expanded', 'false'));
  dlg.querySelector('[data-menu-close]')?.addEventListener('click', () => dlg.close());
  dlg.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => dlg.close()));
  // Click on the backdrop closes the menu.
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  // Close if resized to desktop while open.
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches && dlg.open) dlg.close(); });
}

/* ---------------- "Get a quote" buttons preselect the service ---------------- */
function initServicePreselect() {
  document.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-service]');
    if (!link) return;
    const service = link.dataset.service ?? '';
    const hash = new URL(link.href, location.href).hash;
    const form = (hash && document.querySelector(`${hash} form`)) || document.querySelector('form[data-quote-form]');
    const select = form?.querySelector<HTMLSelectElement>('select[name="service"]');
    if (select && [...select.options].some((o) => o.value === service)) {
      select.value = service;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    try { sessionStorage.setItem('crp-service', service); } catch { /* storage disabled */ }
  });
}

/* ---------------- Back to top ---------------- */
function initBackToTop() {
  document.querySelectorAll<HTMLAnchorElement>('[data-back-to-top]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
      document.getElementById('main')?.focus({ preventScroll: true });
    }),
  );
}

const features = [initReveal, initCounters, initRipples, initHeader, initDropdowns, initMobileMenu, initServicePreselect, initBackToTop];
for (const f of features) {
  try { f(); } catch (err) { console.error(`[crystal-river] ${f.name} failed`, err); }
}
