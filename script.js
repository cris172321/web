// Page navigation
const pages = document.querySelectorAll(".page");
const openNumberBtn = document.getElementById("open-number-btn");
const navTriggers = document.querySelectorAll("[data-target]");

function showPage(targetId) {
  pages.forEach((page) => {
    page.classList.toggle("active", page.id === targetId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

if (openNumberBtn) {
  openNumberBtn.addEventListener("click", () => showPage("page-hub"));
}

navTriggers.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    if (target) showPage(target);
  });
});

// Ambient twinkling stars & gentle fireworks on canvas
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const stars = Array.from({ length: 42 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height * 0.45,
  r: Math.random() * 2 + 0.8,
  alpha: Math.random(),
  speed: Math.random() * 0.02 + 0.008,
}));

const sparks = [];

function spawnFirework() {
  const isLeft = Math.random() < 0.5;
  const cx = isLeft ? width * (0.06 + Math.random() * 0.14) : width * (0.8 + Math.random() * 0.14);
  const cy = height * (0.12 + Math.random() * 0.72);
  const count = 22;
  const colors = ["#fff2a6", "#ffd1dc", "#ffffff", "#ffb347"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1 + Math.random() * 1.8;
    sparks.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.014 + Math.random() * 0.01,
      color,
    });
  }
}

let frame = 0;
function animate() {
  ctx.clearRect(0, 0, width, height);

  // Twinkling stars
  stars.forEach((s) => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.15) s.speed *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 232, 133, ${Math.max(0.15, Math.min(1, s.alpha))})`;
    ctx.fill();
  });

  // Periodic gentle fireworks
  if (frame % 95 === 0) {
    spawnFirework();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.015;
    p.life -= p.decay;

    if (p.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.life;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  frame++;
  requestAnimationFrame(animate);
}

animate();

// Polaroid click-to-enlarge lightbox
const lightbox = document.getElementById("photo-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const polaroids = document.querySelectorAll(".polaroid");

polaroids.forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    if (!img || !lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Background music & speaker mute toggle
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
let musicStarted = false;

function tryPlayMusic() {
  if (!bgMusic || musicStarted) return;
  bgMusic.play().then(() => {
    musicStarted = true;
    bgMusic.muted = false;
    if (musicIcon) musicIcon.innerHTML = "&#128266;";
  }).catch(() => {});
}

// Attempt autoplay on page load, and fallback to first interaction if blocked by browser
window.addEventListener("DOMContentLoaded", tryPlayMusic);
document.addEventListener("pointerdown", tryPlayMusic, { once: true });
document.addEventListener("keydown", tryPlayMusic, { once: true });

if (musicToggle && bgMusic && musicIcon) {
  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!musicStarted) {
      bgMusic.play().then(() => {
        musicStarted = true;
        bgMusic.muted = false;
        musicIcon.innerHTML = "&#128266;";
      }).catch(() => {});
      return;
    }
    bgMusic.muted = !bgMusic.muted;
    musicIcon.innerHTML = bgMusic.muted ? "&#128263;" : "&#128266;";
  });
}
