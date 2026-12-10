const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealSections = document.querySelectorAll('[data-reveal]');
const progressBar = document.getElementById('scrollProgress');
const navLinks = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
const trackedSections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

// Mark repeatable items inside each revealed section for staggered entrance.
revealSections.forEach(section => {
  const items = section.querySelectorAll('.fact, .t-item, .cert-card, .svc-card, .proj-card, .skill-pill');
  items.forEach((item, index) => {
    item.classList.add('stagger-item');
    item.style.setProperty('--i', String(Math.min(index, 7)));
  });
});

function revealVisibleSections() {
  revealSections.forEach(section => {
    if (!section.classList.contains('visible') && section.getBoundingClientRect().top < window.innerHeight * 0.96) {
      section.classList.add('visible');
    }
  });
}

function updateScrollUI() {
  if (progressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }

  if (trackedSections.length) {
    const offset = window.scrollY + 140;
    let currentId = '';
    trackedSections.forEach(sec => {
      if (offset >= sec.offsetTop) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }
}

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01 });

  revealSections.forEach(section => {
    section.classList.add('reveal-ready');
    revealObserver.observe(section);
  });

  window.addEventListener('scroll', revealVisibleSections, { passive: true });
  revealVisibleSections();
} else {
  revealSections.forEach(section => section.classList.add('visible'));
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI, { passive: true });
updateScrollUI();

const menuButton = document.getElementById('menuBtn');
const navList = document.getElementById('navLinks');

function closeMenu() {
  if (!navList || !menuButton) return;
  navList.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}

if (menuButton && navList) {
  menuButton.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });

  navList.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navList.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('nav')) closeMenu();
  });

  window.matchMedia('(min-width: 861px)').addEventListener('change', closeMenu);
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.getAttribute('data-copy'));
    const text = target ? target.textContent : '';
    const markCopied = () => {
      button.textContent = 'Copied';
      setTimeout(() => {
        button.textContent = 'Copy';
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied, () => {});
    } else if (target) {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        document.execCommand('copy');
        markCopied();
      } catch (err) {
        // Ignore copy fallback errors in restricted environments
      }
    }
  });
});
