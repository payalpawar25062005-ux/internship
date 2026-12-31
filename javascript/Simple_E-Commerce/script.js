
// Product Array

let products = [
    { title: "Mobile", price: 12354, Quality: 10, category: "Electronics" },
    { title: "Headphone", price: 2354, Quality: 15, category: "Electronics" },
    { title: "T-shirt", price: 354, Quality: 20, category: "Cloths" }
];

// Cart Array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let editIndex = -1;


// Display Products

function displayProducts() {

    let output = "";

    products.forEach((prod, index) => {
        output += `
            <div class="col-md-4 mb-3">
                <div class="card p-3 h-100">
                    <h5>${prod.title}</h5>
                    <p>Category: ${prod.category}</p>
                    <p>Price: ₹${prod.price}</p>
                    <p>Quantity: ${prod.Quality}</p>

                    <button class="btn btn-primary mb-2 add-cart-btn" data-index="${index}">
                        Add to Cart
                    </button>

                    <button class="btn btn-success mb-2 edit-btn" data-index="${index}">
                        Edit
                    </button>

                    <button class="btn btn-danger delete-btn" data-index="${index}">
                        Delete
                    </button>
                </div>
            </div>
        `;
    });

    let render = document.querySelector("#renderProduct");

    if (render) render.innerHTML = output;
}

displayProducts();


// Add and Edit Product

let form = document.querySelector("#productForm");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let newProduct = {
            title: document.querySelector("#title").value,
            category: document.querySelector("#category").value,
            price: Number(document.querySelector("#price").value),
            Quality: Number(document.querySelector("#Quality").value)
        };

        if (editIndex === -1) {
            products.push(newProduct);
            alert("Product Added!");
        } else {
            products[editIndex] = newProduct;
            editIndex = -1;
            document.querySelector("#submitBtn").innerText = "Add Product";
        }

        form.reset();
        document.querySelector("#cancelBtn").style.display = "none";
        displayProducts();
    });
}


// Product Buttons

let render = document.querySelector("#renderProduct");

if (render) {
    render.addEventListener("click", function(event) {

        let index = Number(event.target.dataset.index);

        if (event.target.classList.contains("add-cart-btn")) {

            let found = cart.find(item => item.title === products[index].title);

            if (found) {
                found.cartQuantity++;
            } else {
                cart.push({ ...products[index], cartQuantity: 1 });
            }

            saveCart();
            alert("Product added to cart!");
        }

        if (event.target.classList.contains("edit-btn")) {

            let product = products[index];

            document.querySelector("#title").value = product.title;
            document.querySelector("#category").value = product.category;
            document.querySelector("#price").value = product.price;
            document.querySelector("#Quality").value = product.Quality;

            editIndex = index;

            document.querySelector("#submitBtn").innerText = "Update Product";
            document.querySelector("#cancelBtn").style.display = "inline-block";
        }

        if (event.target.classList.contains("delete-btn")) {

            if (confirm("Delete this product?")) {
                products.splice(index, 1);
                displayProducts();
            }
        }
    });
}


// Cancel Edit

let cancelBtn = document.querySelector("#cancelBtn");

if (cancelBtn) {
    cancelBtn.addEventListener("click", function() {
        form.reset();
        editIndex = -1;
        document.querySelector("#submitBtn").innerText = "Add Product";
        this.style.display = "none";
    });
}


// Save Cart

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}



// Display Cart in Table

function displayCart() {

    let cartItems = document.querySelector("#cartItems");
    let count = document.querySelector("#cartCount");

    let totalItems = 0;
    let totalAmount = 0;

    if (count) {
        cart.forEach(item => {
            totalItems += item.cartQuantity;
        });

        count.innerText = totalItems;
    }

    if (!cartItems) return;

    let output = "";

    cart.forEach((item, index) => {

        totalAmount += item.price * item.cartQuantity;

        output += `
            <tr>
                <td>${item.title}</td>

                <td>${item.cartQuantity}</td>

                <td>₹${item.price * item.cartQuantity}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                        onclick="removeCart(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    cartItems.innerHTML = output || `
        <tr>
            <td colspan="4">Your cart is empty!</td>
        </tr>
    `;

    // Calculate Discount

    let discountRate = 10;

    let discountAmount = totalAmount * discountRate / 100;

    let finalAmount = totalAmount - discountAmount;

    document.querySelector("#subTotal").innerText = totalAmount.toFixed(2);

    document.querySelector("#discountAmount").innerText = discountAmount.toFixed(2);

    document.querySelector("#cartTotal").innerText = finalAmount.toFixed(2);

    document.querySelector("#discountRate").innerText = discountRate + "%";

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Change Cart Quantity

function changeQuantity(index, value) {

    cart[index].cartQuantity += value;

    if (cart[index].cartQuantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}


// Remove Cart Product

function removeCart(index) {
    cart.splice(index, 1);
    saveCart();
}


// Clear Cart

let clearBtn = document.querySelector("#clearCartBtn");

if (clearBtn) {
    clearBtn.addEventListener("click", function() {
        cart = [];
        saveCart();
    });
}


// Checkout

let checkoutBtn = document.querySelector("#checkoutBtn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {
        alert(cart.length === 0 ? "Cart is empty!" : "Checkout coming soon!");
    });
}


// Show Cart

displayCart();
