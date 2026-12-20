/* ==========================================================================
   GILL AUTO GLASS, logo-fallback.js
   Reveals the owner logo image only once it has actually loaded; if the file
   is missing or fails to load, the text wordmark fallback stays visible.
   External file (not inline) so every page's CSP needs no script-src
   'unsafe-inline'. Safe to include on any page; a no-op where no .brand exists.
   ========================================================================== */
(function () {
  "use strict";
  function ready(img) {
    var brand = img.closest ? img.closest(".brand") : null;
    if (brand) brand.classList.add("logo-ready");
  }
  var logos = document.querySelectorAll(".site-logo");
  for (var i = 0; i < logos.length; i++) {
    var img = logos[i];
    if (img.complete && img.naturalWidth > 0) {
      ready(img);
    } else {
      img.addEventListener("load", (function (el) {
        return function () { ready(el); };
      })(img));
      // On error we do nothing: the text wordmark fallback simply remains.
    }
  }
})();
