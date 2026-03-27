document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  const music = document.getElementById('bg-music');
  const muteBtn = document.getElementById('mute-btn');

  function initMusicControls() {
    if (!music) return;

    music.volume = 0.3;
    music.loop = true;

    // If user already allowed from previous navigation, try play immediately
    if (sessionStorage.getItem('birthdayMusicStarted') === 'true') {
      music.play().catch(() => {});
    }

    document.body.addEventListener('click', () => {
      if (music.paused) {
        music.play().then(() => {
          sessionStorage.setItem('birthdayMusicStarted', 'true');
        }).catch((err) => {
          console.warn('Playback prevented:', err);
        });
      }
    }, { once: true });

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        music.muted = !music.muted;
        muteBtn.textContent = music.muted ? 'Unmute 🔇' : 'Mute 🔈';
      });
    }
  }

  initMusicControls();

  if (page === 'index') { setupIndex(); }
  if (page === 'timeline') { setupTimeline(); }
  if (page === 'game') { setupGame(); }
  if (page === 'letter') { setupLetter(); }
  if (page === 'final') { setupFinal(); }

  function setupIndex() {

    const container = document.getElementById('floating-elements');
    for (let i = 0; i < 18; i++) {
      const heart = document.createElement('div');
      heart.classList.add('heart');
      heart.style.left = `${Math.random() * 90}%`;
      heart.style.animationDuration = `${2 + Math.random() * 3}s`;
      heart.style.animationDelay = `${Math.random() * 2}s`;
      heart.style.opacity = `${0.6 + Math.random() * 0.4}`;
      container.appendChild(heart);
    }
  }

  function setupTimeline() { /* nothing extra needed, cards are static */ }

  function setupGame() {
    const container = document.getElementById('balloon-container');
    const popup = document.getElementById('popup');
    const popupText = document.getElementById('popup-text');
    const closePopup = document.getElementById('popup-close');
    const messages = [
      "You’re not just my sister… you’re the reason I never feel alone.",
      "You believed in me even when I didn’t believe in myself.",
      "You’re my safe place in this chaotic world.",
      "I’m really lucky to have you.",
      "You’re my unpaid therapist 😌",
      "You scold me like a mom but support me like a best friend 😂",
      "You fight with me… but also fight for me ❤️",
      "You’re my role model.",
      "You taught me more than any teacher ever could.",
      "My forever best friend ❤️",
      "My built-in protector 🛡️",
      "My second mom 🥺",
      "You understand me without words.",
      "You’re my biggest support system 💙"
    ];

    for (let i = 0; i < 12; i++) {
      const balloon = document.createElement('div');
      balloon.className = 'balloon';
      balloon.style.background = `hsl(${Math.random() * 340 + 10}, 80%, 70%)`;
      const left = 5 + Math.random() * 90;
      const top = 10 + Math.random() * 58;
      balloon.style.left = `${left}%`;
      balloon.style.top = `${top}%`;

      balloon.addEventListener('click', () => {
        const msg = messages[Math.floor(Math.random() * messages.length)];
        popupText.textContent = msg;
        popup.classList.add('show');
        balloon.style.opacity = '0';
        balloon.style.pointerEvents = 'none';
      });

      container.appendChild(balloon);
    }

    closePopup.addEventListener('click', () => { popup.classList.remove('show'); });
  }

  function setupLetter() {
    const openBtn = document.getElementById('open-letter');
    const letter = document.getElementById('hidden-letter');
    openBtn.addEventListener('click', () => { letter.style.display = 'block'; openBtn.style.display = 'none'; });
  }

  function setupFinal() {
    // Final page is now a static heart collage only.
    // No animation or confetti elements are used here.
  }
});
