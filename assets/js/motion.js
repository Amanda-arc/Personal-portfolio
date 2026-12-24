// Opening title (its words rise one after another) and one fade per section while scrolling.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const zh = document.documentElement.lang.startsWith("zh");
  for (const h1 of document.querySelectorAll("h1")) {
    const walk = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    let i = 0;
    for (const text of texts) {
      const out = document.createDocumentFragment();
      for (const bit of zh ? text.data.trim().split(/([\u2e80-\uffef])/) : text.data.split(/(\s+)/)) {
        if (!bit.trim()) {
          out.append(bit);
          continue;
        }
        const word = document.createElement("span");
        const inner = document.createElement("span");
        word.className = "w";
        word.style.setProperty("--i", i++);
        inner.textContent = bit;
        word.append(inner);
        out.append(word);
      }
      text.replaceWith(out);
    }
  }
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.remove("wait");
          seen.unobserve(e.target);
        }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const part of document.querySelectorAll(".part, .sections + .cols, .upnext, .every"))
    if (part.getBoundingClientRect().top > innerHeight) {
      part.classList.add("wait");
      seen.observe(part);
    }
}
