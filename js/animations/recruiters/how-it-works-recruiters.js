// js/animations/recruiters/how-it-works-recruiters.js

export const initHowItWorksRecruiters = async () => {
    const placeholder = document.getElementById('how-it-works-rec-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/recruiters/how-it-works-recruiters.html');
        if (!response.ok) throw new Error('Failed to load How It Works Recruiters');
        placeholder.innerHTML = await response.text();

        // 1. Reveal Header
        gsap.fromTo('.hiwr-reveal-up', 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.hiwr-section',
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                y: 0, opacity: 1, duration: 0.8, ease: "power3.out"
            }
        );

        // 2. Reveal Each Row on Scroll
        const rows = document.querySelectorAll('.hiwr-reveal-row');
        rows.forEach((row, index) => {
            gsap.fromTo(row,
                { y: 60, opacity: 0, scale: 0.98 },
                {
                    scrollTrigger: {
                        trigger: row,
                        start: "top 85%", // Triggers when row is visible
                        toggleActions: "play none none none"
                    },
                    y: 0, opacity: 1, scale: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    clearProps: "all"
                }
            );

            // Subtle Parallax for the images inside the row
            const img = row.querySelector('[data-parallax]');
            if (img) {
                gsap.to(img, {
                    yPercent: 10,
                    ease: "none",
                    scrollTrigger: {
                        trigger: row,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                });
            }
        });

    } catch (error) {
        console.error("❌ How It Works Recruiters Error:", error);
    }
};