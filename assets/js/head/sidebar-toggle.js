// Applied before first paint to avoid a flash of the sidebar re-appearing.
if (localStorage.getItem("hextra-sidebar-hidden") === "true") {
  document.documentElement.classList.add("hextra-sidebar-hidden");
}
