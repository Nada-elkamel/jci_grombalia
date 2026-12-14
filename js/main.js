/**
 * ============================================================================
 * JCI GROMBALIA - SCRIPT PRINCIPAL (BILINGUE FR/AR, NAVIGATION, COMPTEURS)
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Année dynamique dans le footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Effet ombre sur la Navbar au défilement & bouton Retour en haut
  const navbar = document.getElementById('mainNavbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('show', window.scrollY > 350);
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Animations au défilement (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // 4. Compteurs animés (Section Chiffres Clés)
  const counters = document.querySelectorAll('.counter-value');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        const prefix = el.getAttribute('data-prefix') || '';
        const duration = 1600;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.floor(easeOut * target);
          el.textContent = prefix + currentVal;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = prefix + target;
          }
        }
        requestAnimationFrame(updateCounter);
        obs.unobserve(el);
      });
    }, { threshold: 0.3 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // 5. Lightbox universelle pour toutes les images cliquables (.gallery-thumb)
  document.addEventListener('click', (e) => {
    const thumb = e.target.closest('.gallery-thumb');
    if (!thumb) return;
    const imgSrc = thumb.getAttribute('data-full') || thumb.getAttribute('src');
    const caption = thumb.getAttribute('data-caption') || thumb.getAttribute('alt') || '';
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const modalEl = document.getElementById('imageLightboxModal');

    if (lightboxImg && modalEl && typeof bootstrap !== 'undefined') {
      lightboxImg.src = imgSrc;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
  });

  // 6. Système Bilingue Dynamique Français / Arabe (RTL)
  const langToggleBtn = document.getElementById('langToggleBtn');
  const savedLang = localStorage.getItem('jci_grombalia_lang') || 'fr';
  applyLanguage(savedLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const currentLang = document.documentElement.getAttribute('lang') || 'fr';
      const nextLang = currentLang === 'fr' ? 'ar' : 'fr';
      applyLanguage(nextLang);
    });
  }
});

/**
 * Applique la langue choisie ('fr' ou 'ar') à l'ensemble de la page
 * et met à jour la direction (LTR / RTL) ainsi que les placeholders.
 */
function applyLanguage(lang) {
  const isAr = lang === 'ar';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
  localStorage.setItem('jci_grombalia_lang', lang);

  // Mise à jour du bouton de bascule
  const langToggleBtn = document.getElementById('langToggleBtn');
  if (langToggleBtn) {
    const labelSpan = langToggleBtn.querySelector('.lang-label');
    if (labelSpan) {
      labelSpan.textContent = isAr ? 'Français' : 'العربية';
    }
  }

  // Traduction de tous les éléments ayant data-fr et data-ar
  document.querySelectorAll('[data-fr][data-ar]').forEach(el => {
    const translation = el.getAttribute(isAr ? 'data-ar' : 'data-fr');
    if (translation !== null) {
      el.textContent = translation;
    }
  });

  // Traduction des placeholders des champs de recherche/formulaire
  document.querySelectorAll('[data-placeholder-fr][data-placeholder-ar]').forEach(el => {
    const ph = el.getAttribute(isAr ? 'data-placeholder-ar' : 'data-placeholder-fr');
    if (ph !== null) {
      el.setAttribute('placeholder', ph);
    }
  });

  // Déclencher un événement personnalisé pour les filtres dynamiques
  document.dispatchEvent(new CustomEvent('jci:languageChanged', { detail: { lang } }));
}
