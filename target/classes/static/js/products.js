// ================= GLOBAL PRODUCTS =================

let allProducts = [];

// ================= LOAD PRODUCTS =================

async function loadProducts() {

    try {

        // Fetch products from backend API
        const response =
            await fetch('/api/products');

        // Convert response to JSON
        allProducts =
            await response.json();

        // Display products
        displayProducts(allProducts);

    } catch(error) {

        console.log(
            "Error loading products",
            error
        );
    }
}

// ================= DISPLAY PRODUCTS =================

function displayProducts(products) {

    const productList =
        document.getElementById(
            'product-list'
        );

    // Clear previous products
    productList.innerHTML = "";

    // Loop through products
    products.forEach(product => {

        productList.innerHTML += `

        <div class="product-card"
             onclick="openProduct(${product.id})">

            <!-- Product Image -->
            <img src="${product.imageUrl}"
                 alt="${product.title}">

            <!-- Product Title -->
            <h3>${product.title}</h3>

            <!-- Price -->
            <p class="price">

                ₹${product.price}

            </p>

            <!-- Discount -->
            <p class="discount">

                ${product.discount}% OFF

            </p>

            <!-- Rating -->
            <p>

                ⭐ ${product.rating}

            </p>

            <!-- BUTTONS -->
            <div class="product-buttons">

                <!-- Add To Cart -->
                <button onclick="event.stopPropagation();
                                 addToCart(${product.id})">

                    Add To Cart

                </button>

                <!-- Wishlist -->
                <button class="wishlist-btn"
                        onclick="event.stopPropagation();
                                 addToWishlist(${product.id})">

                    ❤️

                </button>

            </div>

        </div>

        `;
    });
}

// ================= SEARCH PRODUCTS =================

function searchProducts() {

    const keyword =
        document.getElementById(
            "searchInput"
        ).value.toLowerCase();

    const filteredProducts =
        allProducts.filter(product =>

            product.title
                   .toLowerCase()
                   .includes(keyword)

            ||

            product.category
                   .toLowerCase()
                   .includes(keyword)
        );

    // Display filtered products
    displayProducts(filteredProducts);
}
// ================= FILTER CATEGORY =================

function filterCategory(category) {

    const filteredProducts =

        allProducts.filter(product =>

            product.category === category
        );

    // Display filtered products
    displayProducts(filteredProducts);
}
// ================= ADD TO CART =================

function addToCart(productId) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    // Add product
    cart.push(productId);

    // Save cart
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    // Update cart count
    updateCartCount();

    alert("Product added to cart");
}

// ================= UPDATE CART COUNT =================

function updateCartCount() {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

    const cartCount =
        document.getElementById(
            "cart-count"
        );

    if(cartCount){

        cartCount.innerText =
            cart.length;
    }
}

// ================= ADD TO WISHLIST =================

function addToWishlist(productId) {

    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    // Avoid duplicate products
    if(!wishlist.includes(productId)) {

        wishlist.push(productId);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        alert("Added to Wishlist");
    }
}

// ================= OPEN PRODUCT DETAILS =================

function openProduct(productId) {

    window.location.href =
        "/product-details?id=" + productId;
}

// ================= SEARCH EVENT =================

const searchInput =
    document.getElementById(
        "searchInput"
    );

if(searchInput){

    searchInput.addEventListener(
        "keyup",
        searchProducts
    );
}

// ================= INITIAL LOAD =================

loadProducts();

updateCartCount();