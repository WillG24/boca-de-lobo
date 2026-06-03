/* =====================================================
   BOCA DE LOBO — Ristorante Italiano
   Main JavaScript
   ===================================================== */

(function () {
  'use strict';

  /* ---- LOADER ---- */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (!loader) return;
    setTimeout(() => loader.classList.add('hide'), 1800);
  });

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Sticky nav style
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  /* ---- BACK TO TOP ---- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- MOBILE NAV ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---- SCROLL ANIMATIONS ---- */
  const animatedEls = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
        setTimeout(() => {
          el.classList.add('is-visible');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  animatedEls.forEach(el => observer.observe(el));

  /* ---- MENU TABS ---- */
  const menuTabs  = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update tabs
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update panels
      menuPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `tab-${target}`) {
          panel.classList.add('active');

          // Re-trigger animations for newly shown cards
          panel.querySelectorAll('[data-animate]').forEach(el => {
            el.classList.remove('is-visible');
            setTimeout(() => {
              const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
              setTimeout(() => el.classList.add('is-visible'), delay);
            }, 20);
          });
        }
      });
    });
  });

  // Trigger animations for initial active panel
  document.querySelectorAll('.menu-panel.active [data-animate]').forEach(el => {
    const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
    setTimeout(() => el.classList.add('is-visible'), delay + 200);
  });

  /* ---- RESERVATION FORM ---- */
  const form        = document.getElementById('reservationForm');
  const formSuccess = document.getElementById('formSuccess');

  // Set minimum date to today
  const dateInput = document.getElementById('fecha');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const required = form.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = 'var(--wine2)';
          field.addEventListener('input', () => {
            field.style.borderColor = '';
          }, { once: true });
        }
      });

      if (!valid) return;

      // Simulate submission
      const submitBtn = form.querySelector('[type="submit"]');
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        formSuccess.classList.add('visible');
        // Smooth scroll to success
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 1200);
    });
  }

  /* ---- SMOOTH SCROLL FOR ALL ANCHOR LINKS ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections  = document.querySelectorAll('section[id], footer[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(link => {
          link.classList.toggle('active-nav', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ---- GALLERY LIGHTBOX (simple) ---- */
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      const lightbox = document.createElement('div');
      lightbox.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,.92);
        display: flex; align-items: center; justify-content: center;
        z-index: 9999; cursor: zoom-out; padding: 20px;
        animation: fadeIn .25s ease;
      `;

      const image = document.createElement('img');
      image.src = img.src.replace('w=600', 'w=1200').replace('w=900', 'w=1600');
      image.alt = img.alt;
      image.style.cssText = `
        max-width: 90vw; max-height: 90vh; width: auto; height: auto;
        object-fit: contain; border-radius: 8px;
        box-shadow: 0 20px 60px rgba(0,0,0,.5);
      `;

      const closeBtn = document.createElement('button');
      closeBtn.innerHTML = '&times;';
      closeBtn.style.cssText = `
        position: absolute; top: 20px; right: 28px;
        font-size: 2.5rem; color: #fff; background: none; border: none;
        cursor: pointer; line-height: 1; opacity: .7;
        transition: opacity .2s ease;
      `;
      closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
      closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '.7');

      const close = () => {
        lightbox.style.opacity = '0';
        lightbox.style.transition = 'opacity .25s ease';
        setTimeout(() => lightbox.remove(), 250);
        document.body.style.overflow = '';
      };

      lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
      closeBtn.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); }, { once: true });

      lightbox.appendChild(image);
      lightbox.appendChild(closeBtn);
      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';
    });
  });

  // Add fade-in keyframe for lightbox
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .nav-links a.active-nav { color: var(--cream) !important; }
    .nav-links a.active-nav::after { width: 100% !important; }
  `;
  document.head.appendChild(style);

  /* ---- PARALLAX HERO (subtle) ---- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
      }
    }, { passive: true });
  }

})();
