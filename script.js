// ==========================================================================
// Rutt Postiwala Portfolio — Interactive Engine & Visual Systems
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Light (Executive Default) / Dark (Slate Navy) Theme System
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const root = document.documentElement;

  const savedTheme = localStorage.getItem('rutt_theme_v4') || 'light';
  applyTheme(savedTheme);

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeIcon) themeIcon.textContent = '☀️';
    } else {
      root.removeAttribute('data-theme');
      if (themeIcon) themeIcon.textContent = '🌙';
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const target = current === 'dark' ? 'light' : 'dark';
      applyTheme(target);
      localStorage.setItem('rutt_theme_v4', target);
    });
  }

  // --------------------------------------------------------------------------
  // 2. Smooth Navigation & Accurate Scroll-to-Section
  // --------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.nav-item, .drawer-link, #brandLink');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetEl = document.getElementById(targetId);

        if (targetEl) {
          const navHeight = 85;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          const mobileDrawer = document.getElementById('mobile-drawer');
          const mobileBtn = document.getElementById('mobile-menu-btn');
          if (mobileDrawer && mobileDrawer.classList.contains('open')) {
            mobileDrawer.classList.remove('open');
            if (mobileBtn) {
              mobileBtn.setAttribute('aria-expanded', 'false');
              const middleBar = mobileBtn.querySelector('.hamburger-bar:nth-child(2)');
              if (middleBar) middleBar.style.opacity = '1';
            }
          }

          document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
          const matchingNavItem = document.querySelector(`.nav-item[href="#${targetId}"]`);
          if (matchingNavItem) matchingNavItem.classList.add('active');
        }
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3. Scroll Spy & Progress Bar
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentId}`) {
          item.classList.add('active');
        }
      });
    }

    const progressEl = document.getElementById('scroll-progress');
    if (progressEl) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressEl.style.width = pct + '%';
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 4. Mobile Menu Drawer Toggle
  // --------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      const middleBar = mobileBtn.querySelector('.hamburger-bar:nth-child(2)');
      if (middleBar) middleBar.style.opacity = isOpen ? '0' : '1';
    });
  }

  // --------------------------------------------------------------------------
  // 5. Dynamic Typewriter Role Animation
  //    Edit this list to customize the rotating titles under your name
  // --------------------------------------------------------------------------
  const roles = [
    "Data Analyst | Transforming Data into Insights",
    "Excel · SQL · Tableau · Power BI · Python · Java",
    "B.E. Computer Engineering (GTU, 9.01 CGPA)",
    "SkillCourse Power BI Certified",
    "Open to Work · On-site · Hybrid · Remote"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const typeEl = document.getElementById('typewriter-text');

  function tickTypewriter() {
    if (!typeEl) return;
    const current = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      typeEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickTypewriter, 2000);
        return;
      }
      setTimeout(tickTypewriter, 48);
    } else {
      charIdx--;
      typeEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTypewriter, 300);
        return;
      }
      setTimeout(tickTypewriter, 24);
    }
  }
  setTimeout(tickTypewriter, 800);

  // --------------------------------------------------------------------------
  // 6. One-Click Email Copy Helper
  // --------------------------------------------------------------------------
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyHint = document.getElementById('copyHint');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        if (copyHint) {
          copyHint.textContent = 'Copied!';
          copyHint.style.background = 'rgba(16, 185, 129, 0.25)';
          copyHint.style.color = '#34d399';
          setTimeout(() => {
            copyHint.textContent = 'Copy';
            copyHint.style.background = 'var(--bg-pill)';
            copyHint.style.color = 'var(--accent-cyan)';
          }, 2200);
        }
      } catch (err) {
        console.error('Failed to copy email:', err);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 7. Project Filtering Buttons (ready if you add .filter-btn elements)
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('#projects-grid .project-card').forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'flex' : 'none';
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. Scroll Reveal Animations (IntersectionObserver)
  // --------------------------------------------------------------------------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
