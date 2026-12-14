/**
 * ============================================================================
 * JCI GROMBALIA - LOGIQUE DE LA PAGE RÉCOMPENSES
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  new JCICardFilter({
    containerId: 'recompensesGrid',
    cardSelector: '.recompense-item',
    filters: [
      { elementId: 'filterAwardYear', dataAttr: 'data-year', autoPopulate: true },
      { elementId: 'filterAwardCategory', dataAttr: 'data-category', autoPopulate: true }
    ],
    searchInputId: 'searchAwardInput',
    resetBtnId: 'resetAwardsFilters',
    countId: 'awardsResultCount',
    emptyStateId: 'noAwardsMessage',
    loadMoreBtnId: 'loadMoreAwardsBtn',
    itemsPerPage: 6
  });
});
