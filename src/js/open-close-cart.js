const cartRef = document.querySelector('.js-cart');
const cartBackdropRef = document.querySelector('.js-cart-backdrop');
const cartOpenRef = document.querySelector('.js-cart-open');

if (cartRef && cartBackdropRef && cartOpenRef) {
  const isOpen = () => cartRef.classList.contains('is-open');

  const toggleCart = open => {
    if (!open && !isOpen()) return;

    cartRef.classList.toggle('is-open', open);
    cartBackdropRef.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
      setTimeout(() => cartRef.focus(), 50);
    } else {
      cartOpenRef.focus({ preventScroll: true });
    }
  };

  // Tab не виходить за межі відкритого кошика
  const trapFocus = event => {
    const focusableRefs = [...cartRef.querySelectorAll('button, a')];
    const firstRef = focusableRefs[0];
    const lastRef = focusableRefs[focusableRefs.length - 1];

    if (event.shiftKey && document.activeElement === firstRef) {
      event.preventDefault();
      lastRef.focus();
    } else if (!event.shiftKey && document.activeElement === lastRef) {
      event.preventDefault();
      firstRef.focus();
    }
  };

  cartOpenRef.addEventListener('click', () => toggleCart(true));
  cartBackdropRef.addEventListener('click', () => toggleCart(false));
  cartRef.addEventListener('click', event => {
    if (event.target.closest('.js-cart-close')) toggleCart(false);
  });

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleCart(false);
    if (event.key === 'Tab' && isOpen()) trapFocus(event);
  });
}
