// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Navbar Logo Morphing Interaction (Touch/Mobile Support)
document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('touchstart', () => {
            logo.classList.add('active');
        });
        
        logo.addEventListener('touchend', () => {
            setTimeout(() => {
                logo.classList.remove('active');
            }, 2000); // Keep it expanded for 2 seconds after touch
        });
    }
});

// Observe all hidden elements
document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el, index) => {
        // Add slight delay based on index for staggered animations
        if(el.classList.contains('service-card')) {
            el.style.transitionDelay = `${index * 0.1}s`;
        }
        observer.observe(el);
    });
});

// Magnetic Button Effect
document.querySelectorAll('.btn-primary, .social-btn').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = '';
    });
});

// Ultra-Smooth "Liquid Flow" Background
let mouseX = 0, mouseY = 0;
let targetX = 0, targetY = 0;
let scrollY = 0;

window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth) - 0.5;
    targetY = (e.clientY / window.innerHeight) - 0.5;
});

window.addEventListener('scroll', () => {
    scrollY = window.pageYOffset;
});

function animateBackground() {
    // Smoothen the mouse movement (Lerp)
    mouseX += (targetX - mouseX) * 0.05;
    mouseY += (targetY - mouseY) * 0.05;

    document.querySelectorAll('.blob').forEach((blob, index) => {
        const speed = (index + 1) * 0.08;
        const drift = (index + 1) * 40;
        
        const x = mouseX * drift;
        const y = (mouseY * drift) + (scrollY * speed);
        
        blob.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    requestAnimationFrame(animateBackground);
}

// Start the liquid flow
animateBackground();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});
