// ========================================
// GALLERY DATA
// ========================================
const projectGalleries = {
    'sugan-shree': {
        title: 'Sugan Shree Greens',
        images: [
            'WhatsApp Image 2026-02-12 at 12.07.28 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.05.02 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.02.31 PM.jpeg',
            'sagun.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.38 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.38 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.37 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.37 PM (2).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.37 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.36 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.36 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.35 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.35 PM (2).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.35 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.34 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.34 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.33 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 12.08.32 PM.jpeg',
            {
                type: 'note',
                title: 'SUGAN SHREE GREENS',
                content: 'Indore | Ujjain Highway. Starting from 2600 inr sq. Theme: Rajasthani, Udaipur Elegance based choice for visionary living.'
            }
        ]
    },
    'kalpraksh': {
        title: 'Kalpraksh',
        images: [
            'WhatsApp Image 2026-02-12 at 2.14.11 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.13 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.09 PM.jpeg',
            {
                type: 'note',
                title: 'KALPAVARSH HILLS',
                content: 'Bihadiya Road, Mahendipur Balaji Mandir. Full developed township with 24×7 water, electricity and security. Children\'s garden and green areas. Plot sizes available from 1000 sqft to 1550 sqft. Strong connectivity near Ralamandal, Index College and Crescent Water Park. Office near Marriott Hotel, Vikas Garden, Indore. Contact: 9174133301.'
            }
        ]
    },
    'gurukripa': {
        title: 'Gurukripa Residence',
        images: [
            'WhatsApp Image 2026-02-12 at 2.13.48 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.13.49 PM (1).jpeg',
            'gurukripa.jpg',
            'WhatsApp Image 2026-02-12 at 2.13.51 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.13.55 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.13.59 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.02 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.04 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.05 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.06 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.08 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.21 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.21 PM (2).jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.21 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.22 PM (1).jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.22 PM (2).jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.22 PM.jpeg',
            'WhatsApp Image 2026-02-12 at 2.14.23 PM.jpeg',
            {
                type: 'note',
                title: 'GURU KRIPA RESIDENCY',
                content: 'Gari Pipliya, Bijuu Khedii, Indore. Presented by Bhuvantu Infra Pvt. Ltd. Grand entrance gate, open green spaces, easy access to schools/hospitals, close to Mangliya, HP Petrol Pump, Talawali Chanda and Indore–Dewas Bypass. Modern architecture, 24×7 water supply, 24×7 security, and seamless connectivity. Office: Near Marriott Hotel, Vikas Garden, Indore. Contact: 9174133301.'
            }
        ]
    }
};

let currentGallery = [];
let currentImageIndex = 0;

// ========================================
// NAVIGATION
// ========================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect for navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Smooth scroll for all navigation links
[...navLinks, ...mobileLinks].forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// SCROLL ANIMATIONS
// ========================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ========================================
// HERO PARALLAX EFFECT
// ========================================
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ========================================
// GALLERY MODAL FUNCTIONS
// ========================================
function openGallery(projectId) {
    const modal = document.getElementById('galleryModal');
    const galleryTitle = document.getElementById('galleryTitle');
    const galleryGrid = document.getElementById('galleryGrid');

    const project = projectGalleries[projectId];
    if (!project) return;
    // Build array of only image URLs for the lightbox navigation
    const allItems = project.images || [];
    const imageUrls = allItems.filter(i => typeof i === 'string');
    currentGallery = imageUrls;
    galleryTitle.textContent = project.title;

    // Extract any note entries (objects) and render images only in the grid.
    const noteEntries = allItems.filter(e => (typeof e !== 'string' && e && e.type === 'note'));
    const imagesOnly = allItems.filter(e => typeof e === 'string');

    galleryGrid.innerHTML = '';
    imagesOnly.forEach((imgSrc, idx) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.style.animationDelay = `${idx * 0.05}s`;
        item.innerHTML = `<img src="${imgSrc}" alt="${project.title} ${idx + 1}" loading="lazy">`;
        item.addEventListener('click', () => openLightbox(idx));
        galleryGrid.appendChild(item);
    });

    // Populate gallery footer with the first note entry (if any)
    const galleryFooter = document.getElementById('galleryFooter');
    if (galleryFooter) {
        if (noteEntries.length > 0) {
            const note = noteEntries[0];
            const title = note.title ? note.title : project.title;
            const content = note.content ? note.content : '';
            galleryFooter.innerHTML = `<h4>${title}</h4><p>${content}</p>`;
        } else {
            galleryFooter.innerHTML = '';
        }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// LIGHTBOX FUNCTIONS
// ========================================
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCounter = document.getElementById('lightboxCounter');

    lightboxImage.src = currentGallery[currentImageIndex];
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${currentGallery.length}`;

    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
    updateLightboxImage();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCounter = document.getElementById('lightboxCounter');

    lightboxImage.style.opacity = '0';

    setTimeout(() => {
        lightboxImage.src = currentGallery[currentImageIndex];
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${currentGallery.length}`;
        lightboxImage.style.opacity = '1';
    }, 200);
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'Escape') closeLightbox();
});

