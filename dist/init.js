if (
  location.search.indexOf("skipIntro") !== -1 ||
  location.hash ||
  (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
) {
  document.body.classList.remove("is-loading");
  document.documentElement.classList.add("skip-preloader");
}
