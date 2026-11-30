// ======================================
// THAVA PORTFOLIO - PREMIUM ANIMATIONS
// ======================================

// 1. Animated Role Text
const roles = [
  "Full Stack Developer",
  "Python Developer",
  "Web Developer",
  "Frontend Developer"
];

const typing = document.querySelector(".typing");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  if (!typing) return;

  const word = roles[roleIndex];

  typing.textContent = word.substring(
    0,
    deleting ? charIndex - 1 : charIndex + 1
  );

  charIndex += deleting ? -1 : 1;

  let delay = deleting ? 45 : 85;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  setTimeout(typeRole, delay);
}

if (typing) typeRole();


// 2. Scroll Reveal Animation
const revealItems = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${(index % 4) * 100}ms`;
    revealObserver.observe(item);
  });

} else {

  revealItems.forEach(item => {
    item.classList.add("visible");
  });

}


// 3. Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-links");

if (menuToggle && navList) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navList.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';

  });

  navList.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navList.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    });

  });

}


// 4. Active Navigation Highlight
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navLinks.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") ===
              `#${entry.target.id}`
            );

          });

        }

      });

    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

}


// 5. Project Card Tilt Effect
const projectCards = document.querySelectorAll(".project-card");

if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {

  projectCards.forEach(card => {

    card.addEventListener("pointermove", event => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("pointerleave", () => {

      card.style.transform = "";

    });

  });

}


// 6. Animated Background Particles
(() => {

  if (prefersReducedMotion) return;

  const canvas = document.createElement("canvas");

  canvas.id = "motion-canvas";

  canvas.setAttribute("aria-hidden", "true");

  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    canvas.remove();
    return;
  }

  let width = 0;
  let height = 0;
  let particles = [];
  let animationFrame;

  const pointer = {
    x: -1000,
    y: -1000
  };

  const particleCount = Math.min(
    55,
    Math.max(25, Math.floor(window.innerWidth / 24))
  );

  function resize() {

    const dpr = Math.min(
      window.devicePixelRatio || 1,
      1.5
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from(
      { length: particleCount },
      () => ({

        x: Math.random() * width,
        y: Math.random() * height,

        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,

        radius: Math.random() * 1.5 + 0.5,

        opacity: Math.random() * 0.4 + 0.15

      })
    );

  }

  function draw() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {

      const dx = pointer.x - p.x;
      const dy = pointer.y - p.y;

      const distance = Math.hypot(dx, dy);

      if (distance < 120 && distance > 0) {

        p.vx -= (dx / distance) * 0.003;
        p.vy -= (dy / distance) * 0.003;

      }

      p.x += p.vx;
      p.y += p.vy;

      p.vx *= 0.999;
      p.vy *= 0.999;

      if (p.x < -5) p.x = width + 5;
      if (p.x > width + 5) p.x = -5;

      if (p.y < -5) p.y = height + 5;
      if (p.y > height + 5) p.y = -5;

      ctx.beginPath();

      ctx.arc(
        p.x,
        p.y,
        p.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(255, 65, 85, ${p.opacity})`;

      ctx.fill();

    });

    animationFrame = requestAnimationFrame(draw);

  }

  function handleVisibility() {

    if (document.hidden) {

      cancelAnimationFrame(animationFrame);

    } else {

      draw();

    }

  }

  window.addEventListener("resize", resize, {
    passive: true
  });

  window.addEventListener("pointermove", event => {

    pointer.x = event.clientX;
    pointer.y = event.clientY;

  }, {
    passive: true
  });

  document.addEventListener(
    "visibilitychange",
    handleVisibility
  );

  resize();
  draw();

})();


// ======================================
// END OF THAVA PORTFOLIO JAVASCRIPT
// ======================================