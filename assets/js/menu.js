// Small-screen menu. The class lets the menu stay visible without JavaScript.
document.documentElement.classList.add("js");
document.addEventListener("click", (e) => {
  const button = document.querySelector(".toggle");
  const nav = document.getElementById("nav");
  const open = e.target.closest(".toggle")
    ? !nav.classList.contains("open")
    : nav.contains(e.target) && !e.target.closest("a");
  nav.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.querySelector("#nav.open")) document.querySelector(".toggle").click();
});
