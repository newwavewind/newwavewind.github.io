(function () {
  "use strict";

  var SECTION_IDS = [
    "about",
    "strengths",
    "focus",
    "craft",
    "together",
    "faq",
    "closing",
  ];

  function initNavToggle() {
    var btn = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initFab() {
    var fab = document.getElementById("fab-top");
    if (!fab) return;
    var onScroll = function () {
      if (window.scrollY > 380) fab.classList.remove("is-hidden");
      else fab.classList.add("is-hidden");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    fab.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initScrollSpy() {
    if (!("IntersectionObserver" in window)) return;

    var sections = SECTION_IDS.map(function (id) {
      return document.getElementById(id);
    }).filter(Boolean);

    var navLinks = document.querySelectorAll(".toc a, #nav-toc a");

    var setActive = function (id) {
      navLinks.forEach(function (link) {
        var href = link.getAttribute("href") || "";
        if (href === "#" + id) link.classList.add("is-active");
        else link.classList.remove("is-active");
      });
    };

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach(function (sec) {
      obs.observe(sec);
    });
  }

  initNavToggle();
  initFab();
  initScrollSpy();
})();
