
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Simple typing animation
const roles = ["IT STUDENT", "TECH ENTHUSIAST", "FUTURE DEVELOPER", "LIFELONG LEARNER"];
const typingText = document.getElementById("typingText");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  typingText.textContent = currentRole.substring(0, charIndex);

  if (!deleting && charIndex < currentRole.length) {
    charIndex++;
    setTimeout(typeRole, 95);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1200 : 300);
  }
}
typeRole();

// Highlight the navigation item for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a[href^='#']");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));

// Demo contact form: prepares an email using the address you add below.
const YOUR_EMAIL = "........"; // Replace with your real email address.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  if (YOUR_EMAIL === "........") {
    formNote.textContent = "Please add your email address in script.js (YOUR_EMAIL) before using this form.";
    return;
  }

  const mailSubject = encodeURIComponent(`${subject} — Portfolio message from ${name}`);
  const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${YOUR_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
  formNote.textContent = "Your email app should open with your message prepared.";
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder links should not jump to the top of the page.
document.querySelectorAll(".placeholder-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    alert("Replace this # link with your real profile or project URL.");
  });
});
