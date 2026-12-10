/* Mobile menu for blog pages. The site is dark only. */
(function () {
  var navQuery = window.matchMedia("(max-width: 800px)");

  function setupNav() {
    var nav = document.getElementById("site-nav");
    var toggle = document.getElementById("nav-toggle");
    if (!nav || !toggle) return;

    function label(text) {
      var node = toggle.querySelector(".sr-only");
      if (node) node.textContent = text;
    }

    function closeMenu(focusToggle) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      label("Menu");
      if (navQuery.matches) nav.setAttribute("inert", "");
      else nav.removeAttribute("inert");
      if (focusToggle) toggle.focus();
    }

    function openMenu(moveFocus) {
      nav.classList.add("is-open");
      nav.removeAttribute("inert");
      toggle.setAttribute("aria-expanded", "true");
      label("Close menu");
      var first = nav.querySelector("a");
      if (moveFocus && first) first.focus();
    }

    function sync() {
      if (!navQuery.matches) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        nav.removeAttribute("inert");
        label("Menu");
      } else if (toggle.getAttribute("aria-expanded") !== "true") {
        nav.setAttribute("inert", "");
      }
    }

    toggle.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu(false);
      else openMenu(event.detail === 0);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });

    if (navQuery.addEventListener) navQuery.addEventListener("change", sync);
    sync();
  }

  setupNav();
})();
