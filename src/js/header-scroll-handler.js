const headerRef = document.querySelector('.js-header');
const heroRef = document.querySelector('.js-hero');

const HEADER_OFFSET = 90;

// Шапка прозора над hero та у відкритому мобільному меню
export const updateHeader = () => {
  if (!headerRef || !heroRef) return;

  const isMenuOpen = document.body.classList.contains('is-menu-open');
  const isHeroPassed = window.scrollY > heroRef.offsetHeight - HEADER_OFFSET;

  headerRef.classList.toggle('is-solid', !isMenuOpen && isHeroPassed);
};

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
