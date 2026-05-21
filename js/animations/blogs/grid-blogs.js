// js/animations/blogs/grid-blogs.js

export const initGridBlogs = async () => {
    const placeholder = document.getElementById('grid-blogs-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/blogs/grid-blogs.html');
        if (!response.ok) throw new Error('Failed to load Blogs Grid');
        placeholder.innerHTML = await response.text();

        // 1. Interactive Filter Buttons
        const filterBtns = document.querySelectorAll('.bg-filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
            });
        });

        // 2. Reveal Topbar (Search & Filters)
        gsap.fromTo('.bg-reveal-top', 
            { y: 30, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.bg-section',
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                y: 0, opacity: 1, duration: 0.8, ease: "power3.out"
            }
        );

        // 3. Staggered Reveal for Grid Cards
        gsap.fromTo('.bg-reveal-card', 
            { y: 60, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: '.bg-grid',
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out"
            }
        );

    } catch (error) {
        console.error("❌ Blogs Grid Error:", error);
    }
};