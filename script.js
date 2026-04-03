// 1. Navbar scroll effect
window.addEventListener("scroll", function() {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.backgroundColor = "#1a0a2e";
  } else {
    nav.style.backgroundColor = "#0d0d0d";
  }
});

// 2. Fade in sections on scroll
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
});

sections.forEach(function(section) {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// Typing effect
const text = "CSE Student Problem Solver · Aspiring Software Developer · Passionate about problem-solving · Building one project at a time.";
const tagline = document.getElementById("tagline");
let i = 0;

function type(){
  if(i < text.length){
    tagline.textContent += text[i];
    i++;
    setTimeout(type, 40);
  }
}
type();