const searchForm = document.querySelector("#sample-search");
const query = document.querySelector("#query");
const matches = document.querySelector("#matches");
const hits = document.querySelector("#hits");
const audio = document.querySelector("#sample-audio");
const passages = [
  { start: 0, words: "I think I want to take the slower route." },
  { start: 5.42, words: "It’s so much quieter this way, and it gives me time to think." }
];
function searchable(text) {
  return text.toLowerCase().replaceAll("’", "'");
}
function showMatches() {
  const term = searchable(query.value.trim());
  matches.replaceChildren();
  let count = 0;
  for (const passage of passages) {
    const index = searchable(passage.words).indexOf(term);
    if (index === -1) continue;
    count++;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sample-hit";
    button.setAttribute("aria-label", "Replay passage: " + passage.words);
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="m4 2 9 6-9 6z" fill="currentColor"/></svg>';
    const label = document.createElement("span");
    if (term) {
      const mark = document.createElement("mark");
      mark.textContent = passage.words.slice(index, index + term.length);
      label.append(passage.words.slice(0, index), mark, passage.words.slice(index + term.length));
    } else {
      label.textContent = passage.words;
    }
    button.append(label);
    button.addEventListener("click", async () => {
      try {
        audio.currentTime = passage.start;
        await audio.play();
        hits.textContent = "Playing the selected passage.";
      } catch {
        hits.textContent = "Use the audio player below to listen to the sample.";
      }
    });
    matches.append(button);
  }
  if (!term) {
    hits.textContent = "Choose a passage to hear it.";
  } else if (!count) {
    hits.textContent = "No matching passage. Try “slower route”.";
  } else {
    hits.textContent = count + (count === 1 ? " matching passage." : " matching passages.");
  }
}
const video = document.querySelector(".guide-video video");
video.addEventListener("play", () => audio.pause());
audio.addEventListener("play", () => video.pause());
query.addEventListener("input", showMatches);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showMatches();
});
searchForm.hidden = false;
showMatches();
