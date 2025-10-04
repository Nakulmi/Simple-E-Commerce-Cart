// Run the code only after the HTML content is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Sample products list
    const products = [
        { id: 1, name: "Product 1", price: 29.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 59.999 },
    ];

    // Array to store cart items
    let cart = [];

    // Load cart data from localStorage on page load
    function loadCart() {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            cart.push(...JSON.parse(savedCart)); // Spread saved items into cart
        }
    }

    // Get DOM elements
    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart");
    const cartTotalMessage = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");
    const checkOutBtn = document.getElementById("checkout-btn");

    // Display all products on the page
    products.forEach((product) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");
        productDiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id="${product.id}">Add to cart</button>
        `;
        productList.appendChild(productDiv);
    });

    // Add product to cart when "Add to cart" button is clicked
    productList.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const productId = parseInt(e.target.getAttribute("data-id")); // Get product ID
            const product = products.find((p) => p.id === productId); // Find product by ID
            addToCart(product);
        }
    });

    // Push selected product to cart
    function addToCart(product) {
        cart.push(product);
        saveCart();    // Save updated cart
        renderCart();  // Re-render cart on screen
    }

    // Show cart items in the DOM
    function renderCart() {
        cartItems.innerText = ""; // Clear previous cart display
        let totalPrice = 0;

        if (cart.length > 0) {
            console.log(cart);
            
            emptyCartMessage.classList.add("hidden");   // Hide "empty cart" message
            cartTotalMessage.classList.remove("hidden"); // Show total section

            // Loop through cart items
            cart.forEach((item, index) => {
                totalPrice += item.price; // Add up total price
                const cartItem = document.createElement("div");
                cartItem.classList.add("cart");
                cartItem.innerHTML = `
                <span>${item.name} - $${item.price.toFixed(2)}</span>
                <button data-index="${index}">Remove</button>
                `;
                cartItems.appendChild(cartItem);
            });

            // Show total price
            totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
        } 
        else {  
            // If cart is empty
            emptyCartMessage.classList.remove("hidden");
            totalPriceDisplay.textContent = `$0.00`;
        }
    }

    // Handle remove button click
    cartItems.addEventListener("click", (e) => {
        if(e.target.tagName === "BUTTON"){
            const removeIndex = parseInt(e.target.getAttribute("data-index")); // Get item index
            removeFromCart(removeIndex);
        }
    });

    // Remove item from cart
    function removeFromCart(index) {
        cart.splice(index, 1); // Remove 1 item from cart array
        saveCart();            // Save updated cart
        renderCart();          // Update cart display
    }

    // Checkout button - clears the cart
    checkOutBtn.addEventListener("click", () => {
        cart.length = 0; // Empty the cart
        saveCart();      // Save empty cart to localStorage
        alert("Checkout successfully");
        renderCart();    // Update UI
    });

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Initialize: load saved cart and render it
    loadCart();
    renderCart();
});
