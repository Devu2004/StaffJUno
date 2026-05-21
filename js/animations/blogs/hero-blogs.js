// js/animations/blogs/hero-blogs.js

export const initHeroBlogs = async () => {
    const placeholder = document.getElementById('hero-blogs-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/blogs/hero-blogs.html');
        if (!response.ok) throw new Error('Failed to load Dark Blogs Hero');
        placeholder.innerHTML = await response.text();

        const tl = gsap.timeline();

        // 1. Reveal Featured Content (Left side sliding up)
        tl.fromTo('.bh-anim-left', 
            { y: 50, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 1, 
                ease: "power3.out",
                delay: 0.1
            }
        );

        // 2. Reveal Trending Title and List (Right side, sliding in from right)
        tl.fromTo('.bh-anim-right',
            { x: 40, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.12, // Smoother cascading effect
                ease: "power3.out"
            },
            "-=0.6" // Overlaps with left animation
        );

    } catch (error) {
        console.error("❌ Dark Blogs Hero Error:", error);
    }
};