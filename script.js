/* =============================================
   CAMERAFUSE — E-Commerce Product Page Scripts
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ─── THUMBNAIL GALLERY ────────────────────────────────────
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const newSrc = thumb.dataset.image;
            mainImage.style.opacity = '0';
            mainImage.style.transform = 'scale(0.95)';
            setTimeout(() => {
                mainImage.src = newSrc;
                mainImage.style.opacity = '1';
                mainImage.style.transform = 'scale(1)';
            }, 200);
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });

    // ─── PRODUCT IMAGE ZOOM ON HOVER ──────────────────────────
    const imageWrapper = document.getElementById('main-image-wrapper');

    imageWrapper.addEventListener('mousemove', (e) => {
        const rect = imageWrapper.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImage.style.transformOrigin = `${x}% ${y}%`;
    });

    imageWrapper.addEventListener('mouseenter', () => {
        mainImage.style.transition = 'transform 0.3s ease';
        mainImage.style.transform = 'scale(1.6)';
    });

    imageWrapper.addEventListener('mouseleave', () => {
        mainImage.style.transition = 'transform 0.5s ease';
        mainImage.style.transform = 'scale(1)';
    });

    // ─── KIT OPTION BUTTONS ──────────────────────────────────
    const kitOptions = document.querySelectorAll('#kit-options .option-btn');
    const priceDisplay = document.getElementById('product-price');
    const prices = ['$3,899.00', '$5,299.00', '$4,599.00'];

    kitOptions.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            kitOptions.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            priceDisplay.style.opacity = '0';
            priceDisplay.style.transform = 'translateY(-8px)';
            setTimeout(() => {
                priceDisplay.textContent = prices[index];
                priceDisplay.style.opacity = '1';
                priceDisplay.style.transform = 'translateY(0)';
            }, 200);
        });
    });

    // ─── QUANTITY SELECTOR ────────────────────────────────────
    const qtyInput = document.getElementById('qty-input');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');

    qtyMinus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) qtyInput.value = val - 1;
    });

    qtyPlus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val < 10) qtyInput.value = val + 1;
    });

    // ─── ADD TO CART ──────────────────────────────────────────
    const addToCartBtn = document.getElementById('add-to-cart');
    const cartCount = document.querySelector('.cart-count');

    addToCartBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value);
        let current = parseInt(cartCount.textContent);
        cartCount.textContent = current + qty;

        cartCount.parentElement.classList.add('cart-pop');
        setTimeout(() => cartCount.parentElement.classList.remove('cart-pop'), 400);

        const originalText = addToCartBtn.innerHTML;
        addToCartBtn.innerHTML = `
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12l5 5L20 7"/></svg>
            Added!
        `;
        addToCartBtn.style.background = 'linear-gradient(135deg, #3ecf8e, #2db87a)';

        setTimeout(() => {
            addToCartBtn.innerHTML = originalText;
            addToCartBtn.style.background = '';
        }, 1500);

        showToast(`${qty} item${qty > 1 ? 's' : ''} added to cart`);
    });

    // ─── WISHLIST BUTTON ──────────────────────────────────────
    const wishlistBtn = document.getElementById('wishlist-btn');
    let wishlisted = false;

    wishlistBtn.addEventListener('click', () => {
        wishlisted = !wishlisted;
        const svg = wishlistBtn.querySelector('svg');
        if (wishlisted) {
            svg.setAttribute('fill', '#e74c5e');
            svg.setAttribute('stroke', '#e74c5e');
            showToast('Added to wishlist ❤️');
        } else {
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke', 'currentColor');
            showToast('Removed from wishlist');
        }
    });

    // ─── TABS ─────────────────────────────────────────────────
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `tab-${target}`) panel.classList.add('active');
            });
        });
    });

    // ─── NEWSLETTER FORM ──────────────────────────────────────
    const newsletterForm = document.getElementById('newsletter-form');
    const subscribeBtn = document.getElementById('subscribe-btn');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput.value;
        if (email) {
            subscribeBtn.textContent = 'Subscribed!';
            subscribeBtn.style.background = 'linear-gradient(135deg, #3ecf8e, #2db87a)';
            emailInput.value = '';
            showToast('Welcome! You\'re now subscribed 🎉');
            setTimeout(() => {
                subscribeBtn.textContent = 'Subscribe';
                subscribeBtn.style.background = '';
            }, 2500);
        }
    });

    // ─── HELPFUL BUTTONS ──────────────────────────────────────
    const helpfulBtns = document.querySelectorAll('.helpful-btn');
    helpfulBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const match = btn.textContent.match(/\d+/);
            if (match) {
                const count = parseInt(match[0]) + 1;
                btn.textContent = `👍 Helpful (${count})`;
                btn.style.borderColor = 'var(--accent)';
                btn.style.color = 'var(--accent)';
                btn.disabled = true;
            }
        });
    });

    // ─── SCROLL TO TOP ────────────────────────────────────────
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) scrollTopBtn.classList.add('visible');
        else scrollTopBtn.classList.remove('visible');
    });
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ─── HEADER SCROLL EFFECT ─────────────────────────────────
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.background = 'rgba(13, 13, 20, 0.95)';
            header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
        } else {
            header.style.background = 'rgba(13, 13, 20, 0.85)';
            header.style.boxShadow = 'none';
        }
    });

    // ─── SCROLL ANIMATIONS ────────────────────────────────────
    const animateElements = document.querySelectorAll(
        '.product-gallery, .product-info, .overview-feature, .review-card, .shipping-card, .newsletter-card'
    );
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('animate-in'), index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animateElements.forEach(el => observer.observe(el));

    // ─── TOAST NOTIFICATION ───────────────────────────────────
    function showToast(message) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 2500);
    }

    // ─── SMOOTH PRICE TRANSITIONS ─────────────────────────────
    const priceEl = document.querySelector('.price-current');
    priceEl.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
});
