function toggleMenu() {
  const menu = document.getElementById('menu');
  const menuButton = document.getElementById('menu-icon');
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';

  menu.style.display = isOpen ? 'none' : 'flex';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
}

//Scroll Reveal
const sr = ScrollReveal({
  origin: 'top',
  distance: '30px',
  duration: '1000',
  reset: true
});

sr.reveal('.home', {delay: 300});
sr.reveal('.container', {delay: 300});
sr.reveal('.about', {delay: 300});
sr.reveal('.food', {delay: 300});
sr.reveal('.review', {delay: 300});
sr.reveal('.contact', {delay: 300});
sr.reveal('.menu', {delay: 300});

//Swiper JS
var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Contact form modal
const modal = document.getElementById('contactModal');
const contactFormButton = document.getElementById('contactFormButton');
const closeModalButton = modal.querySelector('.close');

function closeContactModal() {
  modal.setAttribute('aria-hidden', 'true');
  contactFormButton.focus();
}

contactFormButton.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'false');
  closeModalButton.focus();
});

closeModalButton.addEventListener('click', closeContactModal);

window.addEventListener('click', event => {
  if (event.target === modal) {
    closeContactModal();
  }
});

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
    closeContactModal();
  }
});