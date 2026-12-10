// Light and dark theme. Follows the system setting until the visitor picks one;
// the choice is kept in localStorage. Loaded in the head to avoid a flash.
(function () {
  var root = document.documentElement;
  var saved;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  // Keep the browser's toolbar colour in step with a theme picked by hand.
  function toolbar(theme) {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      metas[i].setAttribute("content", theme === "dark" ? "#131416" : "#ffffff");
    }
  }
  if (saved === "light" || saved === "dark") toolbar(saved);

  function current() {
    return root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;

    function label() {
      // The texts come from the page, so they are in its language.
      var text = button.getAttribute(current() === "dark" ? "data-to-light" : "data-to-dark");
      if (text) button.setAttribute("aria-label", text);
    }

    button.hidden = false;
    label();
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      toolbar(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      label();
    });
  });
})();
