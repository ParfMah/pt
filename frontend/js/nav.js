/**
 * AtlânticoPay — Navigation partagée
 * Fichier : js/nav.js
 *
 * FIX CRITIQUE : le navMobile est déplacé dans <body>.
 * Raison : quand le <nav> a backdrop-filter (classe .scrolled ou
 * .mobile-open), il crée un nouveau contexte de positionnement.
 * Un position:fixed à l'intérieur reste alors confiné dans les
 * ~60px de hauteur du nav — le panneau glisse mais rien n'est
 * visible car tout le contenu est hors de la zone d'affichage.
 * En déplaçant navMobile dans <body>, position:fixed fonctionne
 * normalement par rapport au viewport entier.
 */
(function () {
  const nav       = document.getElementById('mainNav');
  const burger    = document.getElementById('navBurger');
  const navMobile = document.getElementById('navMobile');
  if (!nav) return;

  /* ── 1. Déplacer navMobile directement dans <body> ────────── */
  if (navMobile) document.body.appendChild(navMobile);

  /* ── 2. Overlay derrière le panneau ──────────────────────── */
  const overlay = document.createElement('div');
  overlay.id = 'navOverlay';
  Object.assign(overlay.style, {
    position:       'fixed',
    inset:          '0',
    background:     'rgba(0,0,0,0.62)',
    backdropFilter: 'blur(3px)',
    zIndex:         '1999',
    opacity:        '0',
    pointerEvents:  'none',
    transition:     'opacity 0.35s ease',
  });
  document.body.appendChild(overlay);

  /* ── 3. Ouvrir ───────────────────────────────────────────── */
  function openMenu() {
    nav.classList.add('mobile-open');
    if (navMobile) navMobile.classList.add('open');
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'all';
    document.body.style.overflow = 'hidden';
  }

  /* ── 4. Fermer ───────────────────────────────────────────── */
  function closeMenu() {
    nav.classList.remove('mobile-open');
    if (navMobile) navMobile.classList.remove('open');
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
  }

  /* ── 5. Événements ───────────────────────────────────────── */
  burger?.addEventListener('click', () =>
    nav.classList.contains('mobile-open') ? closeMenu() : openMenu()
  );
  overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => e.key === 'Escape' && closeMenu());
  navMobile?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ── 6. Scroll → fond opaque ─────────────────────────────── */
  window.addEventListener('scroll', () =>
    nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true }
  );
})();
