
// 1. Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Adding slight delay for outline
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .tilt-card, .img-zoom-container');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// 2. Repeatable On-Scroll Animations using Intersection Observer
// This ensures animations trigger every time you scroll up AND down
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            // Remove class when out of view to allow repeat animation
            entry.target.classList.remove('active');
        }
    });
}, observerOptions);

const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .hero-anim-slide-down, .hero-anim-zoom-in, .hero-anim-slide-right, .hero-anim-slide-left, .about-anim-drop, .about-anim-slide-right, .about-anim-fade-up, .about-anim-pop, .about-anim-stretch, .about-anim-border, .about-anim-img, .service-anim-drop, .service-anim-slide-up, .service-anim-card-left, .service-anim-card-zoom, .service-anim-card-right, .style-anim-left, .style-anim-right, .style-anim-zoom, .style-anim-up, .barber-anim-drop, .barber-anim-slide-up, .barber-anim-card-left, .barber-anim-card-zoom, .barber-anim-card-flip, .barber-anim-card-right, .testi-anim-icon, .testi-anim-zoom, .testi-anim-up');
revealElements.forEach(el => observer.observe(el));

// 3. Parallax Effect for Backgrounds
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxBgs = document.querySelectorAll('.parallax-bg');
    parallaxBgs.forEach(bg => {
        bg.style.transform = `translateY(${scrolled * 0.4}px)`;
    });
});

// 4. Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('open');
});

closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

// 5. Initialize Vanilla Tilt manually on specific buttons for extra sauce
VanillaTilt.init(document.querySelectorAll(".tilt-btn"), {
    max: 15,
    speed: 400,
    scale: 1.05
});
// --- NAVBAR ANIMATIONS ---
const navbar = document.getElementById('navbar');
const navItems = document.querySelectorAll('.nav-item');
let lastScrollY = window.scrollY;

// 1. Onload Animation: Slide navbar down and stagger fade-in the links
window.addEventListener('load', () => {
    // Drop the navbar down from the top
    navbar.classList.remove('-translate-y-full');

    // Wait a brief moment, then fade the links and logo up
    setTimeout(() => {
        navItems.forEach(item => {
            item.classList.remove('opacity-0', 'translate-y-4');
        });
    }, 300);

    // Cinematic Background Zoom Out on load
    const heroBg = document.getElementById('hero-bg');
    if (heroBg) {
        // Removes the 1.3 scale, easing it back to normal size
        heroBg.classList.remove('scale-[1.3]');
    }
});

// 2. Onscroll Animation: Hide when scrolling down, show when scrolling up, shrink padding
window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Shrink navbar height slightly when user scrolls down from top
    if (currentScrollY > 50) {
        navbar.classList.remove('py-4');
        navbar.classList.add('py-2');
    } else {
        navbar.classList.remove('py-2');
        navbar.classList.add('py-4');
    }

    // Hide navbar when scrolling down, reveal when scrolling up
    if (currentScrollY > lastScrollY && currentScrollY > 150) {
        // Scrolling Down - slide up out of view
        navbar.classList.add('-translate-y-full');
    } else {
        // Scrolling Up - slide back down into view
        navbar.classList.remove('-translate-y-full');
    }

    lastScrollY = currentScrollY;
});
// --- TESTIMONIAL SLIDER LOGIC ---
const testiTrack = document.getElementById('testi-track');
const btnPrev = document.getElementById('testi-prev');
const btnNext = document.getElementById('testi-next');
const dotsContainer = document.getElementById('testi-dots');
let currentSlide = 0;
const totalSlides = 8; // We have 8 testimonials
let slideInterval;

// Create dots dynamically
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('testi-dot');
    if (i === 0) dot.classList.add('active-dot');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const updateSlider = () => {
    // Move track
    testiTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    document.querySelectorAll('.testi-dot').forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active-dot');
        } else {
            dot.classList.remove('active-dot');
        }
    });
};

const nextSlide = () => {
    currentSlide = (currentSlide === totalSlides - 1) ? 0 : currentSlide + 1;
    updateSlider();
};

const prevSlide = () => {
    currentSlide = (currentSlide === 0) ? totalSlides - 1 : currentSlide - 1;
    updateSlider();
};

const goToSlide = (index) => {
    currentSlide = index;
    updateSlider();
    resetInterval();
};

const resetInterval = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 3000); // Auto slide every 5 seconds
};

// Event Listeners for buttons
if (btnNext && btnPrev) {
    btnNext.addEventListener('click', () => { nextSlide(); resetInterval(); });
    btnPrev.addEventListener('click', () => { prevSlide(); resetInterval(); });
}

// Start auto-play
resetInterval();