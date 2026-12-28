/* JinuLab — tiny category filter for the home post list.
   Links look like #cat-all, #cat-line, #cat-channel, #cat-ops.
   Without JavaScript every post stays visible. */
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".post-card"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var status = document.getElementById("filter-status");
  if (!cards.length) return;

  function apply() {
    var raw = (location.hash || "").replace(/^#cat-/, "");
    var known = links.some(function (a) { return a.dataset.cat === raw; });
    var cat = known ? raw : "all";
    var shown = 0;
    cards.forEach(function (card) {
      var show = cat === "all" || card.dataset.cat === cat;
      card.hidden = !show;
      if (show) shown += 1;
    });
    links.forEach(function (a) {
      var on = a.dataset.cat === cat;
      a.classList.toggle("is-active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
    if (status) {
      status.textContent = (cat === "all" ? "전체 " : "") + shown + "편";
    }
  }

  window.addEventListener("hashchange", apply);
  apply();
})();
