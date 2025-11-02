let cart = [];

function addToCart(name, price) {
  const cartDrawer = document.getElementById("cart-drawer");
  const cartItemsList = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("empty-msg");

  // Add to cart
  cart.push({ name, price });

  // Refresh the cart list
  cartItemsList.innerHTML = "";
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItemsList.appendChild(li);
  });

  // Show cart and update count
  emptyMsg.classList.add("hidden");
  document.getElementById("cart-count").textContent = cart.length;
  cartDrawer.classList.remove("hidden");
}

function toggleCart() {
  const drawer = document.getElementById("cart-drawer");
  drawer.classList.toggle("hidden");
}
