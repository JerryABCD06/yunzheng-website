(function () {
  "use strict";

  function initCarousel(frame) {
    var track = frame.querySelector("[data-carousel-track]");
    var slides = Array.prototype.slice.call(frame.querySelectorAll("[data-carousel-slide]"));
    if (!track || slides.length < 2) {
      return;
    }

    var previous = frame.querySelector("[data-carousel-prev]");
    var next = frame.querySelector("[data-carousel-next]");
    var dots = Array.prototype.slice.call(frame.querySelectorAll("[data-carousel-dot]"));
    var number = frame.querySelector("[data-carousel-num]");
    var caption = frame.querySelector("[data-carousel-caption]");
    var live = frame.querySelector("[data-carousel-live]");
    var viewport = frame.querySelector("[data-carousel-viewport]");
    var index = 0;
    var pointerStart = null;

    function currentLang() {
      return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "zh";
    }

    function captionFor(slide) {
      return (
        slide.getAttribute("data-caption-" + currentLang()) ||
        slide.getAttribute("data-caption") ||
        ""
      );
    }

    function render(announce) {
      track.style.transform = "translate3d(" + (-index * 100) + "%, 0, 0)";

      slides.forEach(function (slide, slideIndex) {
        if (slideIndex === index) {
          slide.removeAttribute("aria-hidden");
        } else {
          slide.setAttribute("aria-hidden", "true");
        }
      });

      if (number) {
        number.textContent = String(index + 1).padStart(2, "0");
      }
      if (caption) {
        caption.textContent = captionFor(slides[index]);
      }

      dots.forEach(function (dot, dotIndex) {
        if (dotIndex === index) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });

      if (announce && live) {
        var title = captionFor(slides[index]);
        live.textContent =
          currentLang() === "en"
            ? "Slide " + (index + 1) + " of " + slides.length + ": " + title
            : "第 " + (index + 1) + " 张，共 " + slides.length + " 张：" + title;
      }
    }

    function goTo(target, announce) {
      index = (target + slides.length) % slides.length;
      render(announce !== false);
    }

    if (previous) {
      previous.addEventListener("click", function () {
        goTo(index - 1);
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        goTo(index + 1);
      });
    }

    dots.forEach(function (dot, dotIndex) {
      dot.addEventListener("click", function () {
        goTo(dotIndex);
      });
    });

    frame.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    if (viewport) {
      viewport.addEventListener(
        "pointerdown",
        function (event) {
          if (event.target.closest("button")) {
            return;
          }
          pointerStart = event.clientX;
        },
        { passive: true }
      );

      viewport.addEventListener(
        "pointerup",
        function (event) {
          if (pointerStart === null) {
            return;
          }
          var distance = event.clientX - pointerStart;
          pointerStart = null;
          if (Math.abs(distance) < 42) {
            return;
          }
          goTo(index + (distance < 0 ? 1 : -1));
        },
        { passive: true }
      );

      viewport.addEventListener("pointercancel", function () {
        pointerStart = null;
      });
    }

    if (window.MutationObserver) {
      new MutationObserver(function () {
        render(false);
      }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-lang"]
      });
    }

    document.documentElement.classList.add("carousel-enhanced");
    render(false);
  }

  function init() {
    var frames = document.querySelectorAll("[data-carousel]");
    Array.prototype.forEach.call(frames, initCarousel);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
