document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));


  const lightbox = document.createElement('div');
  lightbox.className = 'image-lightbox';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Fermer l'image agrandie">&times;</button>
    <figure class="lightbox-frame">
      <img src="" alt="">
      <figcaption></figcaption>
    </figure>
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('figcaption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  let lightboxRequestId = 0;
  const getLargeImageUrl = (src) => src.replace(/width=\d+/i, 'width=1800');

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
  };

  const openLightbox = (image) => {
    const requestId = ++lightboxRequestId;
    const panel = image.closest('.photo-panel');
    const caption = panel?.querySelector('figcaption')?.textContent || image.alt;
    const previewSrc = image.currentSrc || image.src;
    const largeSrc = getLargeImageUrl(previewSrc);

    lightboxImage.src = previewSrc;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    lightboxClose.focus();

    if (largeSrc !== previewSrc) {
      const largeImage = new Image();
      largeImage.onload = () => {
        if (requestId === lightboxRequestId) lightboxImage.src = largeSrc;
      };
      largeImage.src = largeSrc;
    }
  };

  document.addEventListener('click', (event) => {
    const image = event.target.closest?.('.photo-panel img');
    if (image) openLightbox(image);
  });

  document.querySelectorAll('.photo-panel img').forEach((image) => {
    const panel = image.closest('.photo-panel');
    const caption = panel?.querySelector('figcaption')?.textContent || image.alt;
    image.setAttribute('role', 'button');
    image.setAttribute('tabindex', '0');
    image.setAttribute('aria-label', 'Agrandir : ' + caption);
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(image);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
});
