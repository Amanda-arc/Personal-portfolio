// Page change: an arch covers the page being left and lifts from the next one (assets/css/12-motion.css).
// Loaded in the head, so the new page is already covered when it first appears.
{
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  try {
    if (sessionStorage.getItem("arch") && !still.matches) root.classList.add("arriving");
    sessionStorage.removeItem("arch");
  } catch {}
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still.matches) return;
    if ("back" in a.dataset || a.target || a.protocol !== location.protocol || a.host !== location.host) return;
    if (a.pathname === location.pathname) return;
    e.preventDefault();
    try {
      sessionStorage.setItem("arch", "1");
    } catch {}
    root.classList.remove("arriving");
    root.classList.add("leaving");
    setTimeout(() => (location.href = a.href), 500);
  });
  // The browser's back button can show a page again exactly as it was left.
  addEventListener("pageshow", (e) => {
    if (e.persisted) root.classList.remove("leaving", "arriving");
  });
}
