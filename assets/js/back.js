// "Back" returns to the page the visitor came from; without one, its link is followed.
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-back]")) return;
  if (document.referrer.startsWith(location.origin + "/") && history.length > 1) {
    e.preventDefault();
    history.back();
  }
});
