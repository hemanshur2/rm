// src/components/Footer.js

export function Footer() {
  return `
    <style>
      .main-footer {
        background-color: #121212;
        color: #888888;
        padding: 60px 50px 20px;
        font-family: 'Poppins', sans-serif;
      }
      .footer-container {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        max-width: 1400px;
        margin: 0 auto;
        gap: 40px;
      }
      .footer-col {
        flex: 1;
        min-width: 250px;
      }
      .footer-col h4 {
        color: #ffffff;
        font-family: 'Playfair Display', serif;
        font-size: 1.2rem;
        margin-bottom: 25px;
        position: relative;
        padding-bottom: 10px;
      }
      .footer-col h4::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 40px;
        height: 2px;
        background-color: #dbb17b;
      }
      .footer-col .logo-text {
        color: #ffffff;
        font-size: 1.5rem;
        font-family: 'Playfair Display', serif;
      }
      .footer-col p {
        font-size: 0.9rem;
        line-height: 1.8;
      }
      .footer-col ul {
        list-style: none;
        padding: 0;
      }
      .footer-col ul li {
        margin-bottom: 12px;
      }
      .footer-col ul a {
        color: #888888;
        text-decoration: none;
        transition: all 0.3s ease;
      }
      .footer-col ul a:hover {
        color: #dbb17b;
        padding-left: 5px;
      }
      .contact-info p {
        display: flex;
        align-items: flex-start;
      }
      .contact-info i {
        color: #dbb17b;
        margin-right: 15px;
        font-size: 1rem;
        margin-top: 6px;
      }
      .social-links a {
        display: inline-block;
        height: 40px;
        width: 40px;
        background-color: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        margin-right: 10px;
        text-align: center;
        line-height: 40px;
        border-radius: 50%;
        transition: all 0.4s ease;
      }
      .social-links a:hover {
        background-color: #dbb17b;
        color: #121212;
        transform: translateY(-3px);
      }
      .footer-bottom {
        text-align: center;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        padding-top: 20px;
        margin-top: 40px;
      }
      .footer-bottom p {
        font-size: 0.85rem;
      }
    </style>

    <footer class="main-footer mt-5">
      <div class="footer-container">
        <!-- Column 1: About -->
        <div class="footer-col">
          <h4 class="logo-text">Relax Mode</h4>
          <p>The end of endless waiting. We bring peace of mind to customers and empower salons with the technology they deserve.</p>
        </div>

        <!-- Column 2: Quick Links -->
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <!-- Column 3: Contact Info -->
        <div class="footer-col contact-info">
          <h4>Contact Us</h4>
          <p><i class="fas fa-map-marker-alt"></i> 123 Beauty Lane, Style City, 45678</p>
          <p><i class="fas fa-phone"></i> +1 (234) 567-890</p>
          <p><i class="fas fa-envelope"></i> contact@relaxmode.app</p>
        </div>

        <!-- Column 4: Social -->
        <div class="footer-col">
          <h4>Follow Us</h4>
          <div class="social-links">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} Relax Mode. All Rights Reserved.</p>
      </div>
    </footer>
  `;
}