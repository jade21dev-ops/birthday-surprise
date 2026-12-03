(() => {
  "use strict";

  const button = document.getElementById("musicToggle");
  const icon = document.getElementById("musicIcon");
  const track = new Audio("WhatsApp%20Audio%202026-12-03%20at%2011.25.08%20PM.mpeg");
  track.loop = true;
  track.preload = "none";

  // Add the uploaded personal recording to the wishes slide as well.
  const wishesContent = document.querySelector('.screen[data-title="My Wishes"] .screen-content');
  if (wishesContent && !wishesContent.querySelector(".wishes-audio")) {
    const audioSection = document.createElement("div");
    audioSection.className = "wishes-audio";
    audioSection.style.cssText = "width:min(420px,100%);margin:24px auto 12px;color:var(--deep-rose);";

    const label = document.createElement("p");
    label.textContent = "A little song, just for you ♡";
    label.style.cssText = "margin:0 0 10px;font-family:var(--serif);font-size:16px;";

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.setAttribute("aria-label", "A song for you");
    audio.style.cssText = "display:block;width:100%;accent-color:var(--deep-rose);";

    const source = document.createElement("source");
    source.src = "WhatsApp%20Audio%202026-12-03%20at%2011.25.08%20PM.mpeg";
    source.type = "audio/mpeg";
    audio.append(source);
    audioSection.append(label, audio);

    const signature = wishesContent.querySelector(".signature-line");
    if (signature) signature.before(audioSection);
    else wishesContent.append(audioSection);
  }

  function updateUI() {
    const playing = !track.paused;
    button.classList.toggle("playing", playing);
    icon.textContent = playing ? "♫" : "♪";
    button.setAttribute(
      "aria-label",
      playing ? "Pause romantic background music" : "Play romantic background music"
    );
    button.title = playing ? "Pause romantic background music" : "Romantic background music";
  }

  async function start() {
    if (!track.paused) return true;

    try {
      await track.play();
      updateUI();
      return true;
    } catch (error) {
      console.warn("The uploaded birthday audio could not start:", error.message);
      updateUI();
      return false;
    }
  }

  async function toggle() {
    if (track.paused) return start();

    track.pause();
    updateUI();
    return true;
  }

  track.addEventListener("play", updateUI);
  track.addEventListener("pause", updateUI);
  track.addEventListener("ended", updateUI);

  window.ForeverMusic = {
    start,
    toggle,
    get started() {
      return !track.paused;
    }
  };

  updateUI();
})();
