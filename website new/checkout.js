document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalAmountElement = document.getElementById("total-amount");
  const checkoutForm = document.getElementById("checkout-form");

  // Load cart items from local storage
  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
      totalAmountElement.textContent = "0.00";
      return;
    }

    let totalAmount = 0;
    cartItemsContainer.innerHTML = cart
      .map((item) => {
        totalAmount += item.price * item.quantity;
        return `
          <div class="cart-item">
            <p><strong>${item.name}</strong></p>
            <p>Price: Rs${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: Rs${(item.price * item.quantity).toFixed(2)}</p>
            <button class="decrease-quantity" data-item="${item.name}">-</button>
          </div>
          <hr />
        `;
      })
      .join("");

    totalAmountElement.textContent = totalAmount.toFixed(2);

    // Add event listeners to decrease quantity buttons
    const decreaseButtons = document.querySelectorAll(".decrease-quantity");
    decreaseButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const itemName = button.dataset.item;
        decreaseCartItem(itemName);
      });
    });
  };

  // Decrease Cart Item Quantity
  const decreaseCartItem = (itemName) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemIndex = cart.findIndex((item) => item.name === itemName);
    if (itemIndex !== -1) {
      cart[itemIndex].quantity -= 1;
      if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1); // Remove item if quantity is 0
      }
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems(); // Reload cart items after updating
  };

  // Handle form submission
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Simulate payment processing
    alert("Processing payment...");

    // Prepare order details
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    const orderDetails = {
      name: document.getElementById("card-name").value,
      cardNumber: document.getElementById("card-number").value,
      expiryDate: document.getElementById("expiry-date").value,
      cvv: document.getElementById("cvv").value,
      cart: cart,
      totalAmount: totalAmount,
    };

    // Send order details to the backend
    fetch("http://localhost/save_order.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderDetails),
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to save order details.");
        }
      })
      .then((data) => {
        console.log(data.message); // Log success message
        alert("Payment successful! Thank you for your order.");
        
        // Clear the cart after successful payment
        localStorage.removeItem("cart");

        // Redirect to a confirmation page or home page
        window.location.href = "index.html";
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("An error occurred while saving your order. Please try again.");
      });
  });

  // Load cart items on page load
  loadCartItems();
});