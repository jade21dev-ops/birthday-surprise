
(() => {
  "use strict";

  const container = document.getElementById("ambientHearts");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let heartTimer;

  function createHeart() {
    if (reducedMotion || document.hidden) return;

    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 17}px`;
    heart.style.setProperty(
      "--duration",
      `${9 + Math.random() * 7}s`
    );

    container.appendChild(heart);

    heart.addEventListener("animationend", () => heart.remove(), {
      once: true
    });
  }

  function onPageChange(index) {
    if (reducedMotion) return;

    // A little extra heart activity on the final page.
    if (index === 9) {
      for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 180);
      }
    }
  }

  function start() {
    if (reducedMotion || heartTimer) return;

    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 300);
    }

    heartTimer = setInterval(createHeart, 1800);
  }

  start();

  window.ForeverAnimations = {
    start,
    onPageChange
  };
})();
