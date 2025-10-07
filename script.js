const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = mobileMenuBtn.querySelector('i');

// Toggle menu open/close
mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');

    // Toggle visibility
    if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('animate-slideDown');
        // Change icon to cross
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('animate-slideDown');
        // Change icon back to bars
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});

// Close menu when a link is clicked
const menuLinks = mobileMenu.querySelectorAll('a');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('animate-slideDown');
        // Reset icon to bars
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    });
});

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const home = document.getElementById("home");

    setTimeout(() => {
        loader.style.display = "none";
        home.style.display = "block";
    }, 1000); // 3 seconds
});
