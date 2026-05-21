// js/animations/recruiters.js

export const initRecruiters = async () => {
    const placeholder = document.getElementById('recruiters-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/recruiters.html');
        if (!response.ok) throw new Error('Failed to load recruiters section');
        placeholder.innerHTML = await response.text();

        // 1. Element Selections
        const textElements = document.querySelectorAll('.text-reveal');
        const uiCard = document.querySelector('.ui-anim');
        const timelineFill = document.querySelector('.timeline-fill');
        const candRows = document.querySelectorAll('.cand-anim');

        // 2. Initial States
        gsap.set(textElements, { y: 30, opacity: 0 });
        gsap.set(uiCard, { y: 40, opacity: 0 });
        gsap.set(candRows, { x: -20, opacity: 0 });

        // 3. ScrollTrigger Master Timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.section-recruiters-aligned',
                start: "top 75%", 
                toggleActions: "play none none reverse"
            }
        });

        // Safe Text Reveal
        tl.to(textElements, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "all"
        })
        
        // UI Card Slide Up
        .to(uiCard, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "all"
        }, "-=0.4")
        
        // Draw the red timeline downwards smoothly
        .to(timelineFill, {
            height: "100%",
            duration: 1.5,
            ease: "power1.inOut"
        }, "-=0.2");

        // Sync Candidates reveal with the line drawing down
        candRows.forEach((row, index) => {
            const delay = 0.3 + (index * 0.3); // Calculates timing based on position
            
            tl.to(row, {
                x: 0,
                opacity: 1,
                duration: 0.5,
                ease: "back.out(1.5)",
                clearProps: "transform", // Allows CSS hover effect to work later
                onStart: () => {
                    // Triggers the CSS active state (red dot & green badge)
                    row.classList.add('active');
                }
            }, `-=${1.5 - delay}`); 
        });

    } catch (error) {
        console.error("❌ Perfect Aligned Recruiter Section Error:", error);
    }
};