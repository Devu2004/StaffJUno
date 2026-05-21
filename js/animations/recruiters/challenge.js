// js/animations/recruiters/challenge.js

export const initChallenge = async () => {
    const placeholder = document.getElementById('challenge-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/recruiters/challenge.html');
        if (!response.ok) throw new Error('Failed to load Challenge section');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.cha-section');
        const reveals = section.querySelectorAll('.cha-reveal');
        const counters = section.querySelectorAll('.cha-counter');

        // 1. Smooth Fade-Up Reveal
        gsap.fromTo(reveals, 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.cha-section',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            }
        );

        // 2. Cinematic Number Counter Animation
        counters.forEach(counter => {
            const targetAttr = counter.getAttribute('data-target');
            const targetValue = parseInt(targetAttr, 10);

            if (!isNaN(targetValue)) {
                gsap.to(counter, {
                    scrollTrigger: {
                        trigger: '.cha-stats-grid',
                        start: "top 85%", // Starts a bit early so user sees it counting
                        toggleActions: "play none none none"
                    },
                    innerHTML: targetValue,
                    duration: 2.5, // 2.5 seconds count animation
                    ease: "power2.out",
                    snap: { innerHTML: 1 } // Magic: Keeps numbers whole (no decimals)
                });
            }
        });

    } catch (error) {
        console.error("❌ Challenge Section Error:", error);
    }
};