// js/animations/testimonials.js

export const initTestimonials = async () => {
    const placeholder = document.getElementById('testimonials-placeholder');
    if (!placeholder) return;

    try {
        placeholder.style.opacity = '0';

        const response = await fetch('./partials/testimonials.html');
        if (!response.ok) throw new Error('Failed to load testimonials');
        placeholder.innerHTML = await response.text();

        // 1. Initial Scroll Entrance
        const reveals = document.querySelectorAll('.t-reveal');
        gsap.set(reveals, { y: 40, opacity: 0 });
        placeholder.style.opacity = '1';

        gsap.to(reveals, {
            scrollTrigger: {
                trigger: '.section-testi-master',
                start: "top 75%",
                toggleActions: "play none none reverse"
            },
            y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out", clearProps: "all"
        });

        // 2. Advanced Slider Architecture
        const imgSlides = document.querySelectorAll('.t-img-slide');
        const contentSlides = document.querySelectorAll('.t-content-slide');
        const bars = document.querySelectorAll('.t-bar');
        const fills = document.querySelectorAll('.t-bar-fill');
        const prevBtn = document.querySelector('.t-prev');
        const nextBtn = document.querySelector('.t-next');
        
        let currentIndex = 0;
        let isAnimating = false;
        let autoPlayTween; // GSAP Tween for the progress bar

        // Setup Initial State explicitly
        gsap.set(imgSlides[0], { clipPath: "inset(0% 0% 0% 0%)" });
        fills[0].style.width = "100%";

        const changeSlide = (newIndex, direction = 'next') => {
            if (isAnimating || newIndex === currentIndex) return;
            isAnimating = true;

            // Kill active autoplay tween
            if (autoPlayTween) autoPlayTween.kill();

            const currentImg = imgSlides[currentIndex];
            const currentContent = contentSlides[currentIndex];
            
            const nextImg = imgSlides[newIndex];
            const nextImgInner = nextImg.querySelector('.t-img-inner');
            const nextContent = contentSlides[newIndex];
            const nextTexts = nextContent.querySelectorAll('.t-quote, .t-name, .t-role, .t-placed');

            // Set Z-Indexes
            gsap.set(currentImg, { zIndex: 2 });
            gsap.set(nextImg, { zIndex: 3, visibility: "visible" });
            gsap.set(nextContent, { visibility: "visible", zIndex: 5 });

            // Prepare Next Image (Wipe from right or left)
            const startClip = direction === 'next' ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
            gsap.set(nextImg, { clipPath: startClip });
            gsap.set(nextImgInner, { scale: 1.2 }); // Image starts zoomed in

            const tl = gsap.timeline({
                onComplete: () => {
                    // Cleanup
                    gsap.set(currentImg, { visibility: "hidden", zIndex: 1 });
                    gsap.set(currentContent, { visibility: "hidden", zIndex: 1 });
                    
                    currentImg.classList.remove('active');
                    currentContent.classList.remove('active');
                    nextImg.classList.add('active');
                    nextContent.classList.add('active');
                    
                    currentIndex = newIndex;
                    isAnimating = false;
                    startAutoplay(); // Restart autoplay for the new slide
                }
            });

            // ANIMATE OUT Current Content
            tl.to(currentContent.querySelectorAll('.t-quote, .t-name, .t-role, .t-placed'), {
                y: -20,
                opacity: 0,
                duration: 0.4,
                stagger: 0.05,
                ease: "power2.in"
            }, 0)

            // ANIMATE IN Next Image (The Cinematic Wipe)
            .to(nextImg, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1,
                ease: "power3.inOut"
            }, 0.2)
            .to(nextImgInner, {
                scale: 1,
                duration: 1.2,
                ease: "power3.out"
            }, 0.2)

            // ANIMATE IN Next Content (Staggered Mask Reveal)
            .fromTo(nextTexts, 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", clearProps: "all" },
            0.6);

            // Update Progress Bars UI
            fills.forEach(fill => gsap.set(fill, { width: "0%" }));
            // Instantly fill previous bars
            for (let i = 0; i < newIndex; i++) {
                gsap.set(fills[i], { width: "100%" });
            }
        };

        // 3. Autoplay Engine (Fills the bar smoothly)
        const startAutoplay = () => {
            const currentFill = fills[currentIndex];
            gsap.set(currentFill, { width: "0%" });
            
            autoPlayTween = gsap.to(currentFill, {
                width: "100%",
                duration: 5, // 5 seconds per slide
                ease: "none",
                onComplete: () => {
                    const newIndex = (currentIndex + 1) % imgSlides.length;
                    changeSlide(newIndex, 'next');
                }
            });
        };

        // Start the engine
        startAutoplay();

        // 4. Event Listeners
        nextBtn.addEventListener('click', () => {
            const newIndex = (currentIndex + 1) % imgSlides.length;
            changeSlide(newIndex, 'next');
        });

        prevBtn.addEventListener('click', () => {
            const newIndex = (currentIndex - 1 + imgSlides.length) % imgSlides.length;
            changeSlide(newIndex, 'prev');
        });

        bars.forEach((bar, index) => {
            bar.addEventListener('click', () => {
                if (index > currentIndex) changeSlide(index, 'next');
                else if (index < currentIndex) changeSlide(index, 'prev');
            });
        });

    } catch (error) {
        console.error("❌ Master Testimonials Error:", error);
    }
};