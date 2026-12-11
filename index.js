const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Slide right when clicking the right arrow
nextBtn.addEventListener('click', () => {
  slider.scrollBy({
    left: slider.clientWidth,
    behavior: 'smooth'
  });
});

// Slide left when clicking the left arrow
prevBtn.addEventListener('click', () => {
  slider.scrollBy({
    left: -slider.clientWidth,
    behavior: 'smooth'
  });
});