// Dữ liệu sản phẩm
const products = [
    {
        id: 1,
        name: 'Giày Thể Thao Nike Air Max',
        brand: 'Nike',
        price: 1890000,
        originalPrice: 2500000,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
        category: 'Giày thể thao',
        description: 'Giày thể thao Nike Air Max với thiết kế năng động, đế êm ái. Phù hợp cho chạy bộ và tập gym.',
        rating: 4.8,
        reviews: 234,
        sizes: [38, 39, 40, 41, 42, 43],
        colors: ['Đen', 'Trắng', 'Xanh dương']
    },
    {
        id: 2,
        name: 'Giày Sneaker Adidas Stan Smith',
        brand: 'Adidas',
        price: 1650000,
        originalPrice: 2200000,
        image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800',
        category: 'Giày sneaker',
        description: 'Giày sneaker classic Adidas Stan Smith, phong cách tối giản. Dễ phối đồ, đi được mọi lúc.',
        rating: 4.9,
        reviews: 456,
        sizes: [38, 39, 40, 41, 42, 43, 44],
        colors: ['Trắng', 'Trắng xanh lá']
    },
    {
        id: 3,
        name: 'Giày Chạy Bộ Puma Runner',
        brand: 'Puma',
        price: 1450000,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',
        category: 'Giày thể thao',
        description: 'Giày chạy bộ Puma với công nghệ đệm tốt, thoáng khí. Giúp bạn chạy thoải mái cả ngày.',
        rating: 4.6,
        reviews: 189,
        sizes: [39, 40, 41, 42, 43],
        colors: ['Đen', 'Xám', 'Đỏ']
    },
    {
        id: 4,
        name: 'Giày Converse Chuck Taylor',
        brand: 'Converse',
        price: 890000,
        originalPrice: 1200000,
        image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800',
        category: 'Giày sneaker',
        description: 'Giày Converse Chuck Taylor cổ điển, phong cách vintage. Đi học, đi chơi đều đẹp.',
        rating: 4.7,
        reviews: 567,
        sizes: [37, 38, 39, 40, 41, 42],
        colors: ['Đen', 'Trắng', 'Đỏ', 'Vàng']
    },
    {
        id: 5,
        name: 'Giày Vans Old Skool',
        brand: 'Vans',
        price: 1250000,
        originalPrice: 1650000,
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800',
        category: 'Giày sneaker',
        description: 'Giày Vans Old Skool với sọc trắng đặc trưng. Phong cách skater, bền bỉ.',
        rating: 4.8,
        reviews: 345,
        sizes: [38, 39, 40, 41, 42, 43],
        colors: ['Đen trắng', 'Xanh navy', 'Đỏ']
    },
    {
        id: 6,
        name: 'Giày Da Lười Nam Công Sở',
        brand: 'Clarks',
        price: 2100000,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800',
        category: 'Giày công sở',
        description: 'Giày da lười cao cấp cho nam, sang trọng và lịch sự. Phù hợp đi làm, dự tiệc.',
        rating: 4.9,
        reviews: 234,
        sizes: [39, 40, 41, 42, 43, 44],
        colors: ['Nâu', 'Đen']
    },
    {
        id: 7,
        name: 'Giày Thể Thao Nữ New Balance',
        brand: 'New Balance',
        price: 1790000,
        originalPrice: 2400000,
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',
        category: 'Giày thể thao',
        description: 'Giày thể thao New Balance cho nữ, nhẹ nhàng thoải mái. Phong cách Hàn Quốc.',
        rating: 4.7,
        reviews: 289,
        sizes: [35, 36, 37, 38, 39, 40],
        colors: ['Hồng', 'Trắng', 'Xám']
    },
    {
        id: 8,
        name: 'Giày Boot Da Nam',
        brand: 'Timberland',
        price: 2890000,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800',
        category: 'Giày boot',
        description: 'Giày boot da cao cổ Timberland, chống nước tốt. Phong cách mạnh mẽ, bụi bặm.',
        rating: 4.8,
        reviews: 178,
        sizes: [39, 40, 41, 42, 43, 44],
        colors: ['Nâu', 'Đen']
    }
];

const categories = ['Tất cả', 'Giày thể thao', 'Giày sneaker', 'Giày công sở', 'Giày boot'];

// Format giá VND
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

// Tạo HTML cho product card
function createProductCard(product) {
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return `
        <div class="bg-white border-4 border-black p-3">
            ${hasDiscount ? `<div class="bg-red-600 text-white px-3 py-1 inline-block mb-2 font-bold">GIẢM ${discountPercent}%</div>` : ''}
            <a href="product-detail.html?id=${product.id}">
                <div class="border-2 border-black mb-3">
                    <img src="${product.image}" alt="${product.name}" class="w-full aspect-square object-cover">
                </div>
                <div class="space-y-2">
                    <p class="text-sm text-gray-600">${product.brand}</p>
                    <h3 class="font-bold text-lg">${product.name}</h3>
                    <div class="text-sm">
                        <span>⭐ ${product.rating}/5</span>
                        <span class="text-gray-500"> (${product.reviews} đánh giá)</span>
                    </div>
                    <div class="space-y-1">
                        <div class="text-2xl font-bold text-red-600">${formatPrice(product.price)}</div>
                        ${hasDiscount ? `<div class="text-gray-400 line-through">${formatPrice(product.originalPrice)}</div>` : ''}
                    </div>
                </div>
            </a>
            <a href="product-detail.html?id=${product.id}">
                <button class="w-full bg-green-500 text-white font-bold py-3 mt-3 border-2 border-black hover:bg-green-600">MUA NGAY</button>
            </a>
        </div>
    `;
}
