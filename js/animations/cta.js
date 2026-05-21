// js/animations/cta.js

export const initCTA = async () => {
    const placeholder = document.getElementById('cta-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/cta.html');
        if (!response.ok) throw new Error('Failed to load CTA section');
        placeholder.innerHTML = await response.text();

        // 1. Entrance Reveal Animation
        const cardWrapper = document.querySelector('.c-reveal');
        
        gsap.from(cardWrapper, {
            scrollTrigger: {
                trigger: '.section-cta-epic',
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 80,
            scale: 0.95,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            clearProps: "all"
        });

        // 2. Continuous Floating Animation for Badge
        gsap.to('.float-anim', {
            y: -15,
            duration: 2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
        });

        // 3. Ultra-Smooth 3D Hover Tilt Physics
        const tiltWrapper = document.querySelector('.cta-tilt-wrapper');
        const card = document.querySelector('.cta-premium-card');

        // Only apply 3D physics on desktop to save mobile battery
        if (window.innerWidth > 1024) {
            tiltWrapper.addEventListener('mousemove', (e) => {
                const rect = tiltWrapper.getBoundingClientRect();
                
                // Get mouse position relative to center of the card (-1 to 1)
                const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
                const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

                // Multiply by max rotation degrees (e.g., 5 degrees)
                const rotateX = y * -6; 
                const rotateY = x * 6;

                gsap.to(card, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    duration: 0.5,
                    ease: "power2.out"
                });
            });

            // Snap back to flat when mouse leaves
            tiltWrapper.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 1,
                    ease: "elastic.out(1, 0.4)"
                });
            });
        }

    } catch (error) {
        console.error("❌ Epic CTA Section Error:", error);
    }
};