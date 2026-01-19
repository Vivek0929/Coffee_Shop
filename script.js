// -----------------------------
// Dark Mode Toggle
// -----------------------------
const toggleButton = document.getElementById("themeToggle");

toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// -----------------------------
// Cart Logic
// -----------------------------
let cart = [];

const addToCartButtons = document.querySelectorAll(".add-to-cart");

// Create cart display
const cartDiv = document.createElement("div");
cartDiv.id = "cart";
document.body.appendChild(cartDiv);

// Add item to cart
addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const itemName = button.getAttribute("data-name");
        const itemPrice = parseInt(button.getAttribute("data-price"));

        cart.push({ name: itemName, price: itemPrice });
        updateCart();
    });
});

// Update cart UI
function updateCart() {
    cartDiv.innerHTML = "<h3>Your Cart</h3>";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartDiv.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">❌</button>
            </p>
        `;
    });

    cartDiv.innerHTML += `<hr><strong>Total: ₹${total}</strong>`;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// -----------------------------
// Contact Form
// -----------------------------
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for contacting Brew Haven!");
    form.reset();
});
