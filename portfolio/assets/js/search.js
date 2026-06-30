/**
 * Search Module
 * Client-side filtering for blog and project listings
 */

export function initSearch() {
  const searchInputs = document.querySelectorAll('[data-search]');
  if (!searchInputs.length) return;

  searchInputs.forEach(input => {
    const targetSelector = input.dataset.search;
    const items = document.querySelectorAll(targetSelector);
    const noResults = document.querySelector('.no-results');

    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      let visibleCount = 0;

      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        const tags = (item.dataset.tags || '').toLowerCase();
        const match = !query || text.includes(query) || tags.includes(query);
        item.style.display = match ? '' : 'none';
        item.setAttribute('aria-hidden', String(!match));
        if (match) visibleCount++;
      });

      if (noResults) {
        noResults.classList.toggle('hidden', visibleCount > 0);
      }
    });
  });
}
