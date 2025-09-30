// Theme Switcher for Reveal.js Presentation

function switchTheme(themeNumber) {
    const customThemeLink = document.getElementById('custom-theme');
    const revealThemeLink = document.getElementById('theme');

    const themes = {
        1: {
            custom: 'css/theme1-modern-dark.css',
            reveal: 'https://cdn.jsdelivr.net/npm/reveal.js@4.6.0/dist/theme/black.css',
            name: 'Modern Dark'
        },
        2: {
            custom: 'css/theme2-corporate-blue.css',
            reveal: 'https://cdn.jsdelivr.net/npm/reveal.js@4.6.0/dist/theme/night.css',
            name: 'Corporate Blue'
        },
        3: {
            custom: 'css/theme3-minimal-white.css',
            reveal: 'https://cdn.jsdelivr.net/npm/reveal.js@4.6.0/dist/theme/simple.css',
            name: 'Minimal White'
        },
        4: {
            custom: 'css/theme4-cyberpunk.css',
            reveal: 'https://cdn.jsdelivr.net/npm/reveal.js@4.6.0/dist/theme/black.css',
            name: 'Cyberpunk'
        },
        5: {
            custom: 'css/theme5-nature-green.css',
            reveal: 'https://cdn.jsdelivr.net/npm/reveal.js@4.6.0/dist/theme/black.css',
            name: 'Nature Green'
        }
    };

    const selectedTheme = themes[themeNumber];

    if (selectedTheme) {
        customThemeLink.href = selectedTheme.custom;
        revealThemeLink.href = selectedTheme.reveal;

        // Save theme preference
        localStorage.setItem('presentationTheme', themeNumber);

        // Show notification
        showThemeNotification(selectedTheme.name);

        // Update active button
        updateActiveButton(themeNumber);
    }
}

function showThemeNotification(themeName) {
    // Remove existing notification if any
    const existing = document.querySelector('.theme-notification');
    if (existing) {
        existing.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'theme-notification';
    notification.textContent = `Theme: ${themeName}`;
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.9);
        color: white;
        padding: 20px 40px;
        border-radius: 10px;
        font-size: 1.2em;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 0 30px rgba(0,0,0,0.5);
        animation: fadeInOut 2s ease-in-out;
    `;

    document.body.appendChild(notification);

    // Remove after animation
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function updateActiveButton(themeNumber) {
    const buttons = document.querySelectorAll('#theme-switcher button');
    buttons.forEach((btn, index) => {
        if (index + 1 === themeNumber) {
            btn.style.opacity = '1';
            btn.style.fontWeight = 'bold';
        } else {
            btn.style.opacity = '0.7';
            btn.style.fontWeight = 'normal';
        }
    });
}

// Load saved theme on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('presentationTheme');
    if (savedTheme) {
        switchTheme(parseInt(savedTheme));
    } else {
        // Default to theme 1
        updateActiveButton(1);
    }
});

// Add CSS animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        80% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(style);