// Typing effect
const typed = new Typed('.typing', {
  strings: ["Aspiring AI Engineer", "Tech Enthusiast", "Problem Solver"],
  typeSpeed: 70,
  backSpeed: 50,
  loop: true
});

// Dark/Light toggle
const toggle = document.querySelector('.theme-toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggle.textContent = document.body.classList.contains('dark') ? "☀️" : "🌙";
});

// Custom cursor
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// Particles.js config
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 60 },
    "size": { "value": 3 },
    "move": { "speed": 1 },
    "line_linked": { "enable": true, "distance": 150, "color": "#ffffff" }
  },
  "interactivity": {
    "events": {
      "onhover": { "enable": true, "mode": "repulse" }
    }
  }
});
