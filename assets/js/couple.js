// Floating hearts follow mouse (optional interactive effect)
const hearts = document.querySelectorAll('.heart');
document.addEventListener('mousemove', e => {
    hearts.forEach((heart, index) => {
        const offset = index * 20;
        heart.style.transform = `translate(${e.clientX + offset}px, ${e.clientY - offset}px)`;
    });
});

// Sparkles generation
const sparkleContainer = document.querySelector('.sparkle-container');

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = window.innerHeight + 'px';
    sparkle.style.animationDuration = (5 + Math.random() * 5) + 's';
    sparkleContainer.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 10000);
}

// Generate sparkles continuously
setInterval(createSparkle, 300);
