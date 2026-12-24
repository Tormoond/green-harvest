import { clearBasket } from './basket';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const orderFormRef = document.querySelector('.js-order-form');

const setFieldError = (inputRef, message) => {
  const fieldRef = inputRef.closest('.js-order-field');

  fieldRef.classList.toggle('is-invalid', Boolean(message));
  fieldRef.querySelector('.js-order-error').textContent = message;
  inputRef.setAttribute('aria-invalid', Boolean(message));
};

if (orderFormRef) {
  const { name: nameRef, email: emailRef } = orderFormRef.elements;
  const customerRef = orderFormRef.querySelector('.js-order-customer');
  const orderAgainRef = orderFormRef.querySelector('.js-order-again');

  orderFormRef.addEventListener('submit', event => {
    event.preventDefault();

    const name = nameRef.value.trim();
    const isNameValid = name.length > 1;
    const isEmailValid = EMAIL_PATTERN.test(emailRef.value.trim());

    setFieldError(nameRef, isNameValid ? '' : 'Please enter your name.');
    setFieldError(emailRef, isEmailValid ? '' : 'Please enter a valid email.');

    if (!isNameValid || !isEmailValid) {
      (isNameValid ? emailRef : nameRef).focus();
      return;
    }

    customerRef.textContent = name.split(' ')[0];
    orderFormRef.classList.add('is-sent');
    clearBasket();
    orderFormRef.reset();
  });

  orderFormRef.addEventListener('input', event => {
    if (event.target.closest('.js-order-field.is-invalid')) {
      setFieldError(event.target, '');
    }
  });

  orderAgainRef.addEventListener('click', () => {
    orderFormRef.classList.remove('is-sent');
    document.getElementById('products')?.scrollIntoView();
  });
}
