// Product Data
const products = [
    {
        id: 1,
        name: "Stratocaster Elite",
        price: 899,
        description: "Classic sound, smooth neck, perfect for blues and rock.",
        image: "assets/img/guitar-1.jpg"
    },
    {
        id: 2,
        name: "Overdrive Pedal",
        price: 129,
        description: "Creamy overdrive tones. True bypass. 9V battery included.",
        image: "assets/img/pedal-1.jpg"
    },
    {
        id: 3,
        name: "Tube Amp 15W",
        price: 449,
        description: "All-tube goodness. Perfect for home and studio.",
        image: "assets/img/amp-1.jpg"
    },
    {
        id: 4,
        name: "Les Paul Standard",
        price: 1299,
        description: "Iconic design. Rich, warm tone. Mahogany body.",
        image: "assets/img/guitar-2.jpg"
    },
    {
        id: 5,
        name: "Delay Pedal",
        price: 149,
        description: "Digital delay with tap tempo. Up to 800ms.",
        image: "assets/img/pedal-2.jpg"
    },
    {
        id: 6,
        name: "Acoustic Guitar",
        price: 399,
        description: "Spruce top, rosewood fretboard. Great for singer-songwriters.",
        image: "assets/img/guitar-3.jpg"
    }
];

// Cart state
let cart = [];

// Load products into grid
function loadProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <h3>${product.name}</h3>
            <div class="price">$${product.price}</div>
            <p class="description">${product.description}</p>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `).join('');
    
    // Add event listeners to buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
    
    // Add structured data for SEO
    addProductStructuredData();
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    openCartSidebar();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartUI();
        }
    }
}

// Update cart display
function updateCartUI() {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartCountSpan = document.getElementById('cart-count');
    const cartTotalSpan = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCountSpan.textContent = totalItems;
    cartTotalSpan.textContent = `$${totalPrice}`;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center; color:#999;">Your cart is empty.</p>';
        return;
    }
    
    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60x60?text=No+Image'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">$${item.price}</div>
                <div>
                    <button class="qty-btn" data-id="${item.id}" data-change="-1">-</button>
                    <span style="margin:0 8px;">${item.quantity}</span>
                    <button class="qty-btn" data-id="${item.id}" data-change="1">+</button>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners for quantity and remove buttons
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const change = parseInt(btn.dataset.change);
            const item = cart.find(i => i.id === id);
            if (item) {
                updateQuantity(id, item.quantity + change);
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            removeFromCart(id);
        });
    });
}

// Cart sidebar functions
function openCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('show');
}

function closeCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some gear first!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Order placed! Total: $${total}\n\nThank you for shopping at Riff Republic. We'll contact you shortly about shipping.`);
    cart = [];
    updateCartUI();
    closeCartSidebar();
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thanks for reaching out! We\'ll get back to you within 24 hours.');
        contactForm.reset();
    });
}

// Add product structured data for SEO
function addProductStructuredData() {
    const productSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": products.map((product, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
                "@type": "Product",
                "name": product.name,
                "description": product.description,
                "sku": `RIFF-${product.id}`,
                "offers": {
                    "@type": "Offer",
                    "price": product.price,
                    "priceCurrency": "USD",
                    "availability": "https://schema.org/InStock"
                },
                "image": `https://music-store-demo1.netlify.app/${product.image}`
            }
        }))
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(productSchema);
    document.head.appendChild(script);
}

// Initialize event listeners after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Cart icon
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', openCartSidebar);
    }
    
    // Close buttons
    const closeCart = document.getElementById('close-cart');
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    const cartOverlay = document.getElementById('cart-overlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
    
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Load products
    loadProducts();
});
