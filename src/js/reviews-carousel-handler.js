const reviewsListRef = document.querySelector('.js-reviews-list');
const reviewsDotsRef = document.querySelector('.js-reviews-dots');
const reviewsPrevRef = document.querySelector('.js-reviews-prev');
const reviewsNextRef = document.querySelector('.js-reviews-next');

if (reviewsListRef && reviewsDotsRef && reviewsPrevRef && reviewsNextRef) {
  const reviewRefs = [...reviewsListRef.children];

  const getOffset = index =>
    reviewRefs[index].offsetLeft - reviewRefs[0].offsetLeft;

  const getCurrentIndex = () => {
    const distances = reviewRefs.map((_, index) =>
      Math.abs(getOffset(index) - reviewsListRef.scrollLeft)
    );
    return distances.indexOf(Math.min(...distances));
  };

  const scrollToReview = index =>
    reviewsListRef.scrollTo({ left: getOffset(index), behavior: 'smooth' });

  const dotRefs = reviewRefs.map((_, index) => {
    const dotRef = document.createElement('button');
    dotRef.type = 'button';
    dotRef.className = 'reviews-dot';
    dotRef.setAttribute('aria-label', `Review ${index + 1}`);
    dotRef.addEventListener('click', () => scrollToReview(index));
    return dotRef;
  });
  reviewsDotsRef.append(...dotRefs);

  const updateDots = () => {
    const currentIndex = getCurrentIndex();
    dotRefs.forEach((dotRef, index) =>
      dotRef.classList.toggle('is-active', index === currentIndex)
    );
  };

  reviewsListRef.addEventListener('scroll', updateDots, { passive: true });
  reviewsPrevRef.addEventListener('click', () =>
    scrollToReview(Math.max(0, getCurrentIndex() - 1))
  );
  reviewsNextRef.addEventListener('click', () =>
    scrollToReview(Math.min(reviewRefs.length - 1, getCurrentIndex() + 1))
  );
  updateDots();
}
