document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: 1, name: "Product 1", price: 29.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 59.999 },
    ];

    let cart = [];

    // Load cart from localStorage on page load
    function loadCart() {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            cart.push(...JSON.parse(savedCart));
        }
    }

    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart");
    const cartTotalMessage = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");
    const checkOutBtn = document.getElementById("checkout-btn");

    products.forEach((product) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");
        productDiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id="${product.id}">Add to cart</button>
        `;
        productList.appendChild(productDiv);
    });

    productList.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            const productId = parseInt(e.target.getAttribute("data-id"));
            const product = products.find((p) => p.id === productId);
            addToCart(product);
        }
    });

    function addToCart(product) {
        cart.push(product);
        saveCart();
        renderCart();
    }

    function renderCart() {
        cartItems.innerText = "";
        let totalPrice = 0;

        if (cart.length > 0) {
            console.log(cart);
            
            emptyCartMessage.classList.add("hidden");
            cartTotalMessage.classList.remove("hidden");

            cart.forEach((item, index) => {
                totalPrice += item.price;
                const cartItem = document.createElement("div");
                cartItem.classList.add("cart")
                cartItem.innerHTML = `
                <span>${item.name} - $${item.price.toFixed(2)}</span>
                <button data-index="${index}">Remove</button>
                `;
                cartItems.appendChild(cartItem);
            });
            totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
        } 
        else {  
            emptyCartMessage.classList.remove("hidden");
            totalPriceDisplay.textContent = `$0.00`;
        }
    }

    cartItems.addEventListener("click", (e) => {
        if(e.target.tagName === "BUTTON"){
            const removeIndex = parseInt(e.target.getAttribute("data-index"));
            removeFromCart(removeIndex);
        }
    })

    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    }

    checkOutBtn.addEventListener("click", () => {
        cart.length = 0;
        saveCart(); // Save empty cart to localStorage
        alert("Checkout successfully");
        renderCart();
    });

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Load cart data and render on page load
    loadCart();
    renderCart();
});
