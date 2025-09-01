// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeTimer();
    initializeTestimonialCarousel();
    initializeScreenshotsCarousel();
    initializeLiveCounter();
    initializeScrollAnimations();
    initializeConfetti();
    
    // Typing effect removed - hero title now displays normally
});

// Smooth scroll to offer section
function scrollToOffer() {
    const offerSection = document.getElementById('offer');
    offerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Countdown Timer
function initializeTimer() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Set initial time (8 hours from now)
    let timeRemaining = 8 * 3600; // 8 hours in seconds
    
    function updateTimer() {
        const hours = Math.floor(timeRemaining / 3600);
        const minutes = Math.floor((timeRemaining % 3600) / 60);
        const seconds = timeRemaining % 60;
        
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        if (timeRemaining > 0) {
            timeRemaining--;
        } else {
            timeRemaining = 8 * 3600; // Reset to 8 hours
        }
    }
    
    // Update timer every second
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Testimonial Carousel
function initializeTestimonialCarousel() {
    const slides = document.querySelectorAll('.testimonial-slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto-advance carousel every 4 seconds
    setInterval(nextSlide, 4000);
}

// Live Counter Animation
function initializeLiveCounter() {
    const counterElement = document.getElementById('live-counter');
    let currentCount = 32;
    
    function updateCounter() {
        // Random increase between 1-3
        const increase = Math.floor(Math.random() * 3) + 1;
        currentCount += increase;
        
        // Animate counter change
        counterElement.style.transform = 'scale(1.2)';
        counterElement.style.color = '#E63946';
        
        setTimeout(() => {
            counterElement.textContent = currentCount;
            counterElement.style.transform = 'scale(1)';
            counterElement.style.color = '';
        }, 200);
    }
    
    // Update counter every 15-30 seconds
    setInterval(updateCounter, Math.random() * 15000 + 15000);
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special handling for plan cards
                if (entry.target.classList.contains('plan-card')) {
                    setTimeout(() => {
                        entry.target.style.transform = entry.target.classList.contains('premium-plan') 
                            ? 'scale(1.05)' 
                            : 'scale(1)';
                    }, 300);
                }
            }
        });
    }, observerOptions);
    
    // Observe feature cards and plan cards
    document.querySelectorAll('.feature-card, .plan-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observe elements with fade-in animation
    document.querySelectorAll('.pain-question').forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('fade-in-up');
        }, index * 200);
    });
}

// FAQ Toggle
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = button.querySelector('i');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.querySelector('.faq-answer').classList.remove('active');
            item.querySelector('.faq-question').classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    answer.classList.toggle('active');
    button.classList.toggle('active');
}

// Confetti Animation
function initializeConfetti() {
    const premiumPlan = document.querySelector('.premium-plan');
    
    if (premiumPlan) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    createConfetti(entry.target);
                    observer.unobserve(entry.target); // Only trigger once
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(premiumPlan);
    }
}

function createConfetti(container) {
    const confettiContainer = container.querySelector('.confetti-container');
    const colors = ['#FFD700', '#E63946', '#2ECC71', '#FFFFFF'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Initialize Animations
function initializeAnimations() {
    // Add shine effect to buttons
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.querySelector('::before')) {
                this.classList.add('shine-effect');
            }
        });
    });
    
    // Animate numbers on scroll
    const animateNumbers = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const finalNumber = parseInt(element.textContent);
                let currentNumber = 0;
                const increment = finalNumber / 50;
                
                const numberAnimation = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= finalNumber) {
                        currentNumber = finalNumber;
                        clearInterval(numberAnimation);
                    }
                    element.textContent = Math.floor(currentNumber);
                }, 20);
                
                observer.unobserve(element);
            }
        });
    };
    
    const numberObserver = new IntersectionObserver(animateNumbers, { threshold: 0.5 });
    document.querySelectorAll('.highlight-number').forEach(num => {
        numberObserver.observe(num);
    });
}

