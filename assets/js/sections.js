// Highlights the section being read and keeps its link in view.
{
  const list = document.querySelector(".sections ul");
  const links = [...list.querySelectorAll("a")];
  const parts = links.map((a) => document.querySelector(a.getAttribute("href")));
  let current = -1;
  const update = () => {
    const line = list.getBoundingClientRect().bottom + 80;
    const n = parts.findLastIndex((p) => p.getBoundingClientRect().top <= line);
    if (n === current) return;
    current = n;
    links.forEach((a, i) => (i === n ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    if (n >= 0) list.scrollTo({ left: links[n].offsetLeft - list.clientWidth / 3 });
  };
  addEventListener("scroll", update, { passive: true });
  update();
}
