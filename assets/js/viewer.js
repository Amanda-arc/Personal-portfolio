// Image viewer: previous / next, captions, arrow keys and swipe. Click the image for full size.
{
  const view = document.querySelector(".viewer");
  const big = view.querySelector("img");
  const items = [...document.querySelectorAll("[data-zoom]")];
  let index = 0;
  const show = (n) => {
    index = (n + items.length) % items.length;
    const item = items[index];
    const caption = item.closest("figure")?.querySelector("figcaption");
    big.src = item.dataset.zoom;
    big.alt = item.querySelector("img").alt;
    view.querySelector("[data-caption]").textContent = caption ? caption.firstChild.textContent.trim() : big.alt;
    view.querySelector("[data-count]").textContent = `${index + 1} / ${items.length}`;
    view.classList.remove("full");
  };
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-zoom]");
    const step = e.target.closest("[data-step]");
    if (open) {
      show(items.indexOf(open));
      view.showModal();
    } else if (step) show(index + Number(step.dataset.step));
    else if (e.target.closest("[data-close]")) view.close();
    else if (e.target === big) view.classList.toggle("full");
  });
  view.addEventListener("keydown", (e) => {
    if (view.classList.contains("full")) return;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  let x = null;
  view.addEventListener("touchstart", (e) => (x = e.touches.length === 1 ? e.touches[0].clientX : null), {
    passive: true,
  });
  view.addEventListener("touchend", (e) => {
    if (x === null || view.classList.contains("full")) return;
    const move = e.changedTouches[0].clientX - x;
    if (Math.abs(move) > 50) show(index + (move < 0 ? 1 : -1));
  });
}
