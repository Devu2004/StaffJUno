// js/animations/blog-single/hero-blog-single.js

export const initHeroBlogSingle = async () => {
    const placeholder = document.getElementById('hero-blog-single-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/blog-single/hero-blog-single.html');
        if (!response.ok) throw new Error('Failed to load Single Blog Hero');
        placeholder.innerHTML = await response.text();

        const tl = gsap.timeline();

        // Reveal Left Content
        tl.from('.bsh-reveal', {
            y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.1
        });

        // Reveal Right Image
        tl.from('.bsh-reveal-img', {
            scale: 0.9, opacity: 0, duration: 1.2, ease: "power3.out"
        }, "-=0.8");

        // Parallax Effects on Scroll
        const img = document.querySelector('.bsh-cover-img');
        if (img) {
            gsap.to(img, {
                yPercent: 20, ease: "none",
                scrollTrigger: { trigger: '.bsh-section', start: "top top", end: "bottom top", scrub: true }
            });
        }

        const badge = document.querySelector('[data-parallax-badge]');
        if (badge) {
            gsap.to(badge, {
                y: -50, ease: "none",
                scrollTrigger: { trigger: '.bsh-section', start: "top top", end: "bottom top", scrub: true }
            });
        }

    } catch (error) {
        console.error("❌ Single Blog Hero Error:", error);
    }
};