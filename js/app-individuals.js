// js/app-individuals.js

import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';
import { initHeroIndividuals } from './animations/individuals/hero-individuals.js'; 
import { initWhyChoose } from './animations/individuals/why-choose.js';
import { initMarquee } from './animations/marquee.js';
import { initTestimonials } from './animations/testimonials.js';
import { initBlog } from './animations/blog.js';
import { initFaqs } from './animations/faqs.js';
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';
import { initOutcomes } from './animations/individuals/outcomes.js';
import { initHowItWorks } from './animations/individuals/how-it-works.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Register GSAP Plugins globally
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize Core Features
    initSmoothScroll();
    initCursor();
    initNav();

    // 3. Load Individual Page Sections Sequentially
    await initHeroIndividuals();
    await initWhyChoose();
    await initOutcomes();
    await initHowItWorks();
    
    // (Yahan baad mein 'Why Choose Us' aayega)

    // Reused Sections
    await initMarquee();
    await initTestimonials();
    await initBlog();
    await initFaqs();
    await initCTA();
    await initFooter();

    // 4. Recalculate GSAP Heights perfectly
    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ Individuals Page Architecture Synced.");
    }, 500);
});