(() => {
  const root = document.documentElement;
  const menu = document.querySelector('#primaryNav');
  const menuToggle = document.querySelector('#menuToggle');
  const backTop = document.querySelector('#backTop');

  const marathiDigits = value => String(value).replace(/\d/g, digit => '०१२३४५६७८९'[digit]);

  const now = new Date();
  const dateEl = document.querySelector('#liveDate');
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString('mr-IN', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
  }
  document.querySelector('#year').textContent = marathiDigits(now.getFullYear());

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menu.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
    document.body.classList.remove('menu-open');
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.primary-nav a')];
  const updateNavigation = () => {
    const scrollPosition = window.scrollY + 150;
    let current = 'home';
    sections.forEach(section => {
      if (section.offsetTop <= scrollPosition) current = section.id;
    });
    navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${current}`));
    backTop.classList.toggle('visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', updateNavigation, { passive: true });
  updateNavigation();

  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const setupSlider = (rootElement, slideSelector, prevSelector, nextSelector, options = {}) => {
    if (!rootElement) return;
    const slides = [...rootElement.querySelectorAll(slideSelector)];
    if (slides.length <= 1) return;
    const prev = rootElement.querySelector(prevSelector);
    const next = rootElement.querySelector(nextSelector);
    let index = Math.max(0, slides.findIndex(slide => slide.classList.contains('active')));
    if (index === -1) index = 0;

    const show = nextIndex => {
      slides[index]?.classList.remove('active');
      if (slides[index]?.tagName === 'VIDEO') slides[index].pause();
      index = (nextIndex + slides.length) % slides.length;
      slides[index].classList.add('active');
    };

    prev?.addEventListener('click', () => show(index - 1));
    next?.addEventListener('click', () => show(index + 1));

    if (options.autoplay) {
      window.setInterval(() => show(index + 1), options.autoplay);
    }
  };

  setupSlider(document.querySelector('.hero'), '.hero-slide', '.hero-prev', '.hero-next', { autoplay: 5500 });
  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    setupSlider(gallery, '.gallery-slide', '.gallery-prev', '.gallery-next');
  });

  let fontScale = 1;
  const setFontScale = next => {
    fontScale = Math.min(1.16, Math.max(.9, next));
    root.style.setProperty('--font-scale', fontScale.toFixed(2));
  };
  document.querySelector('#fontDecrease')?.addEventListener('click', () => setFontScale(fontScale - .06));
  document.querySelector('#fontReset')?.addEventListener('click', () => setFontScale(1));
  document.querySelector('#fontIncrease')?.addEventListener('click', () => setFontScale(fontScale + .06));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .1, rootMargin: '0px 0px -30px' });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  document.querySelectorAll('.tab').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.toggle('active', tab === button);
        tab.setAttribute('aria-selected', String(tab === button));
      });
      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === button.dataset.tab);
      });
    });
  });

  const lightbox = document.querySelector('#lightbox');
  const lightboxImage = document.querySelector('#lightboxImage');
  const lightboxCaption = document.querySelector('#lightboxCaption');
  document.querySelectorAll('.gallery-item[data-image]').forEach(item => {
    item.addEventListener('click', () => {
      lightboxImage.src = item.dataset.image;
      lightboxImage.alt = item.dataset.caption || '';
      lightboxCaption.textContent = item.dataset.caption || '';
      lightbox.showModal();
    });
  });
  document.querySelector('#lightboxClose')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });

  const shareButton = document.querySelector('#shareButton');
  shareButton?.addEventListener('click', async () => {
    const status = document.querySelector('#shareStatus');
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, text: 'ग्रामपंचायत कलदेव निंबाळा डिजिटल पोर्टल', url: location.href });
      } else {
        await navigator.clipboard.writeText(location.href);
        status.textContent = 'वेबसाइट लिंक कॉपी झाली.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = 'लिंक कॉपी करता आली नाही.';
    }
  });
})();
