// js/animations/hero-individuals.js

export const initHeroIndividuals = async () => {
    const placeholder = document.getElementById('hero-individuals-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/individuals/hero-individuals.html');
        if (!response.ok) throw new Error('Failed to load Individuals Hero');
        placeholder.innerHTML = await response.text();

        const tl = gsap.timeline();

        // 1. Kinetic Text Reveal
        const texts = document.querySelectorAll('.hi-anim');
        
        tl.from(texts, {
            y: 120, 
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            delay: 0.2 // Small delay to let fonts render
        });

        // 2. Foolproof Image Mask Reveal (Slightly less intense scale for premium feel)
        const imagePill = document.querySelector('.hi-anim-img');
        const internalImg = document.querySelector('[data-parallax-img]');
        
        tl.fromTo(imagePill, 
            { clipPath: "inset(100% 0% 0% 0% round 300px)" }, 
            { 
                clipPath: "inset(0% 0% 0% 0% round 300px)",  
                duration: 1.5,
                ease: "power3.inOut"
            }, 
        "-=1.0")
        
        // FIX: Reduced scale from 1.3 to 1.1 for subtle depth
        .from(internalImg, {
            scale: 1.1,
            duration: 1.5,
            ease: "power3.inOut"
        }, "-=1.5");

        // 3. Staggered Pop-in for Badges (FIX: Removed clearProps, added autoAlpha)
        const badges = document.querySelectorAll('.hi-badge');
        tl.fromTo(badges, 
            { scale: 0.6, autoAlpha: 0, y: 30 }, // autoAlpha handles visibility & opacity together seamlessly
            {
                scale: 1,
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.5)"
                // clearProps removed to stop the disappearing bug
            }, 
        "-=0.8");

        // 4. Mouse-Move Physics (FIX: Much more subtle parallax)
        if (window.innerWidth > 1024) {
            const container = document.querySelector('[data-parallax-container]');
            
            container.addEventListener('mousemove', (e) => {
                const rect = container.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
                const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

                // FIX: Reduced image movement to 8px instead of 15px
                gsap.to(internalImg, {
                    x: x * -8,
                    y: y * -8,
                    duration: 1.5, // Slower duration for buttery smooth feel
                    ease: "power2.out"
                });

                // FIX: Reduced badge movement speed multiplier
                badges.forEach(badge => {
                    const speed = parseFloat(badge.getAttribute('data-parallax-speed'));
                    gsap.to(badge, {
                        x: x * (rect.width * 0.4) * speed, // Reduced travel distance
                        y: y * (rect.height * 0.4) * speed, // Reduced travel distance
                        duration: 1.5,
                        ease: "power2.out"
                    });
                });
            });

            container.addEventListener('mouseleave', () => {
                gsap.to([internalImg, ...badges], {
                    x: 0,
                    y: 0,
                    duration: 1.5,
                    ease: "elastic.out(1, 0.4)"
                });
            });

            // 5. Magnetic Button
            const magBtn = document.querySelector('.hi-magnetic');
            if(magBtn){
                magBtn.addEventListener('mousemove', (e) => {
                    const rect = magBtn.getBoundingClientRect();
                    const mx = e.clientX - rect.left - (rect.width / 2);
                    const my = e.clientY - rect.top - (rect.height / 2);
                    gsap.to(magBtn, { x: mx * 0.3, y: my * 0.3, duration: 0.4, ease: "power2.out" });
                });
                magBtn.addEventListener('mouseleave', () => {
                    gsap.to(magBtn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
                });
            }
        }

    } catch (error) {
        console.error("❌ High-End Individuals Hero Error:", error);
    }
};