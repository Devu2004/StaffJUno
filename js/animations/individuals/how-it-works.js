// js/animations/individuals/how-it-works.js

export const initHowItWorks = async () => {
    const placeholder = document.getElementById('how-it-works-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/individuals/how-it-works.html');
        if (!response.ok) throw new Error('Failed to load How It Works');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.section-hiw-premium');
        const reveals = section.querySelectorAll('.hiwp-reveal');
        const lines = section.querySelectorAll('.hiwp-anim-line');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.section-hiw-premium',
                start: "top 75%",
                toggleActions: "play none none none"
            }
        });

        // 1. Reveal headers and buttons
        tl.fromTo(reveals, 
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );

        // 2. Animate the connector lines sequentially
        if (window.innerWidth > 900) {
            // Desktop: Scale X (Left to Right)
            tl.to(lines, {
                scaleX: 1,
                duration: 0.6,
                stagger: 0.2,
                ease: "power2.inOut",
                clearProps: "all"
            }, "-=0.2");
        } else {
            // Mobile: Scale Y (Top to Bottom)
            tl.to(lines, {
                scaleY: 1,
                duration: 0.6,
                stagger: 0.2,
                ease: "power2.inOut",
                clearProps: "all"
            }, "-=0.2");
        }

    } catch (error) {
        console.error("❌ How It Works Error:", error);
    }
};