// JavaScript cho trang thanh toán

document.addEventListener('DOMContentLoaded', function() {
    const cart = getCart();
    
    // Nếu giỏ hàng trống, chuyển về trang giỏ hàng
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    renderOrderItems(cart);
    updateCheckoutTotals();

    // Xử lý form submit
    document.getElementById('order-form').addEventListener('submit', function(e) {
        e.preventDefault();
        handleCheckout();
    });
});

function renderOrderItems(cart) {
    const container = document.getElementById('order-items');
    container.innerHTML = cart.map(item => `
        <div class="flex items-center gap-3 bg-white border-2 border-black p-2">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover border border-black">
            <div class="flex-1">
                <p class="font-bold text-sm line-clamp-1">${item.name}</p>
                <p class="text-xs">Size ${item.selectedSize} • ${item.selectedColor}</p>
                <p class="text-sm">x${item.quantity}</p>
            </div>
            <p class="font-bold">${formatPrice(item.price * item.quantity)}</p>
        </div>
    `).join('');
}

function updateCheckoutTotals() {
    const total = getTotalPrice();
    document.getElementById('checkout-subtotal').textContent = formatPrice(total);
    document.getElementById('checkout-total').textContent = formatPrice(total);
}

function handleCheckout() {
    // Hiển thị form đang xử lý
    const checkoutForm = document.getElementById('checkout-form');
    const orderComplete = document.getElementById('order-complete');

    // Giả lập xử lý đơn hàng
    setTimeout(() => {
        // Xóa giỏ hàng
        clearCart();
        
        // Hiển thị thông báo thành công
        checkoutForm.classList.add('hidden');
        orderComplete.classList.remove('hidden');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }, 1500);
}
