const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-navigation]");

function closeMenu() {
  navigation?.classList.remove("open");
  menuButton?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
});

navigation?.addEventListener("click", closeMenu);
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) closeMenu();
});

// The header and button change only after the page has been scrolled.
const header = document.querySelector("[data-header]");
const topButton = document.createElement("button");
topButton.className = "back-to-top";
topButton.type = "button";
topButton.textContent = "↑";
topButton.setAttribute("aria-label", "Back to top");
document.body.append(topButton);

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 30);
  topButton.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

if (!localStorage.getItem("wanderCookiesAccepted")) {
  const banner = document.createElement("aside");
  banner.className = "cookie-banner";
  banner.innerHTML = `<h2>Cookie notice</h2><p>We use browser storage to remember your choice.</p><button class="button button-primary" type="button">Accept</button>`;
  document.body.append(banner);

  banner.querySelector("button").addEventListener("click", () => {
    localStorage.setItem("wanderCookiesAccepted", "true");
    banner.remove();
  });
}

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
