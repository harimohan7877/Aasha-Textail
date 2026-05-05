const slides = document.querySelectorAll('.slide');
let i = 0;
setInterval(() => {
  if (!slides.length) return;
  slides[i].classList.remove('active');
  i = (i + 1) % slides.length;
  slides[i].classList.add('active');
}, 3500);
