// src/components/Navbar.js

export function Navbar() {
  return `
    <style>
      /* --- Global Variables (for consistency) --- */
      :root {
        --accent-gold: #dbb17b;
        --background-dark: #121212;
        --text-light: #e0e0e0;
        --font-body: 'Poppins', sans-serif;
      }

      /* --- Main Header Styling --- */
      .main-header {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
        padding: 20px 50px;
        transition: all 0.4s ease-in-out;
        font-family: var(--font-body);
      }
      .main-header.scrolled {
        background-color: var(--background-dark);
        padding: 10px 50px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
      }
      .navbar-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        max-width: 1400px;
        margin: 0 auto;
      }

      /* --- Brand/Logo Styling --- */
      .brand a {
        text-decoration: none;
        display: flex;
        align-items: center;
        gap: 15px;
      }
      .brand .logo-img {
        height: 50px;
        transition: height 0.4s ease-in-out;
      }
      .main-header.scrolled .brand .logo-img {
        height: 40px;
      }
      .brand h1 {
        color: white;
        font-size: 22px;
        font-weight: 600;
        margin: 0;
        line-height: 1;
        font-family: 'Playfair Display', serif;
      }
      .brand p {
        color: var(--text-light);
        font-size: 10px;
        letter-spacing: 1.5px;
        margin: 4px 0 0 0;
        text-transform: uppercase;
      }

      /* --- Desktop Navigation --- */
      .main-nav ul {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        gap: 40px;
      }
      .main-nav a {
        color: var(--text-light);
        text-decoration: none;
        font-size: 16px;
        font-weight: 400;
        position: relative;
        padding-bottom: 5px;
        transition: color 0.3s ease;
      }
      .main-nav a::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 1.5px;
        background-color: var(--accent-gold);
        transition: width 0.4s ease;
      }
      .main-nav a:hover {
        color: white;
      }
      .main-nav a:hover::after {
        width: 100%;
      }

      /* --- Hamburger Menu (Mobile) --- */
      .hamburger-menu {
        display: none;
        background: none;
        border: none;
        cursor: pointer;
        padding: 5px;
      }
      .hamburger-menu .bar {
        display: block;
        width: 28px;
        height: 3px;
        background-color: white;
        margin: 5px 0;
        transition: all 0.4s ease;
      }
      
      /* --- Mobile Nav Panel --- */
      .mobile-nav {
        position: fixed;
        top: 0;
        right: -100%;
        width: 100%;
        height: 100vh;
        background-color: var(--background-dark);
        z-index: 1001;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: right 0.5s cubic-bezier(0.77, 0, 0.175, 1);
      }
      .mobile-nav.active {
        right: 0;
      }
      .mobile-nav ul {
        list-style: none;
        padding: 0;
        text-align: center;
      }
      .mobile-nav li {
        margin-bottom: 30px;
      }
      .mobile-nav a {
        color: var(--text-light);
        text-decoration: none;
        font-size: 2rem;
        font-family: 'Playfair Display', serif;
      }
      .mobile-nav .close-btn {
        position: absolute;
        top: 30px;
        right: 30px;
        background: none;
        border: none;
        color: white;
        font-size: 2.5rem;
      }

      /* --- Responsive Media Query --- */
      @media (max-width: 992px) {
        .main-nav {
          display: none;
        }
        .hamburger-menu {
          display: block;
        }
        .main-header {
          padding: 15px 25px;
        }
        .main-header.scrolled {
          padding: 10px 25px;
        }
      }
    </style>

    <!-- Main Header HTML -->
    <header class="main-header" id="main-header">
      <div class="navbar-container">
        <div class="brand">
          <a href="/">
            <img src="/src/assets/images/Navbar/logo.png" alt="Relax Mode Logo" class="logo-img">
            <div class="brand-text">
              <h1>Relax Mode</h1>
              <p>Tap Book Relax</p>
            </div>
          </a>
        </div>
        <nav class="main-nav">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
        <button class="hamburger-menu" id="hamburger-btn" aria-label="Open menu">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
      </div>
    </header>

    <!-- Mobile Navigation Panel HTML -->
    <div class="mobile-nav" id="mobile-nav">
      <button class="close-btn" id="close-nav-btn" aria-label="Close menu">&times;</button>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/about">About Us</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </div>
  `;
}