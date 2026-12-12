const products = [
    // CLOTHING
    {id:1, name:"Lavender Knit Sweater", category:"Clothing", price:189000, image:"photo-1434389677669-e08b4cac3105", badge:"NEW"},
    {id:2, name:"White Cotton Shirt", category:"Clothing", price:149000, image:"photo-1598033129183-c4f50c736f10", badge:"NEW"},
    {id:3, name:"Classic Blazer", category:"Clothing", price:329000, image:"photo-1591047139829-d91aecb6caea", badge:""},
    {id:4, name:"Casual Denim Jeans", category:"Clothing", price:219000, image:"photo-1541099649105-f69ad21f3246", badge:"POPULAR"},
    {id:5, name:"Beige Cardigan", category:"Clothing", price:199000, image:"photo-1576566588028-4147f3842f27", badge:""},
    {id:6, name:"Summer Dress", category:"Clothing", price:259000, image:"photo-1595777457583-95e059d581b8", badge:"NEW"},
    {id:7, name:"Basic T-Shirt", category:"Clothing", price:89000, image:"photo-1521572163474-6864f9cf17ab", badge:""},
    {id:8, name:"Pink Knitwear", category:"Clothing", price:179000, image:"photo-1578587018452-892bacefd3f2", badge:"NEW"},
    {id:9, name:"Winter Coat", category:"Clothing", price:399000, image:"photo-1539533018447-63fcce2678e3", badge:"POPULAR"},
    {id:10, name:"Oversize Shirt", category:"Clothing", price:159000, image:"photo-1598554747436-c9293d6a588f", badge:""},
    {id:11, name:"Oversize Hoodie", category:"Clothing", price:239000, image:"photo-1556821840-3a63f95609a7", badge:"NEW"},
    {id:12, name:"Classic Skirt", category:"Clothing", price:169000, image:"photo-1583496661160-fb5886a0aaaa", badge:""},

    // BAGS
    {id:13, name:"Classic Mini Bag", category:"Bags", price:249000, image:"photo-1584917865442-de89df76afd3", badge:"POPULAR"},
    {id:14, name:"Shoulder Bag", category:"Bags", price:215000, image:"photo-1590874103328-eac38a683ce7", badge:""},
    {id:15, name:"Elegant Handbag", category:"Bags", price:350000, image:"photo-1566150905458-1bf1fc113f0d", badge:"NEW"},
    {id:16, name:"Mini Shoulder Bag", category:"Bags", price:229000, image:"photo-1591561954557-26941169b49e", badge:""},
    {id:17, name:"Leather Handbag", category:"Bags", price:319000, image:"photo-1548036328-c9fa89d128fa", badge:"NEW"},
    {id:18, name:"Everyday Tote Bag", category:"Bags", price:179000, image:"photo-1597633125097-5a2930c3b025", badge:"POPULAR"},
    {id:19, name:"Minimal Bag", category:"Bags", price:199000, image:"photo-1584917865442-de89df76afd3", badge:""},

    // SHOES
    {id:20, name:"Elegant Shoes", category:"Shoes", price:320000, image:"photo-1543163521-1bf539c55dd2", badge:"NEW"},
    {id:21, name:"White Sneakers", category:"Shoes", price:299000, image:"photo-1542291026-7eec264c27ff", badge:"SALE"},
    {id:22, name:"Classic Heels", category:"Shoes", price:275000, image:"photo-1515347619252-60a4bf4fff4f", badge:""},
    {id:23, name:"Casual Sneakers", category:"Shoes", price:289000, image:"photo-1460353581641-37baddab0fa2", badge:""},
    {id:24, name:"Elegant Sandals", category:"Shoes", price:199000, image:"photo-1562273138-f46be4ebdf33", badge:"SALE"},
    {id:25, name:"Fashion Shoes", category:"Shoes", price:239000, image:"photo-1543163521-1bf539c55dd2", badge:"NEW"},

    // ACCESSORIES
    {id:26, name:"Minimal Jewelry", category:"Accessories", price:99000, image:"photo-1611652022419-a9419f74343d", badge:""},
    {id:27, name:"Silver Necklace", category:"Accessories", price:79000, image:"photo-1599643478518-a784e5dc4c8f", badge:""},
    {id:28, name:"Fashion Watch", category:"Accessories", price:189000, image:"photo-1523275335684-37898b6baf30", badge:"NEW"},
    {id:29, name:"Minimal Bracelet", category:"Accessories", price:69000, image:"photo-1611591437281-460bfbe1220a", badge:""},
    {id:30, name:"Black Sunglasses", category:"Accessories", price:119000, image:"photo-1511499767150-a48a237f0083", badge:""},
    {id:31, name:"Fashion Accessories", category:"Accessories", price:125000, image:"photo-1611652022419-a9419f74343d", badge:"POPULAR"},
    {id:32, name:"Classic Sunglasses", category:"Accessories", price:109000, image:"photo-1511499767150-a48a237f0083", badge:"NEW"}
];

