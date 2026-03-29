// JavaScript cho trang chủ

document.addEventListener('DOMContentLoaded', function() {
    // Hiển thị 4 sản phẩm đầu tiên (featured)
    const featuredContainer = document.getElementById('featured-products');
    if (featuredContainer) {
        const featuredProducts = products.slice(0, 4);
        featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    }

    // Hiển thị 4 sản phẩm tiếp theo
    const moreContainer = document.getElementById('more-products');
    if (moreContainer) {
        const moreProducts = products.slice(4, 8);
        moreContainer.innerHTML = moreProducts.map(product => createProductCard(product)).join('');
    }
});
