
(() => {
  "use strict";

  // Add a heartfelt birthday letter immediately after the four photo memories.
  const fourthMemory = document.querySelectorAll(".memory-screen")[3];
  const apologyScreen = document.querySelector(".apology-screen");

  if (fourthMemory && apologyScreen && !document.querySelector(".love-letter-screen")) {
    const letterScreen = document.createElement("section");
    letterScreen.className = "screen love-letter-screen";
    letterScreen.dataset.title = "A Birthday Wish";

    const content = document.createElement("div");
    content.className = "screen-content love-letter-content";

    const eyebrow = document.createElement("span");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "A LETTER FROM MY HEART";

    const heart = document.createElement("div");
    heart.className = "big-heart";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = "♡";

    const title = document.createElement("h2");
    title.className = "display-title";
    title.textContent = "Happy Birthday!";

    const subtitle = document.createElement("h3");
    subtitle.className = "name-title";
    subtitle.textContent = "My Future Wife ❤️";

    const message = document.createElement("div");
    message.className = "letter-message birthday-letter";

    const paragraphs = [
      "I don't know why, but lately I've been feeling like something is missing in my life… something I can't really explain.",
      "Life, money, happiness… everything may be there, but somehow, I still feel that little emptiness.",
      "All I really want is to spend more time with you, be close to you, share little moments, laugh together, and just enjoy life with you. I wish we could do that more often.",
      "I don't know how to put this feeling into words, but one thing I'm sure of… when you're with me, I don't feel like anything is missing. ❤️",
      "Maybe that's what you mean to me. You're not just someone special in my life; you're the person I dream of sharing my entire life with.",
      "Happy Birthday, my future wife! ❤️ I don't wish for a perfect life because I believe we can make our life perfect together. All I wish for is a lifetime of beautiful moments, endless smiles, and countless memories with you. Forever and always. ❤️😘"
    ];

    paragraphs.forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      message.append(paragraph);
    });

    const signature = document.createElement("div");
    signature.className = "signature-line";
    signature.textContent = "Forever and always, with all my love ♡";

    content.append(eyebrow, heart, title, subtitle, message, signature);

    const nextButton = document.createElement("button");
    nextButton.className = "next-button";
    nextButton.dataset.next = "";
    nextButton.type = "button";
    nextButton.innerHTML = "One More Promise <span>♡ →</span>";

    letterScreen.append(content, nextButton);
    apologyScreen.before(letterScreen);
  }

  // Give the whole experience a richer, more romantic rose-and-wine palette.
  const romanticStyles = document.createElement("style");
  romanticStyles.textContent = `
    :root {
      --bg: #fff5f5;
      --cream: #ffeaed;
      --pink: #f5c3cf;
      --rose: #d66b86;
      --deep-rose: #873d5a;
      --gold: #c49355;
      --ink: #482b3a;
      --muted: #806675;
      --white: #fffdfd;
    }

    .screen {
      background: radial-gradient(ellipse at 50% 35%, #fffdfd 0%, #fff3f4 54%, #f5e1e8 100%);
    }

    .memory-screen {
      background: radial-gradient(ellipse at 50% 35%, #fffdfd, #fff1f3 60%, #efd8e1);
    }

    .apology-screen {
      background: radial-gradient(ellipse at 50% 20%, #fffdfd, #fff0f2 60%, #eed6df);
    }

    .final-screen {
      background: radial-gradient(ellipse at 50% 35%, #fffdfd 0%, #f7e3e9 55%, #e9c2d0 100%);
    }

    .app-header, .bottom-info {
      background-color: #fff6f5d9;
      border-color: #e8cbd3;
    }

    .progress-track { background: #ead4dc; }
    .progress-bar { background: linear-gradient(90deg, #d66b86, #c49355); }

    .memory-frame {
      border-color: #e8cbd3;
      box-shadow: 0 18px 42px #873d5a24;
    }

    .next-button {
      border-color: #a64e69;
      background: linear-gradient(110deg, #a94d6b, #d98291 52%, #ad536d);
      color: #fffaf9;
      box-shadow: 0 10px 28px #873d5a36;
    }

    .music-button {
      border-color: #e2bdc9;
      background: #fffafb;
    }

    .love-letter-screen {
      background: radial-gradient(ellipse at 50% 20%, #fffdfd 0%, #fff0f3 52%, #efd4df 100%);
    }

    .love-letter-content { width: min(700px, 100%); }
    .love-letter-content > .big-heart { margin: 8px 0; color: #d66b86; }
    .love-letter-content > .display-title { margin: 8px 0; }
    .love-letter-content > .name-title { margin: 4px 0 14px; }

    .birthday-letter {
      max-height: min(43vh, 390px);
      overflow-y: auto;
      margin: 14px auto;
      padding: 22px 26px;
      border-color: #e8cbd3;
      background: #fffafbe8;
      box-shadow: 0 16px 40px #873d5a16;
      scrollbar-color: #d99aaa #fff0f3;
      scrollbar-width: thin;
    }

    .birthday-letter p {
      font-size: 15px;
      line-height: 1.8;
      margin-bottom: 12px;
    }

    .birthday-letter p:last-child {
      color: var(--deep-rose);
      font-weight: 600;
      margin-bottom: 0;
    }

    .love-letter-content > .signature-line { margin: 8px 0; }

    @media (max-width: 600px) {
      .birthday-letter {
        max-height: 42vh;
        padding: 17px 18px;
      }

      .birthday-letter p { font-size: 14px; line-height: 1.75; }
      .love-letter-content > .big-heart { font-size: 64px; }
    }
  `;
  document.head.append(romanticStyles);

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

    progressBar.style.width = `${((current + 1) / screens.length) * 100}%`;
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

  // Bind navigation after creating the new birthday-letter slide.
  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", async () => {
      goNext();

      if (window.ForeverMusic) {
        await window.ForeverMusic.start();
      }
    });
  });

  restartButton.addEventListener("click", restart);

  document.getElementById("musicToggle").addEventListener("click", async () => {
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

    if (Math.abs(dx) < 75 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    if (dx < 0) goNext();
    else goPrevious();
  }, { passive: true });

  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") goNext();
    if (event.key === "ArrowLeft") goPrevious();
  });

  updatePage();
})();
