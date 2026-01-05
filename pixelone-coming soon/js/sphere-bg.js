window.addEventListener("load", () => {
    const container = document.getElementById("three-bg");
    if (!container) return;

    // ---------------- SCENE ----------------
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        1,
        5000
    );
    camera.position.z = 1000;

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // ---------------- CONFIG ----------------
    const COUNT = 1600;          // lower density
    const MAX_DIST = 2200;       // screen reach
    const LINE_LENGTH = 6;       // short streaks

    // ---------------- PARTICLES ----------------
    const particles = [];

    for (let i = 0; i < COUNT; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * MAX_DIST;

        particles.push({
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist,
            z: Math.random() * 800 - 400,
            vx: 0,
            vy: 0
        });
    }

    // ---------------- DOTS ----------------
    const dotPositions = new Float32Array(COUNT * 3);
    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(dotPositions, 3)
    );

    const dotMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 1.6,
        transparent: true,
        opacity: 0.9
    });

    const dots = new THREE.Points(dotGeometry, dotMaterial);
    scene.add(dots);

    // ---------------- LINES ----------------
    const linePositions = new Float32Array(COUNT * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(linePositions, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // ---------------- MOUSE IMPULSE ----------------
    let lastX = 0;
    let lastY = 0;
    let impulse = 0;

    window.addEventListener("mousemove", e => {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;

        impulse = Math.min(Math.sqrt(dx * dx + dy * dy), 35);

        lastX = e.clientX;
        lastY = e.clientY;
    });

    // ---------------- ANIMATION ----------------
    function animate() {
        requestAnimationFrame(animate);

        // smooth decay when mouse stops
        impulse *= 0.96;

        for (let i = 0; i < COUNT; i++) {
            const p = particles[i];

            const r = Math.sqrt(p.x * p.x + p.y * p.y) + 0.001;
            const nx = p.x / r;
            const ny = p.y / r;

            // gentle radial push (mouse driven)
            p.vx += nx * impulse * 0.012;
            p.vy += ny * impulse * 0.012;

            // damping
            p.vx *= 0.992;
            p.vy *= 0.992;

            p.x += p.vx;
            p.y += p.vy;

            // respawn if out of bounds
            if (
                Math.abs(p.x) > MAX_DIST ||
                Math.abs(p.y) > MAX_DIST
            ) {
                const a = Math.random() * Math.PI * 2;
                p.x = Math.cos(a) * 10;
                p.y = Math.sin(a) * 10;
                p.vx = 0;
                p.vy = 0;
            }

            // update dots
            dotPositions[i * 3]     = p.x;
            dotPositions[i * 3 + 1] = p.y;
            dotPositions[i * 3 + 2] = p.z;

            // update lines
            linePositions[i * 6]     = p.x;
            linePositions[i * 6 + 1] = p.y;
            linePositions[i * 6 + 2] = p.z;

            linePositions[i * 6 + 3] = p.x - p.vx * LINE_LENGTH;
            linePositions[i * 6 + 4] = p.y - p.vy * LINE_LENGTH;
            linePositions[i * 6 + 5] = p.z;
        }

        dotGeometry.attributes.position.needsUpdate = true;
        lineGeometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
    }

    animate();

    // ---------------- RESIZE ----------------
    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});
