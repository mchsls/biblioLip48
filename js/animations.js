// Animations JavaScript for Lipetsk Library Website
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.scroll-reveal');
        this.init();
    }
    
    init() {
        // Create intersection observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add staggered animation if element has children with stagger class
                    const staggerItems = entry.target.querySelectorAll('.stagger-item');
                    if (staggerItems.length > 0) {
                        this.animateStaggerItems(staggerItems);
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all elements
        this.elements.forEach(el => this.observer.observe(el));
    }
    
    animateStaggerItems(items) {
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate-fadeInUp');
            }, index * 100);
        });
    }
}

class FloatingAnimations {
    constructor() {
        this.floatingElements = document.querySelectorAll('.floating, .book');
        this.init();
    }
    
    init() {
        this.floatingElements.forEach((element, index) => {
            // Add random delay for more natural animation
            const delay = Math.random() * 2;
            element.style.animationDelay = `${delay}s`;
        });
    }
}

class TypingAnimation {
    constructor(selector, options = {}) {
        this.element = document.querySelector(selector);
        this.text = this.element?.textContent || '';
        this.speed = options.speed || 50;
        this.delay = options.delay || 0;
        
        if (this.element) {
            this.init();
        }
    }
    
    init() {
        this.element.textContent = '';
        
        setTimeout(() => {
            this.type();
        }, this.delay);
    }
    
    type() {
        let i = 0;
        const timer = setInterval(() => {
            if (i < this.text.length) {
                this.element.textContent += this.text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, this.speed);
    }
}

class ParallaxScrolling {
    constructor() {
        this.parallaxElements = document.querySelectorAll('[data-parallax]');
        this.init();
    }
    
    init() {
        if (this.parallaxElements.length > 0) {
            window.addEventListener('scroll', () => {
                this.updateParallax();
            });
            
            this.updateParallax();
        }
    }
    
    updateParallax() {
        const scrolled = window.pageYOffset;
        
        this.parallaxElements.forEach(element => {
            const speed = element.dataset.parallaxSpeed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// Page loading animation
function showPageLoader() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Загрузка...</p>
    `;
    
    // Add styles
    const styles = `
        .page-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--light);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        .page-loader.hidden {
            opacity: 0;
            visibility: hidden;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
    document.body.appendChild(loader);
    
    // Hide loader when page is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 500);
        }, 1000);
    });
}

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize scroll animations
    new ScrollAnimations();
    
    // Initialize floating animations
    new FloatingAnimations();
    
    // Initialize parallax scrolling
    new ParallaxScrolling();
    
    // Add typing animation to hero title if needed
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        new TypingAnimation('.hero-title', { speed: 50, delay: 500 });
    }
    
    // Add hover animations to interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .access-card, .catalog-card, .event-card, .news-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.classList.add('animate-pulse');
        });
        
        element.addEventListener('mouseleave', function() {
            this.classList.remove('animate-pulse');
        });
    });
});

// Show page loader only on initial page load
if (window.performance) {
    if (performance.navigation.type === performance.navigation.TYPE_NAVIGATE) {
        showPageLoader();
    }
}

// Export animation classes
window.LipetskLibraryAnimations = {
    ScrollAnimations,
    FloatingAnimations,
    TypingAnimation,
    ParallaxScrolling
};