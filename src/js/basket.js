// Стан кошика: товари беруться з карток каталогу, кількість — з localStorage
import { showToast } from './toast';

const STORAGE_KEY = 'gh-basket';
const MAX_QUANTITY = 20;

const products = new Map();
const listeners = [];

document.querySelectorAll('.js-product').forEach(productRef => {
  const { id, name, price } = productRef.dataset;

  products.set(id, {
    id,
    name,
    price: Number(price),
    image: productRef.querySelector('.js-product-image').src,
    quantity: 0,
  });
});

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

    Object.entries(saved).forEach(([id, quantity]) => {
      if (products.has(id)) products.get(id).quantity = quantity;
    });
  } catch {
    // Сховище недоступне або пошкоджене — починаємо з порожнього кошика
  }
};

const save = () => {
  try {
    const selected = getSelectedProducts().map(({ id, quantity }) => [
      id,
      quantity,
    ]);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(Object.fromEntries(selected))
    );
  } catch {
    // Без сховища кошик живе до перезавантаження сторінки
  }
};

const update = () => {
  listeners.forEach(listener => listener());
  save();
};

export const getProduct = id => products.get(id);

export const getSelectedProducts = () =>
  [...products.values()].filter(({ quantity }) => quantity > 0);

export const getTotalQuantity = () =>
  getSelectedProducts().reduce((sum, { quantity }) => sum + quantity, 0);

export const getTotalPrice = () =>
  getSelectedProducts().reduce(
    (sum, { quantity, price }) => sum + quantity * price,
    0
  );

export const changeQuantity = (id, step) => {
  const product = products.get(id);
  if (!product) return;

  const previous = product.quantity;
  product.quantity = Math.max(0, Math.min(MAX_QUANTITY, previous + step));

  if (previous === 0 && product.quantity > 0) {
    showToast(`${product.name} added to basket`);
  }
  update();
};

export const clearBasket = () => {
  products.forEach(product => {
    product.quantity = 0;
  });
  update();
};

// Викликає listener одразу та після кожної зміни кошика
export const onBasketChange = listener => {
  listeners.push(listener);
  listener();
};

load();
