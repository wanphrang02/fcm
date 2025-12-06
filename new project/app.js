// Floating Hearts Background
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const colors = ['#FFB6C1', '#FFC0CB', '#FF69B4', '#FFE4E1'];
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    const heartsCount = window.innerWidth < 768 ? 15 : 30;
    
    for (let i = 0; i < heartsCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.animationDelay = Math.random() * 15 + 's';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        container.appendChild(heart);
    }
}

// Mouse Trail Effect
let lastTrailTime = 0;
const trailInterval = 100;

function createMouseTrail(e) {
    const currentTime = Date.now();
    if (currentTime - lastTrailTime < trailInterval) return;
    lastTrailTime = currentTime;
    
    const container = document.getElementById('mouseTrail');
    const heart = document.createElement('div');
    heart.className = 'trail-heart';
    heart.textContent = '💕';
    heart.style.left = e.pageX + 'px';
    heart.style.top = e.pageY + 'px';
    container.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Click Burst Effect
function createClickBurst(e) {
    const colors = ['#FFB6C1', '#FFC0CB', '#FF69B4', '#FFE4E1', '#FFA0B4'];
    const heartSymbols = ['❤️', '💕', '💖', '💗'];
    const burstCount = 8;
    
    for (let i = 0; i < burstCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'burst-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = e.pageX + 'px';
        heart.style.top = e.pageY + 'px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (Math.PI * 2 * i) / burstCount;
        const velocity = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

// Scroll Animation Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// Parallax Effect for Hero
function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
}

// Gallery Image Tilt Effect
function initGalleryTilt() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.03)`;
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// Smooth Scroll for Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Lazy Loading Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Stagger Animation for Gallery
function initGalleryStagger() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    galleryItems.forEach(item => observer.observe(item));
}

// Check for reduced motion preference
function respectReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.body.classList.add('reduced-motion');
        // Disable mouse trail and floating hearts for reduced motion
        document.removeEventListener('mousemove', createMouseTrail);
        document.removeEventListener('click', createClickBurst);
    }
}

// Initialize all functions on page load
window.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    initScrollAnimations();
    initParallax();
    initGalleryTilt();
    initSmoothScroll();
    initLazyLoading();
    initGalleryStagger();
    respectReducedMotion();
    
    // Add event listeners for mouse effects
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.addEventListener('mousemove', createMouseTrail);
        document.addEventListener('click', createClickBurst);
    }
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recreate floating hearts on resize
        const container = document.getElementById('floatingHearts');
        container.innerHTML = '';
        createFloatingHearts();
    }, 250);
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});