(() => {
  'use strict';

  const dialog = document.getElementById('news-lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const photo = document.getElementById('news-lightbox-image');
  const title = document.getElementById('news-lightbox-title');
  const caption = document.getElementById('news-lightbox-caption');
  const fullSize = document.getElementById('news-lightbox-fullsize');
  const close = document.getElementById('news-lightbox-close');
  const previous = document.getElementById('news-lightbox-previous');
  const next = document.getElementById('news-lightbox-next');
  let gallery = [];
  let activeIndex = 0;
  let trigger = null;

  function showPhoto(index) {
    if (index < 0 || index >= gallery.length) return;
    activeIndex = index;
    const link = gallery[activeIndex];
    photo.src = link.href;
    photo.alt = link.querySelector('img').alt;
    fullSize.href = link.href;
    caption.textContent = 'Photo ' + (activeIndex + 1) + ' of ' + gallery.length;
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === gallery.length - 1;
  }

  document.querySelectorAll('.news-photo').forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const entry = link.closest('.news-entry');
      gallery = Array.from(entry.querySelectorAll('.news-photo'));
      title.textContent = entry.querySelector('.news-entry-title').textContent;
      showPhoto(gallery.indexOf(link));
      dialog.showModal();
      document.body.classList.add('news-viewer-open');
      close.focus();
    });
  });

  previous.addEventListener('click', () => showPhoto(activeIndex - 1));
  next.addEventListener('click', () => showPhoto(activeIndex + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(activeIndex + 1);
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('news-viewer-open');
    if (trigger && trigger.isConnected) trigger.focus();
  });
})();
