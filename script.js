// Add your real contact details below before publishing the portfolio.
const portfolioLinks = {
  email: "",
  github: "",
  linkedin: ""
};

document.querySelector("#year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

const emailLink = document.querySelector("[data-email-link]");
if (portfolioLinks.email && !portfolioLinks.email.startsWith("your-")) {
  emailLink.href = `mailto:${portfolioLinks.email}`;
  emailLink.nextElementSibling.hidden = true;
} else {
  emailLink.addEventListener("click", (event) => event.preventDefault());
}

document.querySelectorAll("[data-profile]").forEach((link) => {
  const url = portfolioLinks[link.dataset.profile];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.hidden = true;
  }
});
