// 1. Sticky Navbar Elevation on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 24) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 2. Hero Video Mute/Unmute Toggle
const videoToggleBtn = document.getElementById('videoToggleBtn');
let isMuted = true;
videoToggleBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  videoToggleBtn.textContent = isMuted ? '🔇 Muted' : '🔊 Sound On';
});
