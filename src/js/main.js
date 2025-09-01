// Loader Animation
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    const content = document.querySelectorAll('section, nav');
    
    // Hide loader
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1000);
        
        // Animate content
        content.forEach(element => {
            element.classList.add('fade-in');
        });
    }, 2000);
});

// Scroll Animation
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        heroContent.style.transform = `translate(-50%, -${50 + (scrolled * 0.1)}%)`;
    }
});

// Menu Interaction
document.querySelector('.menu-item').addEventListener('click', () => {
    // Add menu functionality here
    console.log('Menu clicked');
});

// Form Animation
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', () => {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    });
});

// Form Submission
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // Add form submission logic here
    console.log('Form submitted');
});
