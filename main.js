function setYear() {
  const node = document.querySelector("[data-year]");
  if (node) node.textContent = String(new Date().getFullYear());
}

function setupMobileMenu() {
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  if (!menuToggle || !mobileMenu) return;

  const close = () => {
    mobileMenu.setAttribute("data-open", "false");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  const open = () => {
    mobileMenu.setAttribute("data-open", "true");
    menuToggle.setAttribute("aria-expanded", "true");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.getAttribute("data-open") === "true";
    if (isOpen) close();
    else open();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function setupPageRouter() {
  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  const navLinks = Array.from(
    document.querySelectorAll(".nav__link, .mobile-menu__link, .brand")
  );

  const aliases = {
    "a-propos": "accueil",
    contact: "accueil",
    "projet-scolaire": "projet",
    "projet-entreprise": "entreprise",
  };

  const setActive = (activeId) => {
    sections.forEach((sec) => {
      sec.classList.toggle("page-active", sec.id === activeId);
    });

    navLinks.forEach((link) => {
      const linkHash = link.getAttribute("href");
      if (linkHash === `#${activeId}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    document.body.dataset.page = activeId;
    window.scrollTo(0, 0);
  };

  const navigateTo = (targetId) => {
    let activeId = String(targetId || "").replace("#", "");
    if (aliases[activeId]) activeId = aliases[activeId];
    if (!document.getElementById(activeId)) activeId = "accueil";
    setActive(activeId);

    const mobileMenu = document.querySelector("[data-mobile-menu]");
    const menuToggle = document.querySelector("[data-menu-toggle]");
    if (mobileMenu) mobileMenu.setAttribute("data-open", "false");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href^='#']");
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    e.preventDefault();
    history.pushState(null, "", hash);
    navigateTo(hash);
  });

  window.addEventListener("popstate", () => {
    navigateTo(window.location.hash || "#accueil");
  });

  navigateTo(window.location.hash || "#accueil");
}

function main() {
  setYear();
  setupMobileMenu();
  setupPageRouter();
}

main();
