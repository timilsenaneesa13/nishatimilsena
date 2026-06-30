/**
 * Gallery Module
 * Filtering and lightbox functionality
 */

export function initGallery() {
  initFilters();
  initLightbox();
}

function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach(item => {
        const category = item.dataset.category;
        const show = filter === 'all' || category === filter;
        item.style.display = show ? '' : 'none';
        item.setAttribute('aria-hidden', String(!show));
      });
    });
  });
}

function initLightbox() {
  const items = document.querySelectorAll('.gallery-item[data-lightbox]');
  if (!items.length) return;

  let lightbox = document.querySelector('.lightbox');

  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Image preview');
    lightbox.innerHTML = `
      <button class="lightbox__close" aria-label="Close lightbox">&times;</button>
      <div class="lightbox__content"><img src="" alt=""></div>
    `;
    document.body.appendChild(lightbox);
  }

  const img = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  const open = (src, alt) => {
    img.src = src;
    img.alt = alt;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    img.src = '';
  };

  items.forEach(item => {
    item.addEventListener('click', () => {
      const image = item.querySelector('img');
      open(image.src, image.alt);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const image = item.querySelector('img');
        open(image.src, image.alt);
      }
    });

    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
  });
}
