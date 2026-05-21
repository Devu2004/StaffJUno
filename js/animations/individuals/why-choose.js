export const initWhyChoose = async () => {
    const placeholder = document.getElementById('why-choose-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/individuals/why-choose.html');
        if (!response.ok) throw new Error('Failed to load Why Choose section');
        placeholder.innerHTML = await response.text();
        document.querySelectorAll('.wce-card').forEach(el => {
  console.log(el.innerHTML);
});
        const section = document.querySelector('.section-why-choose-exact');
        const reveals = section.querySelectorAll('.wce-reveal');
        console.log(reveals.length);
        
        gsap.fromTo(reveals, 
            { 
                y: 40, 
                opacity: 0 
            },
            {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
                clearProps: "all"
            }
        );

        // 🔥 VERY IMPORTANT
        ScrollTrigger.refresh();

    } catch (error) {
        console.error("❌ Why Choose Error:", error);
    }
};