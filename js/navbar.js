// JavaScript for toggling the navbar and theme
document.addEventListener('DOMContentLoaded', function () {
    var toggler = document.querySelector('.navbar-toggler');
    var navbar = document.querySelector('.navbar');
    var links = document.querySelectorAll('.nav-container a');
    var themeBtn = document.querySelector('.theme-toggle');
    var themeIcon = document.querySelector('.theme-icon');

    toggler.addEventListener('click', function () {
        var open = navbar.classList.toggle('open');
        toggler.setAttribute('aria-expanded', open);
    });

    links.forEach(function (link) {
        link.addEventListener('click', function () {
            navbar.classList.remove('open');
            toggler.setAttribute('aria-expanded', 'false');
        });
    });

    if (themeBtn) {
        updateIcon();

        themeBtn.addEventListener('click', function () {
            var current = document.documentElement.getAttribute('data-theme');
            var next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateIcon();
        });
    }

    function updateIcon() {
        var current = document.documentElement.getAttribute('data-theme');
        if (!themeIcon) return;
        themeIcon.textContent = current === 'dark' ? '☾' : '☀';
        themeBtn.setAttribute('aria-label',
            'Switch to ' + (current === 'dark' ? 'light' : 'dark') + ' mode');
    }
});