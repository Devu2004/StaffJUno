// js/animations/recruiters/hiring-simple.js

export const initHiringSimple = async () => {
    const placeholder = document.getElementById('hiring-simple-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/recruiters/hiring-simple.html');
        if (!response.ok) throw new Error('Failed to load Hiring Simple section');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.hms-section');
        const reveals = section.querySelectorAll('.hms-reveal');

        // Cinematic Fade-Up
        gsap.fromTo(reveals, 
            { y: 60, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.hms-section',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2, // Staggers the red card and light card smoothly
                ease: "power3.out",
                clearProps: "all"
            }
        );

    } catch (error) {
        console.error("❌ Hiring Simple Section Error:", error);
    }
};