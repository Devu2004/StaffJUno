// js/animations/marquee.js

export const initMarquee = async () => {
    const placeholder = document.getElementById('marquee-placeholder');
    if (!placeholder) return;

    try {
        placeholder.style.opacity = '0';

        const response = await fetch('./partials/marquee.html');
        if (!response.ok) throw new Error('Failed to load marquee section');
        placeholder.innerHTML = await response.text();

        const reveals = document.querySelectorAll('.m-reveal');

        gsap.set(reveals, { y: 30, opacity: 0 });
        placeholder.style.opacity = '1';

        // Animate in when scrolled into view
        gsap.to(reveals, {
            scrollTrigger: {
                trigger: '.section-trusted-marquee',
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            clearProps: "all"
        });

    } catch (error) {
        console.error("❌ Marquee Section Error:", error);
    }
};