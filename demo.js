
const WHATSAPP_NUMBER = "919441442958";
const PRICE_PER_100G = 150;

/*
    Replace these image files with your actual powder photographs.
    Keep the same filenames inside the images folder.
*/

const products = [
    {
        name: "Onion Powder",
        category: "vegetable",
        image: "images/onion-powder.jpg",
        description: "Finely powdered onion for everyday cooking and recipes.",
        ingredients: "Onion powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    },
    {
        name: "Carrot Powder",
        category: "vegetable",
        image: "images/carrot-powder.jpg",
        description: "Carrot powder for food preparation and recipes.",
        ingredients: "Carrot powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    },
    {
        name: "Beetroot Powder",
        category: "vegetable",
        image: "images/beetroot-powder.jpg",
        description: "Beetroot powder for food and beverage preparation.",
        ingredients: "Beetroot powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    },
    {
        name: "Apple Powder",
        category: "fruit",
        image: "images/apple-powder.jpg",
        description: "Apple powder for drinks, recipes and food preparation.",
        ingredients: "Apple powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    },
    {
        name: "Pineapple Powder",
        category: "fruit",
        image: "images/pineapple-powder.jpg",
        description: "Pineapple powder for food and beverage preparation.",
        ingredients: "Pineapple powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    },
    {
        name: "Papaya Powder",
        category: "fruit",
        image: "images/papaya-powder.jpg",
        description: "Papaya powder for food and beverage preparation.",
        ingredients: "Papaya powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    },
    {
        name: "Moringa Leaf Powder",
        category: "leaf",
        image: "images/moringa-powder.jpg",
        description: "Moringa leaf powder for food preparation.",
        ingredients: "Moringa leaf powder. Confirm the complete ingredient list on the product label.",
        protein: "Refer to verified label",
        fibre: "Refer to verified label",
        vitamins: "Refer to verified label",
        minerals: "Refer to verified label"
    }
];

let selectedFilter = "all";

// DISPLAY PRODUCTS
function displayProducts() {
    const productGrid = document.getElementById("productGrid");
    const searchText = document.getElementById("productSearch")
        .value.toLowerCase().trim();

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
            selectedFilter === "all" ||
            product.category === selectedFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        productGrid.innerHTML =
            '<p class="no-products">No products found. Try another search.</p>';
        return;
    }

    filteredProducts.forEach((product) => {
        const originalIndex = products.indexOf(product);

        const card = document.createElement("article");
        card.className = "product-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `View ${product.name} details`);

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.style.display='none'"
            >
            <h3>${product.name}</h3>
            <p>Net Weight: 100g</p>
            <p class="product-price">₹${PRICE_PER_100G} / 100g</p>
            <span class="view-details">View Product Details</span>
        `;

        card.addEventListener("click", () => {
            openProduct(originalIndex);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProduct(originalIndex);
            }
        });

        productGrid.appendChild(card);
    });
}

// PRODUCT FILTER
document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedFilter = button.dataset.filter;

        displayProducts();
    });
});

// PRODUCT SEARCH
document.getElementById("productSearch")
    .addEventListener("input", displayProducts);

// OPEN PRODUCT DETAILS
function openProduct(index) {
    const product = products[index];

    if (!product) return;

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailImage").alt = product.name;

    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailPrice").textContent =
        `₹${PRICE_PER_100G} / 100g`;

    document.getElementById("detailDescription").textContent =
        product.description;

    document.getElementById("detailWeight").textContent = "100g";
    document.getElementById("detailIngredients").textContent =
        product.ingredients;

    document.getElementById("detailProtein").textContent =
        product.protein;

    document.getElementById("detailFibre").textContent =
        product.fibre;

    document.getElementById("detailVitamins").textContent =
        product.vitamins;

    document.getElementById("detailMinerals").textContent =
        product.minerals;

    document.getElementById("detailOrderButton").onclick = () => {
        const message =
            `Hello Veg-Nutrition! I am interested in ${product.name}. ` +
            `Please share product details and availability.`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    };

    const modal = document.getElementById("productModal");
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

// CLOSE PRODUCT DETAILS
function closeProduct() {
    const modal = document.getElementById("productModal");

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.getElementById("closeModal")
    .addEventListener("click", closeProduct);

document.getElementById("productModal")
    .addEventListener("click", (event) => {
        if (event.target.id === "productModal") {
            closeProduct();
        }
    });

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProduct();
    }
});

// LOAD PRODUCTS INTO BOOKING DROPDOWN
function loadBookingProducts() {
    const select = document.getElementById("bookingProduct");

    products.forEach((product, index) => {
        const option = document.createElement("option");

        option.value = index;
        option.textContent =
            `${product.name} - ₹${PRICE_PER_100G} / 100g`;

        select.appendChild(option);
    });
}

// CALCULATE TOTAL
function updateTotal() {
    const quantityInput = document.getElementById("quantity");
    const quantity = Math.max(1, Number(quantityInput.value) || 1);

    quantityInput.value = quantity;

    const total = quantity * PRICE_PER_100G;

    document.getElementById("totalPrice").textContent =
        `₹${total.toLocaleString("en-IN")}`;
}

document.getElementById("quantity")
    .addEventListener("input", updateTotal);

document.getElementById("bookingProduct")
    .addEventListener("change", updateTotal);

// WHATSAPP BOOKING FORM
document.getElementById("bookingForm")
    .addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("customerName")
            .value.trim();

        const phone = document.getElementById("customerPhone")
            .value.trim();

        const productIndex =
            document.getElementById("bookingProduct").value;

        const quantity =
            Number(document.getElementById("quantity").value);

        const extraMessage =
            document.getElementById("customerMessage").value.trim();

        if (!name || !/^[0-9]{10}$/.test(phone)) {
            alert("Please enter your name and a valid 10-digit mobile number.");
            return;
        }

        if (productIndex === "") {
            alert("Please select a product.");
            return;
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity.");
            return;
        }

        const product = products[Number(productIndex)];
        const total = quantity * PRICE_PER_100G;

        const message =
            `Hello Veg-Nutrition!\n\n` +
            `I would like to make a product enquiry.\n\n` +
            `Name: ${name}\n` +
            `Mobile: ${phone}\n` +
            `Product: ${product.name}\n` +
            `Quantity: ${quantity} x 100g\n` +
            `Price per 100g: ₹${PRICE_PER_100G}\n` +
            `Estimated Total: ₹${total}\n` +
            `Message: ${extraMessage || "No additional message"}\n\n` +
            `Please confirm availability and order details.`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    });

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("open");
});

navbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");
    });
});

// FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// INITIALIZE WEBSITE
displayProducts();
loadBookingProducts();
updateTotal();
