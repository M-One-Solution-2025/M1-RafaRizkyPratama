// Reveal animasi saat elemen masuk viewport
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('opacity-100'); });
  });
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
});
