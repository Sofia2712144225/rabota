const popup = document.getElementById('popup');
const openPopup = document.getElementById('openPopup');
const openPopup2 = document.getElementById('openPopup2');
const closePopup = document.getElementById('closePopup');

function showPopup() {
  popup.classList.add('active');
}

function hidePopup() {
  popup.classList.remove('active');
}

if (openPopup) openPopup.addEventListener('click', showPopup);
if (openPopup2) openPopup2.addEventListener('click', showPopup);
if (closePopup) closePopup.addEventListener('click', hidePopup);

popup.addEventListener('click', (e) => {
  if (e.target === popup) hidePopup();
});

const slides = document.querySelectorAll('.carousel__slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

if (slides.length > 0) {
  showSlide(currentSlide);

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });
  }
}