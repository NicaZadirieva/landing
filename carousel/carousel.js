document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-track]');
    const slides = [...track.children];
    const prevBtn = carousel.querySelector('[data-prev]');
    const nextBtn = carousel.querySelector('[data-next]');
    const dotsWrap = carousel.querySelector('[data-dots]');
    const counter = carousel.querySelector('[data-counter]');

    const lightbox = document.querySelector('[data-lightbox]');
    const lbImg = lightbox.querySelector('[data-lightbox-img]');
    const lbCaption = lightbox.querySelector('[data-lightbox-caption]');
    const lbCounter = lightbox.querySelector('[data-lightbox-counter]');
    const lbPrev = lightbox.querySelector('[data-lightbox-prev]');
    const lbNext = lightbox.querySelector('[data-lightbox-next]');
    const lbClose = lightbox.querySelector('[data-lightbox-close]');

    let index = 0;
    let lbIndex = 0;

    // Точки
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Слайд ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = [...dotsWrap.children];

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, n) => d.classList.toggle('is-active', n === index));
      if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
    }

    prevBtn.addEventListener('click', () => goTo(index - 1));
    nextBtn.addEventListener('click', () => goTo(index + 1));

    // --- Лайтбокс ---
    function renderLightbox(i) {
      lbIndex = (i + slides.length) % slides.length;
      const img = slides[lbIndex];
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      lbCaption.textContent = img.alt || `Слайд ${lbIndex + 1}`;
      lbCounter.textContent = `${lbIndex + 1} / ${slides.length}`;
    }

    function openLightbox(i) {
      renderLightbox(i);
      lightbox.hidden = false;
      document.body.classList.add('tf-lightbox-open');
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove('tf-lightbox-open');
      goTo(lbIndex); // синхронизируем карусель с последним просмотренным слайдом
    }

    slides.forEach((img, i) => {
      img.addEventListener('click', () => openLightbox(i));
    });

    lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      renderLightbox(lbIndex - 1);
    });

    lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      renderLightbox(lbIndex + 1);
    });

    lbClose.addEventListener('click', closeLightbox);

    // Клик по фону/пустому месту закрывает
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('tf-lightbox__stage')) {
        closeLightbox();
      }
    });

    // Клавиатура
    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(lbIndex + 1);
    });

    goTo(0);
  });