//login Pop Up
const accountToggle = document.getElementById("accountToggle");
const loginPopup = document.getElementById("loginPopup");
const closeLogin = document.getElementById("closeLogin");

if (accountToggle && loginPopup && closeLogin) {

    // OPEN LOGIN POPUP
    accountToggle.addEventListener("click", function () {
        loginPopup.classList.add("show");
    });

    // CLOSE BUTTON
    closeLogin.addEventListener("click", function () {
        loginPopup.classList.remove("show");
    });

    // CLICK OUTSIDE TO CLOSE
    loginPopup.addEventListener("click", function (e) {
        if (e.target === loginPopup) {
            loginPopup.classList.remove("show");
        }
    });

}

// LOGIN FORM (only the Home page has it)
const loginForm = document.getElementById("loginForm");

if (loginForm) loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Login system is not connected yet.");
});

/* NEXORA - one script for Home, Product and Contact pages */

const FREE_SHIPPING_OVER = 2499;  // from your top banner
const DELIVERY_CHARGE = 99;       // change to your charge (use 0 for no charge)

/* Descriptions. A description is matched to a card by its picture.
   Name, price and picture are read from the card in Product.html. */
const products = [
    {
        name: "Premium Maroon Textured Casual Shirt",
        price: 999,
        image: "../HX/p1.jpg"
    },
    {
        name: "Premium Deep Wine Pocket Shirt",
        price: 899,
        image: "../HX/p2.jpg"
    },
    {
        name: "Premium Ivory Print Shirt",
        price: 999,
        image: "../HX/p3.jpg"
    },
    {
        name: "Premium Olive & Blue Stripe Resort Shirt",
        price: 849,
        image: "../HX/p4.jpg"
    },
    {
        name: "Premium Navy Botanical Print Shirt",
        price: 949,
        image: "../HX/p5.jpg"
    },
    {
        name: "Premium Off-White Explorer Print Shirt",
        price: 849,
        image: "../HX/p6.jpg"
    },
    {
        name: "Premium Pink Micro-Check Slim Fit",
        price: 899,
        image: "../HX/p7.jpg"
    },
    {
        name: "Premium Olive Green Solid Casual Shirt",
        price: 449,
        image: "../HX/p8.jpg"
    },
    {
        name: "Premium Forest Green & Beige Plaid Checked Shirt",
        price: 899,
        image: "../HX/p9.jpg"
    },
    {
        name: "Premium Olive Green & Cream Vertical Striped Resort Shirt",
        price: 999,
        image: "../HX/p10.jpg"
    },
    /*Tshirts */
    {
        name: "Charcoal Wolf Back Print T-Shirt",
        price: 449,
        image: "../HX/t1.jpg"
    },
    {
        name: "Black & White Abstract Print Oversized T-Shirt",
        price: 449,
        image: "../HX/t2.jpg"
    },
    {
        name: "White Misty Forest Print T-Shirt",
        price: 649,
        image: "../HX/t3.jpg"
    },
    {
        name: "Beige City Sketch Oversized T-Shirt",
        price: 599,
        image: "../HX/t4.jpg"
    },
    {
        name: "Grey & Black Signature Print T-Shirt",
        price: 449,
        image: "../HX/t5.jpg"
    },
    {
        name: "Olive Green Henley T-Shirt",
        price: 599,
        image: "../HX/t6.jpg"
    },
    {
        name: "Beige Oversized Minimal T-Shirt",
        price: 599,
        image: "../HX/t7.jpg"
    },
    {
        name: "Black Graphic Print T-Shirt",
        price: 549,
        image: "../HX/t8.jpg"
    },
    {
        name: "Colour-Block Casual T-Shirt",
        price: 549,
        image: "../HX/t9.jpg"
    },
    {
        name: "Charcoal Polo T-Shirt",
        price: 649,
        image: "../HX/t10.jpg"
    },
    /*Hoodies */
    {
        name: "Black Geometric Tiger Hoodie",
        price: 1499,
        image: "../HX/h1.jpg"
    },
    {
        name: "White Brooklyn 07 Varsity Hoodie",
        price: 1599,
        image: "../HX/h2.jpg"
    },
    {
        name: "Black Neon Cyber Cat Hoodie",
        price: 1699,
        image: "../HX/h3.jpg"
    },
    {
        name: "Grey Geometric Pattern Hoodie",
        price: 1799,
        image: "../HX/h4.jpg",
        description: ""
    },
    {
        name: "Black Pullover Hoodie",
        price: 1399,
        image: "../HX/h5.jpg",
        description: ""
    },
    {
        name: "Black Oversized Hoodie",
        price: 1399,
        image: "../HX/h6.jpg",
        description: ""
    },
    {
        name: "Black Pullover Hoodie",
        price: 1499,
        image: "../HX/h7.jpg",
        description: ""
    },
    {
        name: "Black Graphic Print Hoodie",
        price: 1599,
        image: "../HX/h8.jpg"
    },
    {
        name: "White Pullover Hoodie",
        price: 1599,
        image: "../HX/h9.jpg"
    },
    {
        name: "Colour-Block Streetwear Hoodie",
        price: 1699,
        image: "../HX/h10.jpg"
    },
    /*Cargo */
    {
        name: "Light Sage Multi-Pocket Cargo Pants",
        price: 1199,
        image: "../HX/j1.jpg"
    },
    {
        name: "Black Contrast-Stitch Carpenter Pants",
        price: 1299,
        image: "../HX/j2.jpg"
    },
    {
        name: "Grey Relaxed Cargo Pants",
        price: 1199,
        image: "../HX/j3.jpg"
    },
    {
        name: "Black Drawstring Cargo Pants",
        price: 1299,
        image: "../HX/j4.jpg"
    },
    {
        name: "Beige Straight Fit Cargo Pants",
        price: 1199,
        image: "../HX/j5.jpg"
    },
    {
        name: "Khaki Brown Drawstring Cargo Pants",
        price: 1099,
        image: "../HX/j6.jpg"
    },
    {
        name: "Grey Jogger-Style Cargo Pants",
        price: 1199,
        image: "../HX/j7.jpg"
    },
    {
        name: "Dark Brown Loose Fit Cargo Pants",
        price: 1299,
        image: "../HX/j8.jpg"
    },
    {
        name: "Black Slim Fit Cargo Pants",
        price: 1199,
        image: "../HX/j9.jpg"
    },
    {
        name: "Military Green Six-Pocket Cargo Pants",
        price: 1299,
        image: "../HX/j10.jpg"
    },
];


