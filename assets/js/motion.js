// Opening of the page, one quiet fade while scrolling, and the home picture that drifts with the pointer.
const root = document.documentElement;
const lead = document.querySelector(".hero .window img, .bio .arch img");
const pause = new Promise((done) => setTimeout(done, 700));
Promise.race([Promise.all([document.fonts.ready, lead?.decode().catch(() => {})]), pause]).then(() =>
  requestAnimationFrame(() => root.classList.add("ready")),
);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const zh = root.lang.startsWith("zh");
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
  const parts = ".part > h2, .part > h3, .prose, .making, figure, .cards, .table, .share, .legend, .fields li, .teaser > *, .upnext, .every";
  for (const part of document.querySelectorAll(parts))
    if (part.getBoundingClientRect().top > innerHeight) {
      part.classList.add("fade", "wait");
      seen.observe(part);
    }

  const picture = document.querySelector(".home .hero .window img");
  if (picture) {
    let [x, y, toX, toY, running] = [0, 0, 0, 0, false];
    const drift = () => {
      x += (toX - x) * 0.06;
      y += (toY - y) * 0.06;
      picture.style.setProperty("--mx", x.toFixed(4));
      picture.style.setProperty("--my", y.toFixed(4));
      running = Math.abs(toX - x) + Math.abs(toY - y) > 0.002;
      if (running) requestAnimationFrame(drift);
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      toX = (e.clientX / innerWidth) * 2 - 1;
      toY = (e.clientY / innerHeight) * 2 - 1;
      if (!running) {
        running = true;
        requestAnimationFrame(drift);
      }
    });
  }
}
