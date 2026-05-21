// js/app.js
import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';
import { initHero } from './animations/hero.js';
import { initGlobalReach } from './animations/global-reach.js';
import { initIndividuals } from './animations/individuals.js';
import { initRecruiters } from './animations/recruiters.js';
import { initMarquee } from './animations/marquee.js';
import { initTestimonials } from './animations/testimonials.js';
import { initBlog } from './animations/blog.js';
import { initFaqs } from './animations/faqs.js';
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';



// CRITICAL FIX: Made the callback 'async' so we can force sequential loading
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Register GSAP Plugins globally
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize smooth scrolling
    initSmoothScroll();

    // 3. Initialize custom cursor logic
    initCursor();

    // 4. Initialize navbar
    initNav();

    // 5. AWAIT every section sequentially. 
    // This ensures the DOM is fully injected and heights are calculated correctly BEFORE the next section loads.
    await initHero();
    await initGlobalReach();
    await initIndividuals();
    await initRecruiters();
    await initMarquee();
    await initTestimonials();
    await initBlog();
    await initFaqs();
    await initCTA();
    await initFooter();

    // 6. THE MASTER FIX: After the entire website is built, tell GSAP to recalculate all heights and markers.
    // A slight timeout guarantees browser painting is completely finished.
    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ GSAP ScrollTrigger Refreshed & Synced.");
    }, 500);

    console.log("🚀 Staff Uno architecture initialized successfully.");
});