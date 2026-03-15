// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Toggle hobby details
document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', function () {
        const hobbyId = this.getAttribute('data-hobby');
        const details = document.getElementById(hobbyId + '-details');
        
        if (details) {
            const isHidden = details.style.display === 'none';
            details.style.display = isHidden ? 'block' : 'none';
            
            // Change button text based on state
            this.textContent = isHidden ? 'Show Less' : 'Learn More';
            
            // Add animation class
            if (isHidden) {
                details.classList.add('show');
            } else {
                details.classList.remove('show');
            }
        }
    });
});

// Contact form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const message = this.querySelector('textarea').value;
        
        // Show success message
        const originalText = event.target.textContent;
        const submitButton = this.querySelector('.submit-btn');
        
        submitButton.textContent = '✓ Message Sent!';
        submitButton.style.backgroundColor = '#10b981';
        
        // Reset form
        this.reset();
        
        // Reset button after 2 seconds
        setTimeout(() => {
            submitButton.textContent = 'Send Message';
            submitButton.style.backgroundColor = '';
        }, 2000);
        
        // Log the message (in a real app, this would send to a server)
        console.log('Message from', name, ':', message);
    });
}

// Add scroll event for header animation on scroll
let lastScrollTop = 0;
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
});

// Add animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all hobby cards and contact items
document.querySelectorAll('.hobby-card, .contact-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(element);
});

// Dark mode toggle (bonus feature)
let isDarkMode = false;

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.style.filter = isDarkMode ? 'invert(1) hue-rotate(180deg)' : 'none';
}

// Uncomment the line below to add a dark mode button (optional)
// console.log('Dark mode toggle available: toggleDarkMode()');

// Keyboard shortcut for dark mode (Ctrl + D)
document.addEventListener('keydown', function (e) {
    if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        toggleDarkMode();
    }
});

// Log welcome message
console.log('%c Welcome to My Profile!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%c Try pressing Ctrl+D for dark mode or check out the console for fun messages!', 'color: #1e40af; font-size: 12px;');
