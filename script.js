/**
 * Karak and Go — script.js
 * Behaviour layer: smooth scroll, active nav, carousel drag, bottom nav.
 * Tailwind dependency removed; all behaviour is vanilla JS.
 */
document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────────
     1. SMOOTH SCROLL for all anchor links
  ───────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─────────────────────────────────────────────
     2. ACTIVE NAV LINK — top nav (desktop)
     Highlights the current section's nav link
  ───────────────────────────────────────────── */
  const sections = ['hero', 'menu', 'culture', 'community', 'footer']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const topNavLinks = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        topNavLinks.forEach(link => {
          const href = link.getAttribute('href').replace('#', '');
          link.classList.toggle('active', href === id);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => navObserver.observe(s));

  /* ─────────────────────────────────────────────
     3. ACTIVE BOTTOM NAV — mobile
     Updates the highlighted tab as user scrolls
  ───────────────────────────────────────────── */
  const bottomNavItems = document.querySelectorAll('.bottom-nav-item[data-section]');

  const bottomNavObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        bottomNavItems.forEach(item => {
          const sec = item.dataset.section;
          // Don't remove active from center culture pill; just toggle all
          if (!item.classList.contains('bottom-nav-center')) {
            item.classList.toggle('active', sec === id);
          }
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => bottomNavObserver.observe(s));

  /* ─────────────────────────────────────────────
     4. MENU CAROUSEL — drag-to-scroll (mouse + touch)
     The carousel already uses native CSS overflow-x scroll
     with scroll-snap. We layer mouse-drag on top.
  ───────────────────────────────────────────── */
  const carousel = document.getElementById('menuCarousel');
  if (carousel) {
    let isDown = false;
    let startX = 0;
    let scrollLeftOrigin = 0;

    carousel.addEventListener('mousedown', e => {
      isDown = true;
      carousel.style.cursor = 'grabbing';
      startX = e.pageX - carousel.offsetLeft;
      scrollLeftOrigin = carousel.scrollLeft;
      e.preventDefault();
    });

    carousel.addEventListener('mouseleave', () => {
      isDown = false;
      carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mouseup', () => {
      isDown = false;
      carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - carousel.offsetLeft;
      const walk = (x - startX) * 1.6;
      carousel.scrollLeft = scrollLeftOrigin - walk;
    });

    // Touch: native scroll-snap handles it; just prevent default on fast swipe
    carousel.addEventListener('touchmove', e => {
      // Allow default to let momentum/snap do its job
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────
     5. EATS TABS — switch visible menu panel
  ───────────────────────────────────────────── */
  const eatsTabs = document.querySelectorAll('.eats-tab');
  const eatsPanels = document.querySelectorAll('.eats-panel');

  eatsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      eatsTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      eatsPanels.forEach(panel => {
        const isTarget = panel.id === `tab-${target}`;
        panel.classList.toggle('eats-panel--hidden', !isTarget);
      });
    });
  });

  /* ─────────────────────────────────────────────
     6. HAMBURGER / MOBILE DRAWER
  ───────────────────────────────────────────── */
  const hamburger = document.querySelector('.nav-hamburger');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const drawerClose = document.querySelector('.drawer-close');

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    drawer.classList.contains('open') ? closeDrawer() : openDrawer();
  });
  drawerClose?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  // Close drawer when a link is tapped
  drawer?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
  document.querySelector('.drawer-cta')?.addEventListener('click', closeDrawer);

  /* ─────────────────────────────────────────────
     7. NAV CTA — add to order (placeholder)
  ───────────────────────────────────────────── */
  document.querySelectorAll('.menu-card-add').forEach(btn => {
    btn.addEventListener('click', function () {
      const card = this.closest('.menu-card');
      const name = card.querySelector('.menu-card-name')?.textContent || 'item';
      // Simple micro-feedback: wiggle the button
      this.textContent = '✓ Added!';
      this.style.background = 'var(--secondary-container)';
      this.style.color = 'var(--on-secondary-container)';
      setTimeout(() => {
        this.textContent = 'Add';
        this.style.background = '';
        this.style.color = '';
      }, 1800);
    });
  });

});
