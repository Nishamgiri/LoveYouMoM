const heartsContainer = document.getElementById('hearts-container');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '❤️';

    // Random horizontal and vertical start positions
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = Math.random() * window.innerHeight + 'px';

    // Random size (bigger hearts)
    const size = Math.random() * 30 + 25; // 25px to 55px
    heart.style.fontSize = size + 'px';

    // Random animation duration (floating speed)
    const duration = Math.random() * 7 + 5; // 5s to 12s
    heart.style.animationDuration = duration + 's';

    // Random opacity
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    // Random drift direction (left or right)
    const drift = Math.random() * 100 - 50; // -50 to 50px horizontal drift
    heart.style.setProperty('--drift', `${drift}px`);

    heartsContainer.appendChild(heart);

    // Remove heart after animation ends
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Generate hearts continuously (faster for more)
setInterval(createHeart, 80); // every 0.15s
