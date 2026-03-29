// JavaScript cho trang giỏ hàng

document.addEventListener('DOMContentLoaded', function() {
    renderCart();
});

function renderCart() {
    const cart = getCart();
    const emptyCart = document.getElementById('empty-cart');
    const cartWithItems = document.getElementById('cart-with-items');

    if (cart.length === 0) {
        emptyCart.classList.remove('hidden');
        cartWithItems.classList.add('hidden');
    } else {
        emptyCart.classList.add('hidden');
        cartWithItems.classList.remove('hidden');
        renderCartItems(cart);
        updateTotals();
    }
}

function renderCartItems(cart) {
    const container = document.getElementById('cart-items');
    container.innerHTML = cart.map(item => `
        <div class="bg-white border-4 border-black p-4">
            <div class="flex items-center gap-4">
                <!-- Image -->
                <a href="product-detail.html?id=${item.id}">
                    <img src="${item.image}" alt="${item.name}" class="w-32 h-32 object-cover border-2 border-black">
                </a>

                <!-- Info -->
                <div class="flex-1">
                    <a href="product-detail.html?id=${item.id}">
                        <h3 class="font-bold text-xl mb-2 hover:text-blue-600">${item.name}</h3>
                    </a>
                    <p class="text-gray-600 mb-2">${item.brand}</p>
                    <div class="space-y-1">
                        <p class="font-bold">Size: ${item.selectedSize}</p>
                        <p class="font-bold">Màu: ${item.selectedColor}</p>
                    </div>
                    <p class="text-2xl font-bold text-red-600 mt-2">${formatPrice(item.price)}</p>
                </div>

                <!-- Quantity Controls -->
                <div class="flex flex-col items-center gap-3">
                    <div class="flex items-center gap-2">
                        <button 
                            onclick="updateQuantity(${item.id}, ${item.selectedSize}, '${item.selectedColor}', ${item.quantity - 1})"
                            class="bg-red-500 text-white font-bold px-4 py-2 border-2 border-black"
                        >
                            -
                        </button>
                        <span class="text-2xl font-bold w-12 text-center">${item.quantity}</span>
                        <button 
                            onclick="updateQuantity(${item.id}, ${item.selectedSize}, '${item.selectedColor}', ${item.quantity + 1})"
                            class="bg-green-500 text-white font-bold px-4 py-2 border-2 border-black"
                        >
                            +
                        </button>
                    </div>

                    <!-- Subtotal -->
                    <p class="font-bold text-lg">${formatPrice(item.price * item.quantity)}</p>

                    <!-- Remove -->
                    <button 
                        onclick="removeFromCart(${item.id}, ${item.selectedSize}, '${item.selectedColor}')"
                        class="bg-red-600 text-white font-bold px-4 py-2 border-2 border-black hover:bg-red-700"
                    >
                        XÓA
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateTotals() {
    const total = getTotalPrice();
    document.getElementById('subtotal').textContent = formatPrice(total);
    document.getElementById('total').textContent = formatPrice(total);
}
