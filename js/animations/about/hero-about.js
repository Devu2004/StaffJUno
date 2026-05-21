// js/animations/about/hero-about.js

export const initHeroAbout = async () => {
    const placeholder = document.getElementById('hero-about-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/about/hero-about.html');
        if (!response.ok) throw new Error('Failed to load About Hero');
        placeholder.innerHTML = await response.text();

        const tl = gsap.timeline();

        // 1. Smooth Text Reveal (Slides up from the mask)
        tl.fromTo('.ha-anim',
            { y: 100, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 1.2, 
                ease: "power4.out", 
                delay: 0.2 // Wait slightly for page load
            }
        );

        // 2. Background Image Parallax on Scroll
        const bgImg = document.querySelector('[data-parallax-bg]');
        if (bgImg) {
            gsap.to(bgImg, {
                yPercent: 20, // Moves the image down by 20% of its height as you scroll
                ease: "none",
                scrollTrigger: {
                    trigger: '.ha-hero',
                    start: "top top", // Start parallax when top of hero is at top of viewport
                    end: "bottom top", // End when bottom of hero reaches top of viewport
                    scrub: true // Ties animation strictly to scroll position
                }
            });
        }

    } catch (error) {
        console.error("❌ About Hero Error:", error);
    }
};