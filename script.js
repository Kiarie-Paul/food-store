
let cart = [];

// ADD TO CART
function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to your cart!");
}

// DISPLAY CART
function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>KSh ${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

                <p>Subtotal: KSh ${subtotal}</p>

            </div>
        `;
    });

    totalElement.innerHTML = "Total: KSh " + total;
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Thank you for ordering!\nYour total is KSh " + total
    );

    cart = [];

    updateCart();
}

// CHECKOUT
function checkout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Thank you for ordering!\nYour total is KSh " + total
    );

    cart = [];

    updateCart();
}
