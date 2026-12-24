import { changeQuantity, getProduct, onBasketChange } from './basket';

const productsListRef = document.querySelector('.js-products-list');

if (productsListRef) {
  const productRefs = [...productsListRef.querySelectorAll('.js-product')];

  productsListRef.addEventListener('click', event => {
    const productRef = event.target.closest('.js-product');
    if (!productRef) return;

    const { id } = productRef.dataset;
    const stepRef = event.target.closest('[data-step]');

    if (event.target.closest('.js-product-add')) changeQuantity(id, 1);
    if (stepRef) changeQuantity(id, Number(stepRef.dataset.step));
  });

  onBasketChange(() => {
    productRefs.forEach(productRef => {
      const { quantity } = getProduct(productRef.dataset.id);

      productRef.classList.toggle('is-selected', quantity > 0);
      productRef.querySelector(
        '.js-product-quantity'
      ).textContent = `${quantity} kg`;
    });
  });
}
