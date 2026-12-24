// Project filter. The URL hash (e.g. #conservation) preselects a category.
function initPage(hash) {
  const box = document.querySelector("[data-filters]");
  if (!box) return;
  const cards = [...document.querySelectorAll("[data-category]")];
  const state = { category: "", nature: "" };
  const draw = () => {
    for (const b of box.querySelectorAll("button"))
      b.setAttribute("aria-pressed", String(state[b.dataset.key] === b.dataset.value));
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
    if (b) {
      state[b.dataset.key] = b.dataset.value;
      draw();
    }
  });
  if (box.querySelector(`[data-key=category][data-value="${CSS.escape(hash)}"]`)) state.category = hash;
  draw();
}
initPage(location.hash.slice(1));
