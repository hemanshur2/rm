// src/main.js

import './styles/main.css';
import { Navbar } from './components/Navbar.js'; // Ensure this path is correct
import { Footer } from './components/Footer.js'; 

const routes = {
  '/': {
    html: '/src/pages/home.html',
    css: '/src/styles/home.css',
    js: '/src/js/home.js'
  },
  // Make sure you have a services route
  '/services': {
    html: '/src/pages/service.html',
    css: '/src/styles/home.css' 
  },
  '/about': {
    html: '/src/pages/about.html',
    css: '/src/styles/about.css'
  },
  '/blog': {
    html: '/src/pages/blog.html',
    css: '/src/styles/blog.css',
    js: '/src/js/blog.js'   
  },
    '/blogu': {
    html: '/src/pages/blogu.html',
    css: '/src/styles/blogu.css',
    js: '/src/js/blogu.js'   
  },
  '/contact': {
    html: '/src/pages/contact.html',
    css: '/src/styles/contact.css'
  },
};

const appContainer = document.querySelector('#app');
const headerContainer = document.querySelector('#header-container');
const footerContainer = document.querySelector('#footer-container');
// Function to load page content
async function loadPage(path) {
  // Clear previous content and styles
  appContainer.innerHTML = '';
  document.querySelectorAll('.page-specific-style').forEach(el => el.remove());
  
  const route = routes[path] || routes['/']; // Default to home page

  // Fetch and inject HTML
  const htmlResponse = await fetch(route.html);
  appContainer.innerHTML = await htmlResponse.text();

  // Inject CSS
  if (route.css) {
    const styleLink = document.createElement('link');
    styleLink.rel = 'stylesheet';
    styleLink.href = route.css;
    styleLink.classList.add('page-specific-style');
    document.head.appendChild(styleLink);
  }

  // Execute JS
  if (route.js) {
    // Note: The /* @vite-ignore */ comment you had is not typically needed and might cause issues.
    // Let's try without it first.
    const scriptModule = await import(`${route.js}?t=${new Date().getTime()}`);
    if (scriptModule.init) {
        scriptModule.init(); 
    }
  }
}

// Handle navigation when a link is clicked
function navigate(event) {
  event.preventDefault();
  const path = event.target.getAttribute('href');
  window.history.pushState({}, '', path);
  loadPage(path);
}

// --- NEW: Navbar Interactivity Logic ---
function initNavbarInteractivity() {
  const header = document.getElementById('main-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeNavBtn = document.getElementById('close-nav-btn');
  const mobileNavLinks = mobileNav.querySelectorAll('a');

  // 1. Scroll effect for header background
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Open mobile menu
  hamburgerBtn.addEventListener('click', () => {
    mobileNav.classList.add('active');
  });

  // 3. Close mobile menu with the close button
  closeNavBtn.addEventListener('click', () => {
    mobileNav.classList.remove('active');
  });

  // 4. Close mobile menu after a link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
    });
  });
}


// --- Main Execution (Updated) ---

// 1. Render the persistent Navbar
headerContainer.innerHTML = Navbar();
// 2. Render the persistent Footer
footerContainer.innerHTML = Footer(); 

// 2. NEW: Initialize the navbar's JavaScript functions
initNavbarInteractivity();

// 3. Load the initial page based on the URL
loadPage(window.location.pathname);

// 4. UPDATED: Listen for clicks on nav links (both desktop and mobile) to handle navigation
document.addEventListener('click', (event) => {
  // This selector now targets links in both the main nav and the mobile nav
  if (event.target.matches('.main-nav a, .mobile-nav a')) {
    navigate(event);
  }
});

// 5. Handle the browser's back and forward buttons
window.addEventListener('popstate', () => {
  loadPage(window.location.pathname);
});