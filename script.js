let cart = [];

// عرض المنتجات
function displayProducts() {

    const container = document.getElementById("products");

    container.innerHTML = products.map(product => {

        return `
            <div class="product">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <div class="price">
                        ${product.price} ريال
                    </div>

                    <button
                        class="add"
                        onclick="addToCart(${product.id})"
                    >
                        إضافة للسلة 🛒
                    </button>

                </div>

            </div>
        `;

    }).join("");
}


// إضافة منتج للسلة
function addToCart(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) return;

    cart.push(product);

    updateCart();

    alert("تمت إضافة المنتج للسلة 🛒");
}


// تحديث السلة
function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.length;

    const cartItems =
        document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>السلة فارغة 🛒</p>";

    } else {

        cartItems.innerHTML = cart.map((item, index) => {

            return `
                <div class="cart-item">

                    <div>
                        <strong>${item.name}</strong>
                        <br>
                        ${item.price} ريال
                    </div>

                    <button
                        class="remove"
                        onclick="removeFromCart(${index})"
                    >
                        حذف
                    </button>

                </div>
            `;

        }).join("");
    }


    // حساب الإجمالي
    const total = cart.reduce(
        (sum, item) => sum + item.price,
        0
    );

    document.getElementById("cartTotal").textContent =
        total;
}


// حذف منتج من السلة
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// فتح السلة
function openCart() {

    document.getElementById("cartModal").style.display =
        "block";
}


// إغلاق السلة
function closeCart() {

    document.getElementById("cartModal").style.display =
        "none";
}


// إتمام الطلب
function checkout() {

    if (cart.length === 0) {

        alert("السلة فارغة 🛒");

        return;
    }

    alert(
        "ممتاز! الخطوة القادمة بنسوي صفحة إتمام الطلب والدفع 💳"
    );
}


// تشغيل الموقع
displayProducts();
updateCart();