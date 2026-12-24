const VISIBLE_TIME = 2000;

const toastRef = document.querySelector('.js-toast');
let timeoutId = null;

export const showToast = message => {
  if (!toastRef) return;

  toastRef.textContent = message;
  toastRef.classList.add('is-visible');

  clearTimeout(timeoutId);
  timeoutId = setTimeout(
    () => toastRef.classList.remove('is-visible'),
    VISIBLE_TIME
  );
};
