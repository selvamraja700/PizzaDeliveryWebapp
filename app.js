let cart = [];
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsList = document.getElementById("cart-items");
const emptyMsg = document.getElementById("empty-msg");
const cartCount = document.getElementById("cart-count");

// Total Summary
const totalSummary = document.createElement("div");
totalSummary.id = "cart-summary";
totalSummary.className = "mt-4 pt-3 border-t border-gray-300 text-sm text-gray-800 font-semibold flex flex-col gap-1";
cartDrawer.appendChild(totalSummary);

// ✅ Button Wrapper (for responsive layout)
const buttonWrapper = document.createElement("div");
buttonWrapper.className = "mt-4 flex flex-col sm:flex-row gap-3 sm:justify-between";

// Clear Cart Button
const clearCartBtn = document.createElement("button");
clearCartBtn.textContent = "🗑 Clear Cart";
clearCartBtn.className = "bg-gray-200 hover:bg-red-500 hover:text-white text-gray-700 px-4 py-2 rounded text-sm transition";
clearCartBtn.onclick = () => {
  cart = [];
  updateCartUI();
};

// Checkout Button
const checkoutBtn = document.createElement("button");
checkoutBtn.textContent = "🧾 Checkout";
checkoutBtn.className = "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition";
checkoutBtn.onclick = () => {
  localStorage.setItem("checkoutCart", JSON.stringify(cart));
  window.location.href = "checkout.html";
};

// Append both buttons to wrapper
buttonWrapper.appendChild(clearCartBtn);
buttonWrapper.appendChild(checkoutBtn);
cartDrawer.appendChild(buttonWrapper);

// Toggle Cart Drawer
function toggleCart() {
  cartDrawer.classList.toggle("hidden");
}

// Add to Cart
function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  updateCartUI();

  // Animate Cart Icon
  cartCount.classList.add("animate-bounce");
  setTimeout(() => cartCount.classList.remove("animate-bounce"), 500);
}

// Update Cart UI
function updateCartUI() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalItems = cart.length;

  cartCount.textContent = totalQuantity;
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    emptyMsg.style.display = "block";
    totalSummary.textContent = "";
    clearCartBtn.style.display = "none";
    checkoutBtn.style.display = "none";
    return;
  }

  emptyMsg.style.display = "none";
  clearCartBtn.style.display = "inline-block";
  checkoutBtn.style.display = "inline-block";

  let totalPrice = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-100 px-2 py-1 rounded shadow-sm";

    const nameDiv = document.createElement("div");
    nameDiv.innerHTML = `<span class="font-medium">${index + 1}. ${item.name} x${item.quantity}</span>`;

    const actionDiv = document.createElement("div");
    actionDiv.className = "flex items-center gap-2";

    const priceSpan = document.createElement("span");
    priceSpan.className = "text-red-500 font-semibold";
    priceSpan.textContent = `₹${item.price * item.quantity}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "➖";
    removeBtn.className = "text-red-600 hover:text-white hover:bg-red-500 bg-white border border-red-500 rounded px-2 py-0.5 transition";
    removeBtn.onclick = () => {
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        cart.splice(index, 1);
      }
      updateCartUI();
    };

    actionDiv.appendChild(priceSpan);
    actionDiv.appendChild(removeBtn);

    li.appendChild(nameDiv);
    li.appendChild(actionDiv);
    cartItemsList.appendChild(li);

    totalPrice += item.price * item.quantity;
  });

  totalSummary.innerHTML = `
    <span>📦 Total Items: <strong>${totalItems}</strong></span>
    <span>💰 Total Price: <strong>₹${totalPrice}</strong></span>
  `;
}
