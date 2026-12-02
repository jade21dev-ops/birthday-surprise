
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
