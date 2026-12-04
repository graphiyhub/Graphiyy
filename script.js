const nav = document.querySelector('[data-nav]');
const menu = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  navMenu.classList.toggle('open', !open);
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  navMenu.classList.remove('open');
}));

const cursor = document.querySelector('.cursor-dot');
window.addEventListener('pointermove', event => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.counter);
    const start = performance.now();
    const animate = now => {
      const progress = Math.min((now - start) / 1200, 1);
      counter.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.8 });
document.querySelectorAll('[data-counter]').forEach(counter => counterObserver.observe(counter));

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const panels = [...document.querySelectorAll('[data-category-panel]')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-selected', String(item === button));
  });
  panels.forEach(panel => panel.classList.toggle('hidden', filter !== 'all' && panel.dataset.categoryPanel !== filter));
  if (filter !== 'all') panels.find(panel => panel.dataset.categoryPanel === filter)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));

document.querySelector('[data-view-all]').addEventListener('click', () => {
  panels.forEach(panel => panel.classList.remove('hidden'));
  filterButtons.forEach((button, index) => {
    button.classList.toggle('active', index === 0);
    button.setAttribute('aria-selected', String(index === 0));
  });
  document.querySelector('.portfolio').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelectorAll('.drive-frame iframe').forEach(iframe => {
  const status = iframe.parentElement.querySelector('.drive-loading');
  let loaded = false;
  iframe.addEventListener('load', () => {
    loaded = true;
    status?.remove();
  }, { once: true });
  window.setTimeout(() => {
    if (!loaded && status) status.textContent = 'Preview is taking longer than expected. Open it in Google Drive or check its sharing permissions.';
  }, 15000);
});

const iframeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const iframe = entry.target.querySelector('iframe');
    if (iframe && iframe.src === 'about:blank') {
      iframe.addEventListener('load', () => entry.target.classList.remove('loading'), { once: true });
      iframe.src = iframe.dataset.src;
    }
    iframeObserver.unobserve(entry.target);
  });
}, { rootMargin: '300px', threshold: 0.1 });
document.querySelectorAll('.preview').forEach(preview => iframeObserver.observe(preview));

document.querySelectorAll('[data-browser-fullscreen]').forEach(button => button.addEventListener('click', () => {
  const browser = button.closest('.project-browser');
  if (browser.requestFullscreen) browser.requestFullscreen();
}));

document.querySelector('[data-year]').textContent = new Date().getFullYear();
