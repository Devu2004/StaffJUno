// js/animations/cursor.js

export const initCursor = () => {
    const cursor = document.querySelector('.custom-cursor');
    
    // Safety check in case the cursor div is missing from HTML
    if (!cursor) return;

    // Use GSAP quickTo for zero-lag, performant mouse tracking
    let xTo = gsap.quickTo(cursor, "left", {duration: 0.15, ease: "power3.out"});
    let yTo = gsap.quickTo(cursor, "top", {duration: 0.15, ease: "power3.out"});

    // Update cursor position on mouse move
    window.addEventListener("mousemove", (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
    });

    // --- Hover Effects (Fixed via Event Delegation) ---
    // Works perfectly for dynamically injected elements like your Navbar
    document.addEventListener('mouseover', (e) => {
        // e.target.closest ensures we catch the element even if we hover over a span/icon inside it
        const target = e.target.closest('a, button, .hover-target');
        
        if (target) {
            gsap.to(cursor, { 
                scale: 3, 
                backgroundColor: "transparent",
                border: "1px solid var(--accent-color)",
                duration: 0.3 
            });
        }
    });

    document.addEventListener('mouseout', (e) => {
        const target = e.target.closest('a, button, .hover-target');
        
        if (target) {
            gsap.to(cursor, { 
                scale: 1, 
                backgroundColor: "var(--accent-color)",
                border: "none",
                duration: 0.3 
            });
        }
    });
};