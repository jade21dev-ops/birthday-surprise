
(() => {
  "use strict";

  // Pravallika's secret password
  const SECRET_PASSWORD = "Sankarpravallika@2482";

  const form = document.getElementById("unlockForm");
  const input = document.getElementById("secretPassword");
  const error = document.getElementById("lockError");
  const lock = document.getElementById("lockScreen");

  if (!form || !input || !error || !lock) {
    console.error("Love letter lock screen elements are missing.");
    return;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const enteredPassword = input.value;

    if (enteredPassword === SECRET_PASSWORD) {
      error.textContent = "Welcome, my love! ❤️";

      // Start while the successful password submission is still a user gesture,
      // so browsers that block autoplay allow the background melody to play.
      if (window.ForeverMusic) {
        void window.ForeverMusic.start();
      }

      lock.classList.add("unlocked");

      setTimeout(() => {
        lock.remove();
      }, 900);

    } else {
      error.textContent =
        "Oops! That's not our little secret. Try again, my love ❤️";

      input.value = "";
      input.focus();
    }
  });
})();
