/**
 * Switches between "pages" (sections) by toggling the 'active' class.
 * Ensures the user doesn't scroll and sees a clean transition.
 */
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 2. Show the target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // 3. Update active state on Navigation links
    navLinks.forEach(link => {
        if (link.getAttribute('data-target') === pageId) {
            link.classList.add('active-link');
        } else {
            link.classList.remove('active-link');
        }
    });

    // 4. Handle Mobile Menu Close
    const navLinksContainer = document.getElementById('navLinks');
    if (navLinksContainer.classList.contains('mobile-nav-active')) {
        navLinksContainer.classList.remove('mobile-nav-active');
        const menuBtn = document.getElementById('menuBtn');
        const icon = menuBtn.querySelector('i');
        icon.classList.replace('fa-times', 'fa-bars');
    }
}

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
    // Navigation link event listeners
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            showPage(target);
        });
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menuBtn');
    const navLinksContainer = document.getElementById('navLinks');

    menuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('mobile-nav-active');
        const icon = menuBtn.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
});