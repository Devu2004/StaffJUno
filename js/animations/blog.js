// js/animations/blog.js

export const initBlog = async () => {
    const placeholder = document.getElementById('blog-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/blog.html');
        if (!response.ok) throw new Error('Failed to load blog section');
        placeholder.innerHTML = await response.text();

        // Reveal Elements
        const reveals = document.querySelectorAll('.b-reveal');

        // Clean GSAP Timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.section-career-blog',
                start: "top 80%", 
                toggleActions: "play none none reverse"
            }
        });

        // Staggered Fade Up
        tl.from(reveals, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15, 
            ease: "power3.out",
            clearProps: "all" 
        });

    } catch (error) {
        console.error("❌ Career Blog Section Error:", error);
    }
};