// Touch swipe for lightbox (mobile)
let touchStartX = 0;
let touchEndX = 0;

document.getElementById('lightbox').addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.getElementById('lightbox').addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) nextImage();
    if (touchEndX > touchStartX + 50) prevImage();
}

// ========================================
// ========================================
// CONTACT FORM (EmailJS)
// ========================================
// IMPORTANT: Initialize EmailJS with your Public Key
// (function() {
//     emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your Public Key
// })();

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const responseDiv = document.getElementById('formResponse');
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const btnText = submitButton.querySelector('.btn-text');
    const originalText = btnText ? btnText.textContent : 'Send Message';

    // UI Feedback
    if (btnText) btnText.textContent = 'Sending...';
    submitButton.disabled = true;
    responseDiv.classList.remove('show', 'success', 'error');

    // EmailJS Configuration
    const PUBLIC_KEY = "SSt3vnqyRDA5p4LsN";
    const SERVICE_ID = "service_xsqirp9";
    const TEMPLATE_ID = "template_kricb77";


    emailjs.init(PUBLIC_KEY);
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, contactForm)
        .then(() => {
            responseDiv.textContent = 'Inquiry sent successfully!';
            responseDiv.classList.add('success', 'show');
            contactForm.reset();
        }, (error) => {
            responseDiv.textContent = 'Delivery failed. Please try again.';
            responseDiv.classList.add('error', 'show');
            console.error('EmailJS Error:', error);
        })
        .finally(() => {
            if (btnText) btnText.textContent = originalText;
            submitButton.disabled = false;
        });
});

// ========================================
// INPUT FOCUS GLOW ANIMATION
// ========================================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', (e) => {
        e.target.parentElement.style.transition = 'all 0.3s ease';
    });

    input.addEventListener('blur', (e) => {
        if (!e.target.value) {
            e.target.parentElement.style.transition = 'all 0.3s ease';
        }
    });
});

// ========================================
// BUTTON RIPPLE EFFECT
// ========================================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// PRELOAD HERO VIDEO
// ========================================
window.addEventListener('load', () => {
    const video = document.querySelector('.hero-video');
    if (video) {
        video.play().catch(err => {
            console.log('Video autoplay prevented:', err);
        });
    }

    // Splash screen auto-hide
    const splash = document.getElementById('splash');
    if (splash) {
        // Allow quick dismiss on tap/click
        splash.addEventListener('click', () => {
            splash.classList.add('hidden');
            setTimeout(() => splash.remove(), 700);
        });

        // Auto hide after a short delay
        setTimeout(() => {
            splash.classList.add('hidden');
            setTimeout(() => {
                try { splash.remove(); } catch (e) { }
            }, 700);
        }, 1400);
    }
});


// ========================================
// PROJECT CARD HOVER EFFECTS
// ========================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ========================================
// LAZY LOADING IMAGES
// ========================================
const images = document.querySelectorAll('img[loading="lazy"]');

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScroll = debounce(() => {
    // Additional scroll logic can go here
}, 10);

window.addEventListener('scroll', optimizedScroll);

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c🏢 Bhuvantu Infra', 'font-size: 24px; font-weight: bold; color: #ff6a00;');
console.log('%cWhere Vision Meets Architecture', 'font-size: 14px; color: #888;');
console.log('%cWebsite crafted with premium design and attention to detail.', 'font-size: 12px; color: #666;');
