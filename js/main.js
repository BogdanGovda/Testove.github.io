const header = document.querySelector('.header');
const overlay = document.querySelector('.overlay');
const burgerClouse = document.querySelector('.header__nav-close');
const burger = document.querySelector('.header__burger');

burger.addEventListener('click', function () {
    header.classList.toggle('nav-active');
    overlay.classList.toggle('overlay-active');
})
burgerClouse.addEventListener('click', function () {
    header.classList.toggle('nav-active');
    overlay.classList.toggle('overlay-active');

})

import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs';

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    slidesPerView: 3,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        375: {
            slidesPerView: 1,
            spaceBetween: 100,
        },

        1000: {
            slidesPerView: 2,
            spaceBetween: 20,
        },

        1440: {
            slidesPerView: 3,
            spaceBetween: 30,
        }
    }
});