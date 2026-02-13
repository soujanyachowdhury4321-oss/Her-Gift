const SECRET = "rasmalai";
const PIN = "0409";

/* elements */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const questionDiv = document.getElementById("question");
const rosesBlock = document.getElementById("rosesBlock");
const bouquet = document.getElementById("bouquet");

const secretBox = document.getElementById("secretBox");
const secretInput = document.getElementById("secretInput");
const unlockBtn = document.getElementById("unlockBtn");

const pinBox = document.getElementById("pinBox");
const pinInput = document.getElementById("pinInput");
const pinBtn = document.getElementById("pinBtn");

const messageDiv = document.getElementById("message");
const typeText = document.getElementById("typeText");
const noMessage = document.getElementById("noMessage");

const themeBtn = document.getElementById("themeBtn");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

/* messages */

const previewMessage = `This little page was made with care 🌸

Some things are simple,
some things are special,
and this is one of them.

Unlock the secret message below.`;

const fullMessage = `Happy Valentine’s Day.

You are the poetry in my silence,
the light in my darkest nights,
and the reason my heart beats with hope.

Every moment with you feels like
a timeless story written in the stars,
and I can’t wait to keep writing
our chapters together.

You are not just my Valentine today,
you are my forever.

I LOVE YOU SOO MUCH
Meri Sweetuu ❤️🎀
Meri Kuchupuchuuuuuuu ❤️✨
~From 
Your Babe`;

/* typewriter */

function typeWriter(text, i = 0) {
  if (i < text.length) {
    typeText.innerHTML += text[i] === "\n" ? "<br>" : text[i];
    setTimeout(() => typeWriter(text, i + 1), 35);
  }
}

/* hearts */

function createHeart() {
  const h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = "❤️";
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = 4 + Math.random() * 3 + "s";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 7000);
}

let heartInterval = null;
let musicPlaying = false;

/* YES */

yesBtn.onclick = () => {
  questionDiv.style.display = "none";

  rosesBlock.classList.add("hidden");
  bouquet.classList.add("hidden");

  secretBox.classList.remove("hidden");
  messageDiv.classList.remove("hidden");

  typeText.innerHTML = "";
  typeWriter(previewMessage);

  if (!heartInterval) heartInterval = setInterval(createHeart, 500);
};

/* NO */

noBtn.onclick = () => {
  noMessage.classList.remove("hidden");
};

/* SECRET → PIN */

unlockBtn.onclick = () => {
  if (secretInput.value.toLowerCase() === SECRET) {
    secretBox.classList.add("hidden");
    pinBox.classList.remove("hidden");
  }
};

/* PIN → FINAL */

pinBtn.onclick = () => {
  if (pinInput.value === PIN) {

    pinBox.classList.add("hidden");

    rosesBlock.classList.remove("hidden");
    bouquet.classList.remove("hidden");

    typeText.innerHTML = "";
    typeWriter(fullMessage);

    if (!musicPlaying) {
      bgMusic.play().catch(() => {});
      musicBtn.textContent = "🔇 Pause Music";
      musicPlaying = true;
    }
  }
};

/* theme */

const themes = [
  ["#ffdde1", "#ee9ca7"],
  ["#e0c3fc", "#8ec5fc"],
  ["#d4fc79", "#96e6a1"]
];

let themeIndex = 0;

themeBtn.onclick = () => {
  themeIndex = (themeIndex + 1) % themes.length;
  document.documentElement.style.setProperty("--bg1", themes[themeIndex][0]);
  document.documentElement.style.setProperty("--bg2", themes[themeIndex][1]);
};

/* music button */

musicBtn.onclick = () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🔊 Play Music";
    musicPlaying = false;
  } else {
    bgMusic.play();
    musicBtn.textContent = "🔇 Pause Music";
    musicPlaying = true;
  }
};
