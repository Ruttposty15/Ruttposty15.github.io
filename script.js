// ==========================================================================
// Rutt Postiwala — Executive Professional Portfolio Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dark Default (Refined Charcoal & Dusty Rose) / Optional Crisp Light Mode
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.textContent = '🌙';
    } else {
      root.removeAttribute('data-theme');
      if (themeIcon) themeIcon.textContent = '☀️';
    }
  }

  const savedTheme = localStorage.getItem('rutt_theme_v10') || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('rutt_theme_v10', next);
    });
  }

  // 2. Mobile Menu Drawer
  const menuBtn = document.getElementById('menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  // 3. Scroll Spy & Reading Progress Line
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const progress = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 140;
    let active = 'about';
    sections.forEach(sec => {
      if (pos >= sec.offsetTop) active = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${active}`);
    });
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
  }, { passive: true });

  // 4. Subtle Typewriter Subtitle
  const lines = [
    "Data Analyst · Excel · SQL · Tableau · Power BI · Python · Java",
    "Transforming Data into Actionable Business Insights",
    "B.E. Computer Engineering · GTU",
    "SkillCourse Power BI Certified"
  ];
  let i = 0, j = 0, del = false;
  const typeEl = document.getElementById('typewriter-text');

  function tick() {
    if (!typeEl) return;
    const s = lines[i];
    if (!del) {
      j++;
      typeEl.textContent = s.slice(0, j);
      if (j === s.length) {
        del = true;
        setTimeout(tick, 2400);
        return;
      }
      setTimeout(tick, 38);
    } else {
      j--;
      typeEl.textContent = s.slice(0, j);
      if (j === 0) {
        del = false;
        i = (i + 1) % lines.length;
        setTimeout(tick, 280);
        return;
      }
      setTimeout(tick, 18);
    }
  }
  setTimeout(tick, 700);

  // 5. One-Click Email Copy
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
      } catch (err) {
        console.error('Copy failed:', err);
      }
    });
  }

  // 6. Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
