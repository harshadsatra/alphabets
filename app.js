"use strict";
const $ = (id) => document.getElementById(id);
const home = $("home"),
  ink = $("ink"),
  guide = $("guide");
const pen = ink.getContext("2d"),
  paper = guide.getContext("2d");
let lang = "en",
  index = 0,
  lower = false,
  pointer = null;
const letter = () => SETS[lang][index];
const key = (i) => lang + i;
let stars = new Set();
try {
  stars = new Set(JSON.parse(localStorage.getItem("garden-stars")));
} catch {}

for (const id of ["back", "prev", "play", "sound", "clear", "next", "reward"]) {
  const name = { back: "home", reward: "star" }[id] || id;
  $(id).insertAdjacentHTML("afterbegin", icon(name));
}

function score() {
  const count = SETS[lang].filter((_, i) => stars.has(key(i))).length;
  $("score").innerHTML =
    icon("star") + count + "/" + SETS[lang].length + "<small>Reset</small>";
  $("reset").disabled = count === 0;
}

$("parentsButton").onclick = () => {
  const dialog = $("parents");
  dialog.showModal();
  dialog.querySelector("section").scrollTop = 0;
};
$("parents").onclick = (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
};

$("score").onclick = () => {
  const name = { en: "English", hi: "Hindi", gu: "Gujarati", mr: "Marathi" }[
    lang
  ];
  $("resetTitle").textContent = "Reset " + name + " stars?";
  $("progress").returnValue = "cancel";
  $("progress").showModal();
};
$("progress").onclose = () => {
  if ($("progress").returnValue !== "reset") return;
  SETS[lang].forEach((_, i) => stars.delete(key(i)));
  saveStars();
  build(lang);
  clearInk();
};
function saveStars() {
  try {
    localStorage.setItem("garden-stars", JSON.stringify([...stars]));
  } catch {}
}

function build(language) {
  lang = language;
  home.lang = lang;
  home.replaceChildren();
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.lang === lang);
    button.onclick = () => build(button.dataset.lang);
  });
  SETS[lang].forEach((symbol, i) => {
    const button = document.createElement("button");
    button.textContent = symbol;
    if (lang === "en") {
      button.innerHTML =
        "<span>" +
        symbol +
        "<small>" +
        symbol.toLowerCase() +
        "</small></span><i>" +
        icon(i) +
        "</i>";
      button.setAttribute("aria-label", symbol + " for " + words[i]);
    }
    if (stars.has(key(i)))
      button.insertAdjacentHTML("beforeend", "<b>" + icon("star") + "</b>");
    button.onclick = () => {
      lower = false;
      $("picker").hidden = true;
      $("lesson").hidden = $("back").hidden = false;
      show(i);
    };
    home.append(button);
  });
  score();
}

