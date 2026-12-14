(() => {
  const dialog = document.querySelector('dialog');
  if (!dialog?.showModal) return;
  const photos = Array.from(document.querySelectorAll('.shots a'));
  const image = dialog.querySelector('img');
  const [previous, close, next] = dialog.querySelectorAll('button');
  let active = 0;
  function show(i) {
    active = (i + photos.length) % photos.length;
    const photo = photos[active].querySelector('img');
    image.alt = photo.alt;
    image.src = photo.src;
    dialog.setAttribute('aria-label', photo.alt);
  }
  photos.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
      dialog.showModal();
      close.focus({preventScroll:true});
    });
  });
  close.addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(active + 1);
    if (event.key === 'ArrowLeft') show(active - 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
