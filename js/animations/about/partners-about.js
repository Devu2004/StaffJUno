// js/animations/about/partners-about.js

export const initPartnersAbout = async () => {
    const placeholder = document.getElementById('partners-about-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/about/partners-about.html');
        if (!response.ok) throw new Error('Failed to load Partners About');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.pa-section');
        const reveals = section.querySelectorAll('.pa-reveal');

        // Simple Fade-Up for the section
        gsap.fromTo(reveals, 
            { y: 40, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.pa-section',
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                clearProps: "all"
            }
        );

    } catch (error) {
        console.error("❌ Partners About Error:", error);
    }
};