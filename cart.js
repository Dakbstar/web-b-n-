// Quản lý giỏ hàng với localStorage

// Lấy giỏ hàng từ localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Lưu giỏ hàng vào localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Thêm sản phẩm vào giỏ hàng
function addToCart(product, quantity, size, color) {
    const cart = getCart();
    
    // Kiểm tra sản phẩm đã tồn tại chưa (cùng id, size, màu)
    const existingItemIndex = cart.findIndex(item => 
        item.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
    );

    if (existingItemIndex > -1) {
        // Nếu đã có, tăng số lượng
        cart[existingItemIndex].quantity += quantity;
    } else {
        // Nếu chưa có, thêm mới
        cart.push({
            ...product,
            quantity: quantity,
            selectedSize: size,
            selectedColor: color
        });
    }

    saveCart(cart);
}

// Xóa sản phẩm khỏi giỏ hàng
function removeFromCart(id, size, color) {
    let cart = getCart();
    cart = cart.filter(item => 
        !(item.id === id && item.selectedSize === size && item.selectedColor === color)
    );
    saveCart(cart);
    
    // Reload trang nếu đang ở trang giỏ hàng
    if (window.location.pathname.includes('cart.html')) {
        window.location.reload();
    }
}

// Cập nhật số lượng sản phẩm
function updateQuantity(id, size, color, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(id, size, color);
        return;
    }

    const cart = getCart();
    const item = cart.find(item => 
        item.id === id && item.selectedSize === size && item.selectedColor === color
    );
    
    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
        
        // Reload trang nếu đang ở trang giỏ hàng
        if (window.location.pathname.includes('cart.html')) {
            window.location.reload();
        }
    }
}

// Tính tổng giá
function getTotalPrice() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Tính tổng số lượng sản phẩm
function getTotalItems() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

// Cập nhật số lượng hiển thị trên icon giỏ hàng
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const totalItems = getTotalItems();
        if (totalItems > 0) {
            cartCountElement.textContent = totalItems;
            cartCountElement.classList.remove('hidden');
        } else {
            cartCountElement.classList.add('hidden');
        }
    }
}

// Gọi khi trang load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