// Start playback directly from the tap. Ignore late failures from previous taps.
const player = new Audio();
player.volume = 1;
const synth = window.speechSynthesis;
// Check once before a tap so playback stays inside the user gesture.
let localClips = location.protocol === "file:";
if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  fetch("voice/en0.mp3", { method: "HEAD" })
    .then((response) => {
      localClips =
        response.ok &&
        response.headers.get("content-type")?.startsWith("audio/");
    })
    .catch(() => {});
}
synth?.getVoices();
let request = 0;
function stopAudio() {
  request++;
  player.pause();
  synth?.cancel();
}
let noticeTimer;
function audioNotice(message) {
  $("status").textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    $("status").textContent = "";
  }, 2800);
}
function sayLetter() {
  stopAudio();
  const current = request;
  const femaleVoice = (code) =>
    synth
      ?.getVoices()
      .find(
        (v) =>
          v.lang.toLowerCase().split(/[-_]/)[0] === code &&
          /\b(female|samantha|karen|moira|tessa|serena|lekha|swara|kalpana|dhwani|isha|veena|heera|neerja|aarohi)\b/i.test(
            v.name,
          ),
      );
  const voice = femaleVoice(lang);
  function speak(text, locale, selected) {
    const fail = () => {
      if (current === request) audioNotice("Tap Listen to try again");
    };
    if (!synth || !selected) {
      audioNotice("No supported voice found for this language.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    if (selected) utterance.voice = selected;
    utterance.volume = 1;
    utterance.rate = 0.58;
    utterance.onerror = fail;
    synth.speak(utterance);
  }
  if ((lang === "gu" || lang === "mr") && voice)
    return speak(letter(), voice.lang, voice);
  // Gujarati and Devanagari have corresponding Unicode positions.
  const symbol =
    lang === "gu"
      ? [...letter()]
          .map((c) => String.fromCharCode(c.charCodeAt(0) - 384))
          .join("")
      : letter();
  const hindi = SETS.hi.indexOf(symbol);
  const clip =
    lang === "en"
      ? key(index)
      : hindi >= 0
        ? "hi" + hindi
        : symbol === "ळ"
          ? "gu46"
          : null;
  function deviceSpeech() {
    if (current !== request) return;
    const text =
      lang === "en"
        ? names[index]
        : hindiNames[hindi] || (symbol === "ळ" ? "अळ" : symbol);
    const fallback = femaleVoice(lang === "en" ? "en" : "hi");
    speak(text, fallback?.lang, fallback);
  }
  if (!localClips || !clip) return deviceSpeech();
  player.src = "voice/" + clip + ".mp3?v=2";
  player.play().catch(deviceSpeech);
}

// A fixed drawing surface keeps the ink registered to the guide on rotation.
for (const canvas of [guide, ink]) {
  canvas.width = 720;
  canvas.height = 960;
}
let targets = [],
  requiredDots = [];
function drawGuide() {
  paper.clearRect(0, 0, 720, 960);
  const english = lang === "en";
  const data = english ? (lower ? LOW : UP)[index] : INDIC[lang][index];
  const { outline, lines } = traceGeometry(data, english, lower);
  paper.save();
  paper.lineCap = paper.lineJoin = "round";
  paper.strokeStyle = "#d2ebff";
  paper.lineWidth = english ? 88 : 62;
  paper.stroke(outline);
  paper.restore();
  targets = lines.flatMap((line) =>
    line
      .filter((_, i) => i % 4 === 0)
      .map(([x, y]) => 4 * (Math.round(y) * 720 + Math.round(x))),
  );
  requiredDots = lines
    .filter((line) => line.length < 5)
    .map(([[x, y]]) => 4 * (Math.round(y) * 720 + Math.round(x)));
  prepareDemo(lines, paper);
}
function clearInk() {
  stopDemo();
  document.querySelector(".confetti")?.remove();
  pointer = null;
  pen.clearRect(0, 0, 720, 960);
  $("reward").hidden = true;
}
function show(i) {
  const n = SETS[lang].length;
  index = (i + n) % n;
  $("case").hidden = lang !== "en";
  $("caseIcon").textContent = lower ? "ABC" : "abc";
  $("caseLabel").textContent = lower ? "Capital" : "Small";
  $("status").textContent = "";
  ink.setAttribute(
    "aria-label",
    "Trace " + (lower ? letter().toLowerCase() : letter()),
  );
  ink.lang = lang;
  clearInk();
  drawGuide();
  sayLetter();
}
pen.lineWidth = 68;
pen.lineJoin = pen.lineCap = "round";
pen.strokeStyle = "#9654ec";
function draw(event) {
  if (pointer !== event.pointerId) return;
  const box = ink.getBoundingClientRect();
  const x = ((event.clientX - box.left) * 720) / box.width;
  const y = ((event.clientY - box.top) * 960) / box.height;
  pen.lineTo(x, y);
  pen.stroke();
  pen.beginPath();
  pen.moveTo(x, y);
}
ink.onpointerdown = (event) => {
  if (pointer !== null) return;
  stopDemo();
  pointer = event.pointerId;
  ink.setPointerCapture(pointer);
  pen.beginPath();
  draw(event);
  draw(event);
};
ink.onpointermove = (event) => {
  const samples = event.getCoalescedEvents?.();
  if (samples?.length) samples.forEach(draw);
  else draw(event);
};
ink.onpointerup = draw;
ink.onlostpointercapture = (event) => {
  if (pointer !== event.pointerId) return;
  pointer = null;
  if (!targets.length || !$("reward").hidden) return;
  const pixels = pen.getImageData(0, 0, 720, 960).data;
  const hits = targets.filter((offset) => pixels[offset + 3]).length;
  if (
    hits / targets.length < 0.8 ||
    requiredDots.some((offset) => !pixels[offset + 3])
  )
    return;
  $("reward").hidden = false;
  celebrate($("stage"));
  stars.add(key(index));
  score();
  saveStars();
};
$("back").onclick = () => {
  clearInk();
  stopAudio();
  $("lesson").hidden = $("back").hidden = true;
  $("picker").hidden = false;
  build(lang);
  home.children[index].focus({ preventScroll: true });
  home.children[index].scrollIntoView({ block: "nearest" });
};
$("prev").onclick = () => show(index - 1);
$("next").onclick = () => show(index + 1);
$("case").onclick = () => {
  lower = !lower;
  show(index);
};
$("sound").onclick = sayLetter;
$("clear").onclick = clearInk;
$("play").onclick = playDemo;
build("en");

// Fit the same 3:4 writing area inside both portrait and landscape layouts.
new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  const size = Math.min(width, height * 0.75);
  for (const layer of [guide, demoLayer, ink]) {
    layer.style.width = size + "px";
    layer.style.height = (size * 4) / 3 + "px";
  }
}).observe($("stage"));
