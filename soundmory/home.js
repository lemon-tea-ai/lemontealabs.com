const audio = document.querySelector("#morning-audio");
const toggle = document.querySelector("#clip-toggle");
const wave = document.querySelector("#wave");
const feedback = document.querySelector("#feedback");
const copyButton = document.querySelector("#copy-passage");
const heights = [3, 3, 3, 3, 17, 22, 13, 27, 15, 15, 11, 16, 15, 3, 3, 3, 3, 8, 27, 11, 24, 13, 9, 3, 3, 20, 15, 18, 17, 8, 3, 3];

for (const height of heights) {
  const bar = document.createElement("i");
  bar.style.height = height + "px";
  wave.append(bar);
}
function reflectAudio() {
  const playing = !audio.paused && !audio.ended;
  toggle.classList.toggle("playing", playing);
  toggle.setAttribute("aria-label", (playing ? "Pause" : "Play") + " the Morning walk sample");
  const progress = audio.currentTime / audio.duration;
  Array.from(wave.children).forEach((bar, index) => {
    bar.classList.toggle("heard", index < progress * heights.length);
  });
}
for (const event of ["play", "pause", "ended", "timeupdate"]) {
  audio.addEventListener(event, reflectAudio);
}
toggle.setAttribute("role", "button");
toggle.addEventListener("click", async (event) => {
  event.preventDefault();
  if (!audio.paused) {
    audio.pause();
    return;
  }
  try {
    await audio.play();
  } catch {
    feedback.textContent = "The sample couldn’t play. ";
    const link = document.createElement("a");
    link.href = audio.getAttribute("src");
    link.textContent = "Open the audio file";
    feedback.append(link);
  }
});
toggle.addEventListener("keydown", (event) => {
  if (event.key === " ") {
    event.preventDefault();
    toggle.click();
  }
});

const passage = document.querySelector("#passage-text");
copyButton.hidden = false;
let copiedTimer;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(passage.textContent);
    copyButton.querySelector("span").textContent = "Copied";
    feedback.textContent = "Passage copied.";
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      copyButton.querySelector("span").textContent = "Copy passage";
      feedback.textContent = "";
    }, 2500);
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(passage);
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = "Passage selected. Use your device’s Copy command.";
  }
});
