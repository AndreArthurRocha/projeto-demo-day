const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  function setMenu(open) {
    mainNav.classList.toggle("is-open", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");

    menuToggle.innerHTML = open
      ? '<i data-lucide="x" aria-hidden="true"></i>'
      : '<i data-lucide="menu" aria-hidden="true"></i>';

    lucide.createIcons();
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.contains("is-open");

    setMenu(!isOpen);
  });

  // Fecha o menu ao pressionar Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Fecha o menu ao clicar em um link
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mainNav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  });

  // Reseta o menu ao voltar para o desktop
  const desktop = window.matchMedia("(min-width: 1024px)");

  desktop.addEventListener("change", (event) => {
    if (event.matches) {
      setMenu(false);
    }
  });
}
