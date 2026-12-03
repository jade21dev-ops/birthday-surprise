
(() => {
  "use strict";

  const screens = [...document.querySelectorAll(".screen")];
  const progressBar = document.getElementById("progressBar");
  const chapter = document.getElementById("chapter");
  const pageNumber = document.getElementById("pageNumber");
  const pageName = document.getElementById("pageName");
  const restartButton = document.getElementById("restartButton");

  // Use the four photos that are actually present in the repository root.
  const memoryPhotos = [
    "WhatsApp%20Image%202026-12-02%20at%209.52.02%20PM.jpeg",
    "WhatsApp%20Image%202026-12-02%20at%209.52.03%20PM.jpeg",
    "WhatsApp%20Image%202026-12-02%20at%209.52.03%20PM%20(1).jpeg",
    "WhatsApp%20Image%202026-12-02%20at%209.52.03%20PM%20(2).jpeg"
  ];

  document.querySelectorAll(".memory-frame img").forEach((image, index) => {
    if (memoryPhotos[index]) image.src = memoryPhotos[index];
  });

  let current = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  function updatePage() {
    const number = String(current + 1).padStart(2, "0");
    const total = String(screens.length).padStart(2, "0");
    const title = screens[current].dataset.title;

    progressBar.style.width =
      `${((current + 1) / screens.length) * 100}%`;

    chapter.textContent = `${number} / ${total}`;
    pageNumber.textContent = `${number} / ${total}`;
    pageName.textContent = title;

    document.title = `${title} — FOREVER ❤️`;

    screens.forEach((screen, index) => {
      screen.classList.toggle("active", index === current);
      screen.setAttribute("aria-hidden", index !== current);
    });

    screens[current].scrollTop = 0;

    if (window.ForeverAnimations) {
      window.ForeverAnimations.onPageChange(current);
    }
  }

  function goNext() {
    if (current >= screens.length - 1) return;

    current++;
    updatePage();
  }

  function restart() {
    current = 0;
    updatePage();
  }

  function goPrevious() {
    if (current <= 0) return;

    current--;
    updatePage();
  }

  // Every page has its own next button.
  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", async () => {
      goNext();

      // First interaction is also the music start attempt.
      if (window.ForeverMusic) {
        await window.ForeverMusic.start();
      }
    });
  });

  restartButton.addEventListener("click", restart);

  // Music button
  document.getElementById("musicToggle")
    .addEventListener("click", async () => {
      if (window.ForeverMusic) {
        await window.ForeverMusic.toggle();
      }
    });

  // Swipe navigation: only when the screen is not vertically scrolling.
  document.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) return;

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchend", event => {
    if (event.changedTouches.length !== 1) return;

    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;

    if (Math.abs(dx) < 75 || Math.abs(dx) < Math.abs(dy) * 1.5) {
      return;
    }

    if (dx < 0) goNext();
    else goPrevious();
  }, { passive: true });

  // Keyboard navigation.
  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") goNext();
    if (event.key === "ArrowLeft") goPrevious();
  });

  updatePage();
})();
