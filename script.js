document.addEventListener('DOMContentLoaded', () => {
    
    // Elements
    const productGrid = document.getElementById('productGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('loadMore');

    // State
    let products = [];
    let currentCategory = 'all';

    // Fetch Products
    async function fetchProducts() {
        try {
            const response = await fetch('products.json');
            const data = await response.json();
            products = data;
            renderProducts(products);
        } catch (error) {
            console.error('Error loading products:', error);
            productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Unable to load trends. Please try again later.</p>';
        }
    }

    // Render Products
    function renderProducts(items) {
        productGrid.innerHTML = '';
        
        if (items.length === 0) {
            productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No trending items found in this category.</p>';
            return;
        }

        items.forEach((product, index) => {
            const card = document.createElement('div');
            card.classList.add('product-card');
            card.style.animationDelay = `${index * 0.1}s`; // Staggered animation

            const trendingBadge = product.trending 
                ? `<span class="badge"><i class="ri-fire-fill"></i> Trending</span>` 
                : '';

            card.innerHTML = `
                <div class="card-image">
                    ${trendingBadge}
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="card-info">
                    <span class="card-cat">${product.category}</span>
                    <h3>${product.name}</h3>
                    <div class="card-rating">
                        ${getStars(product.rating)}
                        <span style="color: var(--text-muted); font-size: 0.8rem;">(${product.rating})</span>
                    </div>
                    <div class="card-footer">
                        <span class="price">${product.price}</span>
                        <a href="#" class="buy-btn" title="View Details"><i class="ri-arrow-right-line"></i></a>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    // Helper: Star Rating
    function getStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.round(rating)) {
                stars += '<i class="ri-star-fill" style="color: #ffd700;"></i>';
            } else {
                stars += '<i class="ri-star-line" style="color: var(--glass-border);"></i>';
            }
        }
        return stars;
    }

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            currentCategory = category;

            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }
        });
    });

    // Pseudo Load More (For demo)
    loadMoreBtn.addEventListener('click', () => {
        loadMoreBtn.textContent = 'Loading...';
        setTimeout(() => {
            // In a real app, this would fetch page 2
            // For now, we'll just duplicate existing products to show "more"
            const currentDisplay = currentCategory === 'all' 
                ? products 
                : products.filter(p => p.category === currentCategory);
            
            renderProducts([...currentDisplay, ...currentDisplay]); // Double the list
            loadMoreBtn.textContent = 'View All Trends';
            loadMoreBtn.disabled = true;
            loadMoreBtn.style.opacity = '0.5';
        }, 800);
    });

    // Init
    fetchProducts();
});
