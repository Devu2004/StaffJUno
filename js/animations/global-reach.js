// js/animations/global-reach.js

export const initGlobalReach = async () => {
    const placeholder = document.getElementById('global-reach-placeholder');
    if (!placeholder) return;

    try {
        placeholder.style.opacity = '0'; 

        const response = await fetch('./partials/global-reach.html');
        if (!response.ok) throw new Error('Failed to load global reach');
        placeholder.innerHTML = await response.text();

        // 1. Prepare SVG Paths for drawing
        const paths = document.querySelectorAll('.arc-path');
        paths.forEach(path => {
            const length = path.getTotalLength();
            // This hides the lines initially
            path.style.strokeDasharray = `${length} ${length}`;
            path.style.strokeDashoffset = length; 
        });

        // 2. Select Elements
        const titles = document.querySelectorAll('.gr-title');
        const content = document.querySelectorAll('.gr-subtitle, .gr-body');
        const hubNode = document.querySelector('.node-india');
        const outerNodes = document.querySelectorAll('.map-node:not(.node-india)');

        // Initial States
        gsap.set(titles, { y: '110%' });
        gsap.set(content, { opacity: 0, y: 20 });
        gsap.set([hubNode, outerNodes], { scale: 0, opacity: 0 });

        placeholder.style.opacity = '1';

        // 3. ScrollTrigger Animation Timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.global-reach-modern',
                start: "top 65%", // Triggers when section enters view
                toggleActions: "play none none reverse"
            }
        });

        tl.to(titles, { y: '0%', duration: 1, stagger: 0.1, ease: "power4.out" })
          .to(content, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" }, "-=0.7")
          // Hub Node (India) pops in first
          .to(hubNode, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2)" }, "-=0.4")
          // Lines draw outwards from hub
          .to(paths, { strokeDashoffset: 0, duration: 1.5, stagger: 0.2, ease: "power2.inOut" }, "-=0.2")
          // Destination Nodes pop in
          .to(outerNodes, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.15, ease: "back.out(2)" }, "-=1");

    } catch (error) {
        console.error("❌ Modern Map Error:", error);
    }
};