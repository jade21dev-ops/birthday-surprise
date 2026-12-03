(() => {
  "use strict";

  const button = document.getElementById("musicToggle");
  const icon = document.getElementById("musicIcon");
  const AudioContext = window.AudioContext || window.webkitAudioContext;

  // Add the uploaded personal recording to the wishes slide.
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

  const updateUI = () => {
    button.classList.toggle("playing", playing);
    icon.textContent = playing ? "♫" : "♪";
    button.setAttribute(
      "aria-label",
      playing ? "Pause romantic background music" : "Play romantic background music"
    );
    button.title = playing ? "Pause romantic background music" : "Romantic background music";
  };

  let context;
  let timer;
  let playing = false;
  let beat = 0;
  let bar = 0;

  // A gentle, looping original melody—generated locally, so it needs no music file or network request.
  const progression = [
    { pad: [261.63, 329.63, 392.00, 493.88], melody: [523.25, 392.00, 329.63, 392.00] },
    { pad: [220.00, 261.63, 329.63, 392.00], melody: [493.88, 392.00, 329.63, 261.63] },
    { pad: [174.61, 220.00, 261.63, 329.63], melody: [440.00, 349.23, 329.63, 261.63] },
    { pad: [196.00, 246.94, 293.66, 392.00], melody: [392.00, 293.66, 246.94, 293.66] }
  ];
  const beatLength = 680;

  function playNote(frequency, startAt, duration, volume) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.04);
  }

  function playPad(chord, startAt) {
    chord.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency / 2, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(index === 0 ? 0.018 : 0.011, startAt + 0.45);
      gain.gain.setValueAtTime(index === 0 ? 0.018 : 0.011, startAt + 2.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 2.65);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + 2.7);
    });
  }

  function playBeat() {
    const now = context.currentTime + 0.025;
    const chord = progression[bar % progression.length];

    if (beat === 0) playPad(chord.pad, now);
    playNote(chord.melody[beat], now, 0.48, 0.105);

    beat++;
    if (beat === 4) {
      beat = 0;
      bar++;
    }
  }

  async function start() {
    if (playing) return true;
    if (!AudioContext) {
      button.title = "Audio playback is not supported in this browser";
      return false;
    }

    try {
      context ||= new AudioContext();
      await context.resume();
      playing = true;
      playBeat();
      timer = window.setInterval(playBeat, beatLength);
      updateUI();
      return true;
    } catch (error) {
      console.warn("Romantic music could not start:", error.message);
      playing = false;
      updateUI();
      return false;
    }
  }

  async function toggle() {
    if (!playing) return start();

    playing = false;
    window.clearInterval(timer);
    timer = undefined;
    if (context) await context.suspend();
    updateUI();
    return true;
  }

  window.ForeverMusic = {
    start,
    toggle,
    get started() {
      return Boolean(context && context.state !== "suspended");
    }
  };

  updateUI();
})();
