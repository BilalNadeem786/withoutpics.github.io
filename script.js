const cards = document.querySelectorAll(".card");
const revealBtn = document.getElementById("revealBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");

const preloader = document.getElementById("preloader");
const envelope = document.getElementById("envelope");
const loveBtn = document.getElementById("loveBtn");

const btnArea = document.querySelector(".btn-area");

/* ---------- CARD CONTROL ---------- */
function showCard(id) {
  cards.forEach(c => c.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

revealBtn.onclick = () => showCard("card2");
tryAgainBtn.onclick = () => showCard("card2");
yesBtn.onclick = () => showCard("card4");

/* ---------- ENVELOPE + UNLOCK AUDIO ---------- */
loveBtn.onclick = () => {
  envelope.classList.add("open");

  setTimeout(() => {
    preloader.style.display = "none";
    showCard("card1");
  }, 900);
};

/* ---------- CONTINUOUS NO BUTTON ESCAPE + SOUND ---------- */
let lastMoveTime = 0;
let escapeCount = 0;
const whooshSound = new Audio("whoosh.mp3"); // replace with your sound
const successSound = new Audio("success.mp3"); // replace with your sound

// Make sure noBtn can move freely
noBtn.style.position = "absolute";
noBtn.style.zIndex = "1000"; // on top so it moves over other buttons

noBtn.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastMoveTime < 80) return;
  lastMoveTime = now;

  escapeCount++;

  // play whoosh sound
  whooshSound.currentTime = 0;
  whooshSound.play().catch(() => {});

  const areaRect = btnArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const cursorX = e.clientX;
  const cursorY = e.clientY;

  const btnCenterX = btnRect.left + btnRect.width / 2;
  const btnCenterY = btnRect.top + btnRect.height / 2;

  // Vector from cursor to button
  let dx = btnCenterX - cursorX;
  let dy = btnCenterY - cursorY;

  // Normalize
  const len = Math.hypot(dx, dy) || 1;
  dx /= len;
  dy /= len;

  // Move farther than before
  const MIN_DIST = 150;
  const MAX_DIST = 250;
  const distance = MIN_DIST + Math.random() * (MAX_DIST - MIN_DIST);

  let newX = (btnRect.left - areaRect.left) + dx * distance;
  let newY = (btnRect.top - areaRect.top) + dy * distance;

  // Keep inside container
  const padding = 12;
  const maxX = areaRect.width - btnRect.width - padding;
  const maxY = areaRect.height - btnRect.height - padding;

  newX = Math.max(padding, Math.min(newX, maxX));
  newY = Math.max(padding, Math.min(newY, maxY));

  // Apply movement
  noBtn.style.transition = "left 0.07s linear, top 0.07s linear";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;

  // FINAL GIVE UP
  if (escapeCount >= 6) {
    setTimeout(() => {
      noBtn.style.display = "none";
      successSound.play().catch(() => {});
      alert("Na Na kr rahi ho. Ap k liay asani kr deta hun!");
    }, 120);
  }
});
