
const cart = [];

function addToCart(name, price) {
  const item = cart.find(product => product.name === name);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({
      name,
      price,
      quantity: 1
    });
  }

  console.log('Cart:', cart);
  console.log('Total:', getCartTotal());
}

function removeFromCart(name) {
  const index = cart.findIndex(product => product.name === name);

  if (index !== -1) {
    cart.splice(index, 1);
  }

  console.log('Cart:', cart);
  console.log('Total:', getCartTotal());
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

function getCartItems() {
  return cart.map(item => ({ ...item }));
}

function clearCart() {
  cart.length = 0;

  console.log('Cart cleared');
}

