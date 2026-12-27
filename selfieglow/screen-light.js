// A single set of controls serves both the inline sample and the enlarged light.
(() => {
  const lab = document.querySelector('#try-light');
  if (!lab) return;
  const panel = lab.querySelector('.lamp-body');
  const controls = lab.querySelector('.light-controls');
  const slider = controls.querySelector('input[type=range]');
  const amount = controls.querySelector('output');
  const dialog = lab.querySelector('dialog');
  const expand = lab.querySelector('[data-expand]');
  const close = dialog.querySelector('[data-close]');

  function update() {
    const color = controls.querySelector('input[type=radio]:checked').value;
    lab.dataset.tone = color;
    slider.disabled = color === 'off';
    lab.style.setProperty('--level', String(slider.valueAsNumber / 100));
    amount.value = slider.disabled ? '0%' : slider.value + '%';
    slider.setAttribute('aria-valuetext', amount.value);
  }

  update();
  controls.addEventListener('input', update);
  controls.addEventListener('change', update);
  controls.querySelector('.light-level').hidden = false;
  if (typeof dialog.showModal !== 'function') return;

  function restore() {
    if (dialog.open) return;
    panel.append(controls);
    expand.focus({ preventScroll: true });
  }

  expand.addEventListener('click', () => {
    if (dialog.open) return;
    const clip = document.querySelector('#choose-a-light video');
    if (clip && !clip.paused) clip.pause();
    dialog.append(controls);
    try {
      dialog.showModal();
    } catch {
      panel.append(controls);
      expand.hidden = true;
      lab.querySelector('.alternate').hidden = false;
      controls.querySelector('input[type=radio]:checked').focus();
    }
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', restore);
  expand.hidden = false;
  lab.querySelector('.alternate').hidden = true;
})();
