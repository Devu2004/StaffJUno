// js/animations/recruiters/why-choose-recruiters.js

export const initWhyChooseRecruiters = async () => {
    const placeholder = document.getElementById('why-choose-rec-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/recruiters/why-choose-recruiters.html');
        if (!response.ok) throw new Error('Failed to load Why Choose Recruiters');
        placeholder.innerHTML = await response.text();

        const section = document.querySelector('.wcr-section');
        const reveals = section.querySelectorAll('.wcr-reveal');

        // Smooth Fade-Up Entrance
        gsap.fromTo(reveals, 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.wcr-section',
                    start: "top 75%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                clearProps: "all"
            }
        );

    } catch (error) {
        console.error("❌ Why Choose Recruiters Error:", error);
    }
};