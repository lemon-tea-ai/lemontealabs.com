const searchForm = document.querySelector("#sample-search");
const query = document.querySelector("#query");
const matches = document.querySelector("#matches");
const hits = document.querySelector("#hits");
const audio = document.querySelector("#sample-audio");
const video = document.querySelector(".guide-video video");
const zh = document.documentElement.lang === "zh-Hans";
const passages = [
  { start: 0, words: "I think I want to take the slower route." },
  { start: 5.42, words: "It’s so much quieter this way, and it gives me time to think." }
];

function searchable(text) {
  return text.toLowerCase().replaceAll("’", "'");
}

let matchStatus = "";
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
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("aria-hidden", "true");
    icon.setAttribute("viewBox", "0 0 16 16");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "m4 2 9 6-9 6z");
    path.setAttribute("fill", "currentColor");
    icon.append(path);
    const action = document.createElement("span");
    action.className = "sample-label";
    action.textContent = zh ? "从这里回听 " : "Replay passage ";
    const label = document.createElement("span");
    label.lang = "en";
    if (term) {
      const mark = document.createElement("mark");
      mark.textContent = passage.words.slice(index, index + term.length);
      label.append(passage.words.slice(0, index), mark, passage.words.slice(index + term.length));
    } else {
      label.textContent = passage.words;
    }
    button.append(icon, action, label);
    button.addEventListener("click", async () => {
      try {
        audio.currentTime = passage.start;
        await audio.play();
        if (!audio.paused && button.isConnected) {
          hits.textContent = zh ? "正在播放所选片段。" : "Playing the selected passage.";
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          hits.textContent = zh ? "请用下方的播放器收听示例。" : "Use the audio player below to listen to the sample.";
        }
      }
    });
    matches.append(button);
  }
  if (!term) {
    matchStatus = "";
  } else if (!count) {
    matchStatus = zh ? "没有匹配的句子。试搜 quieter。" : "No matches. Try “quieter”.";
  } else {
    matchStatus = zh ? "找到 " + count + " 个匹配的句子。" : count + (count === 1 ? " matching passage." : " matching passages.");
  }
  hits.textContent = matchStatus;
}

video.addEventListener("play", () => audio.pause());
audio.addEventListener("play", () => video.pause());
audio.addEventListener("pause", () => { hits.textContent = matchStatus; });
query.addEventListener("input", showMatches);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showMatches();
});
for (const shortcut of searchForm.querySelectorAll("[data-phrase]")) {
  shortcut.addEventListener("click", () => {
    query.value = shortcut.dataset.phrase;
    showMatches();
  });
}
searchForm.hidden = false;
showMatches();
