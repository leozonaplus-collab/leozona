const intro = document.getElementById("intro");

window.addEventListener("load", () => {
  setTimeout(() => intro.classList.add("done"), 1300);
});

// Sound effects
let soundOn = false;
let audio;

function playSound(freq = 500) {
  if (!soundOn) return;

  audio ||= new AudioContext();

  if (audio.state === "suspended") audio.resume();

  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = freq;

  gain.gain.setValueAtTime(.025, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    .0001, audio.currentTime + .08
  );

  oscillator.connect(gain);
  gain.connect(audio.destination);

  oscillator.start();
  oscillator.stop(audio.currentTime + .08);
}

const soundButton = document.getElementById("soundToggle");

soundButton.addEventListener("click", () => {
  soundOn = !soundOn;
  soundButton.textContent = soundOn ? "SOUND ON" : "SOUND OFF";
  playSound(700);
});

document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("click", () => playSound(500));
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll(
  ".section, .project, .service, .statement, .hero-copy"
).forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

// Mobile menu
document.getElementById("menu").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

// 3D mouse movement
const orb = document.querySelector(".orb-stage");

window.addEventListener("pointermove", event => {
  if (window.innerWidth < 750) return;

  const x = (event.clientX / window.innerWidth - .5) * 12;
  const y = (event.clientY / window.innerHeight - .5) * 12;

  orb.style.marginLeft = x + "px";
  orb.style.marginTop = y + "px";
});
