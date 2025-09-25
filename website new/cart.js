// Update Cart Count
const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById("cart-count").textContent = cartCount;
};

// Call updateCartCount whenever the cart is modified
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount(); // Initialize the cart count on page load

  const cartIcon = document.getElementById("cart-icon");
  const cartModal = document.getElementById("cart-modal");
  const closeModal = document.getElementById("close-modal");
  const cartItemsContainer = document.getElementById("cart-items");
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  // Add to Cart Functionality
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const itemName = button.dataset.item;
      const itemPrice = parseFloat(button.dataset.price);

      // Save cart item to local storage or backend
      saveCartItem({ name: itemName, price: itemPrice, quantity: 1 });

      // Update cart count
      updateCartCount();
    });
  });

  // Save Cart Item to Local Storage or Backend
  const saveCartItem = (cartItem) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((item) => item.name === cartItem.name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push(cartItem);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartModal();
  };

  // Decrease Cart Item Quantity
  const decreaseCartItem = (itemName) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemIndex = cart.findIndex((item) => item.name === itemName);
    if (itemIndex !== -1) {
      cart[itemIndex].quantity -= 1;
      if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
      }
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartModal();
    updateCartCount(); // Update cart count after decreasing quantity
  };

  // Update Cart Modal
  const updateCartModal = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <p><strong>${item.name}</strong></p>
          <p>Price: Rs${item.price}</p>
          <p>Quantity: ${item.quantity}</p>
          <button class="decrease-quantity" data-item="${item.name}">-</button>
        </div>
        <hr />
      `
      )
      .join("");

    // Add a Checkout Button
    cartItemsContainer.innerHTML += `
      <button id="checkout-button" class="checkout-button">Checkout</button>
    `;

    // Add event listeners to decrease quantity buttons
    const decreaseButtons = document.querySelectorAll(".decrease-quantity");
    decreaseButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const itemName = button.dataset.item;
        decreaseCartItem(itemName);
      });
    });

    // Add event listener to the Checkout Button
    const checkoutButton = document.getElementById("checkout-button");
    checkoutButton.addEventListener("click", () => {
      window.location.href = "checkout.html"; // Redirect to the checkout page
    });
  };

  // Open the cart modal
  cartIcon.addEventListener("click", () => {
    updateCartModal();
    cartModal.style.display = "flex";
  });

  // Close the cart modal
  closeModal.addEventListener("click", () => {
    cartModal.style.display = "none";
  });

  // Close the modal when clicking outside the modal content
  window.addEventListener("click", (event) => {
    if (event.target === cartModal) {
      cartModal.style.display = "none";
    }
  });
});