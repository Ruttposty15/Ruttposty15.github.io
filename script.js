// ==========================================================================
// Rutt Postiwala Portfolio — Dark Default Editorial Engine
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dark Default (Deep Charcoal & Soft Rose) / Optional Blush Light Mode
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeLabel) themeLabel.textContent = 'Dark';
    } else {
      root.removeAttribute('data-theme');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeLabel) themeLabel.textContent = 'Light';
    }
  }

  const savedTheme = localStorage.getItem('rutt_theme_v8') || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('rutt_theme_v8', next);
    });
  }

  // 2. Smooth Anchor Scroll for Bottom Dock
  const dockLinks = document.querySelectorAll('.dock-link');
  dockLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.getElementById(href.slice(1));
        if (target) {
          const top = target.getBoundingClientRect().top + window.pageYOffset - 20;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // 3. Scroll Spy & Top Progress Line
  const sections = document.querySelectorAll('section[id], header[id]');
  const progressEl = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 180;
    let current = 'top';

    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop) {
        current = sec.id;
      }
    });

    dockLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });

    if (progressEl) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressEl.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
  }, { passive: true });

  // 4. Typewriter Line
  const lines = [
    "Excel · SQL · Tableau · Power BI · Python · Java",
    "Transforming Data into Actionable Business Insights",
    "B.E. Computer Engineering · GTU",
    "SkillCourse Power BI Certified",
    "Open to Work · On-site · Hybrid · Remote"
  ];
  let lIdx = 0;
  let cIdx = 0;
  let deleting = false;
  const typeEl = document.getElementById('typewriter-text');

  function tick() {
    if (!typeEl) return;
    const text = lines[lIdx];
    if (!deleting) {
      cIdx++;
      typeEl.textContent = text.slice(0, cIdx);
      if (cIdx === text.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 40);
    } else {
      cIdx--;
      typeEl.textContent = text.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        lIdx = (lIdx + 1) % lines.length;
        setTimeout(tick, 260);
        return;
      }
      setTimeout(tick, 20);
    }
  }
  setTimeout(tick, 650);

  // 5. One-Click Email Copy
  document.querySelectorAll('.js-copy-email').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email');
      const label = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = 'Copied email!';
        setTimeout(() => { btn.textContent = label; }, 2000);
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
