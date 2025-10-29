// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initTestimonialSlider();
    initNewsletter();
    initAnimations();
    initFloatingCards();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentIndex = 0;
    
    if (testimonials.length === 0) return;
    
    function showTestimonial(index) {
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        testimonials[index].classList.add('active');
        currentIndex = index;
    }
    
    function nextTestimonial() {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= testimonials.length) {
            nextIndex = 0;
        }
        showTestimonial(nextIndex);
    }
    
    function prevTestimonial() {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) {
            prevIndex = testimonials.length - 1;
        }
        showTestimonial(prevIndex);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextTestimonial);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevTestimonial);
    }
    
    // Auto-advance testimonials
    setInterval(nextTestimonial, 5000);
}

// Newsletter Form
function initNewsletter() {
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                // Simulate API call
                simulateAPICall('/api/newsletter', { email: email })
                    .then(response => {
                        showNotification('Thank you for subscribing!', 'success');
                        emailInput.value = '';
                    })
                    .catch(error => {
                        showNotification('Something went wrong. Please try again.', 'error');
                    });
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Email validation
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '4px';
    notification.style.color = 'white';
    notification.style.fontWeight = '600';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    notification.style.transform = 'translateX(150%)';
    notification.style.transition = 'transform 0.3s ease';
    
    if (type === 'success') {
        notification.style.backgroundColor = '#4CAF50';
    } else {
        notification.style.backgroundColor = '#F44336';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Simulate API call
function simulateAPICall(url, data) {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            // Randomly succeed or fail for demo purposes
            if (Math.random() > 0.2) {
                resolve({ status: 'success', message: 'Data processed successfully' });
            } else {
                reject({ status: 'error', message: 'Network error' });
            }
        }, 1000);
    });
}