// Checkout function (placeholder)
function checkout(plan) {
    // In a real implementation, this would redirect to a payment processor
    alert(`Redirecionando para o checkout do plano ${plan}...`);
    
    // Example: redirect to payment page
    // window.location.href = `https://payment-processor.com/checkout?plan=${plan}`;
}

// Mobile Detection and Optimizations
function isMobile() {
    return window.innerWidth <= 767;
}

// Optimize animations for mobile
if (isMobile()) {
    document.body.classList.add('mobile');
    
    // Reduce animation complexity on mobile
    const style = document.createElement('style');
    style.textContent = `
        .confetti-container {
            display: none;
        }
        
        .pulse,
        .pulse-strong {
            animation-duration: 3s;
        }
        
        .hero {
            animation-duration: 12s;
        }
    `;
    document.head.appendChild(style);
}

// Performance optimizations
function optimizePerformance() {
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Preload critical resources
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.as = 'font';
    preloadLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Poppins:wght@400;600;700;800&display=swap';
    preloadLink.crossOrigin = 'anonymous';
    document.head.appendChild(preloadLink);
}

// Initialize performance optimizations
optimizePerformance();

// Analytics tracking (placeholder)
function trackEvent(eventName, parameters) {
    // In a real implementation, this would send data to analytics service
    console.log(`Event: ${eventName}`, parameters);
    
    // Example: Google Analytics
    // gtag('event', eventName, parameters);
}

// Track important user interactions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-button') || e.target.closest('.cta-button')) {
        const button = e.target.classList.contains('cta-button') ? e.target : e.target.closest('.cta-button');
        const buttonText = button.textContent.trim();
        trackEvent('cta_click', { button_text: buttonText });
    }
    
    if (e.target.classList.contains('plan-button') || e.target.closest('.plan-button')) {
        const button = e.target.classList.contains('plan-button') ? e.target : e.target.closest('.plan-button');
        const planType = button.classList.contains('premium-button') ? 'premium' : 'basic';
        trackEvent('plan_selection', { plan_type: planType });
    }
});

// Track scroll depth
let maxScrollDepth = 0;
window.addEventListener('scroll', function() {
    const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth;
        if (maxScrollDepth % 25 === 0) { // Track at 25%, 50%, 75%, 100%
            trackEvent('scroll_depth', { depth: maxScrollDepth });
        }
    }
});

// WhatsApp Screenshots Carousel
let currentScreenshotSlide = 0;

function initializeScreenshotsCarousel() {
    const track = document.getElementById('screenshotsTrack');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const slides = document.querySelectorAll('.screenshot-slide');
    
    if (!track || slides.length === 0) return;
    
    function updateCarousel() {
        const translateX = -currentScreenshotSlide * 100;
        track.style.transform = `translateX(${translateX}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentScreenshotSlide);
        });
    }
    
    // Initialize
    updateCarousel();
    
    // Auto-advance carousel every 5 seconds
    setInterval(() => {
        nextScreenshot();
    }, 5000);
}

function nextScreenshot() {
    const slides = document.querySelectorAll('.screenshot-slide');
    currentScreenshotSlide = (currentScreenshotSlide + 1) % slides.length;
    updateScreenshotCarousel();
}

function prevScreenshot() {
    const slides = document.querySelectorAll('.screenshot-slide');
    currentScreenshotSlide = currentScreenshotSlide === 0 ? slides.length - 1 : currentScreenshotSlide - 1;
    updateScreenshotCarousel();
}

function currentScreenshot(slideIndex) {
    currentScreenshotSlide = slideIndex - 1;
    updateScreenshotCarousel();
}

function updateScreenshotCarousel() {
    const track = document.getElementById('screenshotsTrack');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    if (track) {
        const translateX = -currentScreenshotSlide * 100;
        track.style.transform = `translateX(${translateX}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentScreenshotSlide);
        });
    }
}
