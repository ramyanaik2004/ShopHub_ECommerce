// ================= LOAD WISHLIST =================

async function loadWishlist() {

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    const wishlistItems =
        document.getElementById(
            "wishlist-items"
        );

    wishlistItems.innerHTML = "";

    const response =
        await fetch('/api/products');

    const products =
        await response.json();

    const wishlistProducts =
        products.filter(product =>
            wishlist.includes(product.id)
        );

    wishlistProducts.forEach(product => {

        wishlistItems.innerHTML += `

        <div class="product-card">

            <img src="${product.imageUrl}">

            <h3>${product.title}</h3>

            <p class="price">

                ₹${product.price}

            </p>

            <button onclick="removeWishlist(${product.id})">

                Remove

            </button>

        </div>

        `;
    });
}

// ================= REMOVE =================

function removeWishlist(productId) {

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    wishlist =
        wishlist.filter(
            id => id !== productId
        );

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    loadWishlist();
}

loadWishlist();