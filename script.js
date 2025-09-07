const hamburger = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

hamburger?.addEventListener('click', () => {
  const active = navMenu?.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', String(Boolean(active)));
});

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navMenu?.classList.remove('active');
      hamburger?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Active link on scroll
window.addEventListener('scroll', () => {
  let current = '';
  const scrollPosition = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollPosition >= top && scrollPosition < top + height) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

// Reveal-on-scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('section, .project-card, .certification-card, .skill-category, .education-item').forEach(el => observer.observe(el));
});

// Scroll progress
window.addEventListener('scroll', () => {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const doc = document.documentElement;
  const scrolled = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
  bar.style.width = `${scrolled}%`;
});

// Loading screen (lightweight)
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Formspree AJAX (optional; keeps HTML action working if JS blocked)
(function () {
  const form = document.getElementById('contactForm');
  const thanks = document.getElementById('thankYouMessage');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) {
        form.reset();
        if (thanks) { thanks.hidden = false; }
      } else {
        // Fall back to standard submit
        form.submit();
      }
    } catch {
      form.submit();
    }
  });
})(); 