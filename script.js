// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Top scroll progress bar
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }
});

// Mobile drawer toggle
const menuBtn = document.getElementById('menuBtn');
const drawer = document.getElementById('drawer');
menuBtn?.addEventListener('click', () => {
  drawer?.classList.toggle('open');
});
drawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => drawer.classList.remove('open'));
});

// Toolkit accordion
document.querySelectorAll('.acc-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.acc-item');
    const isActive = item?.classList.contains('active');
    document.querySelectorAll('.acc-item').forEach((el) => {
      el.classList.remove('active');
      const icon = el.querySelector('.acc-icon');
      if (icon) icon.textContent = '+';
    });
    if (!isActive && item) {
      item.classList.add('active');
      const icon = item.querySelector('.acc-icon');
      if (icon) icon.textContent = '−';
    }
  });
});

// Project stack & details toggles
document.querySelectorAll('.stack-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const drawerEl = btn.nextElementSibling;
    const isOpen = drawerEl?.classList.toggle('open');
    const span = btn.querySelector('span');
    if (span) span.textContent = isOpen ? '−' : '+';
  });
});

// Intersection reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
