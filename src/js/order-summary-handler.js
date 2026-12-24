import { getSelectedProducts, getTotalPrice, onBasketChange } from './basket';
import { formatPrice } from './format-price';

const orderSummaryRef = document.querySelector('.js-order-summary');

const createSummaryItem = ({ name, quantity, price }) => `
  <li class="order-summary-item">
    <span>${name} × ${quantity} kg</span>
    <span class="order-summary-price">${formatPrice(quantity * price)}</span>
  </li>`;

const createSummary = products => `
  <ul class="order-summary-list">${products
    .map(createSummaryItem)
    .join('')}</ul>
  <div class="order-summary-total">
    <span>Basket total</span>
    <span class="order-summary-value">${formatPrice(getTotalPrice())}</span>
  </div>`;

const EMPTY_SUMMARY = `
  <p class="order-summary-empty">
    Your basket is empty.
    <a class="order-summary-link" href="#products">Choose vegetables</a> first,
    or just leave a comment and we’ll suggest a box.
  </p>`;

if (orderSummaryRef) {
  onBasketChange(() => {
    const products = getSelectedProducts();
    orderSummaryRef.innerHTML = products.length
      ? createSummary(products)
      : EMPTY_SUMMARY;
  });
}
