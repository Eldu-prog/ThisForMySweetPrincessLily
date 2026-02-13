/**
 * Animation Observer
 */
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

function setupReveals() {
    const reveals = document.querySelectorAll(".reveal:not(.active)");
    reveals.forEach(el => revealObserver.observe(el));
}

/**
 * Floating Hearts
 */
function createHearts() {
    const container = document.getElementById('heart-bg');
    if(!container) return;
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '🌸';
        heart.className = 'heart-float';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.fontSize = (Math.random() * 15 + 12) + 'px';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        container.appendChild(heart);
    }
}

/**
 * Mood Messages
 */
const messages = {
    numb: "Lily, it is okay to feel numb sometimes. Just let me hold that weight for you. You do not have to be strong today. I am here 🫂",
    unseen: "I see you. I see everything you do and every sacrifice you make. You are not invisible to me. You are the brightest thing in my life ✨",
    worried: "Do not let the future scare you. I am choosing you over everything. We are adults and this is our life together. I have got you ❤️",
    beautiful: "You are breathtaking, Lily. Even when you do not feel it, and especially when you do not feel it. You are my princess always 👑💖"
};

function showMessage(key) {
    const box = document.getElementById('message-box');
    const text = document.getElementById('display-text');
    box.classList.remove('hidden');
    text.innerText = messages[key];
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * FIX: Safe Move "No" Button (Never goes off screen)
 */
function moveNo() {
    const btn = document.getElementById('no-btn');
    btn.style.position = 'fixed';
    btn.innerText = "Wait, what? 😭";
    
    const padding = 20;
    const maxX = window.innerWidth - btn.offsetWidth - padding;
    const maxY = window.innerHeight - btn.offsetHeight - padding;
    

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));
    
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
    btn.style.zIndex = '1000';
    btn.style.boxShadow = '0 10px 40px rgba(244, 63, 94, 0.3)';
}


function acceptValentine() {
    document.getElementById('question-content').style.display = 'none';
    document.getElementById('success-message').classList.remove('hidden');
    
    const count = 200;
    const defaults = { origin: { y: 0.7 }, colors: ['#f43f5e', '#fb7185', '#ffffff'] };

    function fire(particleRatio, opts) {
        confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

window.onload = () => {
    createHearts();
    setupReveals();
};