// Initialize animations
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.collection-card, .custom-text, .custom-visual');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .collection-card, .custom-text, .custom-visual {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .collection-card.animate-in, 
        .custom-text.animate-in, 
        .custom-visual.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .collection-card:nth-child(2) { transition-delay: 0.2s; }
        .collection-card:nth-child(3) { transition-delay: 0.4s; }
    `;
    document.head.appendChild(style);
}

// Floating cards interaction
function initFloatingCards() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = '';
        });
    });
}

// Cart functionality (simplified)
function addToCart(productId, productName, price) {
    // Get current cart from localStorage or initialize empty array
    let cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    // Save updated cart
    localStorage.setItem('goldzzyCart', JSON.stringify(cart));
    
    // Update cart count in UI
    updateCartCount();
    
    // Show confirmation
    showNotification(`${productName} added to cart!`, 'success');
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Initialize cart count on page load
updateCartCount();

// Product API simulation
async function fetchProducts(category = 'all') {
    try {
        // In a real application, this would be a fetch to your backend API
        const response = await simulateAPICall(`/api/products?category=${category}`, {});
        
        // For demo purposes, we'll return mock data
        return getMockProducts(category);
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

function getMockProducts(category) {
    const allProducts = {
        evening: [
            { id: 1, name: 'Elegant Evening Gown', price: 299, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
            { id: 2, name: 'Sparkling Cocktail Dress', price: 199, image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
        ],
        casual: [
            { id: 3, name: 'Comfortable Day Dress', price: 89, image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
            { id: 4, name: 'Chic Summer Outfit', price: 79, image: 'https://images.unsplash.com/photo-1485231183945-fffde7cb39ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
        ],
        kids: [
            { id: 5, name: 'Adorable Kids Dress', price: 49, image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
            { id: 6, name: 'Playful Kids Outfit', price: 45, image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
        ]
    };
    
    if (category === 'all') {
        return [...allProducts.evening, ...allProducts.casual, ...allProducts.kids];
    }
    
    return allProducts[category] || [];
}

// Enhanced Animation Functions
function animateElement(element, animation, duration = 1000) {
    element.style.animation = `${animation} ${duration}ms ease-out`;
    
    // Remove animation after it completes
    setTimeout(() => {
        element.style.animation = '';
    }, duration);
}

function addToCartWithAnimation(productId, productName, price, image) {
    // Add to cart logic
    addToCart(productId, productName, price, image);
    
    // Create flying item animation
    const flyingItem = document.createElement('div');
    flyingItem.style.position = 'fixed';
    flyingItem.style.width = '50px';
    flyingItem.style.height = '50px';
    flyingItem.style.borderRadius = '50%';
    flyingItem.style.background = `url(${image}) center/cover`;
    flyingItem.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
    flyingItem.style.zIndex = '10000';
    flyingItem.style.pointerEvents = 'none';
    
    // Get button position (assuming this is called from a product card)
    const button = event?.target || document.querySelector('.btn-primary');
    const buttonRect = button.getBoundingClientRect();
    
    flyingItem.style.left = `${buttonRect.left + buttonRect.width/2 - 25}px`;
    flyingItem.style.top = `${buttonRect.top + buttonRect.height/2 - 25}px`;
    
    document.body.appendChild(flyingItem);
    
    // Get cart icon position
    const cartIcon = document.querySelector('.cart-icon');
    const cartRect = cartIcon.getBoundingClientRect();
    
    // Animate to cart
    flyingItem.animate([
        {
            transform: 'translate(0, 0) scale(1)',
            opacity: 1
        },
        {
            transform: `translate(${cartRect.left - buttonRect.left}px, ${cartRect.top - buttonRect.top}px) scale(0.5)`,
            opacity: 0.5
        },
        {
            transform: `translate(${cartRect.left - buttonRect.left + 25}px, ${cartRect.top - buttonRect.top + 25}px) scale(0.1)`,
            opacity: 0
        }
    ], {
        duration: 1000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Remove element after animation
    setTimeout(() => {
        if (flyingItem.parentNode) {
            flyingItem.parentNode.removeChild(flyingItem);
        }
    }, 1000);
    
    // Animate cart icon
    animateElement(cartIcon, 'tada', 600);
}

// Enhanced scroll animations
function initEnhancedScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add different animations based on element type
                if (element.classList.contains('collection-card')) {
                    element.style.animation = `flipInX 0.8s ease-out both`;
                    element.style.animationDelay = `${Array.from(element.parentNode.children).indexOf(element) * 0.2}s`;
                } else if (element.classList.contains('btn')) {
                    element.style.animation = `zoomIn 0.6s ease-out both`;
                } else {
                    element.style.animation = `fadeInUp 0.8s ease-out both`;
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

// Initialize enhanced animations
document.addEventListener('DOMContentLoaded', function() {
    initEnhancedScrollAnimations();
    
    // Add hover effects to all buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});





// Enhanced Cart Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initTestimonialSlider();
    initNewsletter();
    initAnimations();
    initFloatingCards();
    initCartFunctionality();
});

// Initialize cart functionality
function initCartFunctionality() {
    updateCartCount();
    loadCartItems();
}

// Enhanced add to cart function
function addToCart(productId, productName, price, image, size = 'M', quantity = 1) {
    // Get current cart from localStorage or initialize empty array
    let cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    
    // Check if product with same ID and size already in cart
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && item.size === size
    );
    
    if (existingItemIndex !== -1) {
        // Update quantity if item exists
        cart[existingItemIndex].quantity += quantity;
    } else {
        // Add new item to cart
        cart.push({
            id: productId,
            name: productName,
            price: price,
            image: image,
            size: size,
            quantity: quantity,
            addedAt: new Date().toISOString()
        });
    }
    
    // Save updated cart
    localStorage.setItem('goldzzyCart', JSON.stringify(cart));
    
    // Update cart count in UI
    updateCartCount();
    
    // Show confirmation
    showNotification(`${productName} added to cart!`, 'success');
    
    return cart;
}

// Update cart count in navigation
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
    
    return totalItems;
}

// Load cart items on cart page
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <h3>Your cart is empty</h3>
                <p>Discover our beautiful collections and add some items to your cart.</p>
                <a href="collections.html" class="btn btn-primary" style="margin-top: 1rem;">Start Shopping</a>
            </div>
        `;
        updateCartSummary();
        return;
    }

    let cartHTML = '';
    cart.forEach((item, index) => {
        cartHTML += `
            <div class="cart-item" data-id="${item.id}" data-size="${item.size}">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Size: ${item.size}</p>
                    <p class="item-price">$${item.price}</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
                </div>
                <div class="item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
                <div class="item-actions">
                    <button class="remove-btn" onclick="removeFromCart(${item.id}, '${item.size}')">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = cartHTML;
    updateCartSummary();
    animateCartUpdate();
}

// Update quantity function
function updateQuantity(productId, size, change) {
    let cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    const itemIndex = cart.findIndex(item => 
        item.id === productId && item.size === size
    );
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
            showNotification('Item removed from cart', 'success');
        } else {
            showNotification('Quantity updated!', 'success');
        }
        
        localStorage.setItem('goldzzyCart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(productId, size) {
    let cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    localStorage.setItem('goldzzyCart', JSON.stringify(cart));
    
    loadCartItems();
    updateCartCount();
    showNotification('Item removed from cart', 'success');
}

// Update cart summary
function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 15 : 0;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');

    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = shipping > 0 ? `$${shipping.toFixed(2)}` : 'FREE';
    if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

// Enhanced add to cart with animation
function addToCartWithAnimation(productId, productName, price, image, size = 'M') {
    // Add to cart logic
    addToCart(productId, productName, price, image, size);
    
    // Create flying item animation
    const productCard = document.querySelector(`[data-id="${productId}"]`) || 
                       document.querySelector(`.product-card[data-id="${productId}"]`);
    
    if (productCard) {
        const button = productCard.querySelector('.add-to-cart-btn') || 
                      productCard.querySelector('.btn-primary');
        const buttonRect = button.getBoundingClientRect();
        
        const flyingItem = document.createElement('div');
        flyingItem.style.cssText = `
            position: fixed;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: url(${image}) center/cover;
            box-shadow: 0 0 10px rgba(0,0,0,0.3);
            z-index: 10000;
            pointer-events: none;
        `;
        
        flyingItem.style.left = `${buttonRect.left + buttonRect.width/2 - 25}px`;
        flyingItem.style.top = `${buttonRect.top + buttonRect.height/2 - 25}px`;
        
        document.body.appendChild(flyingItem);
        
        // Get cart icon position
        const cartIcon = document.querySelector('.cart-icon');
        const cartRect = cartIcon.getBoundingClientRect();
        
        // Animate to cart
        flyingItem.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${cartRect.left - buttonRect.left}px, ${cartRect.top - buttonRect.top}px) scale(0.5)`,
                opacity: 0.5
            },
            {
                transform: `translate(${cartRect.left - buttonRect.left + 25}px, ${cartRect.top - buttonRect.top + 25}px) scale(0.1)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        // Remove element after animation
        setTimeout(() => {
            if (flyingItem.parentNode) {
                flyingItem.parentNode.removeChild(flyingItem);
            }
        }, 1000);
        
        // Animate cart icon
        animateElement(cartIcon, 'tada', 600);
        
        // Animate the button
        if (button) {
            animateElement(button, 'bounceIn', 600);
        }
    }
}

// Clear entire cart
function clearCart() {
    localStorage.removeItem('goldzzyCart');
    loadCartItems();
    updateCartCount();
    showNotification('Cart cleared successfully!', 'success');
}

// Get cart total items
function getCartTotalItems() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total amount
function getCartTotalAmount() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Check if item is in cart
function isItemInCart(productId, size = 'M') {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    return cart.some(item => item.id === productId && item.size === size);
}

// Animate cart update
function animateCartUpdate() {
    const cartItems = document.querySelectorAll('.cart-item');
    cartItems.forEach((item, index) => {
        item.style.animation = `slideInRight 0.6s ease-out ${index * 0.1}s both`;
    });
}

// Initialize checkout process
function initCheckout() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return false;
    }
    
    // In a real application, this would redirect to payment gateway
    showNotification('Proceeding to checkout...', 'success');
    
    // Simulate payment processing
    setTimeout(() => {
        // Clear cart after successful checkout
        localStorage.removeItem('goldzzyCart');
        updateCartCount();
        loadCartItems();
        showNotification('Order placed successfully! Thank you for your purchase.', 'success');
    }, 2000);
    
    return true;
}

// Make functions globally available
window.addToCart = addToCart;
window.addToCartWithAnimation = addToCartWithAnimation;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.initCheckout = initCheckout;





// Standalone Hamburger Fix
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hamburger menu
    initHamburgerMenu();
    
    // Initialize cart count
    updateCartCount();
});

function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    console.log('Hamburger menu initialized'); // Debug log
    
    // Create backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'menu-backdrop';
    document.body.appendChild(backdrop);
    
    // Toggle menu function
    function toggleMenu() {
        console.log('Toggling menu'); // Debug log
        
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        backdrop.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    }
    
    // Hamburger click
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });
    
    // Backdrop click
    backdrop.addEventListener('click', function() {
        toggleMenu();
    });
    
    // Close menu on link click (mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                toggleMenu();
            }
        });
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
    
    // Close on resize to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
    
    // Prevent clicks inside menu from closing it
    navMenu.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

// Simple cart count update
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('goldzzyCart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}