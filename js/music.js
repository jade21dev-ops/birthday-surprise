
(() => {
  "use strict";

  const audio = new Audio("assets/music/romantic.mp3");
  const button = document.getElementById("musicToggle");
  const icon = document.getElementById("musicIcon");

  audio.loop = true;
  audio.preload = "none";
  audio.volume = 0.35;

  let started = false;

  function updateUI() {
    const playing = !audio.paused;

    button.classList.toggle("playing", playing);
    icon.textContent = playing ? "♫" : "♪";
    button.setAttribute(
      "aria-label",
      playing ? "Pause background music" : "Play background music"
    );
  }

  async function start() {
    if (!audio.paused) return true;

    try {
      await audio.play();
      started = true;
      updateUI();
      return true;
    } catch (error) {
      console.warn("Music could not start:", error.message);
      updateUI();
      return false;
    }
  }

  async function toggle() {
    if (audio.paused) {
      await start();
    } else {
      audio.pause();
      updateUI();
    }
  }

  audio.addEventListener("play", updateUI);
  audio.addEventListener("pause", updateUI);
  audio.addEventListener("ended", updateUI);
  audio.addEventListener("error", () => {
    console.warn("Check assets/music/romantic.mp3");
    button.title = "Music file could not be loaded";
  });

  window.ForeverMusic = {
    start,
    toggle,
    get started() {
      return started;
    }
  };
})();
