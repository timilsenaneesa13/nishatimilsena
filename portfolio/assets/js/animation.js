/**
 * Animation Module
 * Scroll reveal using Intersection Observer
 */

export function initAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = document.querySelectorAll('.reveal');

  if (!elements.length) return;

  if (prefersReduced) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));

  initSkillBars();
}

function initSkillBars() {
  const skills = document.querySelectorAll('.skill__fill');
  if (!skills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.dataset.width || '0';
        fill.style.width = `${width}%`;
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  skills.forEach(skill => observer.observe(skill));
}
