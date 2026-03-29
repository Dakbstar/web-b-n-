// JavaScript cho trang sản phẩm

let selectedCategory = 'Tất cả';
let sortBy = 'default';

document.addEventListener('DOMContentLoaded', function() {
    renderCategories();
    renderProducts();
    
    // Xử lý sắp xếp
    document.getElementById('sort-select').addEventListener('change', function(e) {
        sortBy = e.target.value;
        renderProducts();
    });
});

// Hiển thị các category buttons
function renderCategories() {
    const container = document.getElementById('categories');
    container.innerHTML = categories.map(category => `
        <button 
            onclick="filterProducts('${category}')"
            class="px-6 py-3 font-bold border-2 border-black ${selectedCategory === category ? 'bg-red-500 text-white' : 'bg-white hover:bg-gray-100'}"
        >
            ${category}
        </button>
    `).join('');
}

// Filter sản phẩm theo category
function filterProducts(category) {
    selectedCategory = category;
    renderCategories();
    renderProducts();
}

// Render danh sách sản phẩm
function renderProducts() {
    // Filter
    let filteredProducts = products.filter(product => {
        return selectedCategory === 'Tất cả' || product.category === selectedCategory;
    });

    // Sort
    if (sortBy === 'price-asc') {
        filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
    }

    // Update count
    document.getElementById('product-count').textContent = `Có ${filteredProducts.length} sản phẩm`;

    // Render
    const grid = document.getElementById('products-grid');
    const noProducts = document.getElementById('no-products');

    if (filteredProducts.length > 0) {
        grid.classList.remove('hidden');
        noProducts.classList.add('hidden');
        grid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    } else {
        grid.classList.add('hidden');
        noProducts.classList.remove('hidden');
    }
}
