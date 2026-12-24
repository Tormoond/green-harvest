import {
  changeQuantity,
  getSelectedProducts,
  getTotalPrice,
  getTotalQuantity,
  onBasketChange,
} from './basket';
import { formatPrice } from './format-price';

const cartListRef = document.querySelector('.js-cart-list');
const cartTotalRef = document.querySelector('.js-cart-total');
const basketCountRef = document.querySelector('.js-basket-count');

const createCartItem = ({ id, name, price, image, quantity }) => `
  <li class="cart-item">
    <span class="cart-photo"><img class="cart-image" src="${image}" alt="" /></span>
    <div>
      <b class="cart-name">${name}</b>
      <small class="cart-price">${formatPrice(price)} / kg</small>
    </div>
    <div class="quantity cart-quantity" role="group" aria-label="${name} quantity">
      <button class="quantity-button" type="button" data-id="${id}" data-step="-1" aria-label="Remove 1 kg">−</button>
      <output class="quantity-value">${quantity}</output>
      <button class="quantity-button" type="button" data-id="${id}" data-step="1" aria-label="Add 1 kg">+</button>
    </div>
  </li>`;

const EMPTY_CART = `
  <li class="cart-empty">
    Your basket is empty —
    <a class="cart-empty-link js-cart-close" href="#products">pick some vegetables</a>.
  </li>`;

const updateBasketCount = () => {
  const count = String(getTotalQuantity());
  if (basketCountRef.textContent === count) return;

  basketCountRef.textContent = count;
  basketCountRef.classList.remove('is-bumped');
  void basketCountRef.offsetWidth; // перезапускає анімацію
  basketCountRef.classList.add('is-bumped');
};

if (cartListRef && cartTotalRef && basketCountRef) {
  cartListRef.addEventListener('click', event => {
    const stepRef = event.target.closest('[data-step]');
    if (stepRef) {
      changeQuantity(stepRef.dataset.id, Number(stepRef.dataset.step));
    }
  });

  onBasketChange(() => {
    cartListRef.innerHTML =
      getSelectedProducts().map(createCartItem).join('') || EMPTY_CART;
    cartTotalRef.textContent = formatPrice(getTotalPrice());
    updateBasketCount();
  });
}
