// Dynamic Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Optional: unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Observe stagger animation containers
    document.querySelectorAll('.stagger-animation').forEach(el => {
        observer.observe(el);
    });

    // Observe sections
    document.querySelectorAll('.section-padding').forEach(el => {
        observer.observe(el);
    });

    // Animated Counter for Stats
    const animateCounter = (element, target, duration = 2000) => {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    };

    // Observe stats and trigger counter animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !statNumber.classList.contains('counted')) {
                    statNumber.classList.add('counted');
                    const text = statNumber.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    const suffix = text.replace(/[0-9]/g, '');

                    if (number) {
                        // Determine prefix and suffix properly
                        const originalText = text.trim();
                        // Check if it starts or ends with non-digit
                        const prefix = originalText.match(/^\D+/) ? originalText.match(/^\D+/)[0] : '';
                        const suffix = originalText.match(/\D+$/) ? originalText.match(/\D+$/)[0] : '';

                        // Special handling for mixed format like "100% Yerli" if needed, 
                        // but sticking to prefix/suffix logic for simple stats covers most cases.

                        statNumber.textContent = prefix + '0' + suffix;

                        const animateWithSuffix = (el, targetNum, p, s) => {
                            const start = 0;
                            const duration = 2000;
                            const increment = targetNum / (duration / 16);
                            let current = start;

                            const timer = setInterval(() => {
                                current += increment;
                                if (current >= targetNum) {
                                    el.textContent = originalText; // Restore exact original text at end
                                    clearInterval(timer);
                                } else {
                                    el.textContent = p + Math.floor(current) + s;
                                }
                            }, 16);
                        };

                        animateWithSuffix(statNumber, number, prefix, suffix);
                    }
                }
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-item').forEach(el => {
        statsObserver.observe(el);
    });

    // Parallax effect for hero (devre dışı — Ken Burns zoom yerine kullanılıyor)

    // Add animate-on-scroll class to key elements
    const elementsToAnimate = [
        '.product-card-modern',
        '.feature-card',
        '.blog-card',
        '.location-card',
        '.faq-item'
    ];

    elementsToAnimate.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('animate-on-scroll');
            observer.observe(el);
        });
    });

    // Add stagger animation to grids
    const gridsToStagger = [
        '.products-grid',
        '.features-grid-modern',
        '.blog-grid',
        '.dealer-grid'
    ];

    gridsToStagger.forEach(selector => {
        const grid = document.querySelector(selector);
        if (grid) {
            grid.classList.add('stagger-animation');
            observer.observe(grid);
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add hover sound effect (optional - commented out)
    /*
    document.querySelectorAll('.btn-primary, .btn-secondary, .product-card-modern').forEach(el => {
        el.addEventListener('mouseenter', () => {
            // Play subtle hover sound
        });
    });
    */
});
