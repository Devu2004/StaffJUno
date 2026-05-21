// js/animations/recruiters/hero-recruiters.js

export const initHeroRecruiters = async () => {
    const placeholder = document.getElementById('hero-recruiters-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/recruiters/hero-recruiters.html');
        if (!response.ok) throw new Error('Failed to load Recruiters Hero');
        placeholder.innerHTML = await response.text();

        const tl = gsap.timeline();

        // 1. Kinetic Text Reveal
        const texts = document.querySelectorAll('.hr-anim');
        tl.from(texts, {
            y: 120,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            delay: 0.2
        });

        // 2. Cinematic Video Mask Reveal
        const videoBox = document.querySelector('.hr-anim-video');
        const internalVideo = document.querySelector('[data-parallax-img]');
        
        tl.fromTo(videoBox, 
            { clipPath: "inset(0 100% 0 0 round 24px)" }, 
            { clipPath: "inset(0 0% 0 0 round 24px)", duration: 1.5, ease: "power3.inOut" }, 
        "-=1.0")
        .from(internalVideo, { scale: 1.15, duration: 1.5, ease: "power3.inOut" }, "-=1.5");

        // 3. Glass Dock Fade up
        const glassDock = document.querySelector('.hr-anim-fade');
        tl.from(glassDock, { y: 30, opacity: 0, duration: 1, ease: "power2.out" }, "-=0.8");

        // 4. Parallax & Magnetic Buttons (Desktop Only)
        if (window.innerWidth > 1024) {
            const container = document.querySelector('[data-parallax-container]');
            
            container.addEventListener('mousemove', (e) => {
                const rect = container.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
                const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

                gsap.to(internalVideo, { x: x * -10, y: y * -10, duration: 1.5, ease: "power2.out" });
            });

            container.addEventListener('mouseleave', () => {
                gsap.to(internalVideo, { x: 0, y: 0, duration: 1.5, ease: "elastic.out(1, 0.4)" });
            });

            const magBtns = document.querySelectorAll('.hr-magnetic');
            magBtns.forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const mx = e.clientX - rect.left - (rect.width / 2);
                    const my = e.clientY - rect.top - (rect.height / 2);
                    gsap.to(btn, { x: mx * 0.3, y: my * 0.3, duration: 0.4, ease: "power2.out" });
                });
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
                });
            });
        }

        // ==========================================
        // 5. CUSTOM VIDEO PLAYER LOGIC
        // ==========================================
        const videoWrapper = document.querySelector('#custom-video-player');
        if(videoWrapper) {
            const video = videoWrapper.querySelector('video');
            const playPauseBtn = videoWrapper.querySelector('.hr-play-pause-btn');
            const progressBar = videoWrapper.querySelector('.hr-progress-filled');

            // Play/Pause via Button
            playPauseBtn.addEventListener('click', (e) => {
                e.stopPropagation(); 
                if (video.paused) {
                    video.play();
                    videoWrapper.classList.add('is-playing');
                } else {
                    video.pause();
                    videoWrapper.classList.remove('is-playing');
                }
            });

            // Play/Pause via clicking video itself
            video.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    videoWrapper.classList.add('is-playing');
                } else {
                    video.pause();
                    videoWrapper.classList.remove('is-playing');
                }
            });

            // Update Progress Bar
            video.addEventListener('timeupdate', () => {
                const percent = (video.currentTime / video.duration) * 100;
                progressBar.style.width = `${percent}%`;
            });

            // Reset UI when video ends
            video.addEventListener('ended', () => {
                videoWrapper.classList.remove('is-playing');
                video.currentTime = 0;
            });
        }

    } catch (error) {
        console.error("❌ High-End Recruiters Hero Error:", error);
    }
};