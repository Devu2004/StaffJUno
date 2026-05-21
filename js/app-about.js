// js/app-about.js

import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';

// Reused Animations
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';

// About Specific Animations (To be created)
import { initHeroAbout } from './animations/about/hero-about.js';
import { initVisionAbout } from './animations/about/vision-about.js';
import { initValuesAbout } from './animations/about/values-about.js';
import { initPartnersAbout } from './animations/about/partners-about.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize Core Features
    initSmoothScroll();
    initCursor();
    initNav();

    // 3. Load About Page Sections
    await initHeroAbout();
    await initVisionAbout();
    await initValuesAbout();
    await initPartnersAbout();

    // 4. Load Reused Sections
    await initCTA();
    await initFooter();

    // 5. Recalculate GSAP
    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ About Us Architecture Synced.");
    }, 500);
});