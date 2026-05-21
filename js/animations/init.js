// js/animations/init.js

export const initSmoothScroll = () => {
    // Initialize Lenis
    const lenis = new Lenis({
        duration: 1.2, // Controls the "weight" of the scroll
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Awwwards-style easing curve
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false, // Usually keep native scroll on mobile for better UX
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Sync GSAP ticker with Lenis requestAnimationFrame
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    // Prevent GSAP from lagging when switching tabs
    gsap.ticker.lagSmoothing(0);
};