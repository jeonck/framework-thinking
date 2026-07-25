// Desktop sidebar hide/show toggle (mobile already has its own hamburger menu).
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("hextra-sidebar-toggle");
  const sidebar = document.querySelector(".hextra-sidebar-container");
  if (!toggle || !sidebar) return;

  if (!sidebar.id) sidebar.id = "hextra-sidebar";
  toggle.setAttribute("aria-controls", sidebar.id);

  function syncState() {
    const hidden = document.documentElement.classList.contains("hextra-sidebar-hidden");
    toggle.setAttribute("aria-expanded", hidden ? "false" : "true");
    toggle.setAttribute("title", hidden ? "Show sidebar" : "Hide sidebar");
  }

  syncState();

  toggle.addEventListener("click", function () {
    const hidden = document.documentElement.classList.toggle("hextra-sidebar-hidden");
    localStorage.setItem("hextra-sidebar-hidden", hidden ? "true" : "false");
    syncState();
  });
});
