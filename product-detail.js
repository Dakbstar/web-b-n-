// JavaScript cho trang chi tiết sản phẩm

let selectedSize = null;
let selectedColor = '';
let quantity = 1;

document.addEventListener('DOMContentLoaded', function() {
    // Lấy ID sản phẩm từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    // Tìm sản phẩm
    const product = products.find(p => p.id === productId);

    if (!product) {
        document.getElementById('product-detail').innerHTML = `
            <div class="col-span-2 text-center bg-white border-4 border-black p-8">
                <h2 class="text-3xl font-bold mb-4">❌ KHÔNG TÌM THẤY SẢN PHẨM!</h2>
                <a href="products.html">
                    <button class="bg-blue-500 text-white font-bold px-8 py-3 border-2 border-black">QUAY LẠI CỬA HÀNG</button>
                </a>
            </div>
        `;
        return;
    }

    renderProductDetail(product);
});

function renderProductDetail(product) {
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const container = document.getElementById('product-detail');
    container.innerHTML = `
        <!-- Image -->
        <div class="bg-white border-4 border-black p-4">
            ${hasDiscount ? `<div class="bg-red-600 text-white px-4 py-2 inline-block mb-4 font-bold text-xl">GIẢM ${discountPercent}%!!!</div>` : ''}
            <img src="${product.image}" alt="${product.name}" class="w-full border-2 border-black">
        </div>

        <!-- Details -->
        <div class="bg-white border-4 border-black p-6">
            <p class="text-lg text-gray-600 mb-2">${product.brand}</p>
            <h1 class="text-4xl font-bold mb-4">${product.name}</h1>

            <!-- Rating -->
            <div class="text-xl mb-4">⭐⭐⭐⭐⭐ ${product.rating}/5 (${product.reviews} đánh giá)</div>

            <!-- Price -->
            <div class="mb-6 bg-yellow-200 border-2 border-black p-4">
                <div class="text-4xl font-bold text-red-600">${formatPrice(product.price)}</div>
                ${hasDiscount ? `<div class="text-2xl text-gray-500 line-through">${formatPrice(product.originalPrice)}</div>` : ''}
            </div>

            <!-- Description -->
            <div class="mb-6 bg-blue-100 border-2 border-black p-4">
                <p class="text-lg">${product.description}</p>
            </div>

            <!-- Size Selection -->
            <div class="mb-6">
                <h3 class="font-bold text-2xl mb-3">CHỌN SIZE:</h3>
                <div class="grid grid-cols-4 gap-2" id="size-buttons">
                    ${product.sizes.map(size => `
                        <button 
                            onclick="selectSize(${size})"
                            id="size-${size}"
                            class="py-3 font-bold border-2 border-black bg-white hover:bg-gray-100"
                        >
                            ${size}
                        </button>
                    `).join('')}
                </div>
            </div>

            <!-- Color Selection -->
            <div class="mb-6">
                <h3 class="font-bold text-2xl mb-3">CHỌN MÀU:</h3>
                <div class="flex flex-wrap gap-2" id="color-buttons">
                    ${product.colors.map(color => `
                        <button 
                            onclick="selectColor('${color}')"
                            id="color-${color.replace(/\s/g, '-')}"
                            class="px-6 py-3 font-bold border-2 border-black bg-white hover:bg-gray-100"
                        >
                            ${color}
                        </button>
                    `).join('')}
                </div>
            </div>

            <!-- Quantity -->
            <div class="mb-6">
                <h3 class="font-bold text-2xl mb-3">SỐ LƯỢNG:</h3>
                <div class="flex items-center space-x-3">
                    <button 
                        onclick="changeQuantity(-1)"
                        class="bg-red-500 text-white font-bold text-2xl px-6 py-3 border-2 border-black"
                    >
                        -
                    </button>
                    <span id="quantity-display" class="text-3xl font-bold w-20 text-center border-2 border-black py-2">1</span>
                    <button 
                        onclick="changeQuantity(1)"
                        class="bg-green-500 text-white font-bold text-2xl px-6 py-3 border-2 border-black"
                    >
                        +
                    </button>
                </div>
            </div>

            <!-- Actions -->
            <div class="space-y-3">
                <button 
                    onclick="handleAddToCart()"
                    class="w-full bg-blue-600 text-white font-bold text-2xl py-4 border-4 border-black hover:bg-blue-700"
                >
                    🛒 THÊM VÀO GIỎ HÀNG
                </button>
                <a href="cart.html">
                    <button class="w-full bg-green-600 text-white font-bold text-2xl py-4 border-4 border-black hover:bg-green-700">
                        💳 MUA NGAY
                    </button>
                </a>
            </div>

            <!-- Features -->
            <div class="mt-6 bg-green-100 border-2 border-black p-4 space-y-2 text-lg">
                <div>✅ Miễn phí vận chuyển</div>
                <div>✅ Bảo hành 12 tháng</div>
                <div>✅ Đổi trả trong 30 ngày</div>
            </div>
        </div>
    `;
}

function selectSize(size) {
    selectedSize = size;
    
    // Update UI
    const buttons = document.querySelectorAll('[id^="size-"]');
    buttons.forEach(btn => {
        btn.classList.remove('bg-green-500', 'text-white');
        btn.classList.add('bg-white');
    });
    
    document.getElementById(`size-${size}`).classList.remove('bg-white');
    document.getElementById(`size-${size}`).classList.add('bg-green-500', 'text-white');
}

function selectColor(color) {
    selectedColor = color;
    
    // Update UI
    const buttons = document.querySelectorAll('[id^="color-"]');
    buttons.forEach(btn => {
        btn.classList.remove('bg-green-500', 'text-white');
        btn.classList.add('bg-white');
    });
    
    const buttonId = `color-${color.replace(/\s/g, '-')}`;
    document.getElementById(buttonId).classList.remove('bg-white');
    document.getElementById(buttonId).classList.add('bg-green-500', 'text-white');
}

function changeQuantity(delta) {
    quantity = Math.max(1, quantity + delta);
    document.getElementById('quantity-display').textContent = quantity;
}

function handleAddToCart() {
    if (!selectedSize) {
        showToast('VUI LÒNG CHỌN SIZE!', 'error');
        return;
    }
    if (!selectedColor) {
        showToast('VUI LÒNG CHỌN MÀU!', 'error');
        return;
    }

    // Lấy thông tin sản phẩm
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    // Thêm vào giỏ hàng
    addToCart(product, quantity, selectedSize, selectedColor);
    
    showToast('ĐÃ THÊM VÀO GIỎ HÀNG!', 'success');
}

function showToast(message, type) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    
    if (type === 'error') {
        toast.classList.remove('bg-green-500');
        toast.classList.add('bg-red-500');
    } else {
        toast.classList.remove('bg-red-500');
        toast.classList.add('bg-green-500');
    }
    
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}
