import { updateHeader } from './header-scroll-handler';

const mobileMenuRef = document.querySelector('.js-mobile-menu');
const burgerRef = document.querySelector('.js-burger');

if (mobileMenuRef && burgerRef) {
  const isOpen = () => mobileMenuRef.classList.contains('is-open');

  const toggleMenu = open => {
    if (!open && !isOpen()) return;

    mobileMenuRef.classList.toggle('is-open', open);
    document.body.classList.toggle('is-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    burgerRef.setAttribute('aria-expanded', open);
    burgerRef.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    updateHeader();
  };

  burgerRef.addEventListener('click', () => toggleMenu(!isOpen()));

  mobileMenuRef.addEventListener('click', event => {
    if (event.target.closest('a')) toggleMenu(false);
  });

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleMenu(false);
  });
}
