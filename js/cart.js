
const cart = [];

const cartToggle = document.getElementById('cartToggle');
const cartClose = document.getElementById('cartClose');
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');

function openCart() {
  cartPanel.classList.add('active');
  cartOverlay.classList.add('active');
  cartPanel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('cart-open');
}

function closeCart() {
  cartPanel.classList.remove('active');
  cartOverlay.classList.remove('active');
  cartPanel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('cart-open');
}

function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name,
      price,
      quantity: 1
    });
  }

  updateCart();

  const button = document.querySelector(
    `.add-to-cart[data-name="${name}"]`
  );

  if (button) {
    const originalText = button.textContent;
    button.textContent = 'ADDED ✓';

    setTimeout(() => {
      button.textContent = originalText;
    }, 1000);
  }
}

function removeFromCart(name) {
  const index = cart.findIndex(item => item.name === name);

  if (index !== -1) {
    cart.splice(index, 1);
  }

  updateCart();
}

function changeQuantity(name, amount) {
  const item = cart.find(product => product.name === name);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(name);
    return;
  }

  updateCart();
}

function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

function updateCart() {
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = `₴${getCartTotal()}`;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="cart-empty">
        Your bag is currently empty.
      </p>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>₴${item.price} × ${item.quantity}</p>
        <strong>₴${item.price * item.quantity}</strong>
      </div>

      <div class="cart-controls">
        <button
          type="button"
          data-action="decrease"
          data-name="${item.name}"
          aria-label="Decrease quantity"
        >−</button>

        <span>${item.quantity}</span>

        <button
          type="button"
          data-action="increase"
          data-name="${item.name}"
          aria-label="Increase quantity"
        >+</button>
      </div>

      <button
        type="button"
        class="remove-item"
        data-action="remove"
        data-name="${item.name}"
      >Remove</button>
    </div>
  `).join('');
}

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (name && Number.isFinite(price) && price > 0) {
      addToCart(name, price);
    }
  });
});

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

cartItems.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');

  if (!button) return;

  const name = button.dataset.name;
  const action = button.dataset.action;

  if (action === 'increase') changeQuantity(name, 1);
  if (action === 'decrease') changeQuantity(name, -1);
  if (action === 'remove') removeFromCart(name);
});

checkoutButton.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your bag is empty!');
    return;
  }

  const order = cart.map(item =>
    `${item.name} × ${item.quantity} = ₴${item.price * item.quantity}`
  ).join('\n');

  alert(
    `YOUR EMBER ORDER\n\n${order}\n\nTOTAL: ₴${getCartTotal()}\n\nCheckout is not connected yet.`
  );
});

updateCart();
