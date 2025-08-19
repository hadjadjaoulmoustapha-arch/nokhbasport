document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Header Background on Scroll
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('.main-nav a, .hero-section .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: offsetTop - header.offsetHeight, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reveal Animation on Scroll using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // For staggered reveal items within a section
                const revealItems = entry.target.querySelectorAll('.reveal-item');
                revealItems.forEach((item, index) => {
                    item.style.setProperty('--delay', `${index * 0.15}s`);
                    item.classList.add('active');
                });
                observer.unobserve(entry.target); // Unobserve after animating once
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Initial check for elements already in view on page load
    const initialCheckObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const revealItems = entry.target.querySelectorAll('.reveal-item');
                revealItems.forEach((item, index) => {
                    item.style.setProperty('--delay', `${index * 0.15}s`);
                    item.classList.add('active');
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Same threshold for initial check
    });

    revealElements.forEach(element => {
        initialCheckObserver.observe(element);
    });

});
