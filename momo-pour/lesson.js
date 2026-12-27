// Without this enhancement the three links open the exact same silent clips.
(() => {
  const zh = document.documentElement.lang === 'zh-Hans';
  const playFull = zh ? '播放完整示范' : 'Play full lesson';
  const silent = zh ? '游戏内示范 · 无声' : 'Silent in-game lesson';
  const video = document.querySelector('#pour');
  const poster = document.querySelector('.still');
  const play = document.querySelector('.play');
  const all = document.querySelector('#all');
  const status = document.querySelector('#now');
  const stills = document.querySelector('#stills');
  const error = document.querySelector('.error');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const full = {
    src: video.getAttribute('src'), picture: poster.getAttribute('src'),
    title: zh ? '完整示范' : 'Full lesson', alt: poster.alt, description: 'steps'
  };
  const clips = [...document.querySelectorAll('.step')].map(link => {
    const image = link.querySelector('img');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.setAttribute('aria-describedby', link.getAttribute('aria-describedby'));
    button.append(...link.childNodes);
    link.replaceWith(button);
    const clip = {
      button, src: link.getAttribute('href'), picture: image.getAttribute('src'),
      title: button.querySelector('strong').textContent, alt: image.alt,
      description: button.getAttribute('aria-describedby')
    };
    button.addEventListener('click', () => select(clip, true));
    return clip;
  });

  let current = full;
  let request = 0;
  function select(clip, userAction) {
    const token = ++request;
    const previous = current;
    current = clip;
    const frozen = stills.checked;
    const start = userAction && !frozen;
    const fullLength = clip === full;
    const focusPlayer = document.activeElement === play || document.activeElement === all;
    video.pause();
    video.muted = true;
    video.controls = start;
    video.hidden = frozen;
    poster.hidden = !frozen;
    play.hidden = frozen || start;
    all.hidden = fullLength;
    all.textContent = frozen ? (zh ? '查看成品' : 'Show finished cup') : playFull;
    all.setAttribute('aria-controls', frozen ? 'cup' : 'pour');
    const finished = zh ? '猫咪拉花成品' : 'Finished cat latte';
    status.textContent = fullLength ? (frozen ? finished : silent) : clip.title;
    error.hidden = true;

    for (const step of clips) {
      const selected = clip === step;
      if (selected) step.button.setAttribute('aria-current', 'step');
      else step.button.removeAttribute('aria-current');
      if (zh) {
        const action = frozen ? '查看' : selected ? '重播' : '播放';
        const [number, name] = step.title.split('. ');
        step.button.setAttribute('aria-label', action + '第 ' + number + ' 步，' + name);
      } else {
        const action = frozen ? 'Show' : selected ? 'Replay' : 'Play';
        step.button.setAttribute('aria-label', action + ' step ' + step.title);
      }
      step.button.setAttribute('aria-controls', frozen ? 'cup' : 'pour');
    }

    if (frozen) {
      poster.src = clip.picture;
      poster.alt = clip.alt;
      if (video.hasAttribute('src')) {
        video.removeAttribute('src');
        video.load();
      }
    } else {
      video.poster = clip.picture;
      video.setAttribute('aria-label', clip.title + (zh ? '，游戏内无声示范' : ', silent in-game lesson'));
      video.setAttribute('aria-describedby', clip.description);
      if (clip !== previous || video.getAttribute('src') !== clip.src || video.error) {
        video.src = clip.src;
      } else if (start && video.readyState >= 1) {
        video.currentTime = 0;
      }
      const number = clip.title.split('.')[0];
      const playStep = zh ? '播放第 ' + number + ' 步' : 'Play step ' + number;
      document.querySelector('#play-label').textContent = fullLength ? playFull : playStep;
      document.querySelector('.time').hidden = !fullLength;
      if (start) {
        video.play().catch(reason => {
          if (token === request && reason.name !== 'AbortError') unavailable();
        });
      }
    }
    if (focusPlayer) (frozen ? poster : video).focus({preventScroll: true});
    if (userAction) {
      const player = document.querySelector('.player');
      const bounds = player.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > innerHeight) {
        player.scrollIntoView({block: 'nearest', behavior: 'instant'});
      }
    }
  }
  function unavailable() {
    stills.checked = true;
    select(current, false);
    error.hidden = false;
  }
  video.addEventListener('error', () => {
    if (!stills.checked && video.error) unavailable();
  });
  play.addEventListener('click', () => select(current, true));
  all.addEventListener('click', () => select(full, true));
  stills.addEventListener('change', () => select(current, false));
  stills.closest('label').hidden = false;
  stills.checked = reduce.matches;
  if (reduce.addEventListener) reduce.addEventListener('change', event => {
    stills.checked = event.matches;
    select(current, false);
  });
  if (!video.canPlayType('video/mp4') || video.error) unavailable();
  else select(full, false);
})();
