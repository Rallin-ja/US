const SPECIAL_ANSWER = "aikira@0507";

const form = document.querySelector("#loginForm");
const answerInput = document.querySelector("#specialAnswer");
const formMessage = document.querySelector("#formMessage");
const heartLayer = document.querySelector("#heartLayer");

function normalize(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function addRipple(event) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

function popHearts(origin) {
  const colors = ["#fb7185", "#fda4af", "#f59e0b", "#ffffff"];

  Array.from({ length: 16 }).forEach((_, index) => {
    const heart = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 16;
    const distance = 60 + Math.random() * 80;

    heart.className = "heart-pop";
    heart.style.left = `${origin.x}px`;
    heart.style.top = `${origin.y}px`;
    heart.style.background = colors[index % colors.length];
    heart.style.setProperty("--heart-x", `${Math.cos(angle) * distance}px`);
    heart.style.setProperty("--heart-y", `${Math.sin(angle) * distance - 70}px`);
    heart.style.animationDelay = `${Math.random() * 100}ms`;

    heartLayer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  });
}

document.querySelectorAll("button, a.btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    const rect = button.getBoundingClientRect();
    popHearts({
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.top + rect.height / 2
    });
  });
});

document.querySelectorAll(".ripple").forEach((button) => {
  button.addEventListener("click", addRipple);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (normalize(answerInput.value) === SPECIAL_ANSWER) {
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = "apology.html";
    }, 380);
    return;
  }

  formMessage.textContent = "That's not our special answer ❤️";
  answerInput.select();
});

function runParticles() {
  const canvas = document.querySelector("#particles");
  const context = canvas.getContext("2d");
  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.8 + 0.7,
    speed: Math.random() * 0.18 + 0.06,
    alpha: Math.random() * 0.35 + 0.12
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

runParticles();
