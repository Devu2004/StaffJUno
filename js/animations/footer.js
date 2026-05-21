// js/animations/footer.js

export const initFooter = async () => {
    const placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/footer.html');
        if (!response.ok) throw new Error('Failed to load footer section');
        placeholder.innerHTML = await response.text();

        // 1. SCOPED DOM SELECTION (The Fix)
        const footerSection = document.querySelector('.section-premium-footer');
        // Ab ye galti se FAQs ko select nahi karega
        const reveals = footerSection.querySelectorAll('.f-reveal');
        
        gsap.fromTo(reveals, 
            { y: 40, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.section-premium-footer',
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            }
        );

        // 2. Cinematic Massive Text Reveal
        const letters = footerSection.querySelectorAll('.m-letter');
        
        gsap.from(letters, {
            scrollTrigger: {
                trigger: '.footer-massive-text',
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            y: 100,
            opacity: 0,
            rotateX: -90,
            duration: 1,
            stagger: 0.05,
            ease: "back.out(1.5)",
            onComplete: () => {
                letters.forEach(letter => letter.classList.add('filled'));
            }
        });

        ScrollTrigger.create({
            trigger: '.footer-massive-text',
            start: "top 90%",
            onLeaveBack: () => {
                letters.forEach(letter => letter.classList.remove('filled'));
            }
        });

        // 3. Magnetic Social Buttons
        const magnetBtns = footerSection.querySelectorAll('.magnetic-btn');
        if (window.innerWidth > 1024) {
            magnetBtns.forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - (rect.width / 2);
                    const y = e.clientY - rect.top - (rect.height / 2);
                    gsap.to(btn, { x: x * 0.4, y: y * 0.4, duration: 0.4, ease: "power2.out" });
                });
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
                });
            });
        }

    } catch (error) {
        console.error("❌ Premium Footer Error:", error);
    }
}; 