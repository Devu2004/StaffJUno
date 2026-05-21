// js/animations/hero.js

export const initHero = async () => {
    const placeholder = document.getElementById('hero-placeholder');
    if (!placeholder) return;

    try {
        const response = await fetch('./partials/hero.html');
        placeholder.innerHTML = await response.text();

        // --- 1. GSAP ENTRANCE ANIMATION ---
        const titles = document.querySelectorAll('.hero-title-pro');
        const subtitle = document.querySelector('.hero-subtitle-pro');
        const buttons = document.querySelectorAll('.cta-wrap a');
        const cards = document.querySelectorAll('.stat-card-glass');

        // Set initial states
        gsap.set(titles, { y: '110%' });
        gsap.set([subtitle, buttons], { opacity: 0, y: 20 });
        gsap.set(cards, { opacity: 0, y: 40 });

        const tl = gsap.timeline({ delay: 0.2 });

        tl.to(titles, {
            y: '0%',
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out"
        })
        .to([subtitle, buttons], {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.8")
        .to(cards, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: "back.out(1.2)",
            clearProps: "all"
        }, "-=0.8");

        // --- 2. THREE.JS TOPOLOGY TERRAIN ---
        const initTerrain = () => {
            const container = document.getElementById('webgl-terrain');
            if (!container || !window.THREE) return;

            const scene = new THREE.Scene();
            // Fog makes the lines fade smoothly into the black background
            scene.fog = new THREE.FogExp2(0x050505, 0.002); 

            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            // Create Terrain Geometry
            const geometry = new THREE.PlaneGeometry(200, 100, 80, 40);
            
            // Material: Wireframe lines using Staff Uno Red
            const material = new THREE.MeshBasicMaterial({ 
                color: 0xc82027, 
                wireframe: true,
                transparent: true,
                opacity: 0.15 // Very subtle and professional
            });

            const plane = new THREE.Mesh(geometry, material);
            // Rotate plane to lay flat
            plane.rotation.x = -Math.PI / 2;
            // Position it lower on the screen
            plane.position.y = -15; 
            scene.add(plane);

            // Position camera to look across the terrain
            camera.position.z = 30;
            camera.position.y = 5;

            // Mouse Interaction Logic
            let mouseX = 0;
            let mouseY = 0;

            document.addEventListener('mousemove', (event) => {
                // Normalize mouse coordinates (-1 to +1)
                mouseX = (event.clientX / window.innerWidth) * 2 - 1;
                mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
            });

            const clock = new THREE.Clock();

            // Animation Loop
            const animate = () => {
                requestAnimationFrame(animate);
                const elapsedTime = clock.getElapsedTime();

                // 1. Animate Terrain Vertices (Wave effect)
                const positions = geometry.attributes.position.array;
                
                for (let i = 0; i < positions.length; i += 3) {
                    const x = positions[i];
                    const y = positions[i + 1];
                    // Complex sine waves for organic fluid motion
                    positions[i + 2] = Math.sin(x * 0.1 + elapsedTime * 0.5) * 2 + 
                                       Math.cos(y * 0.1 + elapsedTime * 0.5) * 2;
                }
                
                geometry.attributes.position.needsUpdate = true;

                // 2. Camera Parallax based on mouse (Subtle)
                camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
                camera.position.y += ((mouseY * 2 + 5) - camera.position.y) * 0.05;
                camera.lookAt(scene.position);

                renderer.render(scene, camera);
            };

            animate();

            // Handle Resize
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        };

        // Initialize WebGL
        setTimeout(initTerrain, 100);

    } catch (error) {
        console.error("❌ Pro WebGL Error:", error);
    }
};