/* ========== SMALL HELPERS (do not delete) ========== */
const byId = id => document.getElementById(id);
const rupees = amount => "₹" + amount.toLocaleString("en-IN");
const safe = text => String(text).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));


/* ========== POPUPS ========== */
const POPUPS = ["product-modal", "cart-popup", "customer-popup", "confirm-popup", "success-popup"];

function closePopups() {
    POPUPS.forEach(id => byId(id).style.display = "none");
}
function showPopup(id) {
    closePopups();
    byId(id).style.display = "flex";
    byId(id).firstElementChild.scrollTop = 0;
}
function closeProduct() { closePopups(); }
function closeCart() { closePopups(); }
function closeCustomerDetails() { closePopups(); }


/* ========== PRODUCT POPUP ========== */
let selectedProduct = null;

/* read the details from a product card in Product.html */
function cardDetails(card) {
    const image = card.querySelector("img").getAttribute("src");
    const known = products.find(item => item.image === image);
    return {
        name: card.querySelector("h3").textContent.trim(),
        price: Number(card.querySelector("p").textContent.replace(/[^0-9.]/g, "")),
        image: image,
        description: card.dataset.description || (known ? known.description : "")
    };
}

function openProduct(index) {
    const card = document.querySelectorAll(".product-card")[index];
    if (!card) return;
    selectedProduct = cardDetails(card);

    byId("modal-image").src = selectedProduct.image;
    byId("modal-image").alt = selectedProduct.name;
    byId("modal-name").innerText = selectedProduct.name;
    byId("modal-price").innerText = rupees(selectedProduct.price);
    byId("modal-description").innerText = selectedProduct.description;
    byId("product-size").value = "";
    byId("quantity").value = 1;
    showPopup("product-modal");
}


