// js/animations/individuals.js

export const initIndividuals = async () => {
    const placeholder = document.getElementById('individuals-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/individuals.html');
        if (!response.ok) throw new Error('Failed to load individuals section');
        placeholder.innerHTML = await response.text();

        const track = document.querySelector(".h-track");
        const panels = gsap.utils.toArray(".h-panel");
        const progressFill = document.querySelector(".progress-fill");

        // ----------------------------------------------------
        // DESKTOP: HORIZONTAL PINNING & SKEW (Awwwards Style)
        // ----------------------------------------------------
        if (window.innerWidth > 768) {
            let scrollTween = gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: ".h-scroll-wrapper",
                    pin: true,
                    scrub: 1,
                    snap: 1 / (panels.length - 1),
                    end: () => "+=" + track.offsetWidth,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        gsap.to(progressFill, { width: `${self.progress * 100}%`, duration: 0.1 });
                    }
                }
            });

            // Parallax Background Text
            panels.forEach((panel, i) => {
                const bgText = panel.querySelector('.massive-bg-text');
                if(bgText) {
                    gsap.to(bgText, {
                        x: "30%", 
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".h-scroll-wrapper",
                            containerAnimation: scrollTween,
                            start: "left right",
                            end: "right left",
                            scrub: true,
                        }
                    });
                }
            });

            // Velocity Skew Effect
            let proxy = { skew: 0 },
                skewSetter = gsap.quickSetter(".skew-target", "skewX", "deg"), 
                clamp = gsap.utils.clamp(-12, 12);

            ScrollTrigger.create({
                onUpdate: (self) => {
                    let velocity = self.getVelocity();
                    let skew = clamp(velocity / -150);
                    
                    if (Math.abs(skew) > 1) {
                        proxy.skew = skew;
                        gsap.to(proxy, {
                            skew: 0,
                            duration: 0.8,
                            ease: "power3",
                            overwrite: true,
                            onUpdate: () => skewSetter(proxy.skew)
                        });
                    }
                }
            });

        } 
        // ----------------------------------------------------
        // MOBILE: ELEGANT VERTICAL REVEAL
        // ----------------------------------------------------
        else {
            const mobilePanels = document.querySelectorAll('.mobile-reveal');
            
            mobilePanels.forEach(panel => {
                const textCol = panel.querySelector('.panel-text-col');
                const visualCol = panel.querySelector('.panel-visual-col');

                gsap.fromTo([textCol, visualCol], 
                    { opacity: 0, y: 50 },
                    {
                        scrollTrigger: {
                            trigger: panel,
                            start: "top 80%",
                            toggleActions: "play none none reverse"
                        },
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power3.out"
                    }
                );
            });
        }

    } catch (error) {
        console.error("❌ Section Error:", error);
    }
};