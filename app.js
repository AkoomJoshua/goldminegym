// ===== GLOBAL VARIABLES =====
let selectedPlan = null;
let currentTestimonialIndex = 0;
let mouseX = 0;
let mouseY = 0;

const workoutPlans = {
    cardio: ['30-min Treadmill Run', 'Elliptical Training', 'Rowing Machine', 'Stair Climber'],
    strength: ['Chest & Triceps', 'Back & Biceps', 'Leg Day', 'Full Body Circuit'],
    flexibility: ['Beginner Stretching', 'Intermediate Yoga', 'Advanced Flexibility', 'Mobility Work'],
    hiit: ['30-sec Intervals', 'Tabata Training', 'Circuit Training', 'Cardio Bursts']
};

// ===== ADD ANIMATION STYLES =====
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Fade In animations */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInDown {
            from {
                opacity: 0;
                transform: translateY(-30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-100%);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }

        @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            25% { transform: translateY(-20px) translateX(10px); }
            50% { transform: translateY(-40px) translateX(0px); }
            75% { transform: translateY(-20px) translateX(-10px); }
        }

        @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
        }

        @keyframes glow {
            0%, 100% { box-shadow: 0 0 5px rgba(255, 165, 0, 0.5); }
            50% { box-shadow: 0 0 20px rgba(255, 165, 0, 0.8); }
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(60px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes wobble {
            0% { transform: translateX(0); }
            15% { transform: translateX(-5px) rotate(-2deg); }
            30% { transform: translateX(5px) rotate(2deg); }
            45% { transform: translateX(-5px) rotate(-2deg); }
            60% { transform: translateX(3px) rotate(1deg); }
            75% { transform: translateX(-2px) rotate(-1deg); }
            100% { transform: translateX(0); }
        }

        @keyframes zoomIn {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes heartBeat {
            0% { transform: scale(1); }
            14% { transform: scale(1.3); }
            28% { transform: scale(1); }
            42% { transform: scale(1.3); }
            70% { transform: scale(1); }
        }

        .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-out;
        }

        .animate-fade-in-down {
            animation: fadeInDown 0.6s ease-out;
        }

        .animate-fade-in-left {
            animation: fadeInLeft 0.6s ease-out;
        }

        .animate-fade-in-right {
            animation: fadeInRight 0.6s ease-out;
        }

        .animate-bounce {
            animation: bounce 0.6s ease-in-out;
        }

        .animate-pulse {
            animation: pulse 2s ease-in-out infinite;
        }

        .animate-slide-in-down {
            animation: slideInDown 0.5s ease-out;
        }

        .animate-rotate {
            animation: rotate 4s linear infinite;
        }

        .animate-float {
            animation: float 6s ease-in-out infinite;
        }

        .animate-glow {
            animation: glow 2s ease-in-out infinite;
        }

        .animate-wobble {
            animation: wobble 0.8s ease-in-out;
        }

        .animate-zoom-in {
            animation: zoomIn 0.5s ease-out;
        }

        .animate-heart-beat {
            animation: heartBeat 1.3s ease-in-out;
        }

        /* Smooth transitions */
        .smooth-transition {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Button ripple effect */
        .ripple {
            position: relative;
            overflow: hidden;
        }

        .ripple::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 5px;
            height: 5px;
            background: rgba(255, 255, 255, 0.5);
            opacity: 0;
            border-radius: 100%;
            transform: scale(1);
            transform-origin: 50% 50%;
            pointer-events: none;
        }

        .ripple:active::after {
            animation: ripple-animation 0.6s ease-out;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(40);
                opacity: 0;
            }
        }

        /* Parallax effect */
        .parallax {
            perspective: 1000px;
        }

        /* Stagger animation for lists */
        .stagger-item {
            animation: fadeInUp 0.6s ease-out forwards;
            opacity: 0;
        }

        .stagger-item:nth-child(1) { animation-delay: 0.1s; }
        .stagger-item:nth-child(2) { animation-delay: 0.2s; }
        .stagger-item:nth-child(3) { animation-delay: 0.3s; }
        .stagger-item:nth-child(4) { animation-delay: 0.4s; }
        .stagger-item:nth-child(5) { animation-delay: 0.5s; }
        .stagger-item:nth-child(6) { animation-delay: 0.6s; }

        /* Text gradient animation */
        .gradient-text {
            background: linear-gradient(135deg, #FF6B6B, #FFA500, #4ECDC4);
            background-size: 200% 200%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: gradient-shift 4s ease infinite;
        }

        @keyframes gradient-shift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
    `;
    document.head.appendChild(style);
}

// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger effect
                setTimeout(() => {
                    entry.target.classList.add('animate-fade-in-up');
                    entry.target.style.opacity = '1';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToAnimate = document.querySelectorAll(
        '.about-card, .class-card, .tracker-card, .plan-card, .info-card, .testimonial-card, .form-section'
    );
    
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        observer.observe(element);
    });
}

// ===== PARALLAX SCROLL EFFECT =====
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    });
}

// ===== MOUSE TRACKING ANIMATION =====
function initMouseTracking() {
    const cards = document.querySelectorAll('.about-card, .tracker-card, .plan-card');
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;

            const angleX = (mouseY - cardCenterY) * 0.05;
            const angleY = (mouseX - cardCenterX) * 0.05;

            card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        });
    });
}

// ===== BUTTON RIPPLE EFFECT =====
function initRippleEffect() {
    const buttons = document.querySelectorAll('.button1, .button2, .btn-submit, .sync-btn, .class-btn, .plan-btn');
    
    buttons.forEach(button => {
        button.classList.add('ripple');
        button.addEventListener('click', (e) => {
            const ripples = button.querySelectorAll('.ripple-effect');
            ripples.forEach(ripple => ripple.remove());

            const rect = button.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            ripple.style.left = (e.clientX - rect.left) + 'px';
            ripple.style.top = (e.clientY - rect.top) + 'px';
            button.appendChild(ripple);
        });
    });
}

// ===== NUMBER COUNTER WITH ANIMATION =====
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===== FLOATING PARTICLES BACKGROUND =====
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 165, 0, ' + (Math.random() * 0.3 + 0.1) + ')';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `float ${Math.random() * 20 + 10}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        hero.appendChild(particle);
    }
}

