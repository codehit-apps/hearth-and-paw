/* Hearth & Paw — interactions (concept demo) */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- mobile nav ---- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---- sticky header shadow ---- */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    /* stagger siblings within a group for a livelier load */
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 5) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ---- generate a meandering paw trail ---- */
  var trail = document.querySelector(".paw-trail svg g");
  if (trail) {
    var ns = "http://www.w3.org/2000/svg";
    var paw = function (x, y, s, rot) {
      var g = document.createElementNS(ns, "g");
      g.setAttribute("transform", "translate(" + x + "," + y + ") rotate(" + rot + ") scale(" + s + ")");
      var pads = [[0, 6, 5, 4], [-7, -2, 2.4, 3], [-2.5, -7, 2.3, 3.2], [3, -7, 2.3, 3.2], [7.5, -2, 2.4, 3]];
      pads.forEach(function (p) {
        var e = document.createElementNS(ns, "ellipse");
        e.setAttribute("cx", p[0]); e.setAttribute("cy", p[1]);
        e.setAttribute("rx", p[2]); e.setAttribute("ry", p[3]);
        g.appendChild(e);
      });
      return g;
    };
    for (var i = 0; i < 16; i++) {
      var x = 30 + i * 75;
      var y = 30 + Math.sin(i * 0.9) * 14;
      var rot = -20 + Math.sin(i * 0.9) * 22 + (i % 2 ? 8 : -8);
      trail.appendChild(paw(x, y, 0.85, rot));
    }
  }

  /* ---- demo contact form ---- */
  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var name = form.querySelector("#cf-name");
      var contact = form.querySelector("#cf-contact");
      if (!name.value.trim() || !contact.value.trim()) {
        if (note) { note.style.color = "#B5532B"; note.textContent = "Please add your name and a way to reach you."; }
        (name.value.trim() ? contact : name).focus();
        return;
      }
      if (note) {
        note.style.color = "";
        note.textContent = "Thanks " + name.value.trim().split(" ")[0] + "! This is a demo form — in the real site this would land in your inbox.";
      }
      form.reset();
    });
  }
})();
