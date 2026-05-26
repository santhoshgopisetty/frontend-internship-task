
const html       = document.documentElement;
const darkToggle = document.getElementById('dark-toggle');
const darkIcon   = document.getElementById('dark-icon');
const darkLabel  = document.getElementById('dark-label');

const saved = localStorage.getItem('scf-theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

applyTheme(saved);

darkToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('scf-theme', next);
});

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  darkIcon.textContent  = isDark ? '☀️' : '🌙';
  darkLabel.textContent = isDark ? 'Light' : 'Dark';
  darkToggle.setAttribute('aria-pressed', String(isDark));
}


const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});


if (!CSS.supports('animation-timeline', 'scroll()')) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}


const dotsContainer = document.getElementById('cta-dots');
const dotColors     = ['#fff', 'hsla(44,90%,75%,1)', 'hsla(330,80%,80%,1)'];

for (let i = 0; i < 18; i++) {
  const dot  = document.createElement('div');
  const size = Math.random() * 16 + 6;

  dot.className = 'dot';

  Object.assign(dot.style, {
    width:             size + 'px',
    height:            size + 'px',
    left:              Math.random() * 100 + '%',
    top:               Math.random() * 100 + '%',
    background:        dotColors[Math.floor(Math.random() * dotColors.length)],
    animationDuration: (Math.random() * 12 + 8) + 's',
    animationDelay:    -(Math.random() * 12) + 's',
  });

  dotsContainer.appendChild(dot);
}


const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 20
    ? 'var(--shadow-md)'
    : 'none';
}, { passive: true });


const statNumbers = document.querySelectorAll('.stat-number');
const raw         = ['15000', '42', '98'];
const formatted   = ['15K+', '42', '98%'];
let counted       = false;

const countObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;

    statNumbers.forEach((el, i) => {
      const end   = parseFloat(raw[i]);
      const dur   = 1600;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / dur, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        const current  = Math.round(ease * end);

        el.textContent = i === 0
          ? (current >= 1000 ? Math.round(current / 1000) + 'K+' : current)
          : i === 2
            ? current + '%'
            : current;

        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = formatted[i];
      }

      requestAnimationFrame(step);
    });
  }
}, { threshold: 0.5 });

if (statNumbers.length) countObs.observe(statNumbers[0].closest('.hero-stats'));