// ===== CARD HOVER ANIMATIONS =====
function initCardHoverAnimations() {
    const cards = document.querySelectorAll('.service-card, .class-card, .tracker-card, .plan-card, .about-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== TEXT SCROLL ANIMATION =====
function initTextScrollAnimation() {
    const texts = document.querySelectorAll('.hero-title, .mainheader');
    
    texts.forEach(text => {
        const letters = text.textContent.split('');
        text.textContent = '';
        
        letters.forEach((letter, index) => {
            const span = document.createElement('span');
            span.textContent = letter;
            span.style.opacity = '0';
            span.style.animation = `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`;
            text.appendChild(span);
        });
    });
}

// ===== SMOOTH PAGE LOAD =====
function initPageLoad() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
}

// ===== COUNT UP ANIMATION FOR STATS =====
function animateStatsOnScroll() {
    const stats = document.querySelectorAll('.stat-box h3');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                stats.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text);
                    if (!isNaN(number)) {
                        animateCounter(stat, number, 2000);
                    }
                });
            }
        });
    });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        observer.observe(heroStats);
    }
}

// ===== BUTTON HOVER ANIMATION =====
function initButtonAnimations() {
    const buttons = document.querySelectorAll('button, .btn-submit, .btn-cancel, .sync-btn, .class-btn, .plan-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transition = 'all 0.3s ease';
            button.style.transform = 'translateY(-3px)';
            button.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = 'none';
        });
    });
}

// ===== FORM INPUT FOCUS ANIMATION =====
function initFormAnimations() {
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.transition = 'all 0.3s ease';
            input.style.transform = 'scale(1.02)';
            input.parentElement.style.transform = 'translateX(5px)';
        });

        input.addEventListener('blur', () => {
            input.style.transform = 'scale(1)';
            input.parentElement.style.transform = 'translateX(0)';
        });
    });
}

// ===== SCROLL PROGRESS BAR =====
function initScrollProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(90deg, #FF6B6B, #FFA500, #4ECDC4)';
    progressBar.style.zIndex = '999';
    progressBar.style.transition = 'width 0.1s ease';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ===== GRADIENT ANIMATED BACKGROUND =====
function initAnimatedGradientBackground() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes gradient-animation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }

        .gradient-bg {
            background: linear-gradient(-45deg, #FF6B6B, #FFA500, #4ECDC4, #FF6B6B);
            background-size: 400% 400%;
            animation: gradient-animation 15s ease infinite;
        }
    `;
    document.head.appendChild(style);
}

// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    // Add animation styles
    addAnimationStyles();
    
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navMenu.classList.add('animate-slide-in-down');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }

    // Initialize all animations
    initScrollAnimations();
    initParallaxEffect();
    initMouseTracking();
    initRippleEffect();
    initCardHoverAnimations();
    initTextScrollAnimation();
    initPageLoad();
    initButtonAnimations();
    initFormAnimations();
    initScrollProgressBar();
    initAnimatedGradientBackground();
    animateStatsOnScroll();
    createFloatingParticles();

    // Animate stats on page load
    animateStats();
});

// ===== SMOOTH SCROLL =====
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        element.classList.add('animate-pulse');
        setTimeout(() => {
            element.classList.remove('animate-pulse');
        }, 2000);
    }
}

// ===== STAT COUNTER ANIMATION =====
function animateStats() {
    const memberCount = document.getElementById('memberCount');
    if (!memberCount) return;

    const target = 5000;
    const increment = target / 100;
    let current = 0;

    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            memberCount.textContent = '5000+';
            clearInterval(interval);
        } else {
            memberCount.textContent = Math.ceil(current) + '+';
        }
    }, 20);
}

// ===== CLASS FILTERING =====
function filterClasses(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const classCards = document.querySelectorAll('.class-card');

    filterBtns.forEach(btn => btn.classList.remove('active'));
    if (event.target) {
        event.target.classList.add('active');
    }

    classCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'grid';
            card.classList.add('animate-fade-in-up');
            setTimeout(() => {
                card.style.opacity = '1';
            }, 10);
        } else {
            card.style.display = 'none';
            card.style.opacity = '0';
        }
    });
}

// ===== CLASS BOOKING =====
function bookClass(className) {
    showModal('Class Booked!', `You've successfully booked ${className}. Check your email for confirmation.`, 'check-circle');
    
    const bookBtn = event.target;
    bookBtn.classList.add('animate-bounce');
    bookBtn.textContent = '✓ Booked';
    bookBtn.disabled = true;
    bookBtn.style.opacity = '0.6';
}

