// ==========================================================================
// Rutt Postiwala — Bento Dashboard Portfolio Script (Dark Soft Rose Default)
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

  const savedTheme = localStorage.getItem('rutt_theme_v9') || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('rutt_theme_v9', next);
    });
  }

  // 2. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  // 3. Scroll Spy & Top Progress Line
  const navLinks = document.querySelectorAll('.nav-link');
  const targets = document.querySelectorAll('[data-section]');
  const progressEl = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 140;
    let active = 'overview';

    targets.forEach(el => {
      if (pos >= el.offsetTop) {
        active = el.dataset.section;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${active}`);
    });

    if (progressEl) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressEl.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
  }, { passive: true });

  // 4. Typewriter Subtitle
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
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
