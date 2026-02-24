let cart = {};

function buyNow(product) {
    let phone = "6288221033404";
    let message = `Halo, saya ingin membeli ${product}`;
    let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

function addToCart(product, price) {
    if (cart[product]) {
        cart[product].qty++;
    } else {
        cart[product] = { price: price, qty: 1 };
    }
    updateCart();
}

function decrease(product) {
    if (cart[product].qty > 1) {
        cart[product].qty--;
    } else {
        delete cart[product];
    }
    updateCart();
}

function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let cartCount = document.getElementById("cart-count");
    let totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    for (let product in cart) {
        total += cart[product].price * cart[product].qty;
        totalItems += cart[product].qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <strong>${product}</strong><br>
                Rp ${cart[product].price.toLocaleString()} x ${cart[product].qty}
                <button onclick="addToCart('${product}', ${cart[product].price})">+</button>
                <button onclick="decrease('${product}')">-</button>
            </div>
        `;
    }

    cartCount.textContent = totalItems;
    totalPrice.textContent = total.toLocaleString();
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
}

function like(btn) {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "white";
}
