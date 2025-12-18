'use strict';



/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("active");
}

addEventOnElem(navTogglers, "click", toggleNavbar);

const closeNavbar = function () {
  navbar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.classList.remove("active");
}

addEventOnElem(navbarLinks, "click", closeNavbar);



/**
 * active header & back top btn when window scroll down to 100px
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const activeElemOnScroll = function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
}

addEventOnElem(window, "scroll", activeElemOnScroll);

// search
// MODAL FUNCTIONALITY
const searchBtn = document.querySelector('.header-action-btn[aria-label="search"]');
const cartBtn = document.querySelector('.header-action-btn[aria-label="cart"]');

const searchModal = document.getElementById('searchModal');
const cartModal = document.getElementById('cartModal');

const closeButtons = document.querySelectorAll('[data-close]');

// Open Modals
searchBtn.addEventListener('click', () => searchModal.classList.add('active'));
cartBtn.addEventListener('click', () => cartModal.classList.add('active'));

// Close Modals
closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal').classList.remove('active');
  });
});

// Close modal if click outside modal-content
[searchModal, cartModal].forEach(modal => {
  modal.addEventListener('click', e => {
    if(e.target === modal) modal.classList.remove('active');
  });
});


