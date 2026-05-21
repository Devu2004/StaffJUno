// js/animations/faqs.js

export const initFaqs = async () => {
    const placeholder = document.getElementById('faqs-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/faqs.html');
        if (!response.ok) throw new Error('Failed to load FAQs');
        placeholder.innerHTML = await response.text();

        // 1. SCOPED DOM SELECTION (The Fix)
        const faqSection = document.querySelector('.section-faqs-premium');
        // Ab ye sirf FAQs section ke andar ke f-reveal ko dhoondega
        const reveals = faqSection.querySelectorAll('.f-reveal');
        
        gsap.fromTo(reveals, 
            { 
                y: 40, 
                opacity: 0 
            },
            {
                scrollTrigger: {
                    trigger: '.section-faqs-premium',
                    start: "top 75%",
                    // Sirf ek baar play hoga
                    toggleActions: "play none none none" 
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out"
            }
        );

        // 2. High-End Accordion Logic
        const faqItems = faqSection.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');

                // Close all other open FAQs
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        gsap.to(otherAnswer, {
                            height: 0,
                            opacity: 0,
                            duration: 0.4,
                            ease: "power2.inOut"
                        });
                    }
                });

                // Toggle current FAQ
                if (isOpen) {
                    item.classList.remove('active');
                    gsap.to(answer, {
                        height: 0,
                        opacity: 0,
                        duration: 0.4,
                        ease: "power2.inOut"
                    });
                } else {
                    item.classList.add('active');
                    gsap.to(answer, {
                        height: "auto", 
                        opacity: 1,
                        duration: 0.5,
                        ease: "power2.inOut",
                        onComplete: () => { ScrollTrigger.refresh(); } // Updates page height seamlessly
                    });
                }
            });
        });

    } catch (error) {
        console.error("❌ FAQ Section Error:", error);
    }
};