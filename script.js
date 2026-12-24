// ==========================================================================
// Rutt Postiwala Portfolio — Sidebar & Bento Interactive Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Light (Crisp Pearl & Teal) / Dark (Charcoal Seafoam) Theme Toggle
  const root = document.documentElement;
  const themeBtns = document.querySelectorAll('.js-theme-toggle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeBtns.forEach(btn => {
        const icon = btn.querySelector('.js-theme-icon');
        const label = btn.querySelector('.js-theme-label');
        if (icon) icon.textContent = '☀️';
        if (label) label.textContent = 'Light';
      });
    } else {
      root.removeAttribute('data-theme');
      themeBtns.forEach(btn => {
        const icon = btn.querySelector('.js-theme-icon');
        const label = btn.querySelector('.js-theme-label');
        if (icon) icon.textContent = '🌙';
        if (label) label.textContent = 'Dark';
      });
    }
  }

  const savedTheme = localStorage.getItem('rutt_theme_v6') || 'light';
  applyTheme(savedTheme);

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('rutt_theme_v6', next);
    });
  });

  // 2. Smooth Scroll & Active Sidebar Link
  const sideLinks = document.querySelectorAll('.side-link');
  sideLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.getElementById(href.slice(1));
        if (target) {
          const offset = window.innerWidth <= 980 ? 74 : 24;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // 3. Scroll Spy & Top Progress Bar
  const sections = document.querySelectorAll('section[id]');
  const progressEl = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 140;
    let activeId = 'about';

    sections.forEach(sec => {
      if (pos >= sec.offsetTop) {
        activeId = sec.id;
      }
    });

    sideLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });

    if (progressEl) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressEl.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
  }, { passive: true });

  // 4. Typewriter Subtitle
  const roles = [
    "Excel · SQL · Tableau · Power BI · Python · Java",
    "Transforming Data into Actionable Business Insights",
    "B.E. Computer Engineering · GTU",
    "SkillCourse Power BI Certified",
    "Open to Work · On-site · Hybrid · Remote"
  ];
  let rIdx = 0;
  let cIdx = 0;
  let deleting = false;
  const typeEl = document.getElementById('typewriter-text');

  function tick() {
    if (!typeEl) return;
    const text = roles[rIdx];
    if (!deleting) {
      cIdx++;
      typeEl.textContent = text.slice(0, cIdx);
      if (cIdx === text.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 42);
    } else {
      cIdx--;
      typeEl.textContent = text.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        setTimeout(tick, 260);
        return;
      }
      setTimeout(tick, 20);
    }
  }
  setTimeout(tick, 700);

  // 5. One-Click Email Copy
  document.querySelectorAll('.js-copy-email').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email');
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = original; }, 2000);
      } catch (err) {
        console.error('Copy failed:', err);
      }
    });
  });

  // 6. Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
