/* FrioCenter · interacciones mínimas (titular letra por letra + menú móvil) */
(function () {
  "use strict";

  /* 1) Titular letra por letra (port de React Bits SplitText, versión sutil) */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var title = document.getElementById("hero-title");
  if (title && !reduce) {
    var text = title.textContent.trim();
    title.setAttribute("aria-label", text);
    title.classList.add("split");
    title.textContent = "";
    var i = 0;
    text.split(/\s+/).forEach(function (word, wi, words) {
      var w = document.createElement("span");
      w.className = "w";
      w.setAttribute("aria-hidden", "true");
      Array.from(word).forEach(function (ch) {
        var c = document.createElement("span");
        c.className = "c";
        c.style.setProperty("--i", i++);
        c.textContent = ch;
        w.appendChild(c);
      });
      title.appendChild(w);
      if (wi < words.length - 1) title.appendChild(document.createTextNode(" "));
    });
  }

  /* 2) Menú móvil */
  var nav = document.getElementById("nav");
  var toggle = nav && nav.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (!nav || !toggle || !links) return;

  function setOpen(open, focusToggle) {
    nav.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) {
      var first = links.querySelector("a");
      if (first) first.focus();
    } else if (focusToggle) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(nav.dataset.open !== "true");
  });
  links.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.dataset.open === "true") setOpen(false, true);
  });
  document.addEventListener("click", function (e) {
    if (nav.dataset.open === "true" && !nav.contains(e.target)) setOpen(false);
  });
  window.matchMedia("(min-width: 835px)").addEventListener("change", function (mq) {
    if (mq.matches) setOpen(false);
  });
})();
