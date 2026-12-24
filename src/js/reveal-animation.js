const revealRefs = document.querySelectorAll('.reveal');

const show = elementRef => elementRef.classList.add('is-visible');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        show(target);
        observer.unobserve(target);
      }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  revealRefs.forEach(elementRef => observer.observe(elementRef));
} else {
  revealRefs.forEach(show);
}
