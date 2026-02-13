// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  document.querySelector('.hero').style.backgroundPositionY = -(scrolled * 0.5) + 'px';
});

// Contact form demo
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully!");
});