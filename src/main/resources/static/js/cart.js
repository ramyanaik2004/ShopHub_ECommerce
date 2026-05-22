// ================= LOAD CART =================

async function loadCart() {

    // Get cart data
    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    // Cart container
    const cartItems =
        document.getElementById(
            "cart-items"
        );

    // Total
    let total = 0;

    // Clear old items
    cartItems.innerHTML = "";

    // Fetch products
    const response =
        await fetch('/api/products');

    const products =
        await response.json();

    // Get products in cart
    const cartProducts =
        products.filter(product =>
            cart.includes(product.id)
        );

    // No products
    if(cartProducts.length === 0){

        cartItems.innerHTML = `

            <h2>
                Cart is Empty
            </h2>

        `;

        document.getElementById(
            "cart-total"
        ).innerText = 0;

        return;
    }

    // Display products
    cartProducts.forEach(product => {

        total += product.price;

        cartItems.innerHTML += `

        <div class="product-card">

            <img src="${product.imageUrl}">

            <h3>${product.title}</h3>

            <p class="price">

                ₹${product.price}

            </p>

            <p>

                ⭐ ${product.rating}

            </p>

            <button onclick="removeFromCart(${product.id})">

                Remove

            </button>

        </div>

        `;
    });

    // Update total
    document.getElementById(
        "cart-total"
    ).innerText = total;
}

// ================= REMOVE =================

function removeFromCart(productId) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    // Remove product
    cart =
        cart.filter(
            id => id !== productId
        );

    // Save updated cart
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    // Reload
    loadCart();
}

// ================= INITIAL LOAD =================

loadCart();