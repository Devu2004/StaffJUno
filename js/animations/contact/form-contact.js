// js/animations/contact/form-contact.js

export const initFormContact = async () => {
    const placeholder = document.getElementById('form-contact-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/contact/form-contact.html');
        if (!response.ok) throw new Error('Failed to load Contact Form');
        placeholder.innerHTML = await response.text();

        // 1. Reveal Form Elements
        gsap.fromTo('.cf-reveal', 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.cf-section',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "all"
            }
        );

        // 2. Reveal Map
        gsap.fromTo('.cf-reveal-map', 
            { x: 50, opacity: 0, scale: 0.95 },
            {
                scrollTrigger: {
                    trigger: '.cf-section',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "power3.out",
                clearProps: "all"
            }
        );

    } catch (error) {
        console.error("❌ Contact Form Error:", error);
    }
};