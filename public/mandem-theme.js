(function () {
  const key = "mandem-store-theme";

  const css = `
    body.mandem-dark {
      background: #111318 !important;
      color: #f4f4f5 !important;
      color-scheme: dark;
    }

    body.mandem-dark header,
    body.mandem-dark footer,
    body.mandem-dark .product-card,
    body.mandem-dark .product-modal,
    body.mandem-dark .modal-content,
    body.mandem-dark .admin-card,
    body.mandem-dark .admin-header,
    body.mandem-dark .sidebar,
    body.mandem-dark .stat-card,
    body.mandem-dark .form-card {
      background-color: #1c2028 !important;
      color: #f4f4f5 !important;
      border-color: #343a46 !important;
    }

    body.mandem-dark h1,
    body.mandem-dark h2,
    body.mandem-dark h3,
    body.mandem-dark p,
    body.mandem-dark label,
    body.mandem-dark span,
    body.mandem-dark strong {
      color: inherit;
    }

    body.mandem-dark input,
    body.mandem-dark textarea,
    body.mandem-dark select {
      background: #252a34 !important;
      color: #fff !important;
      border-color: #454c59 !important;
    }

    #mandem-theme-toggle {
      position: fixed;
      right: 18px;
      bottom: 20px;
      z-index: 999999;
      border: 1px solid #888;
      border-radius: 30px;
      padding: 11px 16px;
      background: #fff;
      color: #171717;
      font: 600 13px Arial, sans-serif;
      cursor: pointer;
      box-shadow: 0 3px 14px #0003;
    }

    body.mandem-dark #mandem-theme-toggle {
      background: #292e38;
      color: #fff;
      border-color: #555e6d;
    }
  `;

  function setup() {
    if (!document.body) return;

    if (!document.getElementById("mandem-theme-styles")) {
      const style = document.createElement("style");
      style.id = "mandem-theme-styles";
      style.textContent = css;
      document.head.appendChild(style);
    }

    if (!document.getElementById("mandem-theme-toggle")) {
      const button = document.createElement("button");
      button.id = "mandem-theme-toggle";
      button.type = "button";
      button.addEventListener("click", function () {
        const dark = !document.body.classList.contains("mandem-dark");
        localStorage.setItem(key, dark ? "dark" : "light");
        apply();
      });
      document.body.appendChild(button);
    }

    apply();
  }

  function apply() {
    const dark = localStorage.getItem(key) === "dark";
    document.body.classList.toggle("mandem-dark", dark);

    const button = document.getElementById("mandem-theme-toggle");
    if (button) {
      button.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
