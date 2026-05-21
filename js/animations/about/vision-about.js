// js/animations/about/vision-about.js

export const initVisionAbout = async () => {
    const placeholder = document.getElementById('vision-about-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/about/vision-about.html');
        if (!response.ok) throw new Error('Failed to load Vision About');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.va-premium');
        const reveals = section.querySelectorAll('.vap-reveal');

        // 1. Sleek Staggered Reveal
        gsap.fromTo(reveals, 
            { y: 60, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.va-premium',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2, // Intro -> Cards -> Image
                ease: "power3.out",
                clearProps: "all"
            }
        );

        // 2. Magnetic Badge Logic (Desktop Only)
        if (window.innerWidth > 1024) {
            const badge = document.querySelector('.vap-floating-badge');
            if (badge) {
                badge.addEventListener('mousemove', (e) => {
                    const rect = badge.getBoundingClientRect();
                    const mx = e.clientX - rect.left - (rect.width / 2);
                    const my = e.clientY - rect.top - (rect.height / 2);
                    gsap.to(badge, { x: mx * 0.4, y: my * 0.4, duration: 0.4, ease: "power2.out" });
                });
                
                badge.addEventListener('mouseleave', () => {
                    gsap.to(badge, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
                });
            }
        }

    } catch (error) {
        console.error("❌ Premium Vision Section Error:", error);
    }
};