// ========================================
// Smooth Scroll & Navigation Behavior
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const hero = document.querySelector('.hero');
    const navLinks = document.querySelectorAll('.nav-link');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    let lastScrollTop = 0;
    let scrollTimeout;
    const scrollThreshold = 100; // Hide navbar after scrolling this much

    // ========================================
    // Navbar Hide/Show on Scroll
    // ========================================
    function handleScroll() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for styling
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide hero section when scrolling down significantly
        if (currentScroll > 300) {
            hero.classList.add('hidden');
        } else {
            hero.classList.remove('hidden');
        }

        // Hide navbar when scrolling down, show when scrolling up
        if (currentScroll > scrollThreshold) {
            if (currentScroll > lastScrollTop) {
                // Scrolling down
                navbar.classList.add('hidden');
            } else {
                // Scrolling up
                navbar.classList.remove('hidden');
            }
        } else {
            // Always show navbar at top
            navbar.classList.remove('hidden');
        }

        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }

    // Throttle scroll event
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle hash links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Update active nav link
                    updateActiveNavLink(this);
                    
                    // Close mobile menu if open
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        navToggle.classList.remove('active');
                    }
                }
            }
        });
    });

    // ========================================
    // Update Active Nav Link on Scroll
    // ========================================
    function updateActiveNavLink(activeLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Update active nav based on scroll position
    window.addEventListener('scroll', function() {
        const scrollPos = window.pageYOffset + 150;
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                const section = document.getElementById(href.substring(1));
                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionBottom = sectionTop + section.offsetHeight;
                    
                    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                        updateActiveNavLink(link);
                    }
                }
            }
        });

        // Check if we're at the top (home section)
        if (window.pageYOffset < 200) {
            const homeLink = document.querySelector('a[href="#home"]');
            if (homeLink) {
                updateActiveNavLink(homeLink);
            }
        }
    });

    // ========================================
    // Mobile Menu Toggle
    // ========================================
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // ========================================
    // Menu Tab Switching
    // ========================================
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCategories = document.querySelectorAll('.menu-category');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding category
            menuCategories.forEach(category => {
                category.classList.remove('active');
                if (category.id === targetTab) {
                    category.classList.add('active');
                }
            });
        });
    });

    // ========================================
    // Scroll Animations (Fade In on Scroll)
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .coffee-card, .review-card, .gallery-item, .menu-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ========================================
    // 3D Effect on Mouse Move (Optional Enhancement)
    // ========================================
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * 5;
            const rotateY = ((centerX - x) / centerX) * 5;
            
            const heroBrand = this.querySelector('.hero-brand');
            if (heroBrand) {
                heroBrand.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        heroContent.addEventListener('mouseleave', function() {
            const heroBrand = this.querySelector('.hero-brand');
            if (heroBrand) {
                heroBrand.style.transform = 'perspective(800px) rotateX(8deg)';
            }
        });
    }

    // ========================================
    // Initialize
    // ========================================
    // Set initial active nav link
    const homeLink = document.querySelector('a[href="#home"]');
    if (homeLink) {
        updateActiveNavLink(homeLink);
    }

    // Handle initial scroll position
    handleScroll();
});

