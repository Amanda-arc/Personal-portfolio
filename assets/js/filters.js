// Project filter and picture / list view. The URL hash (e.g. #conservation) preselects a category.
const still = matchMedia("(prefers-reduced-motion: reduce)");
function initPage(hash) {
  const box = document.querySelector("[data-filters]");
  if (!box) return;
  const cards = [...document.querySelectorAll("[data-category]")];
  const grid = document.querySelector(".mosaic");
  const state = { category: "", nature: "", view: "pictures" };
  // Cards move to their new places. They have names only meanwhile, so that page changes ignore them.
  const names = (on) => {
    document.documentElement.classList.toggle("filtering", on);
    cards.forEach((c, i) => (c.style.viewTransitionName = on ? "card-" + i : ""));
  };
  const draw = () => {
    for (const b of box.querySelectorAll("button"))
      b.setAttribute(
        "aria-pressed",
        String(b.dataset.view ? state.view === b.dataset.view : state[b.dataset.key] === b.dataset.value),
      );
    grid.classList.toggle("list", state.view === "list");
    let n = 0;
    for (const c of cards) {
      c.hidden = !(
        (!state.category || c.dataset.category === state.category) &&
        (!state.nature || c.dataset.nature.split(" ").includes(state.nature))
      );
      if (!c.hidden) n++;
    }
    document.querySelector("[data-none]").hidden = n > 0;
  };
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.view) state.view = b.dataset.view;
    else state[b.dataset.key] = b.dataset.value;
    if (!document.startViewTransition || still.matches) return draw();
    names(true);
    const change = document.startViewTransition(draw);
    change.finished.finally(() => names(false));
  });
  if (box.querySelector(`[data-key=category][data-value="${CSS.escape(hash)}"]`)) state.category = hash;
  draw();
}
// List view: the picture of the project under the pointer follows it.
function initPeek() {
  const peek = document.querySelector(".peek");
  if (!peek || still.matches) return;
  const img = peek.querySelector("img");
  let x = 0;
  let y = 0;
  let px = 0;
  let py = 0;
  let running = false;
  const follow = () => {
    px += (x - px) * 0.14;
    py += (y - py) * 0.14;
    peek.style.transform = `translate(${px}px, ${py}px)`;
    running = peek.classList.contains("on") || Math.abs(x - px) > 1;
    if (running) requestAnimationFrame(follow);
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX;
    y = e.clientY;
    const card = e.target.closest?.(".list .card");
    if (card) {
      const src = card.querySelector("img").src;
      if (img.src !== src) img.src = src;
      if (!running) {
        px = x;
        py = y;
        running = true;
        requestAnimationFrame(follow);
      }
    }
    peek.classList.toggle("on", !!card);
  });
}
initPage(location.hash.slice(1));
initPeek();
