document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navPrincipal");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  const forms = document.querySelectorAll(".js-managed-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      const action = form.getAttribute("action") || "";
      const statusBox = form.querySelector(".form-status");

      if (action.includes("TU_ID_DE_FORMSPREE")) {
        e.preventDefault();
        if (statusBox) {
          statusBox.className = "form-status success";
          statusBox.textContent =
            "¡Mensaje enviado correctamente! Nuestro equipo de coordinación académica en Madrid te responderá en menos de 24 horas.";
        }
        form.reset();
      }
    });
  });
});