/* ========== CART (saved, so it stays after refresh) ========== */
let cart = [];
try {
    const saved = JSON.parse(localStorage.getItem("nexora_shirts_cart"));
    if (Array.isArray(saved)) cart = saved;
} catch (error) { /* start with an empty cart */ }

function totals() {
    const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = !quantity || subtotal > FREE_SHIPPING_OVER ? 0 : DELIVERY_CHARGE;
    return { quantity, subtotal, delivery, total: subtotal + delivery };
}

function saveCart() {
    try { localStorage.setItem("nexora_shirts_cart", JSON.stringify(cart)); } catch (error) {}
    displayCart();
}

function addToCart() {
    const size = byId("product-size").value;
    const quantity = Number(byId("quantity").value);

    if (!selectedProduct) return alert("Please select a product!");
    if (!size) return alert("Please select a size!");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10)
        return alert("Select quantity between 1 and 10!");

    const same = cart.find(item => item.image === selectedProduct.image && item.size === size);
    if (same && same.quantity + quantity > 10) return alert("Maximum quantity is 10 for each size.");

    if (same) same.quantity += quantity;
    else cart.push({ ...selectedProduct, size, quantity });

    saveCart();
    openCart();
}

function displayCart() {
    const t = totals();
    if (byId("cart-count")) byId("cart-count").innerText = t.quantity;
    if (!byId("cart-items")) return;   // this page has no cart popup
    byId("cart-total").innerText = t.total.toLocaleString("en-IN");

    if (!cart.length) {
        byId("cart-items").innerHTML = "<p>Your cart is empty!</p>";
        return;
    }
    byId("cart-items").innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${safe(item.image)}" alt="${safe(item.name)}">
            <div class="cart-details">
                <h4>${safe(item.name)}</h4>
                <p>Size: ${safe(item.size)} | Price: ${rupees(item.price)}</p>
                <b>Subtotal: ${rupees(item.price * item.quantity)}</b>
                <div class="qty-row">
                    <button type="button" onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="changeQuantity(${index}, 1)">+</button>
                    <button type="button" class="remove-btn" onclick="removeCartItem(${index})">Remove</button>
                </div>
            </div>
        </div>`).join("") +
        `<p class="cart-summary">Delivery: ${t.delivery ? rupees(t.delivery) : "FREE"}</p>`;
}

function changeQuantity(index, step) {
    cart[index].quantity = Math.max(1, Math.min(10, cart[index].quantity + step));
    saveCart();
}
function removeCartItem(index) {
    cart.splice(index, 1);
    saveCart();
}
function openCart() {
    displayCart();
    showPopup("cart-popup");
}

/* cart icon at the top right (works on every page) */
const bagIcon = document.querySelector(".header-icons .fa-cart-shopping");
const cartLink = byId("cart-link") || (bagIcon && bagIcon.closest("a"));

if (cartLink) cartLink.addEventListener("click", function (event) {
    event.preventDefault();
    if (byId("cart-popup")) openCart();
    else location.href = "Product.html#cart";   // go to the shop page and open the cart
});


/* ========== CUSTOMER DETAILS ========== */
function openCustomerDetails() {
    if (!cart.length) return alert("Your cart is empty!");
    showPopup("customer-popup");
}

const fields = {
    "customer-name": v => v.length >= 3 && !/\d/.test(v) ? "" : "Enter your full name.",
    "customer-phone": v => /^[6-9]\d{9}$/.test(v) ? "" : "Enter a valid 10-digit mobile number.",
    "customer-email": v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email address.",
    "customer-house": v => v ? "" : "Enter your house or flat number.",
    "customer-street": v => v.length >= 3 ? "" : "Enter your street or area.",
    "customer-city": v => v.length >= 2 ? "" : "Enter your city.",
    "customer-state": v => v ? "" : "Select your state.",
    "customer-pin": v => /^[1-9]\d{5}$/.test(v) ? "" : "Enter a valid 6-digit PIN code.",
    "payment-method": v => v ? "" : "Select a payment method."
};
const value = id => byId(id).value.trim();

function checkField(id) {
    const message = fields[id](value(id));
    byId(id + "-error").innerText = message;
    byId(id).classList.toggle("invalid", message !== "");
    return message === "";
}

if (byId("customer-form")) byId("customer-form").addEventListener("input", function (event) {
    if (event.target.classList.contains("invalid")) checkField(event.target.id);
});

/* Review Order button */
if (byId("customer-form")) byId("customer-form").addEventListener("submit", function (event) {
    event.preventDefault();
    if (!cart.length) return alert("Your cart is empty!");

    const wrong = Object.keys(fields).filter(id => !checkField(id));
    if (wrong.length) {
        byId(wrong[0]).focus();
        alert("Please correct:\n" + wrong.map(id => "• " + fields[id](value(id))).join("\n"));
        return;
    }
    byId("confirm-details").innerHTML = orderHTML();
    showPopup("confirm-popup");
});


/* ========== CONFIRMATION AND SUCCESS POPUPS ========== */
function orderHTML() {
    const t = totals();
    return `
    <div class="summary-block">
        <h3>CUSTOMER DETAILS</h3>
        <p>${safe(value("customer-name"))}<br>${safe(value("customer-phone"))}<br>${safe(value("customer-email"))}</p>
    </div>
    <div class="summary-block">
        <h3>DELIVERY ADDRESS</h3>
        <p>${safe(value("customer-house"))}, ${safe(value("customer-street"))}<br>
        ${safe(value("customer-city"))}, ${safe(value("customer-state"))} - ${safe(value("customer-pin"))}</p>
    </div>
    <div class="summary-block">
        <h3>PRODUCTS</h3>
        ${cart.map(item => `<div class="summary-row"><span>${safe(item.name)} (${safe(item.size)}) × ${item.quantity}</span><span>${rupees(item.price * item.quantity)}</span></div>`).join("")}
    </div>
    <div class="summary-block">
        <h3>PAYMENT: ${safe(value("payment-method"))}</h3>
        <div class="summary-row"><span>Subtotal</span><span>${rupees(t.subtotal)}</span></div>
        <div class="summary-row"><span>Delivery</span><span>${t.delivery ? rupees(t.delivery) : "FREE"}</span></div>
        <div class="summary-row total"><span>Final Amount</span><span>${rupees(t.total)}</span></div>
    </div>`;
}

function editDetails() {
    showPopup("customer-popup");
}

/* Confirm Order button */
function placeOrder() {
    if (!cart.length) return closePopups();

    byId("order-id").innerText = "NXR-" + Date.now().toString(36).toUpperCase();
    byId("success-details").innerHTML = orderHTML();   // read details before clearing
    showPopup("success-popup");

    cart = [];
    saveCart();
    byId("customer-form").reset();
}


/* ========== NEWSLETTER ========== */
if (byId("newsletter-form")) byId("newsletter-form").addEventListener("submit", function (event) {
    event.preventDefault();
    byId("newsletter-message").innerText = "Thank you! (Demo: your email is not saved.)";
    this.reset();
});


/* ========== CONTACT FORM ========== */
if (byId("contactForm")) byId("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const status = byId("form-status");

    if (!value("name") || !value("message")) {
        status.style.color = "#b00020";
        status.innerText = "Please enter your name and message.";
        return;
    }
    status.style.color = "#2e7d32";
    status.innerText = "Thank you! This is a demo form, so your message was not sent. Please email support@nexora.com.";
    this.reset();
});


displayCart();

/* opened from the cart icon on another page */
if (location.hash === "#cart" && byId("cart-popup")){
    openCart();
    history.replaceState(null,"",location.pathname + location.search);
} 


/* ========== WISHLIST HEART ON PRODUCT IMAGES ========== */
let wishlist = [];
try {
    const savedWishes = JSON.parse(localStorage.getItem("nexora_wishlist"));
    if (Array.isArray(savedWishes)) wishlist = savedWishes;
} catch (error) { /* start with an empty wishlist */ }

/* each product is saved by its picture, because some names are the same */
const cardId = card => card.querySelector("img").getAttribute("src");
const heartId = heart => cardId(heart.closest(".product-card"));

function showHeart(heart) {
    const saved = wishlist.includes(heartId(heart));
    heart.classList.toggle("active", saved);
    heart.setAttribute("aria-pressed", saved);
    heart.innerHTML = '<i class="' + (saved ? "fa-solid" : "fa-regular") + ' fa-heart"></i>';
}

function toggleWish(event, heart) {
    event.stopPropagation();      /* do not open the product popup */
    const id = heartId(heart);
    wishlist = wishlist.includes(id)
        ? wishlist.filter(item => item !== id)
        : wishlist.concat(id);
    try { localStorage.setItem("nexora_wishlist", JSON.stringify(wishlist)); } catch (error) {}
    showHeart(heart);
}

/* keyboard: Enter or Space */
function wishKey(event, heart) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleWish(event, heart);
}

/* add the heart to any product card that does not have it in the HTML */
document.querySelectorAll(".product-card").forEach(function (card) {
    if (card.querySelector(".wish-icon")) return;
    const image = card.querySelector("img");
    const box = document.createElement("div");
    box.className = "image-box";
    image.before(box);
    box.append(image);

    const heart = document.createElement("span");
    heart.className = "wish-icon";
    heart.setAttribute("role", "button");
    heart.setAttribute("tabindex", "0");
    heart.setAttribute("aria-label", "Wishlist");
    heart.addEventListener("click", event => toggleWish(event, heart));
    heart.addEventListener("keydown", event => wishKey(event, heart));
    box.append(heart);
});

document.querySelectorAll(".wish-icon").forEach(showHeart);


/* ========== HEADER WISHLIST ICON AND POPUP ========== */
const bag = document.querySelector(".header-icons .fa-cart-shopping");
let wishLink = document.querySelector('.header-icons a[title="Wishlist"]');

/* add the header heart if this page does not have it */
if (!wishLink && bag) {
    wishLink = document.createElement("a");
    wishLink.href = "#";
    wishLink.title = "Wishlist";
    wishLink.setAttribute("aria-label", "Wishlist");
    wishLink.innerHTML = '<i class="fa-regular fa-heart"></i>';
    bag.closest("a").before(wishLink);
}

/* create the popup (only on the product page) */
if (document.getElementById("cart-popup")) {
    const popup = document.createElement("div");
    popup.id = "wish-popup";
    popup.className = "product-modal";
    popup.innerHTML =
        '<div class="cart-box">' +
        '<div class="cart-header"><h2>My Wishlist</h2>' +
        '<button type="button" id="wish-close" aria-label="Close">&#10007;</button></div>' +
        '<div id="wish-items"></div></div>';
    document.body.append(popup);
    POPUPS.push("wish-popup");     /* so it closes like the other popups */
    document.getElementById("wish-close").addEventListener("click", closePopups);
}

function displayWishlist() {
    const list = document.getElementById("wish-items");
    list.innerHTML = "";

    document.querySelectorAll(".product-card").forEach(function (card, index) {
        if (!wishlist.includes(cardId(card))) return;
        const name = card.querySelector("h3").textContent.trim();

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML =
            '<img alt=""><div class="cart-details"><h4></h4><p></p>' +
            '<div class="qty-row">' +
            '<button type="button" class="wish-view">View Details</button>' +
            '<button type="button" class="remove-btn">Remove</button>' +
            '</div></div>';
        row.querySelector("img").src = card.querySelector("img").src;
        row.querySelector("h4").textContent = name;
        row.querySelector("p").textContent = card.querySelector("p").textContent.trim();

        row.querySelector(".wish-view").addEventListener("click", function () {
            openProduct(index);
        });
        row.querySelector(".remove-btn").addEventListener("click", function () {
            removeWish(card);
        });
        list.append(row);
    });

    if (!list.children.length)
        list.innerHTML = "<p>Your wishlist is empty. Tap a heart on a shirt to save it.</p>";
}

function removeWish(card) {
    wishlist = wishlist.filter(item => item !== cardId(card));
    try { localStorage.setItem("nexora_wishlist", JSON.stringify(wishlist)); } catch (error) {}

    /* make the heart on the image empty again */
    const heart = card.querySelector(".wish-icon");
    if (heart) {
        heart.classList.remove("active");
        heart.setAttribute("aria-pressed", "false");
        heart.innerHTML = '<i class="fa-regular fa-heart"></i>';
    }
    displayWishlist();
}

function openWishlist() {
    displayWishlist();
    showPopup("wish-popup");
}

if (wishLink) wishLink.addEventListener("click", function (event) {
    event.preventDefault();
    if (document.getElementById("wish-popup")) openWishlist();
    else location.href = "Product.html#wishlist";   /* from Home or Contact */
});

/* opened from the heart on another page */
if (location.hash === "#wishlist" && document.getElementById("wish-popup")){
    openWishlist();
    history.replaceState(null,"",location.pathname + location.search)
} 
/* ========== SEARCH ICON ========== */
const searchIcon = document.querySelector('.header-icons a[title="search"]');
const searchBox = byId("search-box");
const searchInput = byId("Search-In");

/* "T-Shirts", "t shirt" and "tshirt" are treated as the same word */
const searchWords = text => text.toLowerCase()
    .replace(/\bt[\s-]?shirt/g, "tshirt")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

function searchProducts() {
    const typed = searchWords(searchInput.value)
        .map(word => word.length > 3 ? word.replace(/s$/, "") : word);   // shirts = shirt
    const categories = { Shirts: "shirt", TShirts: "tshirt", Hoodies: "hoodie", Cargo: "cargo pant" };
    let found = 0;

    Object.keys(categories).forEach(function (className) {
        const section = document.querySelector("section." + className);
        if (!section) return;
        let inSection = 0;

        section.querySelectorAll(".product-card").forEach(function (card) {
            const colour = /Colour:([^|\n]*)/.exec(card.dataset.description || "");
            const words = searchWords([
                card.querySelector("h3").textContent,
                categories[className],
                colour ? colour[1] : ""
            ].join(" "));
            const match = typed.every(t => words.some(word => word.startsWith(t)));

            if (match) { card.style.removeProperty("display"); inSection++; }
            else card.style.setProperty("display", "none", "important");
        });

        /* hide the section and its heading when nothing matches */
        const title = section.previousElementSibling;
        [section, title].forEach(function (element) {
            if (!element) return;
            if (inSection) element.style.removeProperty("display");
            else element.style.setProperty("display", "none", "important");
        });
        found += inSection;
    });

    const message = byId("search-message");
    message.textContent = !typed.length ? "" :
        found ? found + (found === 1 ? " product found" : " products found")
              : "No products found. Try another word.";
}

function openSearch() {
    searchBox.classList.add("show");
    searchInput.classList.add("active");
    searchInput.focus();
}

function closeSearch() {
    searchBox.classList.remove("show");
    searchInput.classList.remove("active");
    searchInput.value = "";
    searchProducts();      // show all products again
}

if (searchBox && searchInput) {
    const message = document.createElement("p");
    message.id = "search-message";
    message.setAttribute("aria-live", "polite");
    searchBox.append(message);

    /* close button beside the search box */
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.textContent = "\u2715";
    closeButton.setAttribute("aria-label", "Close search");
    closeButton.style.cssText = "width:44px; height:38px; margin-left:8px; padding:0; " +
        "vertical-align:middle; font-size:18px; border:1px solid #c9a96e;";
    searchInput.style.width = "calc(100% - 52px)";     // leave space for the button
    searchInput.style.verticalAlign = "middle";
    searchInput.after(closeButton);
    closeButton.addEventListener("click", closeSearch);

    searchInput.setAttribute("aria-label", "Search products");
    searchInput.addEventListener("input", searchProducts);
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeSearch();
        if (event.key === "Enter") searchInput.blur();     // hides the phone keyboard
    });
}

if (searchIcon) searchIcon.addEventListener("click", function (event) {
    event.preventDefault();
    if (!searchBox || !searchInput) location.href = "Product.html#search";   // from Home or Contact
    else if (searchBox.classList.contains("show")) closeSearch();
    else openSearch();
});

/* opened from the search icon on another page */
if (location.hash === "#search" && searchBox && searchInput) {
    openSearch();
    history.replaceState(null, "", location.pathname + location.search);
}