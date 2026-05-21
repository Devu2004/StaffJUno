// js/app-recruiters.js

import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';

// Reused Animations
import { initTestimonials } from './animations/testimonials.js';
import { initBlog } from './animations/blog.js';
import { initFaqs } from './animations/faqs.js';
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';
import { initHeroRecruiters } from './animations/recruiters/hero-recruiters.js';
import { initChallenge } from './animations/recruiters/challenge.js';
import { initWhyChooseRecruiters } from './animations/recruiters/why-choose-recruiters.js';
import { initHiringSimple } from './animations/recruiters/hiring-simple.js';
import { initHowItWorksRecruiters } from './animations/recruiters/how-it-works-recruiters.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Register GSAP Plugins globally
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize Core Features
    initSmoothScroll();
    initCursor();
    initNav();
    
    // 3. Load Recruiters Page Sections Sequentially (Inko baad mein uncomment karenge)
    await initHeroRecruiters();
    await initChallenge();
    await initWhyChooseRecruiters();
    await initHiringSimple();
    await initHowItWorksRecruiters();

    // 4. Reused Sections
    await initTestimonials();
    await initBlog();
    await initFaqs();
    await initCTA();
    await initFooter();

    // 5. Recalculate GSAP
    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ Recruiters Architecture Synced.");
    }, 500);
});