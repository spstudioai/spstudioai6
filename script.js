document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const topProgress = document.getElementById('topProgress');
  const heroImg = document.getElementById('heroParallaxImg');
  const principalImg = document.getElementById('principalParallaxImg');

  // Fullscreen Drawer Controls
  const menuTrigger = document.getElementById('menuTrigger');
  const closeDrawer = document.getElementById('closeDrawer');
  const navDrawer = document.getElementById('navDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  menuTrigger.addEventListener('click', () => navDrawer.classList.add('open'));
  closeDrawer.addEventListener('click', () => navDrawer.classList.remove('open'));
  drawerLinks.forEach(link => link.addEventListener('click', () => navDrawer.classList.remove('open')));

  // Bento Portfolio Filtering
  const filterPills = document.querySelectorAll('.filter-pill');
  const workCards = document.querySelectorAll('.work-card');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const target = pill.getAttribute('data-filter');
      workCards.forEach(card => {
        if (target === 'all' || card.getAttribute('data-category') === target) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // Scroll Progress & Subtle Architectural Parallax
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
      topProgress.style.width = ((y / maxScroll) * 100) + '%';
    }

    if (heroImg && y < window.innerHeight * 1.2) {
      heroImg.style.transform = `scale(1.06) translateY(${y * 0.06}px)`;
    }

    if (principalImg) {
      const rect = principalImg.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const shift = ((rect.top / window.innerHeight) - 0.5) * 24;
        principalImg.style.transform = `scale(1.05) translateY(${shift}px)`;
      }
    }
  }

  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();

  // Smooth Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
