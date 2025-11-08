// Smooth navigation highlight + scroll reveal animations

// Highlight active nav link when scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 60;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Scroll reveal animation for each section
const revealElements = document.querySelectorAll(".section-title, .skills, .internship, .certification, .project-card, .edu-details, .activities, .contact-info");

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll() {
  for (let i = 0; i < revealElements.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = revealElements[i].getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      revealElements[i].classList.add("active");
    } else {
      revealElements[i].classList.remove("active");
    }
  }
}

// Add reveal animation styling
const style = document.createElement("style");
style.innerHTML = `
  .skills, .internship, .certification, .project-card, .edu-details, .activities, .contact-info {
    opacity: 0;
    transform: translateY(40px);
    transition: all 0.8s ease;
  }
  .skills.active, .internship.active, .certification.active, .project-card.active, 
  .edu-details.active, .activities.active, .contact-info.active {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);
