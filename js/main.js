// ===== Шапка =====
const header = document.querySelector('.header');

let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  header.classList.toggle('is-scrolled', currentScroll > 20);

  if (currentScroll > lastScroll && currentScroll > 200) {
    header.classList.add('header--hidden');
  } else {
    header.classList.remove('header--hidden');
  }

  lastScroll = currentScroll;
});

// ===== Мобільне меню =====

const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
const menuClose = document.querySelector('.menu__close');
const menuLinks = menu.querySelectorAll('a');

function openMenu() {
  menu.classList.add('is-open');
  document.body.classList.add('no-scroll');

  burger.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
  menu.classList.remove('is-open');
  document.body.classList.remove('no-scroll');

  burger.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-hidden', 'true');
}

// Слухачі стоять ПОЗА функціями: так вони підключаються одразу при завантаженні сторінки
burger.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);

// Клік на будь-яке посилання в меню закриває меню
menuLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Клавіша Escape закриває меню
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});
