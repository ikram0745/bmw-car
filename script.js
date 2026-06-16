// Simple animation for nav links
const links = document.querySelectorAll("nav a");

links.forEach(link => {
  link.addEventListener("mouseover", () => {
    link.style.transform = "scale(1.2)";
  });
  link.addEventListener("mouseout", () => {
    link.style.transform = "scale(1)";
  });
});
