// Animation types
const ANIMATION_TYPES = {
    CONFETTI: 'confetti',
    PARTY_POPPER: 'partyPopper',
    GLOWING_BURST: 'glowingBurst'
};

// Current animation timeout ID
let currentAnimationTimeout = null;

// DOM elements (will be initialized on DOMContentLoaded)
let nameInput, greetButton, greetingMessage, animationContainer;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    nameInput = document.getElementById('nameInput');
    greetButton = document.getElementById('greetButton');
    greetingMessage = document.getElementById('greetingMessage');
    animationContainer = document.getElementById('animationContainer');
    
    // Add event listeners
    if (greetButton) {
        greetButton.addEventListener('click', handleGreet);
    }
    if (nameInput) {
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleGreet();
            }
        });
    }
});

/**
 * Handle greet button click
 */
function handleGreet() {
    // Safety check
    if (!nameInput || !greetingMessage || !animationContainer) {
        console.error('DOM elements not initialized');
        return;
    }
    
    const name = nameInput.value.trim();
    
    if (!name) {
        greetingMessage.textContent = 'Please enter your name!';
        greetingMessage.style.color = '#ff6b6b';
        return;
    }
    
    // Display greeting message
    greetingMessage.textContent = `Hello ${name}`;
    greetingMessage.style.color = '#667eea';
    
    // Clear any existing animation
    clearAnimation();
    
    // Trigger random animation after a short delay
    setTimeout(() => {
        triggerRandomAnimation();
    }, 100);
}

/**
 * Clear any existing animation
 */
function clearAnimation() {
    // Clear timeout if exists
    if (currentAnimationTimeout) {
        clearTimeout(currentAnimationTimeout);
        currentAnimationTimeout = null;
    }
    
    // Remove all animation elements
    if (animationContainer) {
        animationContainer.innerHTML = '';
    }
}

/**
 * Trigger a random animation
 */
function triggerRandomAnimation() {
    const animations = Object.values(ANIMATION_TYPES);
    const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
    
    switch (randomAnimation) {
        case ANIMATION_TYPES.CONFETTI:
            triggerConfetti();
            break;
        case ANIMATION_TYPES.PARTY_POPPER:
            triggerPartyPopper();
            break;
        case ANIMATION_TYPES.GLOWING_BURST:
            triggerGlowingBurst();
            break;
    }
}

/**
 * Confetti animation
 */
function triggerConfetti() {
    if (!animationContainer) return;
    
    const confettiCount = 100;
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', '#a8e6cf'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        animationContainer.appendChild(confetti);
    }
    
    // Clear after animation completes
    currentAnimationTimeout = setTimeout(() => {
        clearAnimation();
    }, 4000);
}

/**
 * Party popper animation
 */
function triggerPartyPopper() {
    if (!animationContainer) return;
    
    const popperCount = 50;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < popperCount; i++) {
        const popper = document.createElement('div');
        popper.className = 'party-popper';
        
        const angle = (Math.PI * 2 * i) / popperCount;
        const distance = 200 + Math.random() * 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        popper.style.left = centerX + 'px';
        popper.style.top = centerY + 'px';
        popper.style.setProperty('--tx', tx + 'px');
        popper.style.setProperty('--ty', ty + 'px');
        popper.style.animationDuration = (Math.random() * 0.5 + 0.8) + 's';
        
        animationContainer.appendChild(popper);
    }
    
    // Clear after animation completes
    currentAnimationTimeout = setTimeout(() => {
        clearAnimation();
    }, 2000);
}

/**
 * Glowing burst animation
 */
function triggerGlowingBurst() {
    if (!animationContainer) return;
    
    const burst = document.createElement('div');
    burst.className = 'glow-burst';
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    burst.style.left = centerX + 'px';
    burst.style.top = centerY + 'px';
    
    animationContainer.appendChild(burst);
    
    // Clear after animation completes
    currentAnimationTimeout = setTimeout(() => {
        clearAnimation();
    }, 1100);
}
