/* Small progressive enhancements. The page is fully readable without this file. */
(function () {
  "use strict";

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Copy email
  var btn = document.getElementById("copy");
  var note = document.getElementById("copied");
  var mail = document.getElementById("email");
  if (btn && mail) {
    var address = mail.textContent.trim();
    var done = function (msg) {
      if (!note) return;
      note.textContent = msg;
      setTimeout(function () { note.textContent = ""; }, 2200);
    };
    btn.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(
          function () { done("Copied!"); },
          function () { done("Press Ctrl+C"); }
        );
        return;
      }
      // Fallback for older browsers / file:// previews
      var t = document.createElement("textarea");
      t.value = address;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { done(document.execCommand("copy") ? "Copied!" : "Press Ctrl+C"); } catch (e) { done("Press Ctrl+C"); }
      document.body.removeChild(t);
    });
  }

  // Portrait slot: stays hidden until assets/portrait.jpg exists.
  var fig = document.querySelector(".portrait");
  var img = fig && fig.querySelector("img[data-src]");
  if (img) {
    var probe = new Image();
    probe.onload = function () { img.src = img.getAttribute("data-src"); fig.hidden = false; };
    probe.src = img.getAttribute("data-src");
  }

  // Highlight the current section in the nav
  var links = document.querySelectorAll(".links a");
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("on"); });
        var a = map[e.target.id];
        if (a) a.classList.add("on");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
})();
