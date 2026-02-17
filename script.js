// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // 1. Smooth Scrolling for Contact Button
  const contactBtn = document.querySelector(".contact-btn");
  contactBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    contactSection.scrollIntoView({
      behavior: "smooth",
    });
  });

  // 2. Dark Mode Toggle Interaction
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.style.cursor = "pointer";

  themeToggle.addEventListener("click", () => {
    // Just a simple visual confirmation for now
    alert(
      "Dark mode feature is being developed! To enable, we can toggle a class on the body.",
    );
    // Example: document.body.classList.toggle('dark-theme');
  });

  // 3. Simple Scroll Animation for the image border
  window.addEventListener("scroll", () => {
    const border = document.querySelector(".img-border");
    let value = window.scrollY;
    // Move the border slightly as the user scrolls
    border.style.top = 20 + value * 0.05 + "px";
    border.style.left = 20 + value * 0.05 + "px";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("portfolio-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Capture form data
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Visual feedback (Normally you'd send this to an API)
    console.log("Form Submitted:", { name, email, message });

    const btn = document.querySelector(".submit-btn");
    btn.innerText = "Sent Successfully!";
    btn.style.backgroundColor = "#4CAF50";

    // Reset form after 3 seconds
    setTimeout(() => {
      form.reset();
      btn.innerText = "Send Message";
      btn.style.backgroundColor = "#000";
    }, 3000);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // Select all links that start with #
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      // If the href is just "#", scroll to top
      const targetElement =
        targetId === "#" ? document.body : document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Keeping your form submission logic from before
  const form = document.getElementById("portfolio-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = document.querySelector(".submit-btn");
      btn.innerText = "Sent Successfully!";
      btn.style.backgroundColor = "#4CAF50";

      setTimeout(() => {
        form.reset();
        btn.innerText = "Send Message";
        btn.style.backgroundColor = "#000";
      }, 3000);
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuIcon = document.getElementById("mobile-menu");
  const navMenu = document.getElementById("nav-menu");

  menuIcon.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close menu when a link is clicked (improved user experience)
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });

  // Smooth Scroll Logic (from previous step)
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement =
        targetId === "#" ? document.body : document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