// ===== FITNESS BAND SYNC =====
function syncTracker(trackerName) {
    showModal('Device Connected', `${trackerName} has been successfully connected to your account!`, 'check-circle');
    
    const syncBtn = event.target;
    syncBtn.classList.add('animate-rotate');
    syncBtn.textContent = '✓ Connected';
    syncBtn.disabled = true;
    syncBtn.style.opacity = '0.6';

    updateTrackerStats();
}

// ===== UPDATE TRACKER STATS =====
function updateTrackerStats() {
    const stepsCount = document.getElementById('stepsCount');
    const caloriesCount = document.getElementById('caloriesCount');
    const workoutDuration = document.getElementById('workoutDuration');
    const activeMins = document.getElementById('activeMins');

    if (stepsCount) {
        const animateValue = (element, start, end) => {
            let current = start;
            const increment = (end - start) / 50;
            const interval = setInterval(() => {
                current += increment;
                if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                    element.textContent = end.toLocaleString();
                    clearInterval(interval);
                } else {
                    element.textContent = Math.round(current).toLocaleString();
                }
            }, 30);
        };

        animateValue(stepsCount, 8432, 9156);
        animateValue(caloriesCount, 562, 598);
        animateValue(workoutDuration, 47, 52);
        animateValue(activeMins, 32, 35);
    }
}

// ===== WORKOUT BUILDER =====
function selectWorkout(type, element) {
    const workoutTypes = document.querySelectorAll('.workout-type');
    workoutTypes.forEach(el => el.classList.remove('active'));
    element.classList.add('active');
    element.classList.add('animate-pulse');

    const workoutPlan = document.getElementById('workoutPlan');
    const plan = workoutPlans[type];

    let html = '<h4 style="color: #FF6B6B; margin-bottom: 15px;">Your Custom Workout Plan:</h4>';
    plan.forEach((item, index) => {
        html += `
            <div class="stagger-item" style="background: white; padding: 12px; margin: 8px 0; border-radius: 8px; border-left: 4px solid #FF6B6B; cursor: pointer; transition: all 0.3s;" 
                 onmouseover="this.style.background='#fff5f5'" onmouseout="this.style.background='white'">
                ${index + 1}. ${item}
            </div>
        `;
    });
    workoutPlan.innerHTML = html;
}

// ===== START WORKOUT =====
function startWorkout() {
    const workoutPlan = document.getElementById('workoutPlan');
    if (workoutPlan.textContent.includes('Select a workout')) {
        showModal('Please Select', 'Please select a workout type first!', 'exclamation-circle');
    } else {
        showModal('Workout Started!', 'Your workout session has begun. Track your progress in real-time!', 'check-circle');
    }
}

// ===== MEMBERSHIP PLAN SELECTION =====
function selectPlan(plan) {
    selectedPlan = {
        name: plan,
        price: plan === 'Basic' ? 29 : plan === 'Premium' ? 79 : 149
    };

    const selectedPlanName = document.getElementById('selectedPlanName');
    const resultPrice = document.getElementById('resultPrice');

    selectedPlanName.textContent = `Selected Plan: ${plan}`;
    selectedPlanName.style.color = '#FF6B6B';
    selectedPlanName.style.fontWeight = 'bold';
    selectedPlanName.classList.add('animate-bounce');

    updateCalculation();
}

