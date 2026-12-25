const $ = id => document.getElementById(id);
let data = {
  to: "Priceah",
  from: "Roque",
  body: "Merry Christmas!\n\nOf all the lights I see this season, you are still my favorite. While the world is busy with parties, gifts and countdowns, I keep finding my thoughts going back to you.\n\nThank you for your patience, your laughter, and for staying beside me on the ordinary days too. You listen when I have too much to say, and you understand when I cannot say anything at all. You make the hard days lighter and the good days even better.\n\nI know I am not perfect. There are times when I forget, when I am stubborn, or when I fail to show how much you mean to me. Please know that my love for you does not get smaller on those days. I am still learning, and I want to keep learning with you.\n\nI don’t need a big present this year. A simple meal, a long talk, and your hand in mine are already enough. If I could make one Christmas wish, it would be for your heart to be at peace, for your dreams to come true, and for me to be there to celebrate each one.\n\nMay this season give you as much warmth as you have given me. Here’s to this Christmas, and to many more that we will spend together.\n\nI love you, today and every day after."
};

let timer;
$("date").textContent = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

let n = 0;
["w1","w2"].forEach(id => {
  $(id).innerHTML = [...$(id).textContent].map(ch => `<i style="animation-delay:${n++ * .08}s,1.8s">${ch}</i>`).join("");
});
for (let i = 0; i < 40; i++) {
  const s = document.createElement("span"), a = i / 40 * Math.PI * 2, d = 25 + Math.random() * 30;
  s.className = "spark"; s.textContent = i % 2 ? "✦" : "❄";
  s.style.setProperty("--x", Math.cos(a) * d + "vmax");
  s.style.setProperty("--y", Math.sin(a) * d + "vmax");
  $("intro").append(s);
}
function endIntro(){
  $("intro").classList.add("done");
  setTimeout(() => $("intro").hidden = true, 800);
}
$("intro").onclick = endIntro;
setTimeout(endIntro, 4500);
function show(id){ ["gift","scene","cover","letter"].forEach(s => $(s).hidden = s !== id); }

function typeLetter(){
  clearInterval(timer);
  $("to").textContent = data.to;
  $("from").textContent = data.from;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { $("body").textContent = data.body; return; }
  let i = 0;
  timer = setInterval(() => {
    $("body").textContent = data.body.slice(0, ++i);
    if (i >= data.body.length) clearInterval(timer);
  }, 20);
}

$("env").onclick = () => {
  $("env").classList.add("open");
  setTimeout(() => { show("letter"); typeLetter(); }, 800);
};
$("close").onclick = () => { clearInterval(timer); $("env").classList.remove("open"); show("cover"); };

const c = $("snow"), x = c.getContext("2d");
const flakes = Array.from({length: 90}, () => ({x: Math.random(), y: Math.random(), r: Math.random()*2.5+1}));
function draw(){
  c.width = innerWidth; c.height = innerHeight;
  const t = performance.now() / 700;
  for (let i = 0; i < 70; i++) {
    x.fillStyle = `rgba(255,230,160,${.35 + .35 * Math.sin(t + i * 1.7)})`;
    x.fillRect((i * 137.5) % c.width, (i * 89.3) % (c.height * .7), 2, 2);
  }
  x.fillStyle = "rgba(238,246,255,.75)";
  for (const f of flakes) {
    f.y = (f.y + f.r * .0006) % 1;
    x.beginPath();
    x.arc(f.x*c.width + Math.sin(f.y*12)*10, f.y*c.height, f.r, 0, 7);
    x.fill();
  }
  requestAnimationFrame(draw);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();

const colors = ["#ff5964","#f0c56a","#5fd38d","#6ec6ff"];
for (let i = 0; i < 14; i++) {
  const b = document.createElement("b");
  b.style.setProperty("--c", colors[i % 4]);
  b.style.animationDelay = (i % 4) * .35 + "s";
  document.querySelector(".lights").append(b);
}
function pop(px, py, count, spread){
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "pop"; s.textContent = ["♥","✦","❄"][i % 3];
    s.style.cssText = `left:${px}px;top:${py}px;color:${colors[i % 4]};font-size:${14 + Math.random() * 16}px`;
    s.style.setProperty("--x", (Math.random() - .5) * spread + "px");
    s.style.setProperty("--y", (Math.random() - .7) * spread + "px");
    document.body.append(s);
    setTimeout(() => s.remove(), 1800);
  }
}
addEventListener("pointerdown", e => pop(e.clientX, e.clientY, 6, 120));
$("env").addEventListener("click", () => pop(innerWidth / 2, innerHeight / 2, 45, 600));

// Jingle Bells (public domain), played with the Web Audio API
const E=330, F=349, G=392, C=262, D=294;
const tune = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2]];
let audio, loop;
function playTune(){
  let at = audio.currentTime + .1;
  for (const [freq, beats] of tune) {
    const o = audio.createOscillator(), g = audio.createGain(), len = beats * .28;
    o.type = "triangle"; o.frequency.value = freq * 2;
    g.gain.setValueAtTime(.12, at);
    g.gain.exponentialRampToValueAtTime(.001, at + len);
    o.connect(g).connect(audio.destination);
    o.start(at); o.stop(at + len);
    at += len;
  }
  loop = setTimeout(playTune, (at - audio.currentTime + .6) * 1000);
}
$("music").onclick = () => {
  const on = !audio;
  if (on) { audio = new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); playTune(); }
  else { clearTimeout(loop); audio.close(); audio = null; }
  $("music").textContent = on ? "Stop music" : "Play music";
  $("music").setAttribute("aria-pressed", on);
};
$("box").onclick = () => {
  $("box").classList.add("opened");
  pop(innerWidth / 2, innerHeight / 2, 50, 600);
  setTimeout(() => show("scene"), 900);
};
$("next").onclick = () => show("cover");