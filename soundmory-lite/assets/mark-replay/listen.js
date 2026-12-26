// Both examples are original 12 s audio excerpts. The mark is at 10 s.
// Native controls and a complete written guide stay available without this script.
(() => {
  const zh = document.documentElement.lang === 'zh-Hans'
  const samples = [...document.querySelectorAll('.sample audio')]
  const warning = document.querySelector('.audio-error')
  const duration = 12
  const clock = seconds => '0:' + String(Math.floor(seconds)).padStart(2, '0')
  const fail = () => { warning.hidden = false }

  for (const audio of samples) {
    const row = audio.closest('.sample')
    const name = audio.getAttribute('aria-label')
    const play = document.createElement('button')
    play.type = 'button'
    play.className = 'play'
    play.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 4.5 20 12 7 19.5Z"/></svg>' +
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 5h4v14H6ZM14 5h4v14h-4Z"/></svg>'
    const elapsed = document.createElement('span')
    elapsed.className = 'elapsed'
    elapsed.setAttribute('aria-hidden', 'true')
    const wave = document.createElement('div')
    wave.className = 'wave'
    const plot = document.createElement('img')
    plot.alt = ''
    plot.src = 'assets/mark-replay/' + row.dataset.take + '.svg'
    wave.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 24"><path d="M2 22V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v18l-8-5Z"/></svg>'
    wave.prepend(plot, plot.cloneNode())
    const seek = document.createElement('input')
    seek.type = 'range'
    seek.min = '0'
    seek.max = String(duration)
    seek.step = '0.1'
    seek.value = '0'
    seek.setAttribute('aria-label', zh ? name + '播放位置' : 'Position in ' + name.toLowerCase())
    wave.append(seek)

    const state = () => {
      const active = !audio.paused && !audio.ended
      row.classList.toggle('playing', active)
      play.setAttribute('aria-label', zh ? (active ? '暂停' : '播放') + name :
        (active ? 'Pause ' : 'Play ') + name.toLowerCase())
    }
    const update = () => {
      const t = audio.ended ? duration : Math.min(duration, audio.currentTime)
      seek.value = String(t)
      const label = clock(t) + ' / ' + clock(duration)
      elapsed.textContent = label
      seek.setAttribute('aria-valuetext', label)
      row.style.setProperty('--played', t / duration * 100 + '%')
    }

    seek.addEventListener('input', () => {
      audio.currentTime = seek.valueAsNumber
      update()
    })
    play.addEventListener('click', async () => {
      if (!audio.paused) return audio.pause()
      for (const other of samples) if (audio !== other) other.pause()
      if (audio.ended || audio.currentTime >= duration) audio.currentTime = 0
      if (audio.error) audio.load()
      try {
        await audio.play()
        warning.hidden = true
      } catch (error) {
        if (error.name !== 'AbortError') fail()
      }
    })
    for (const event of ['play','pause','ended']) audio.addEventListener(event,state)
    for (const event of ['timeupdate','loadedmetadata','ended','seeked']) audio.addEventListener(event,update)
    audio.addEventListener('error', fail)
    state()
    update()
    row.append(play, elapsed, wave)
    row.classList.add('enhanced')
    audio.controls = false
    audio.hidden = true
  }
  window.addEventListener('pagehide', () => samples.forEach(a => a.pause()))
})()