// ===== UPDATE CALCULATION =====
function updateCalculation() {
    if (!selectedPlan) {
        document.getElementById('resultPrice').textContent = '$0';
        return;
    }

    const months = document.getElementById('months').value;
    const monthsDisplay = document.getElementById('monthsDisplay');
    monthsDisplay.textContent = months;

    const total = selectedPlan.price * months;
    const resultPrice = document.getElementById('resultPrice');
    resultPrice.textContent = '$' + total.toLocaleString();
    resultPrice.classList.add('animate-fade-in-up');
}

// ===== ENROLL NOW =====
function enrollNow() {
    if (!selectedPlan) {
        showModal('Select Plan', 'Please select a membership plan first!', 'exclamation-circle');
    } else {
        const months = document.getElementById('months').value;
        const total = selectedPlan.price * months;
        showModal('Enrollment Confirmed!', 
                  `You've enrolled in the ${selectedPlan.name} plan for ${months} month(s). Total: $${total}. You'll receive a confirmation email shortly.`, 
                  'check-circle');
    }
}

// ===== TESTIMONIALS CAROUSEL =====
function nextTestimonial() {
    moveTestimonial(1);
}

function prevTestimonial() {
    moveTestimonial(-1);
}

function moveTestimonial(direction) {
    const cards = document.querySelectorAll('.testimonial-card');
    const track = document.querySelector('.testimonials-track');

    currentTestimonialIndex += direction;
    if (currentTestimonialIndex >= cards.length) {
        currentTestimonialIndex = 0;
    } else if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = cards.length - 1;
    }

    cards.forEach((card, index) => {
        card.classList.remove('active');
        if (index === currentTestimonialIndex) {
            card.classList.add('active');
            card.classList.add('animate-zoom-in');
        }
    });

    const scrollDistance = cards[0].offsetWidth + 30;
    track.scrollLeft = currentTestimonialIndex * scrollDistance;
}

// ===== CONTACT FORM SUBMISSION =====
function submitForm(event) {
    event.preventDefault();

    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    // Simple validation
    if (!name || !email || !subject || !message) {
        showModal('Error', 'Please fill in all fields!', 'exclamation-circle');
        return;
    }

    // Show success message
    showModal('Message Sent!', 
              `Thank you ${name}! We've received your message and will get back to you soon at ${email}.`, 
              'check-circle');

    // Reset form
    event.target.reset();
}

// ===== NEWSLETTER SUBSCRIPTION =====
function subscribeNewsletter(event) {
    event.preventDefault();

    const input = event.target.querySelector('input');
    const email = input.value;

    if (!email) {
        showModal('Error', 'Please enter your email address!', 'exclamation-circle');
        return;
    }

    showModal('Subscribed!', 
              `Thank you for subscribing to our newsletter with ${email}!`, 
              'check-circle');

    input.value = '';
}

// ===== MODAL FUNCTIONS =====
function showModal(title, message, icon = 'check-circle') {
    const modal = document.getElementById('notificationModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    const modalIcon = document.getElementById('modalIcon');

    if (modal) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modalIcon.className = `fas fa-${icon}`;
        modal.style.display = 'block';
        modal.classList.add('animate-zoom-in');
    }
}

function closeModal() {
    const modal = document.getElementById('notificationModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('notificationModal');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.about-card, .class-card, .tracker-card, .plan-card, .info-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// ===== ACTIVE LINK HIGHLIGHTING =====
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== KEYBOARD NAVIGATION FOR TESTIMONIALS =====
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        prevTestimonial();
    } else if (event.key === 'ArrowRight') {
        nextTestimonial();
    }
});

// ===== PARTICLES BACKGROUND (Optional Animation) =====
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 165, 0, 0.1)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        
        hero.appendChild(particle);

        // Animate particles
        const duration = Math.random() * 20 + 10;
        particle.style.animation = `float ${duration}s infinite ease-in-out`;
    }
}

// Add CSS animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) translateX(0px); }
        50% { transform: translateY(-30px) translateX(30px); }
    }
    
    .nav-menu a.active {
        color: #FFA500 !important;
        border-bottom: 2px solid #FFA500;
    }
`;
document.head.appendChild(style);

// Initialize particles
document.addEventListener('DOMContentLoaded', createParticles);

// ===== SMOOTH LOADING ANIMATION =====
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== FORM VALIDATION =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===== DYNAMIC PRICING DISPLAY =====
function formatPrice(price) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    // Add focus styles for keyboard navigation
    const buttons = document.querySelectorAll('button, a');
    buttons.forEach(button => {
        button.addEventListener('focus', function() {
            this.style.outline = '2px solid #FFA500';
            this.style.outlineOffset = '2px';
        });
        button.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log(
    '%cWelcome to Goldmine Resorts Fitness!',
    'font-size: 24px; color: #FFA500; font-weight: bold;'
);
console.log(
    '%cTransform your body, elevate your mind!',
    'font-size: 16px; color: #4ECDC4; font-style: italic;'
);

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(40);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
