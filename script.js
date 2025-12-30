const scene = document.getElementById('scene');
const cube = document.getElementById('gift-cube');
const cardContainer = document.getElementById('card-container');
const introText = document.getElementById('intro-text');
let isOpened = false;

// Interactions
cube.addEventListener('click', openGift);
cube.addEventListener('touchstart', openGift);

function openGift(e) {
    if (isOpened) return;
    isOpened = true;

    // 1. Fade out intro text
    introText.classList.add('fade-out');

    // 2. Start Charging Animation
    cube.classList.add('charging');

    // Wait for charge to finish (1.5s)
    setTimeout(() => {
        // 3. Explode Cube
        // Get screen coordinates of the cube
        const rect = cube.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        createParticles(centerX, centerY);

        // Hide Cube immediately
        cube.style.opacity = '0';

        setTimeout(() => {
            scene.style.display = 'none';
        }, 200);

        // 4. Show Card (Slight delay after explosion)
        setTimeout(() => {
            cardContainer.classList.remove('hidden');
            // Slight delay to allow display:block to apply before adding class for opacity trans
            requestAnimationFrame(() => {
                cardContainer.classList.add('active');
            });
            createConfetti();
        }, 500); // 0.5s after explosion starts

    }, 1500); // 1.5s build-up
}

// Particle System
function createParticles(x, y) {
    const particleCount = 60;
    const colors = ['#b900f7', '#00f3ff', '#ffffff'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.width = `${Math.random() * 8 + 4}px`;
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;

        // Physics
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 10 + 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        document.body.appendChild(particle);

        let opacity = 1;
        let pX = x;
        let pY = y;
        let pVy = vy;

        const animate = () => {
            pX += vx;
            pY += pVy;
            pVy += 0.5; // Gravity
            opacity -= 0.02;

            particle.style.left = `${pX}px`;
            particle.style.top = `${pY}px`;
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        requestAnimationFrame(animate);
    }
}

// Copy & Reveal Utils (Same as before but cleaner)
window.toggleReveal = (id) => {
    document.getElementById(id).classList.toggle('blur');
    document.getElementById(id).classList.toggle('revealed');
};

window.copyToClipboard = async (id, btn) => {
    const input = document.getElementById(id);
    const text = input.value;

    try {
        await navigator.clipboard.writeText(text);
        const original = btn.innerHTML;
        btn.innerHTML = '<ion-icon name="checkmark-outline"></ion-icon>';
        btn.style.color = '#00f3ff';
        setTimeout(() => {
            btn.innerHTML = original;
            btn.style.color = '';
        }, 1500);
    } catch (e) {
        console.log(e);
    }
};

// Bg Particles
function initBgParticles() {
    const container = document.getElementById('bg-particles');
    const width = window.innerWidth;
    const height = window.innerHeight;

    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.background = 'rgba(255,255,255,0.05)';
        p.style.width = Math.random() * 4 + 'px';
        p.style.height = p.style.width;
        p.style.left = Math.random() * width + 'px';
        p.style.top = Math.random() * height + 'px';
        p.style.borderRadius = '50%';
        container.appendChild(p);

        // Simple float animation (css would be better but this is quick random)
        const duration = Math.random() * 10 + 10;
        p.style.animation = `float ${duration}s infinite linear`;
    }
}
initBgParticles();

// Add float keyframes dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes float {
    0% { transform: translateY(0); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateY(-100px); opacity: 0; }
}
`;
document.head.appendChild(style);

function createConfetti() {
    const colors = ['#b900f7', '#00f3ff', '#ffffff', '#ffd700'];
    const shapes = ['snowflake', 'star', 'circle'];

    for (let i = 0; i < 150; i++) {
        const conf = document.createElement('div');
        const shape = shapes[Math.floor(Math.random() * shapes.length)];

        conf.style.position = 'fixed';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = '-20px'; // Start slightly above

        if (shape === 'snowflake') {
            conf.innerHTML = '❄';
            conf.style.fontSize = Math.random() * 20 + 10 + 'px';
            conf.style.color = 'white';
        } else if (shape === 'star') {
            conf.innerHTML = '★';
            conf.style.fontSize = Math.random() * 15 + 10 + 'px';
            conf.style.color = '#ffd700'; // Gold stars
        } else {
            conf.style.width = Math.random() * 8 + 4 + 'px';
            conf.style.height = Math.random() * 5 + 2 + 'px';
            conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        }

        // Random physics
        const duration = Math.random() * 3 + 2;
        conf.style.transition = `top ${duration}s ease-out, transform ${duration}s linear, opacity ${duration}s ease-in`;
        conf.style.zIndex = '200';
        conf.style.opacity = '1';

        document.body.appendChild(conf);

        // Animate
        setTimeout(() => {
            conf.style.top = '110vh';
            // Add some horizontal sway
            const sway = Math.random() * 200 - 100;
            const rotation = Math.random() * 720;
            conf.style.transform = `translateX(${sway}px) rotate(${rotation}deg)`;
            conf.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            conf.remove();
        }, duration * 1000);
    }
}
