const revealTargets = document.querySelectorAll(".reveal");
const thankYouBtn = document.querySelector("#thankYouBtn");
const finalNote = document.querySelector("#finalNote");
const heartLayer = document.querySelector("#heartLayer");
const confettiCanvas = document.querySelector("#confetti");
const confettiContext = confettiCanvas.getContext("2d");
let confettiPieces = [];
let confettiAnimation;

function addRipple(event) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

document.querySelectorAll(".ripple").forEach((button) => {
  button.addEventListener("click", addRipple);
});

document.querySelectorAll("button, a.btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    const rect = button.getBoundingClientRect();
    popHearts({
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.top + rect.height / 2
    });
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.18 });

revealTargets.forEach((target) => revealObserver.observe(target));

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth * window.devicePixelRatio;
  confettiCanvas.height = window.innerHeight * window.devicePixelRatio;
}

function launchConfetti() {
  resizeConfetti();
  confettiPieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 * window.devicePixelRatio,
    size: (Math.random() * 6 + 4) * window.devicePixelRatio,
    speed: (Math.random() * 2.6 + 1.5) * window.devicePixelRatio,
    drift: (Math.random() - 0.5) * 2.5 * window.devicePixelRatio,
    rotation: Math.random() * Math.PI,
    color: Math.random() > 0.45 ? "#f59e0b" : "#ffffff",
    life: 0
  }));

  cancelAnimationFrame(confettiAnimation);
  drawConfetti();
}

function drawConfetti() {
  confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.rotation += 0.035;
    piece.life += 1;

    confettiContext.save();
    confettiContext.translate(piece.x, piece.y);
    confettiContext.rotate(piece.rotation);
    confettiContext.fillStyle = piece.color;
    confettiContext.globalAlpha = Math.max(0, 1 - piece.life / 230);
    confettiContext.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.48);
    confettiContext.restore();
  });

  confettiPieces = confettiPieces.filter((piece) => piece.life < 230);
  if (confettiPieces.length) {
    confettiAnimation = requestAnimationFrame(drawConfetti);
  } else {
    confettiContext.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

function popHearts(origin) {
  const colors = ["#fb7185", "#fda4af", "#f59e0b", "#ffffff"];

  Array.from({ length: 18 }).forEach((_, index) => {
    const heart = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 18;
    const distance = 70 + Math.random() * 90;

    heart.className = "heart-pop";
    heart.style.left = `${origin.x}px`;
    heart.style.top = `${origin.y}px`;
    heart.style.background = colors[index % colors.length];
    heart.style.setProperty("--heart-x", `${Math.cos(angle) * distance}px`);
    heart.style.setProperty("--heart-y", `${Math.sin(angle) * distance - 80}px`);
    heart.style.animationDelay = `${Math.random() * 120}ms`;

    heartLayer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  });
}

thankYouBtn.addEventListener("click", (event) => {
  finalNote.classList.add("is-visible");
  launchConfetti();
});

function runParticles() {
  const canvas = document.querySelector("#particles");
  const context = canvas.getContext("2d");
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.5 + 0.7,
    speed: Math.random() * 0.12 + 0.04,
    alpha: Math.random() * 0.24 + 0.08
  }));

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
  }

  function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.y -= particle.speed / 1000;
      if (particle.y < -0.05) particle.y = 1.05;
      context.beginPath();
      context.arc(particle.x * canvas.width, particle.y * canvas.height, particle.r * window.devicePixelRatio, 0, Math.PI * 2);
      context.fillStyle = `rgba(245, 158, 11, ${particle.alpha})`;
      context.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

window.addEventListener("resize", resizeConfetti);
runParticles();
