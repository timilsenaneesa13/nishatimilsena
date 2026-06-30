/**
 * Main Application Entry Point
 * Initializes all modules on DOMContentLoaded
 */

import { initNavigation } from './navigation.js';
import { initTheme } from './theme.js';
import { initAnimations } from './animation.js';
import { initCounters } from './counters.js';
import { initGallery } from './gallery.js';
import { initSearch } from './search.js';
import { initContact } from './contact.js';
import { initBlog } from './blog.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initAnimations();
  initCounters();
  initGallery();
  initSearch();
  initContact();
  initBlog();
  initLazyLoading();
  initBackToTop();
  initReadingProgress();
  initAccordions();
  initNewsletter();
  initSmoothAnchors();
});

/**
 * Lazy load images with data-src attribute
 */
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (!lazyImages.length) return;

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        if (img.dataset.srcset) img.srcset = img.dataset.srcset;
        img.removeAttribute('data-src');
        img.removeAttribute('data-srcset');
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });

  lazyImages.forEach(img => imageObserver.observe(img));
}

/**
 * Back to top button
 */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  const toggleVisibility = () => {
    btn.classList.toggle('is-visible', window.scrollY > 400);
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Reading progress bar
 */
function initReadingProgress() {
  const bar = document.querySelector('.reading-progress');
  if (!bar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(progress, 100)}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/**
 * Accordion FAQ
 */
function initAccordions() {
  const accordions = document.querySelectorAll('.accordion');
  accordions.forEach(accordion => {
    const triggers = accordion.querySelectorAll('.accordion__trigger');
    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion__item');
        const content = item.querySelector('.accordion__content');
        const isOpen = item.classList.contains('is-open');

        accordion.querySelectorAll('.accordion__item.is-open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('is-open');
            openItem.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
            openItem.querySelector('.accordion__content').style.maxHeight = '0';
          }
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        content.style.maxHeight = isOpen ? '0' : `${content.scrollHeight}px`;
      });
    });
  });
}

/**
 * Newsletter form validation
 */
function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter__form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter__input');
      const email = input.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        input.style.outline = '2px solid #fca5a5';
        input.focus();
        return;
      }

      input.style.outline = '';
      const success = form.parentElement.querySelector('.form-success') ||
        document.createElement('p');
      success.className = 'form-success';
      success.textContent = 'Thank you for subscribing! You will receive updates soon.';
      if (!form.parentElement.querySelector('.form-success')) {
        form.after(success);
      }
      form.reset();
    });
  });
}

/**
 * Smooth anchor scrolling
 */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerOffset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--header-height')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
