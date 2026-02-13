document.addEventListener('DOMContentLoaded', function() {
            // Hero Slider
            const heroSlider = document.querySelector('.hero-slider');
            const slides = document.querySelectorAll('.slide');
            const prevBtn = document.querySelector('.prev');
            const nextBtn = document.querySelector('.next');
            const dotsContainer = document.querySelector('.slider-dots');
            let currentSlide = 0;
            const slideCount = slides.length;

            // Create dots
            for (let i = 0; i < slideCount; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            }

            const dots = document.querySelectorAll('.dot');

            function goToSlide(slideIndex) {
                slides.forEach(slide => slide.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));

                currentSlide = slideIndex;
                slides[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
            }

            function nextSlide() {
                currentSlide = (currentSlide + 1) % slideCount;
                goToSlide(currentSlide);
            }

            function prevSlide() {
                currentSlide = (currentSlide - 1 + slideCount) % slideCount;
                goToSlide(currentSlide);
            }

            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);

            // Auto slide change
            let slideInterval = setInterval(nextSlide, 5000);

            heroSlider.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });

            heroSlider.addEventListener('mouseleave', () => {
                slideInterval = setInterval(nextSlide, 5000);
            });

            // Testimonial Slider
            const testimonials = document.querySelectorAll('.testimonial');
            const prevTestimonial = document.querySelector('.prev-testimonial');
            const nextTestimonial = document.querySelector('.next-testimonial');
            let currentTestimonial = 0;

            function showTestimonial(index) {
                testimonials.forEach(testimonial => testimonial.classList.remove('active'));
                currentTestimonial = index;
                testimonials[currentTestimonial].classList.add('active');
            }

            nextTestimonial.addEventListener('click', () => {
                let nextIndex = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(nextIndex);
            });

            prevTestimonial.addEventListener('click', () => {
                let prevIndex = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
                showTestimonial(prevIndex);
            });

            // Auto-advance testimonials
            setInterval(() => {
                let nextIndex = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(nextIndex);
            }, 7000);

            // Product Tabs
            const tabButtons = document.querySelectorAll('.tab-btn');
            const productContainer = document.getElementById('product-container');

            // Sample product data
            const products = [{
                    id: 1,
                    name: 'Silk Saree',
                    category: 'clothing',
                    price: 2499,
                    originalPrice: 3999,
                    image: 'images/saree.jpg',
                    badge: 'Popular'
                },
                {
                    id: 2,
                    name: 'Brass Diya Set',
                    category: 'home',
                    price: 599,
                    originalPrice: 999,
                    image: 'images/diya.jpg'
                },
                {
                    id: 3,
                    name: 'Gold Plated Earrings',
                    category: 'jewelry',
                    price: 1599,
                    originalPrice: 2999,
                    image: 'images/earrings.jpg',
                    badge: 'New'
                },
                // Add more products as needed
            ];

            // Generate product cards
            function generateProductCards(category = 'all') {
                productContainer.innerHTML = '';
                const filteredProducts = category === 'all' ?
                    products :
                    products.filter(product => product.category === category);

                filteredProducts.forEach(product => {
                            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

                            const productCard = document.createElement('div');
                            productCard.className = 'product-card';
                            productCard.innerHTML = `
        <div class="product-image">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                <span class="current-price">₹${product.price}</span>
                ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                ${discount ? `<span class="discount">${discount}% OFF</span>` : ''}
            </div>
            <div class="product-actions">
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                <button class="add-to-wishlist"><i class="fas fa-heart"></i></button>
            </div>
        </div>
    `;
    productContainer.appendChild(productCard);
});
}

// Initialize products
generateProductCards();

// Tab functionality
tabButtons.forEach(button => {
button.addEventListener('click', () => {
    tabButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.category;
    generateProductCards(category);
});
});

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartCount = document.querySelector('.cart-count');

function updateCartCount() {
cartCount.textContent = cart.length;
localStorage.setItem('cart', JSON.stringify(cart));
}

// Add to cart
document.addEventListener('click', (e) => {
if (e.target.classList.contains('add-to-cart')) {
    const productId = parseInt(e.target.dataset.id);
    const product = products.find(p => p.id === productId);

    cart.push(product);
    updateCartCount();

    // Add animation
    const btn = e.target;
    btn.textContent = 'Added!';
    setTimeout(() => {
        btn.textContent = 'Add to Cart';
    }, 1000);
}
});

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
e.preventDefault();
const emailInput = newsletterForm.querySelector('input[type="email"]');
if (emailInput.value) {
    newsletterForm.innerHTML = '<p class="success-message">Thank you for subscribing!</p>';
    setTimeout(() => {
        newsletterForm.reset();
        newsletterForm.querySelector('.success-message').remove();
    }, 3000);
}
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth'
        });
    }
});
});

// Initialize cart count
updateCartCount();
});