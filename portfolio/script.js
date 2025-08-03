function showAlert(message) {
  alert(message);
}

// Add parallax effect on mouse move
document.addEventListener("mousemove", function (e) {
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  const bgDecoration = document.querySelector(".bg-decoration::before");

  // Apply subtle parallax to text elements
  const headings = document.querySelectorAll(
    ".main-heading, .utility-heading, .gradient-text"
  );
  headings.forEach((heading, index) => {
    const speed = (index + 1) * 0.5;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    heading.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// Reset transform on mouse leave
document.addEventListener("mouseleave", function () {
  const headings = document.querySelectorAll(
    ".main-heading, .utility-heading, .gradient-text"
  );
  headings.forEach((heading) => {
    heading.style.transform = "translate(0, 0)";
  });
});

// Add typing effect to gradient text
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Initialize typing effect after page load
window.addEventListener("load", function () {
  setTimeout(() => {
    const gradientText = document.querySelector(".gradient-text");
    typeWriter(gradientText, "endless possibilities", 80);
  }, 1500);
});

// Navbar Scrolling appearance----effect

window.addEventListener("scroll", function () {
  const scrollPosition = window.scrollY;
  const desktopNav = document.querySelector(".desktop-nav");
  const mobileNav = document.querySelector(".mobile-nav");

  // Add scrolled class when user scrolls more than 50px
  if (scrollPosition > 50) {
    desktopNav.classList.add("scrolled");
    mobileNav.classList.add("scrolled");
  } else {
    desktopNav.classList.remove("scrolled");
    mobileNav.classList.remove("scrolled");
  }
});

// Add some interactive hover effects
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll(".theme-section");

  sections.forEach((section) => {
    section.addEventListener("mousemove", function (e) {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      section.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    section.addEventListener("mouseleave", function () {
      section.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
  });
});


// Contact Form

const inputs = document.querySelectorAll("input, textarea");

inputs.forEach((input) => {
  const container = input.closest(".lightning-container");

  input.addEventListener("focus", () => {
    container.classList.add("active");
  });

  input.addEventListener("blur", () => {
    container.classList.remove("active");
  });
});

// Character counter for textarea
const textarea = document.getElementById("message");
const charCount = document.querySelector(".char-count");

textarea.addEventListener("input", () => {
  const currentLength = textarea.value.length;
  charCount.textContent = `${currentLength}/1800 Characters`;

  if (currentLength > 1800) {
    charCount.style.color = "#ef4444";
  } else {
    charCount.style.color = "#6b7280";
  }
});
