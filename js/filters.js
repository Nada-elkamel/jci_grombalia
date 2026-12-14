/**
 * ============================================================================
 * JCI GROMBALIA - MOTEUR DE FILTRAGE UNIVERSEL & PAGINATION
 * Détecte automatiquement les cartes ajoutées directement dans le HTML.
 * ============================================================================
 */

class JCICardFilter {
  constructor(config) {
    this.container = document.getElementById(config.containerId);
    if (!this.container) return;

    this.cardSelector = config.cardSelector;
    this.filters = config.filters || []; // [{ elementId, dataAttr }]
    this.searchInput = config.searchInputId ? document.getElementById(config.searchInputId) : null;
    this.resetBtn = config.resetBtnId ? document.getElementById(config.resetBtnId) : null;
    this.countEl = config.countId ? document.getElementById(config.countId) : null;
    this.emptyStateEl = config.emptyStateId ? document.getElementById(config.emptyStateId) : null;
    this.loadMoreBtn = config.loadMoreBtnId ? document.getElementById(config.loadMoreBtnId) : null;
    this.itemsPerPage = config.itemsPerPage || 6;
    this.visibleLimit = this.itemsPerPage;

    this.cards = Array.from(this.container.querySelectorAll(this.cardSelector));
    this.populateDynamicDropdowns();
    this.bindEvents();
    this.applyFilters();
  }

  // Remplit automatiquement les <select> à partir des attributs data-* présents dans le HTML
  populateDynamicDropdowns() {
    this.filters.forEach(filter => {
      const selectEl = document.getElementById(filter.elementId);
      if (!selectEl || !filter.autoPopulate) return;

      const values = new Set();
      this.cards.forEach(card => {
        const val = (card.getAttribute(filter.dataAttr) || '').trim();
        if (val) values.add(val);
      });

      const sortedValues = Array.from(values).sort((a, b) => b.localeCompare(a, 'fr', { numeric: true }));
      sortedValues.forEach(val => {
        const exists = Array.from(selectEl.options).some(opt => opt.value === val);
        if (!exists) {
          const option = document.createElement('option');
          option.value = val;
          option.textContent = val;
          selectEl.appendChild(option);
        }
      });
    });
  }

  bindEvents() {
    this.filters.forEach(filter => {
      const el = document.getElementById(filter.elementId);
      if (el) {
        el.addEventListener('change', () => {
          this.visibleLimit = this.itemsPerPage;
          this.applyFilters();
        });
      }
    });

    if (this.searchInput) {
      this.searchInput.addEventListener('input', () => {
        this.visibleLimit = this.itemsPerPage;
        this.applyFilters();
      });
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => {
        this.filters.forEach(f => {
          const el = document.getElementById(f.elementId);
          if (el) el.value = 'all';
        });
        if (this.searchInput) this.searchInput.value = '';
        this.visibleLimit = this.itemsPerPage;
        this.applyFilters();
      });
    }

    if (this.loadMoreBtn) {
      this.loadMoreBtn.addEventListener('click', () => {
        this.visibleLimit += this.itemsPerPage;
        this.applyFilters();
      });
    }

    document.addEventListener('jci:languageChanged', () => this.applyFilters());
  }

  applyFilters() {
    const query = this.searchInput ? this.searchInput.value.trim().toLowerCase() : '';
    const activeFilters = this.filters.map(f => {
      const el = document.getElementById(f.elementId);
      return {
        dataAttr: f.dataAttr,
        value: el ? el.value : 'all'
      };
    });

    const matchedCards = this.cards.filter(card => {
      // 1. Vérification des listes déroulantes combinées
      for (const f of activeFilters) {
        if (f.value !== 'all') {
          const cardVal = (card.getAttribute(f.dataAttr) || '').trim();
          if (cardVal !== f.value) return false;
        }
      }

      // 2. Recherche textuelle (FR + AR + attributs)
      if (query) {
        const textContent = card.textContent.toLowerCase();
        const extraSearch = (card.getAttribute('data-keywords') || '').toLowerCase();
        if (!textContent.includes(query) && !extraSearch.includes(query)) {
          return false;
        }
      }

      return true;
    });

    // Affichage avec limite "Charger plus"
    this.cards.forEach(card => card.classList.add('d-none'));
    matchedCards.forEach((card, index) => {
      if (index < this.visibleLimit) {
        card.classList.remove('d-none');
      }
    });

    // Mise à jour du compteur de résultats
    if (this.countEl) {
      const isAr = document.documentElement.getAttribute('lang') === 'ar';
      const total = matchedCards.length;
      if (isAr) {
        this.countEl.textContent = `${total} نتيجة معروضة`;
      } else {
        this.countEl.textContent = `${total} résultat${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''}`;
      }
    }

    // Message aucun résultat
    if (this.emptyStateEl) {
      this.emptyStateEl.classList.toggle('d-none', matchedCards.length > 0);
    }

    // Gestion du bouton Charger plus
    if (this.loadMoreBtn) {
      this.loadMoreBtn.classList.toggle('d-none', matchedCards.length <= this.visibleLimit);
    }
  }
}
