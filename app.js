
(function () {
  const nav = document.querySelector('nav');
  const progressBar = document.querySelector('.site-progress__bar');
  const backToTop = document.querySelector('.back-to-top');
  const reveals = document.querySelectorAll('.reveal');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    const normalized = href.split('#')[0];
    if (normalized === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
  });

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle('is-scrolled', scrollTop > 12);
    if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 500);
    if (progressBar) {
      const progress = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0;
      progressBar.style.width = progress + '%';
    }
  }

  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((item) => observer.observe(item));
  } else {
    reveals.forEach((item) => item.classList.add('is-visible'));
  }

  document.querySelectorAll('img:not([loading])').forEach((img) => {
    img.setAttribute('loading', 'lazy');
    img.setAttribute('decoding', 'async');
  });

  document.querySelectorAll('video').forEach((video) => {
    if (!video.hasAttribute('preload')) video.setAttribute('preload', 'metadata');
    if (!video.hasAttribute('playsinline')) video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
  });
})();
