// Keep the links and first slide visible when scripting is unavailable.
document.documentElement.classList.add("js");
const menu = document.querySelector("#nav-links");
const toggle = document.querySelector("#nav-toggle");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".masthead")) setMenu(false);
});
window.matchMedia("(min-width: 1141px)").addEventListener("change", () => setMenu(false));

const carousel = document.querySelector("#hero-slider");
if (carousel) {
  const slides = [...carousel.querySelectorAll(".slide")];
  const dots = [...carousel.querySelectorAll(".dot")];
  const motion = carousel.querySelector("#motion");
  const status = carousel.querySelector("#slide-status");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let paused = reduced.matches;
  let timer;
  let touchStart;

  function schedule() {
    clearTimeout(timer);
    motion.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    if (!paused && !document.hidden) {
      timer = setTimeout(() => show(current + 1, false), 8000);
    }
  }

  function show(index, manual = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const selected = i === current;
      slide.classList.toggle("active", selected);
      slide.setAttribute("aria-hidden", String(!selected));
      dots[i].setAttribute("aria-current", String(selected));
    });
    if (manual) {
      paused = true;
      const caption = slides[current].querySelector("figcaption").textContent;
      status.textContent = `${current + 1} of ${slides.length}. ${caption}`;
    }
    schedule();
  }

  motion.addEventListener("click", () => {
    paused = !paused;
    schedule();
  });
  carousel.querySelector("#prev").addEventListener("click", () => show(current - 1));
  carousel.querySelector("#next").addEventListener("click", () => show(current + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  carousel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
    if (event.target.matches(".dot")) dots[current].focus();
  });
  carousel.addEventListener(
    "touchstart",
    (event) => {
      touchStart = event.touches.length === 1 ? event.touches[0] : null;
    },
    { passive: true },
  );
  carousel.addEventListener(
    "touchend",
    (event) => {
      if (!touchStart) return;
      const touchEnd = event.changedTouches[0];
      const dx = touchEnd.clientX - touchStart.clientX;
      const dy = touchEnd.clientY - touchStart.clientY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.4 * Math.abs(dy)) show(current - Math.sign(dx));
      touchStart = null;
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", () => {
    if (reduced.matches) paused = true;
    schedule();
  });
  schedule();
}
