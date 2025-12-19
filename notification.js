// Notification functionality for all pages
function toggleNotifications() {
    const popup = document.getElementById('notificationPopup');
    if (popup.style.display === 'block') {
        popup.style.display = 'none';
    } else {
        popup.style.display = 'block';
    }
}

// User account dropdown menu
function toggleMenu() {
    const menu = document.getElementById('accountMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// Close popup when clicking outside
document.addEventListener('click', function(event) {
    const popup = document.getElementById('notificationPopup');
    const bellIcon = document.getElementById('bellIcon');
    const accountMenu = document.getElementById('accountMenu');
    const userAccount = document.querySelector('.user-account');
    
    // Close notification popup
    if (popup && bellIcon && !popup.contains(event.target) && !bellIcon.contains(event.target)) {
        popup.style.display = 'none';
    }
    
    // Close account menu
    if (accountMenu && userAccount && !accountMenu.contains(event.target) && !userAccount.contains(event.target)) {
        accountMenu.classList.remove('active');
    }
});
