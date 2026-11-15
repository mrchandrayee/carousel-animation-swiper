const caseSwiper = new Swiper(".caseSwiper", {
  slidesPerView: 3,
  spaceBetween: 26,
  loop: true,
  speed: 650,
  centeredSlides: false,
  autoplay: {
    delay: 1600,
    disableOnInteraction: false,
    pauseOnMouseEnter: true
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 14
    },
    520: {
      slidesPerView: 2,
      spaceBetween: 18
    },
    820: {
      slidesPerView: 3,
      spaceBetween: 26
    }
  },
  a11y: {
    enabled: true
  }
});
