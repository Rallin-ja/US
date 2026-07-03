const letter = `I love you, and I am sorry for the moments when my words became heavier than that love.

I am sorry for the times I made you feel alone inside a conversation where you should have felt safe.

I cannot rewrite what happened, but I can be honest about it. I can learn from it. I can choose to become someone who protects your peace, your trust, and the softness between us.

This page is not here to pressure you. It is here because you matter enough for me to say the truth slowly: I love you, I am sorry, and I want to do better.`;

const typewriter = document.querySelector("#typewriter");
const revealTargets = document.querySelectorAll(".reveal, .reveal-item");
const modal = document.querySelector("#imageModal");
const modalImage = modal.querySelector("img");
const modalClose = modal.querySelector(".modal-close");
const heartLayer = document.querySelector("#heartLayer");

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

document.querySelectorAll("a.btn").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = link.href;
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = target;
    }, 420);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.16 });

revealTargets.forEach((target, index) => {
  target.style.transitionDelay = target.classList.contains("reveal-item") ? `${Math.min(index % 4, 3) * 120}ms` : "0ms";
  revealObserver.observe(target);
});

const typeObserver = new IntersectionObserver((entries) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  typeObserver.disconnect();
  let index = 0;

  function type() {
    typewriter.textContent = letter.slice(0, index);
    index += 1;
    if (index <= letter.length) {
      window.setTimeout(type, 30);
    } else {
      typewriter.classList.add("is-done");
    }
  }

  type();
}, { threshold: 0.35 });

typeObserver.observe(typewriter);

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    modalImage.src = image.src;
    modalImage.alt = image.alt;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  });
});

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalImage.src = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

function runParticles() {
  const canvas = document.querySelector("#particles");
  const context = canvas.getContext("2d");
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.5 + 0.7,
    speed: Math.random() * 0.12 + 0.04,
    alpha: Math.random() * 0.26 + 0.08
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
      context.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
      context.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

runParticles();
