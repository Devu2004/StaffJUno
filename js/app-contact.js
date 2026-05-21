// js/app-contact.js

import { initSmoothScroll } from './animations/init.js';
import { initCursor } from './animations/cursor.js';
import { initNav } from './components/nav.js';

// Reused Animations
import { initCTA } from './animations/cta.js';
import { initFooter } from './animations/footer.js';

// Contact Specific Animations
import { initHeroContact } from './animations/contact/hero-contact.js';
import { initFormContact } from './animations/contact/form-contact.js';

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 2. Initialize Core Features
    initSmoothScroll();
    initCursor();
    initNav();

    // 3. Load Contact Sections
    await initHeroContact();
    await initFormContact();

    // 4. Load Reused Sections
    await initCTA();
    await initFooter();

    // 5. Recalculate GSAP
    setTimeout(() => {
        ScrollTrigger.refresh();
        console.log("✅ Contact Us Architecture Synced.");
    }, 500);
});