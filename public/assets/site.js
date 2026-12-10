// Previous/next buttons for the collections band.
// Without JavaScript the band still scrolls sideways with a visible scrollbar.
(function () {
  var track = document.querySelector(".track");
  var prev = document.querySelector(".slider-button.prev");
  var next = document.querySelector(".slider-button.next");
  if (!track || !prev || !next) return;

  document.documentElement.classList.add("has-slider");
  prev.hidden = false;
  next.hidden = false;

  function step() {
    var slide = track.querySelector(".collection");
    return slide ? slide.getBoundingClientRect().width : track.clientWidth;
  }

  function update() {
    var max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  }

  var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function move(direction) {
    track.scrollBy({ left: direction * step(), behavior: smooth ? "smooth" : "auto" });
  }

  prev.addEventListener("click", function () { move(-1); });
  next.addEventListener("click", function () { move(1); });
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// "Show all" for the list of projects. Without JavaScript the list is fully visible.
(function () {
  var wrap = document.getElementById("index");
  var button = document.getElementById("index-toggle");
  if (!wrap || !button) return;

  var label = button.textContent;
  wrap.classList.add("collapsed");
  button.hidden = false;

  button.addEventListener("click", function () {
    var open = wrap.classList.toggle("collapsed") === false;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? (button.getAttribute("data-less") || "Show fewer") : label;
  });
})();
