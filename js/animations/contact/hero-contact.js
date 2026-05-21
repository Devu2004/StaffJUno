// js/animations/contact/hero-contact.js

export const initHeroContact = async () => {
    const placeholder = document.getElementById('hero-contact-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/contact/hero-contact.html');
        if (!response.ok) throw new Error('Failed to load Ultimate Contact Hero');
        placeholder.innerHTML = await response.text();

        const tl = gsap.timeline();

        // 1. Text Reveal (Slides up)
        const texts = document.querySelectorAll('.hcu-anim');
        tl.from(texts, {
            y: 80,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            delay: 0.1
        });

        // 2. Capsule Image Reveal (Scale up and fade in)
        const capsule = document.querySelector('.hcu-anim-scale');
        tl.from(capsule, {
            scale: 0.8,
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: "back.out(1.2)" // Bounces slightly for a premium feel
        }, "-=0.8");

        // 3. Floating Badges Reveal
        const badges = document.querySelectorAll('.hcu-anim-badge');
        tl.from(badges, {
            scale: 0.5,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.5)"
        }, "-=0.6");

        // 4. Infinite Floating Animation for Badges (The Magic Touch)
        badges.forEach((badge, index) => {
            gsap.to(badge, {
                y: -15, // Floats up by 15px
                duration: 2 + index, // Slightly different speeds so they don't look robotic
                yoyo: true, // Goes back down
                repeat: -1, // Infinite loop
                ease: "sine.inOut"
            });
        });

    } catch (error) {
        console.error("❌ Ultimate Contact Hero Error:", error);
    }
};