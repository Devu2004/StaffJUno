// js/app-blogs.js

import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';

// Reused Animations
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';

// Blogs Specific Animations
import { initHeroBlogs } from './animations/blogs/hero-blogs.js';
import { initGridBlogs } from './animations/blogs/grid-blogs.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize Core Features
    initSmoothScroll();
    initCursor();
    initNav();

    // 3. Load Blogs Sections
    await initHeroBlogs();
    await initGridBlogs();

    // 4. Load Reused Sections
    await initCTA();
    await initFooter();

    // 5. Recalculate GSAP
    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ Blogs Architecture Synced.");
    }, 500);
});