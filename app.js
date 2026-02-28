// App logic for Visionary
document.addEventListener('DOMContentLoaded', () => {
    // Scroll effect for navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 11, 20, 0.95)';
            navbar.style.padding = '0.75rem 0';
        } else {
            navbar.style.background = 'rgba(10, 11, 20, 0.7)';
            navbar.style.padding = '1rem 0';
        }
    });

    // Mock search interaction
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            alert('Searching for: ' + searchInput.value);
        }
    });

    // Handle video card clicks
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').innerText;
            window.location.href = `player.html?title=${encodeURIComponent(title)}`;
        });
    });
});