// IMAGE URL
function imageUrl(id) {
    return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;
}

// PRICE FORMAT
function formatPrice(price) {
    return price.toLocaleString("uz-UZ") + " so'm";
}

// DATA
let cart = [];
let favorites = [];
let currentFilter = "All";
let showingFavorites = false;

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

// PRODUCT RENDER
function renderProducts() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filtered = products.filter(product => {
        const categoryMatch =
            currentFilter === "All" || product.category === currentFilter;

        const searchMatch =
            product.name.toLowerCase().includes(searchText);

        const favoriteMatch =
            !showingFavorites || favorites.includes(product.id);

        return categoryMatch && searchMatch && favoriteMatch;
    });

    document.getElementById("productTotal").textContent =
        filtered.length + " products";

    if (filtered.length === 0) {
        productGrid.innerHTML =
            `<p class="empty-message">No products found.</p>`;
        return;
    }

    productGrid.innerHTML = filtered.map(product => `
        <article class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${imageUrl(product.image)}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.style.display='none'">

                ${product.badge ?
                    `<span class="product-badge">${product.badge}</span>` : ""}

                <button class="heart-btn ${favorites.includes(product.id) ? "liked" : ""}"
                        data-heart="${product.id}"
                        aria-label="Favorite">
                    <i class="${favorites.includes(product.id) ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>
            </div>

            <div class="product-info">
                <small>${product.category}</small>
                <h3>${product.name}</h3>
                <p>${formatPrice(product.price)}</p>
            </div>
        </article>
    `).join("");
}

// FILTER BUTTONS
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        showingFavorites = false;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        renderProducts();
    });
});

// CATEGORY CARDS
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.category;
        showingFavorites = false;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.filter === currentFilter
            );
        });

        renderProducts();
        document.getElementById("shop").scrollIntoView();
    });
});

// SEARCH
searchInput.addEventListener("input", renderProducts);

document.getElementById("searchBtn").addEventListener("click", () => {
    document.getElementById("shop").scrollIntoView();
    searchInput.focus();
});

// FAVORITES
productGrid.addEventListener("click", event => {
    const heart = event.target.closest("[data-heart]");

    if (heart) {
        event.stopPropagation();

        const id = Number(heart.dataset.heart);

        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        updateCounts();
        renderProducts();
        return;
    }

    const card = event.target.closest(".product-card");

    if (card) {
        openProduct(Number(card.dataset.id));
    }
});

document.getElementById("favoriteBtn").addEventListener("click", () => {
    showingFavorites = !showingFavorites;
    currentFilter = "All";
    searchInput.value = "";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === "All");
    });

    renderProducts();
    document.getElementById("shop").scrollIntoView();
});

// PRODUCT MODAL
const productModal = document.getElementById("productModal");

function openProduct(id) {
    const product = products.find(item => item.id === id);

    document.getElementById("modalContent").innerHTML = `
        <div class="modal-product">
            <img src="${imageUrl(product.image)}"
                 alt="${product.name}"
                 onerror="this.style.display='none'">

            <div>
                <p class="eyebrow">${product.category}</p>
                <h2>${product.name}</h2>
                <p>
                    Discover your new favorite piece at APPLE SHOP.
                    A stylish choice for your everyday collection.
                </p>
                <div class="modal-price">${formatPrice(product.price)}</div>

                <button class="main-btn" id="modalAddCart">
                    ADD TO BAG <i class="fa-solid fa-bag-shopping"></i>
                </button>
            </div>
        </div>
    `;

    productModal.classList.add("show");
    document.body.style.overflow = "hidden";

    document.getElementById("modalAddCart").addEventListener("click", () => {
        addToCart(product.id);
        closeProductModal();
    });
}

function closeProductModal() {
    productModal.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("closeModal").addEventListener("click", closeProductModal);

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        closeProductModal();
    }
});

// CART
function addToCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML =
            `<p class="empty-message">Your bag is empty.</p>`;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return `
                <div class="cart-item">
                    <img src="${imageUrl(product.image)}" alt="${product.name}">
                    <div class="cart-item-info">
                        <h4>${product.name}</h4>
                        <p>${formatPrice(product.price)} × ${item.quantity}</p>
                        <button class="remove-item" data-remove="${product.id}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);

    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cartTotal").textContent = formatPrice(total);
    document.getElementById("cartCount").textContent = count;
}

document.getElementById("cartItems").addEventListener("click", event => {
    const removeButton = event.target.closest("[data-remove]");

    if (removeButton) {
        removeFromCart(Number(removeButton.dataset.remove));
    }
});

function updateCounts() {
    document.getElementById("favoriteCount").textContent = favorites.length;
}

// CART PANEL
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function openCart() {
    cartPanel.classList.add("show");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartPanel.classList.remove("show");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// CHECKOUT DEMO
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    alert("Thank you for shopping at APPLE SHOP! Checkout demo.");
});

// ESC KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
        closeProductModal();
    }
});

// START
renderProducts();
updateCart();
updateCounts();