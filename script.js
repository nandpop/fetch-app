// Navigation functionality
function navigateTo(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        // Small delay to ensure the display change registers before animating
        setTimeout(() => {
            targetScreen.classList.add('active');
        }, 10);
    }
}

// Ensure the first screen is visible on load
document.addEventListener('DOMContentLoaded', () => {
    // Basic setup if needed
    console.log("App initialized");
});

// Swipe functionality (Basic simulation)
const actions = document.querySelectorAll('.btn-action');
const swipeCard = document.querySelector('.swipe-card');

actions.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent triggering the profile navigation
        
        // Add animation class based on button type
        if(btn.classList.contains('dislike')) {
            swipeCard.style.transform = "translateX(-120%) rotate(-15deg)";
            swipeCard.style.opacity = "0";
        } else if(btn.classList.contains('super-like')) {
            swipeCard.style.transform = "translateY(-120%) scale(1.1)";
            swipeCard.style.opacity = "0";
        } else if(btn.classList.contains('star')) {
            swipeCard.style.transform = "translateX(120%) rotate(15deg)";
            swipeCard.style.opacity = "0";
        }
        
        // Reset card after animation to simulate "next profile"
        setTimeout(() => {
            swipeCard.style.transition = "none";
            swipeCard.style.transform = "translateX(0) translateY(0) rotate(0) scale(1)";
            swipeCard.style.opacity = "0";
            
            setTimeout(() => {
                swipeCard.style.transition = "transform 0.4s ease, opacity 0.4s ease";
                swipeCard.style.opacity = "1";
            }, 50);
        }, 400);
    });
});
