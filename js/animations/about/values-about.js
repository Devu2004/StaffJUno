// js/animations/about/values-about.js

export const initValuesAbout = async () => {
    const placeholder = document.getElementById('values-about-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/about/values-about.html');
        if (!response.ok) throw new Error('Failed to load Values About');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.val-section');
        const reveals = section.querySelectorAll('.val-reveal');

        // Smooth staggered fade-up on scroll
        gsap.fromTo(reveals, 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.val-section',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15, // Cascading effect for the 6 cards
                ease: "power3.out",
                clearProps: "all"
            }
        );

    } catch (error) {
        console.error("❌ Values About Error:", error);
    }
};