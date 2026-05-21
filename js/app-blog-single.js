// js/app-blog-single.js

import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';

// Reused Animations
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';

// Single Blog Animations
import { initHeroBlogSingle } from './animations/blog-single/hero-blog-single.js';
import { initContentBlogSingle } from './animations/blog-single/content-blog-single.js';

document.addEventListener('DOMContentLoaded', async () => {
    gsap.registerPlugin(ScrollTrigger);

    initSmoothScroll();
    initCursor();
    initNav();

    // Load Sections
    await initHeroBlogSingle();
    await initContentBlogSingle();
    
    await initCTA();
    await initFooter();

    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ Single Blog Architecture Synced.");
    }, 500);
});