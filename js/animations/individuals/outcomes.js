// js/animations/individuals/outcomes.js

export const initOutcomes = async () => {
    const placeholder = document.getElementById('outcomes-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/individuals/outcomes.html');
        if (!response.ok) throw new Error('Failed to load Outcomes section');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.section-outcomes-premium');
        const reveals = section.querySelectorAll('.outp-reveal');

        // Cinematic Fade-Up Entrance
        gsap.fromTo(reveals, 
            { 
                y: 50, 
                opacity: 0 
            },
            {
                scrollTrigger: {
                    trigger: '.section-outcomes-premium',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                clearProps: "all" // Magic fix to prevent GSAP from breaking our CSS hover states
            }
        );

    } catch (error) {
        console.error("❌ Premium Outcomes Error:", error);
    }
};