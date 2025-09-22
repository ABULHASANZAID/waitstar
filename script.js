// WAIT STARS Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Hero Slideshow Functionality
    let slideIndex = 0;
    let slideInterval;

    function showSlide(n) {
        const slides = document.querySelectorAll('.slide');
        const indicators = document.querySelectorAll('.indicator');

        if (n >= slides.length) slideIndex = 0;
        if (n < 0) slideIndex = slides.length - 1;

        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            indicators[index].classList.remove('active');
        });

        slides[slideIndex].classList.add('active');
        indicators[slideIndex].classList.add('active');
    }

    function changeSlide(n) {
        clearInterval(slideInterval);
        slideIndex += n;
        showSlide(slideIndex);
        startSlideshow();
    }

    function currentSlide(n) {
        clearInterval(slideInterval);
        slideIndex = n - 1;
        showSlide(slideIndex);
        startSlideshow();
    }

    function startSlideshow() {
        slideInterval = setInterval(() => {
            slideIndex++;
            showSlide(slideIndex);
        }, 5000); // Change slide every 5 seconds
    }

    // Initialize slideshow
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        showSlide(slideIndex);
        startSlideshow();
    }



    // Handle video loading errors and provide fallbacks
    const heroVideos = document.querySelectorAll('.hero-video');
    heroVideos.forEach((video, index) => {
        video.addEventListener('error', function() {
            // Create a fallback background when video fails to load
            const slide = video.closest('.slide');
            const fallbackDiv = document.createElement('div');
            fallbackDiv.className = 'video-fallback';
            fallbackDiv.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: white;
                text-align: center;
                z-index: 1;
            `;

            // Add content based on slide index
            const titles = [
                'Welcome to WAIT STARS',
                'Empowering Dreams',
                'Creating Future Leaders'
            ];
            const subtitles = [
                'Empowering individuals to reach their full potential',
                'Through dedication and passion',
                'Building tomorrow\'s stars today'
            ];

            fallbackDiv.innerHTML = `
                <h2 style="font-size: 2.5rem; margin-bottom: 1rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">${titles[index] || 'WAIT STARS'}</h2>
                <p style="font-size: 1.2rem; opacity: 0.9; max-width: 600px; padding: 0 2rem;">${subtitles[index] || 'Empowering dreams and creating stars through dedication and passion'}</p>
            `;

            slide.appendChild(fallbackDiv);
            video.style.display = 'none';
        }, true);

        // Also handle case where video loads successfully
        video.addEventListener('loadeddata', function() {
            const fallback = video.closest('.slide').querySelector('.video-fallback');
            if (fallback) {
                fallback.remove();
            }
            video.style.display = 'block';
        });
    });

    // Pause slideshow on hover
    const heroSlideshow = document.querySelector('.hero-slideshow');
    if (heroSlideshow) {
        heroSlideshow.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        heroSlideshow.addEventListener('mouseleave', () => {
            startSlideshow();
        });
    }

    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navList = document.querySelector('.nav-list');

    hamburger.addEventListener('click', function() {
        navList.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navList.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Donation Form Handling
    const donationForm = document.getElementById('donationForm');
    const amountButtons = document.querySelectorAll('.amount-btn');
    const customAmount = document.getElementById('customAmount');

    // Amount button selection
    amountButtons.forEach(button => {
        button.addEventListener('click', function() {
            amountButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            customAmount.value = '';
        });
    });

    // Custom amount input
    customAmount.addEventListener('input', function() {
        amountButtons.forEach(btn => btn.classList.remove('active'));
    });

    // Form submission
    donationForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        let amount = customAmount.value;

        if (!amount) {
            amountButtons.forEach(btn => {
                if (btn.classList.contains('active')) {
                    amount = btn.dataset.amount;
                }
            });
        }

        if (amount && this.name.value && this.email.value) {
            // Simulate donation processing
            showNotification('Thank you for your donation! We will contact you shortly.', 'success');
            this.reset();
            amountButtons.forEach(btn => btn.classList.remove('active'));
        } else {
            showNotification('Please fill in all required fields.', 'error');
        }
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);

        if (this.contactName.value && this.contactEmail.value && this.subject.value && this.contactMessage.value) {
            // Simulate form submission
            showNotification('Thank you for your message! We will get back to you soon.', 'success');
            this.reset();
        } else {
            showNotification('Please fill in all required fields.', 'error');
        }
    });

    // Newsletter Form Handling
    const newsletterForm = document.querySelector('.newsletter-form');

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = this.querySelector('.newsletter-input').value;

        if (email) {
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            this.reset();
        } else {
            showNotification('Please enter your email address.', 'error');
        }
    });

    // Video placeholder click handlers
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');

    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            showNotification('Video feature coming soon! Stay tuned for amazing content.', 'info');
        });
    });

    // Gallery item click handlers
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const description = this.querySelector('p').textContent;
            // Use the logo image for modal since gallery items are placeholders
            showModal(title, description, 'WhatsApp Image 2025-09-20 at 19.33.22_d237c334.jpg');
        });
    });

    // Image lazy loading
    const images = document.querySelectorAll('img');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-item h3');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = parseInt(target.textContent.replace('+', ''));
                animateCounter(target, finalNumber);
                counterObserver.unobserve(target);
            }
        });
    });

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    // Add scroll animations
    const animatedElements = document.querySelectorAll('.section-header, .about-content, .gallery-item, .video-item');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(el);
    });

    // Add keyboard navigation for slideshow
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (e.key === 'ArrowRight') {
            changeSlide(1);
        }
    });
});

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Add notification styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px'
    });

    // Set background color based on type
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8',
        warning: '#ffc107'
    };
    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

function showModal(title, description, imageSrc) {
    // Create modal if it doesn't exist
    let modal = document.querySelector('.modal');

    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <div class="modal-body">
                    <img src="${imageSrc}" alt="${title}" class="modal-image">
                    <h3 class="modal-title">${title}</h3>
                    <p class="modal-description">${description}</p>
                </div>
            </div>
        `;

        // Add modal styles
        Object.assign(modal.style, {
            display: 'none',
            position: 'fixed',
            zIndex: '10000',
            left: '0',
            top: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.8)',
            alignItems: 'center',
            justifyContent: 'center'
        });

        document.body.appendChild(modal);

        // Close modal functionality
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => closeModal(modal));

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'flex') {
                closeModal(modal);
            }
        });
    } else {
        // Update existing modal content
        modal.querySelector('.modal-image').src = imageSrc;
        modal.querySelector('.modal-title').textContent = title;
        modal.querySelector('.modal-description').textContent = description;
    }

    // Show modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        const displayValue = Math.floor(current);
        const originalText = element.textContent;
        const hasPlus = originalText.includes('+');

        element.textContent = displayValue + (hasPlus ? '+' : '');
    }, 16);
}

// Add CSS for modal dynamically
const modalStyles = `
    .modal-content {
        background: white;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        animation: modalSlideIn 0.3s ease;
    }

    @keyframes modalSlideIn {
        from {
            opacity: 0;
            transform: scale(0.8) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }

    .modal-close {
        position: absolute;
        right: 20px;
        top: 20px;
        font-size: 28px;
        font-weight: bold;
        color: #aaa;
        cursor: pointer;
        z-index: 1001;
        background: white;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .modal-close:hover {
        color: #333;
        background: #f8f9fa;
    }

    .modal-body {
        padding: 2rem;
    }

    .modal-image {
        width: 100%;
        height: 300px;
        object-fit: cover;
        border-radius: 10px;
        margin-bottom: 1rem;
    }

    .modal-title {
        font-size: 1.5rem;
        margin-bottom: 1rem;
        color: #333;
    }

    .modal-description {
        color: #666;
        line-height: 1.6;
    }
`;

// Add modal styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
