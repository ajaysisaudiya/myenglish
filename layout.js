// Navbar HTML
const navbarHTML = `
  <nav class="navbar" id="navbar">
    <div class="brand">
      <a href="index.html" class="logo icon-text" style="text-decoration:none;">
        <span class="logo-badge">
          <svg viewBox="0 0 24 24" class="icon"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        </span>
        BasicsHub
      </a>
      <span class="nav-tagline">English • All Subjects • Child Growth</span>
    </div>

    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>

      <!-- Dropdown 1: Courses / Subjects -->
      <li class="dropdown">
        <a href="javascript:void(0)" class="drop-btn">Courses ▾</a>
        <ul class="dropdown-menu">
          <li><a href="english-basics.html">English Basics</a></li>
          <li><a href="maths-basics.html">Maths Basics</a></li>
          <li><a href="science-basics.html">Science Basics</a></li>
          <li><a href="child-development.html">Child Development</a></li>
        </ul>
      </li>

      <!-- Dropdown 2: More Pages / Resources -->
      <li class="dropdown">
        <a href="javascript:void(0)" class="drop-btn">Pages ▾</a>
        <ul class="dropdown-menu">
          <li><a href="about.html">About Us</a></li>
          <li><a href="study-material.html">Study Material</a></li>
          <li><a href="faq.html">FAQs</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </li>  
      <!-- Dropdown 3: Learn English / Grammar -->
      <li class="dropdown">
        <a href="javascript:void(0)" class="drop-btn">English Blog ▾</a>
        <ul class="dropdown-menu">
          <li><a href="english-links.html">Englis</a></li>
          <li><a href="../my-maths/index.html">Mathematics</a></li>
          <li><a href="../myscience/index.html">Science</a></li>
          <li><a href="../mycomputer/index.html">Computer</a></li>
          <li><a href="../myhindi/index.html">Computer</a></li>
        </ul> 
      </li>      
      <li>
        <a href="tel:+919808412203" class="icon-text">
          <svg viewBox="0 0 24 24" class="icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          +91 98084 12203
        </a>
      </li>
      <li>
        <a href="pay-fees.html" class="btn-fee nav-fee-btn icon-text">
          <svg viewBox="0 0 24 24" class="icon"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          Pay Fees
        </a>
      </li>
    </ul>
  </nav>
`;

// Footer HTML
const footerHTML = `
  <footer class="footer" data-reveal>
    <div class="footer-contact">
      <a href="tel:+919808412203" class="icon-text">
        <svg viewBox="0 0 24 24" class="icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        +91 98765 43210
      </a>
      <a href="mailto:support@basicshub.in" class="icon-text">
        <svg viewBox="0 0 24 24" class="icon"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        support@basicshub.in
      </a>
    </div>

    <ul class="footer-links">
      <li><a href="contact.html">Contact Us</a></li>
      <li><a href="terms.html">Terms and Conditions</a></li>
      <li><a href="refund.html">Refund</a></li>
    </ul>
    <p>&copy; 2026 BasicsHub — English, Core Subjects &amp; Child Development Online. All rights reserved.</p>
  </footer>
`;

// Inject Navbar & Footer + Initialize Scroll Animations
document.addEventListener("DOMContentLoaded", function () {
  const navBox = document.getElementById("navbar-placeholder");
  const footerBox = document.getElementById("footer-placeholder");

  if (navBox) navBox.innerHTML = navbarHTML;
  if (footerBox) footerBox.innerHTML = footerHTML;

  // Navbar scroll effect
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    });
  }


  // Whole-page scroll reveal transitions
  const revealElements = document.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.style.transitionDelay = (el.getAttribute("data-delay") || 0) + "ms";
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );


  // Dropdown Click Toggle
  document.querySelectorAll(".drop-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const parent = this.parentElement;

      document.querySelectorAll(".dropdown").forEach(function (item) {
        if (item !== parent) item.classList.remove("open");
      });

      parent.classList.toggle("open");
    });
  });

  // Bahar click karne par dropdown band ho jaye
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".dropdown")) {
      document.querySelectorAll(".dropdown").forEach(function (item) {
        item.classList.remove("open");
      });
    }
  });



  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });
});

