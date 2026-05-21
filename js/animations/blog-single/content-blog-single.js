// js/animations/blog-single/content-blog-single.js

export const initContentBlogSingle = async () => {
    const placeholder = document.getElementById('content-blog-single-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/blog-single/content-blog-single.html');
        if (!response.ok) throw new Error('Failed to load Single Blog Content');
        placeholder.innerHTML = await response.text();

        // 1. Reveal Main Article Content
        gsap.fromTo('.bsc-reveal', 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.bsc-section',
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                y: 0, opacity: 1, duration: 1, ease: "power3.out", clearProps: "all"
            }
        );

        // 2. Reveal Sidebar (Delayed slightly for flow)
        gsap.fromTo('.bsc-reveal-sidebar', 
            { x: 30, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.bsc-section',
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                x: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out", clearProps: "all"
            }
        );

    } catch (error) {
        console.error("❌ Single Blog Content Error:", error);
    }
};