// Zoek de hamburger-knop en de nav op in de HTML
const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');

// Luister naar kliks op de hamburger-knop
hamburgerBtn.addEventListener('click', function () {
    navMenu.classList.toggle('nav--open');
});