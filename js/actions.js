/**
 * ============================================================================
 * JCI GROMBALIA - LOGIQUE DE LA PAGE ACTIONS & MODALE DÉTAIL
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialisation du moteur de filtrage combiné sur les blocs HTML .action-item
  new JCICardFilter({
    containerId: 'actionsGrid',
    cardSelector: '.action-item',
    filters: [
      { elementId: 'filterCategory', dataAttr: 'data-category', autoPopulate: true },
      { elementId: 'filterYear', dataAttr: 'data-year', autoPopulate: true },
      { elementId: 'filterType', dataAttr: 'data-type', autoPopulate: true }
    ],
    searchInputId: 'searchActionInput',
    resetBtnId: 'resetActionsFilters',
    countId: 'actionsResultCount',
    emptyStateId: 'noActionsMessage',
    loadMoreBtnId: 'loadMoreActionsBtn',
    itemsPerPage: 6
  });

  // Ouverture dynamique de la modale détaillée d'une action
  const actionModalEl = document.getElementById('actionDetailModal');
  if (!actionModalEl) return;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-open-action');
    if (!btn) return;

    const card = btn.closest('.action-card');
    if (!card) return;

    const isAr = document.documentElement.getAttribute('lang') === 'ar';

    // Extraction des informations directement depuis le bloc HTML de la carte
    const titleEl = card.querySelector('.action-title');
    const dateEl = card.querySelector('.action-date-text');
    const locationEl = card.querySelector('.action-location-text');
    const partnersEl = card.querySelector('.action-partners-text');
    const fullDescEl = card.querySelector('.action-full-desc');
    const mainImgEl = card.querySelector('.card-img-wrapper img');

    const title = titleEl ? titleEl.textContent : '';
    const date = dateEl ? dateEl.textContent : '';
    const location = locationEl ? locationEl.textContent : (isAr ? 'قرمبالية' : 'Grombalia');
    const partners = partnersEl ? partnersEl.textContent : (isAr ? 'شركاء محليون' : 'Partenaires locaux');
    const fullDesc = fullDescEl ? fullDescEl.textContent : '';
    const category = card.getAttribute('data-category') || '';
    const year = card.getAttribute('data-year') || '';
    const type = card.getAttribute('data-type') || '';

    // Remplissage de la modale
    document.getElementById('modalActionTitle').textContent = title;
    document.getElementById('modalActionBadges').innerHTML = `
      <span class="badge-jci-navy">${year}</span>
      <span class="badge-jci-blue">${category}</span>
      <span class="badge-jci-gold">${type}</span>
    `;
    document.getElementById('modalActionDate').textContent = date;
    document.getElementById('modalActionLocation').textContent = location;
    document.getElementById('modalActionPartners').textContent = partners;
    document.getElementById('modalActionDescription').textContent = fullDesc;

    // Galerie photos (image principale + images additionnelles séparées par virgule dans data-gallery)
    const galleryContainer = document.getElementById('modalActionGallery');
    galleryContainer.innerHTML = '';
    const galleryAttr = card.getAttribute('data-gallery') || '';
    const images = [mainImgEl ? mainImgEl.getAttribute('src') : '']
      .concat(galleryAttr.split(',').map(s => s.trim()).filter(Boolean));

    images.forEach((src, idx) => {
      if (!src) return;
      const col = document.createElement('div');
      col.className = images.length === 1 ? 'col-12' : 'col-md-6';
      col.innerHTML = `
        <img src="${src}" alt="${title} - Photo ${idx + 1}"
             class="img-fluid rounded-3 w-100 gallery-thumb"
             style="height: 230px; object-fit: cover;"
             data-full="${src}" data-caption="${title}">
      `;
      galleryContainer.appendChild(col);
    });

    const modal = bootstrap.Modal.getOrCreateInstance(actionModalEl);
    modal.show();
  });
});
