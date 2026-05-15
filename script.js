document.addEventListener('DOMContentLoaded', () => {
    /**
     * 1. SMART STICKY HEADER
     * Behavior: Hidden at the very top, appears when scrolling past the hero section.
     * It shows when scrolling down and hides when scrolling back up for a cleaner UX.
     */
    const mainHeader = document.getElementById('main-header');
    const heroSection = document.getElementById('hero');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const heroHeight = heroSection.offsetHeight;

        // "Appear when scrolling beyond the first fold"
        if (currentScrollY > heroHeight) {
            if (currentScrollY > lastScrollY) {
                // Scrolling down - show header
                mainHeader.classList.add('visible');
                mainHeader.classList.remove('nav-hidden');
            } else {
                // "Disappear when scrolling back up"
                mainHeader.classList.add('nav-hidden');
                mainHeader.classList.remove('visible');
            }
        } else {
            // At the top/hero section - remove sticky states
            mainHeader.classList.remove('visible');
            mainHeader.classList.remove('nav-hidden');
        }
        lastScrollY = currentScrollY;
    });



    /**
     * 2. HERO CAROUSEL LOGIC
     * Handles the cross-fade transition for the hero section images.
     * Includes manual navigation (arrows), thumbnail selection, and auto-cycling.
     */
    const heroCarousel = document.getElementById('hero-carousel');
    const heroPrev = document.getElementById('hero-prev');
    const heroNext = document.getElementById('hero-next');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    const heroImages = [
        'assets/hero_hdpe_pipes_1778661645754.png',
        'assets/carousel_pipe_application_1_1778661686072.png',
        'assets/carousel_pipe_application_2_1778661933774.png',
        'assets/hero_hdpe_pipes_1778661645754.png',
        'assets/carousel_pipe_application_1_1778661686072.png',
        'assets/carousel_pipe_application_2_1778661933774.png'
    ];
    let currentHeroIndex = 0;

    function updateHeroImage() {
        const slideImg = heroCarousel.querySelector('.carousel-slide img');
        slideImg.style.transition = 'opacity 0.4s ease';
        slideImg.style.opacity = '0';
        
        // Update thumbnails active state
        thumbnails.forEach((thumb, idx) => {
            if (idx === currentHeroIndex) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });

        setTimeout(() => {
            slideImg.src = heroImages[currentHeroIndex];
            slideImg.style.opacity = '1';
        }, 400);
    }

    if (heroPrev && heroNext && heroCarousel) {
        heroNext.addEventListener('click', () => {
            currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
            updateHeroImage();
        });
        heroPrev.addEventListener('click', () => {
            currentHeroIndex = (currentHeroIndex - 1 + heroImages.length) % heroImages.length;
            updateHeroImage();
        });
        
        // Handle thumbnail clicks
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                currentHeroIndex = index;
                updateHeroImage();
            });
        });
        
        // Auto cycle every 8 seconds
        setInterval(() => {
            currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
            updateHeroImage();
        }, 8000);
    }

    /**
     * 3. HORIZONTAL SCROLL CAROUSELS
     * Generic logic for horizontal scrolling sections (Applications & Versatile Portfolio).
     * Uses scrollBy for native smooth scrolling behavior.
     */
    const carousel = document.getElementById('carousel');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (carousel && prevBtn && nextBtn) {
        const scrollAmount = 324; // Item width (300) + gap (24)

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }

    /**
     * 4. DYNAMIC IMAGE ZOOM
     * Enhances the hover effect by adjusting the transform-origin based on mouse position.
     * Creates a "magnifying glass" feel on portfolio items.
     */
    // The CSS handles basic hover zoom. 
    // If we want "follow the mouse" zoom, we can add this:
    const zoomContainers = document.querySelectorAll('.image-zoom-container');
    
    zoomContainers.forEach(container => {
        const img = container.querySelector('img');
        
        container.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = container.getBoundingClientRect();
            const x = ((e.clientX - left) / width) * 100;
            const y = ((e.clientY - top) / height) * 100;
            
            img.style.transformOrigin = `${x}% ${y}%`;
        });
        
        container.addEventListener('mouseleave', () => {
            img.style.transformOrigin = 'center center';
        });
    });

    /**
     * 5. MOBILE NAVIGATION SYSTEM
     * Toggles the off-canvas menu on mobile devices.
     * Automatically closes the menu when a navigation link is clicked.
     */
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    /**
     * 6. FAQ ACCORDION SYSTEM
     * Allows only one FAQ item to be open at a time for better readability.
     */
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            
            // Close other items
            const others = document.querySelectorAll('.faq-item');
            others.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // 6. Form Submission (Mock)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your message has been sent. We will get back to you shortly.');
            contactForm.reset();
        });
    }

    // 7. Versatile Carousel Navigation
    const versatileCarousel = document.querySelector('.versatile-carousel');
    const prevVersatileBtn = document.querySelector('.versatile-nav .prev-btn');
    const nextVersatileBtn = document.querySelector('.versatile-nav .next-btn');
    
    if (versatileCarousel && prevVersatileBtn && nextVersatileBtn) {
        const scrollAmountVersatile = 404; // card width (380) + gap (24)
        
        nextVersatileBtn.addEventListener('click', () => {
            versatileCarousel.scrollBy({
                left: scrollAmountVersatile,
                behavior: 'smooth'
            });
        });
        
        prevVersatileBtn.addEventListener('click', () => {
            versatileCarousel.scrollBy({
                left: -scrollAmountVersatile,
                behavior: 'smooth'
            });
        });
    }

    // 8. Testimonials Carousel Navigation
    const testiTrack = document.getElementById('testiTrack');
    const testiPrev  = document.getElementById('testiPrev');
    const testiNext  = document.getElementById('testiNext');

    if (testiTrack && testiPrev && testiNext) {
        const CARD_WIDTH = 424; // Updated: 400px card + 24px gap

        testiNext.addEventListener('click', () => {
            testiTrack.scrollBy({ left: CARD_WIDTH, behavior: 'smooth' });
        });

        testiPrev.addEventListener('click', () => {
            testiTrack.scrollBy({ left: -CARD_WIDTH, behavior: 'smooth' });
        });
    }
});
