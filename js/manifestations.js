/**
 * ============================================================================
 * JCI GROMBALIA - LOGIQUE DE LA PAGE MANIFESTATIONS
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  new JCICardFilter({
    containerId: 'manifestationsGrid',
    cardSelector: '.manifestation-item',
    filters: [
      { elementId: 'filterManifYear', dataAttr: 'data-year', autoPopulate: true },
      { elementId: 'filterManifType', dataAttr: 'data-type', autoPopulate: true }
    ],
    searchInputId: 'searchManifInput',
    resetBtnId: 'resetManifFilters',
    countId: 'manifResultCount',
    emptyStateId: 'noManifMessage',
    loadMoreBtnId: 'loadMoreManifBtn',
    itemsPerPage: 6
  });
});
