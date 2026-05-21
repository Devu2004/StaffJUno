// js/components/nav.js

export const initNav = async () => {
    const placeholder = document.getElementById('header-placeholder');
    
    if (!placeholder) return;

    try {
        // 1. Hide the wrapper instantly to prevent the "Flash"
        placeholder.style.opacity = '0';

        // 2. Fetch the HTML component dynamically
        const response = await fetch('./partials/navbar.html');
        if (!response.ok) throw new Error('Failed to load navbar');
        const html = await response.text();
        
        // 3. Inject it into the placeholder
        placeholder.innerHTML = html;

        const header = document.querySelector('.site-header');
        const navItems = document.querySelectorAll('.brand-logo, .nav-item, .btn');

        // 4. Force initial GSAP state BEFORE showing them (Prevents CSS from fighting)
        gsap.set(navItems, { y: -20, opacity: 0 });

        // 5. Unhide the wrapper (items are still invisible because of step 4)
        placeholder.style.opacity = '1';

        // 6. Smoothly animate them in
        gsap.to(navItems, {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.1,
            clearProps: "all" // CRITICAL: This gives control back to CSS after the animation finishes, so your hover effects work perfectly!
        });

        // Scroll Effect for Glassmorphism
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile Menu Toggle Logic
        const menuToggle = document.querySelector('.menu-toggle');
        let isMenuOpen = false;

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                isMenuOpen = !isMenuOpen;
                if (isMenuOpen) {
                    gsap.to('.line-1', { top: 5, rotation: 45, duration: 0.3 });
                    gsap.to('.line-2', { top: 5, rotation: -45, duration: 0.3 });
                } else {
                    gsap.to('.line-1', { top: 0, rotation: 0, duration: 0.3 });
                    gsap.to('.line-2', { top: 10, rotation: 0, duration: 0.3 });
                }
            });
        }
    } catch (error) {
        console.error("Error loading navbar component:", error);
    }
};