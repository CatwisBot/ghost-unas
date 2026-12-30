(function () {
  "use strict";
  function E(d) {
    if (!d) return null;
    var n = d.getAttribute("aria-controls");
    return n ? document.getElementById(n) : null;
  }
  function S() {
    var d = document.getElementById("nu-menu-toggle"),
      n = document.getElementById("nu-mobile-nav"),
      h = document.querySelectorAll(".nu-mobile-dropdown-toggle"),
      w = document.querySelectorAll(".nu-nav-dropdown-toggle");
    function c(e) {
      return e
        ? e.querySelector(
            ":scope > .nu-mobile-dropdown-toggle, :scope > .nu-nav-dropdown-toggle",
          )
        : null;
    }
    function s(e) {
      return !!(e && e.id && e.id.indexOf("nu-nav-dropdown-") === 0);
    }
    function i(e, t) {
      if (e) {
        if (s(e)) {
          (e.classList.toggle("opacity-100", t),
            e.classList.toggle("visible", t),
            e.classList.toggle("pointer-events-auto", t),
            e.classList.toggle("translate-y-0", t),
            e.classList.toggle("scale-100", t),
            e.classList.toggle("opacity-0", !t),
            e.classList.toggle("invisible", !t),
            e.classList.toggle("pointer-events-none", !t),
            e.classList.toggle("-translate-y-1", !t),
            e.classList.toggle("scale-95", !t));
          return;
        }
        var a = e.classList.contains("hidden");
        if (t && a) {
          e.classList.remove("hidden");
          var f = e.scrollHeight;
          ((e.style.overflow = "hidden"),
            (e.style.height = "0px"),
            (e.style.opacity = "0"),
            (e.style.transition =
              "height 300ms ease-out, opacity 300ms ease-out"),
            e.offsetWidth,
            (e.style.height = f + "px"),
            (e.style.opacity = "1"),
            setTimeout(function () {
              ((e.style.height = ""),
                (e.style.overflow = ""),
                (e.style.transition = ""));
            }, 300));
        } else if (!t && !a) {
          var l = e.scrollHeight,
            g = !e.offsetParent;
          if (g) {
            e.classList.add("hidden");
            return;
          }
          ((e.style.overflow = "hidden"),
            (e.style.height = l + "px"),
            (e.style.transition =
              "height 300ms ease-out, opacity 300ms ease-out"),
            e.offsetWidth,
            (e.style.height = "0px"),
            (e.style.opacity = "0"),
            setTimeout(function () {
              (e.classList.add("hidden"),
                (e.style.height = ""),
                (e.style.overflow = ""),
                (e.style.transition = ""),
                (e.style.opacity = ""));
            }, 300));
        }
      }
    }
    function r(e, t) {
      if (e) {
        var a = e.querySelector(".nu-nav-caret, .nu-mobile-caret"),
          f = E(e);
        (e.setAttribute("aria-expanded", String(t)),
          a && a.classList.toggle("rotate-180", t),
          f && i(f, t));
        var l = e.closest(".nu-nav-item-dropdown, .nu-mobile-item-dropdown");
        l && l.classList.toggle("is-open", t);
      }
    }
    function u(e, t) {
      t &&
        t.querySelectorAll(e).forEach(function (a) {
          var f = c(a);
          f && r(f, !1);
        });
    }
    function m(e, t) {
      if (!(!t || !t.parentElement)) {
        var a = t.parentElement.querySelectorAll(":scope > " + e);
        a.forEach(function (f) {
          if (f !== t) {
            var l = c(f);
            l && (r(l, !1), u(e, f));
          }
        });
      }
    }
    function o(e) {
      if (!(!d || !n)) {
        (d.setAttribute("aria-expanded", String(e)),
          n.setAttribute("aria-hidden", String(!e)));
        var t = d.querySelectorAll(":scope > span");
        t.length === 3 &&
          (t[0].classList.toggle("translate-y-[7px]", e),
          t[0].classList.toggle("rotate-45", e),
          t[1].classList.toggle("opacity-0", e),
          t[2].classList.toggle("-translate-y-[7px]", e),
          t[2].classList.toggle("-rotate-45", e));
        var a = n.classList.contains("hidden");
        if (e && a) {
          (n.classList.remove("hidden"), (n.scrollTop = 0));
          var f = n.scrollHeight;
          ((n.style.overflowY = "hidden"),
            (n.style.height = "0px"),
            (n.style.opacity = "0"),
            (n.style.transition =
              "height 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1), transform 350ms cubic-bezier(0.4, 0, 0.2, 1)"),
            (n.style.transform = "translateY(-10px)"),
            n.offsetWidth);
          var l = window.innerHeight - 80,
            g = f > l ? l : f;
          ((n.style.height = g + "px"),
            (n.style.opacity = "1"),
            (n.style.transform = "translateY(0)"),
            setTimeout(function () {
              ((n.style.height = ""),
                (n.style.overflowY = "auto"),
                (n.style.transition = ""),
                (n.style.transform = ""));
            }, 350));
        } else if (!e && !a) {
          var v = n.offsetHeight;
          ((n.style.overflowY = "hidden"),
            (n.style.height = v + "px"),
            (n.style.transition =
              "height 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1), transform 350ms cubic-bezier(0.4, 0, 0.2, 1)"),
            n.offsetWidth,
            (n.style.height = "0px"),
            (n.style.opacity = "0"),
            (n.style.transform = "translateY(-10px)"),
            setTimeout(function () {
              (n.classList.add("hidden"),
                (n.style.height = ""),
                (n.style.overflowY = ""),
                (n.style.transition = ""),
                (n.style.transform = ""),
                (n.style.opacity = ""),
                u(".nu-mobile-item-dropdown", n));
            }, 350));
        }
      }
    }
    (d &&
      n &&
      (d.addEventListener("click", function () {
        var e = n.classList.contains("hidden");
        o(e);
      }),
      n.querySelectorAll("a").forEach(function (e) {
        e.addEventListener("click", function () {
          o(!1);
        });
      })),
      h.forEach(function (e) {
        var t = e.closest(".nu-mobile-item-dropdown");
        t &&
          e.addEventListener("click", function () {
            m(".nu-mobile-item-dropdown", t);
            var a = e.getAttribute("aria-expanded") !== "true";
            r(e, a);
          });
      }),
      w.forEach(function (e) {
        var t = e.closest(".nu-nav-item-dropdown");
        if (!t) return;
        var a = null;
        function f() {
          a && (window.clearTimeout(a), (a = null));
        }
        function l() {
          (f(),
            (a = window.setTimeout(function () {
              (r(e, !1), u(".nu-nav-item-dropdown", t));
            }, 50)));
        }
        (e.addEventListener("click", function (g) {
          (g.preventDefault(), f(), m(".nu-nav-item-dropdown", t));
          var v = e.getAttribute("aria-expanded") !== "true";
          r(e, v);
        }),
          t.addEventListener("mouseenter", function () {
            window.matchMedia("(min-width: 901px)").matches &&
              (f(), m(".nu-nav-item-dropdown", t), r(e, !0));
          }),
          t.addEventListener("mouseleave", function () {
            window.matchMedia("(min-width: 901px)").matches && l();
          }));
      }),
      document.addEventListener("click", function (e) {
        document
          .querySelectorAll(".nu-nav-item-dropdown")
          .forEach(function (t) {
            if (!t.contains(e.target)) {
              var a = c(t);
              a && (r(a, !1), u(".nu-nav-item-dropdown", t));
            }
          });
      }),
      document.addEventListener("keydown", function (e) {
        e.key === "Escape" &&
          (document
            .querySelectorAll(".nu-nav-item-dropdown, .nu-mobile-item-dropdown")
            .forEach(function (t) {
              var a = c(t);
              a && r(a, !1);
            }),
          n && !n.classList.contains("hidden") && o(!1));
      }));
  }
  function q() {
    var d = window.location.pathname.replace(/\/$/, "");
    d === "" && (d = "/");
    var n = document.querySelectorAll("header nav a, #nu-mobile-nav a");
    n.forEach(function (h) {
      var w = h.getAttribute("href");
      if (w) {
        var c = w;
        if (w.startsWith("http"))
          try {
            var s = new URL(w);
            if (s.host !== window.location.host) return;
            c = s.pathname;
          } catch {}
        if (((c = c.replace(/\/$/, "")), c === "" && (c = "/"), c === d)) {
          h.closest("nav")
            ? h.classList.add("bg-[#e7f5ec]", "text-[#13653f]")
            : h.closest("#nu-mobile-nav") &&
              (h.classList.add(
                "bg-[#e7f5ec]",
                "text-[#13653f]",
                "px-3",
                "rounded-lg",
              ),
              h.classList.remove("border-b"));
          for (
            var i = h.closest(
              ".nu-nav-item-dropdown, .nu-mobile-item-dropdown",
            );
            i;
          ) {
            var r = i.querySelector(
              ":scope > .nu-nav-dropdown-toggle, :scope > .nu-mobile-dropdown-toggle",
            );
            if (
              (r &&
                (r.classList.contains("nu-nav-dropdown-toggle") &&
                  r.classList.add("bg-[#e7f5ec]", "text-[#13653f]"),
                r.classList.contains("nu-mobile-dropdown-toggle") &&
                  (r.classList.add(
                    "bg-[#e7f5ec]",
                    "text-[#13653f]",
                    "px-3",
                    "rounded-lg",
                  ),
                  r.classList.remove("border-b"))),
              i.classList.contains("nu-mobile-item-dropdown"))
            ) {
              var u = E(r);
              if (u && (u.classList.remove("hidden"), r)) {
                r.setAttribute("aria-expanded", "true");
                var m = r.querySelector(".nu-mobile-caret");
                m && m.classList.add("rotate-180");
              }
            }
            i = i.parentElement.closest(
              ".nu-nav-item-dropdown, .nu-mobile-item-dropdown",
            );
          }
        }
      }
    });
  }
  function A() {
    var d = document.querySelectorAll("[data-banner-carousel]");
    d.forEach(function (s) {
      var i = s.querySelector("[data-banner-track]"),
        r = s.querySelectorAll("[data-banner-slide]"),
        u = s.querySelector("[data-banner-prev]"),
        m = s.querySelector("[data-banner-next]");
      if (!r.length) return;
      var o = 0,
        e = parseInt(s.getAttribute("data-carousel-interval") || "5000", 10),
        t = null,
        a = 0,
        f = 0,
        l = 50;
      function g(p) {
        var x = ((p % r.length) + r.length) % r.length;
        (i && (i.style.transform = "translateX(-" + x * 100 + "%)"), (o = x));
      }
      function v() {
        var p = (o + 1) % r.length;
        g(p);
      }
      function b() {
        var p = (o - 1 + r.length) % r.length;
        g(p);
      }
      function L() {
        (y(), (t = window.setInterval(v, e)));
      }
      function y() {
        t && (window.clearInterval(t), (t = null));
      }
      (u &&
        u.addEventListener("click", function () {
          (b(), L());
        }),
        m &&
          m.addEventListener("click", function () {
            (v(), L());
          }),
        s.addEventListener(
          "touchstart",
          function (p) {
            !p.changedTouches ||
              !p.changedTouches.length ||
              (a = p.changedTouches[0].clientX);
          },
          { passive: !0 },
        ),
        s.addEventListener(
          "touchend",
          function (p) {
            if (!(!p.changedTouches || !p.changedTouches.length)) {
              f = p.changedTouches[0].clientX;
              var x = f - a;
              Math.abs(x) < l || (x < 0 ? v() : b(), L());
            }
          },
          { passive: !0 },
        ),
        g(0),
        L());
    });
    var n = document.querySelectorAll(".news-slider-wrapper");
    n.forEach(function (s) {
      var i = s.querySelector("[data-news-slider]"),
        r = s.querySelector('[data-news-nav="prev"]'),
        u = s.querySelector('[data-news-nav="next"]');
      if (i && r && u) {
        let m = function () {
            var e = i.querySelector("[data-news-card]");
            if (!e) return 320;
            var t = e.getBoundingClientRect().width,
              a = window.getComputedStyle(i),
              f = a.gap && a.gap !== "normal" ? a.gap : a.columnGap,
              l = parseFloat(f || "0");
            return (isNaN(l) && (l = 0), t + l);
          },
          o = function () {
            var e = i.scrollWidth - i.clientWidth;
            ((r.disabled = i.scrollLeft <= 4),
              (u.disabled = i.scrollLeft >= e - 4));
          };
        (r.addEventListener("click", function () {
          i.scrollBy({ left: -m(), behavior: "smooth" });
        }),
          u.addEventListener("click", function () {
            i.scrollBy({ left: m(), behavior: "smooth" });
          }),
          i.addEventListener("scroll", o, { passive: !0 }),
          window.addEventListener("resize", o),
          o(),
          s.addEventListener("refreshNav", o));
      }
    });
    var h = document.querySelectorAll(".nu-news-tab-btn"),
      w = document.querySelectorAll(".nu-news-tab-pane");
    if (h.length && w.length) {
      var c = !1;
      h.forEach(function (s) {
        s.addEventListener("click", function () {
          if (c) return;
          var i = s.getAttribute("data-target"),
            r = null,
            u = null;
          if (
            (w.forEach(function (o) {
              (o.classList.contains("hidden") || (r = o),
                o.id === i && (u = o));
            }),
            r && r.id === i)
          )
            return;
          ((c = !0),
            h.forEach(function (o) {
              o.getAttribute("data-target") === i
                ? (o.classList.add(
                    "active",
                    "border-[#b8d7c4]",
                    "bg-[#e8f5ee]",
                    "text-[#13653f]",
                  ),
                  o.classList.remove("border-transparent", "text-[#4e6357]"))
                : (o.classList.remove(
                    "active",
                    "border-[#b8d7c4]",
                    "bg-[#e8f5ee]",
                    "text-[#13653f]",
                  ),
                  o.classList.add("border-transparent", "text-[#4e6357]"));
            }));
          function m() {
            u &&
              (u.classList.remove("hidden"),
              setTimeout(function () {
                (u.classList.remove("opacity-0", "translate-y-4"),
                  u.classList.add("opacity-100", "translate-y-0"));
                var o = u.querySelector(".news-slider-wrapper");
                (o && o.dispatchEvent(new Event("refreshNav")),
                  setTimeout(function () {
                    c = !1;
                  }, 300));
              }, 30));
          }
          r
            ? (r.classList.remove("opacity-100", "translate-y-0"),
              r.classList.add("opacity-0", "translate-y-4"),
              setTimeout(function () {
                (r.classList.add("hidden"), m());
              }, 300))
            : m();
        });
      });
    }
  }
  function M() {
    var d = document.querySelectorAll("[data-reveal]");
    if (d.length) {
      let w = function (c) {
        (c.classList.remove("opacity-0", "translate-y-6"),
          c.classList.add("opacity-100", "translate-y-0"));
      };
      var n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (n || typeof window.IntersectionObserver > "u")
        d.forEach(function (c) {
          w(c);
        });
      else {
        var h = new window.IntersectionObserver(
          function (c, s) {
            c.forEach(function (i) {
              i.isIntersecting && (w(i.target), s.unobserve(i.target));
            });
          },
          { threshold: 0.04, rootMargin: "0px 0px 12% 0px" },
        );
        d.forEach(function (c) {
          var s = parseInt(c.getAttribute("data-reveal-delay") || "0", 10);
          (!Number.isNaN(s) && s > 0 && (c.style.transitionDelay = s + "ms"),
            h.observe(c));
        });
      }
    }
  }
  function T() {
    var d = document.querySelector("[data-awards-section]"),
      n = d ? d.querySelector("[data-awards-dots]") : null;
    if (d && n) {
      let t = function (l, g) {
          return Math.random() * (g - l) + l;
        },
        a = function () {
          var l = n.getBoundingClientRect();
          ((u = { width: l.width, height: l.height }),
            (n.innerHTML = ""),
            (h = []),
            (r = 0));
          for (var g = 0; g < w; g += 1) {
            var v = document.createElement("span"),
              b = t(2, 5.8),
              L = t(0, Math.max(u.width - b, 1)),
              y = t(0, Math.max(u.height - b, 1)),
              p = t(-0.4, 0.4),
              x = t(-0.34, 0.34);
            ((v.style.position = "absolute"),
              (v.style.borderRadius = "999px"),
              (v.style.background = "rgba(255, 255, 255, 0.85)"),
              (v.style.boxShadow = "0 0 10px rgba(255, 255, 255, 0.45)"),
              (v.style.width = b + "px"),
              (v.style.height = b + "px"),
              (v.style.transform = "translate(" + L + "px," + y + "px)"),
              n.appendChild(v),
              h.push({
                el: v,
                x: L,
                y,
                vx: p,
                vy: x,
                size: b,
                phase: t(0, Math.PI * 2),
                blinkSpeed: t(0.0016, 0.0036),
              }));
          }
        },
        f = function (l) {
          if (m) {
            var g = typeof l == "number" ? l : performance.now();
            r || (r = g);
            var v = g - r;
            ((r = g),
              (!Number.isFinite(v) || v <= 0) && (v = 16.67),
              v > 50 && (v = 50));
            for (var b = (v / 16.67) * s, L = 0; L < h.length; L += 1) {
              var y = h[L];
              ((y.x += y.vx * b),
                (y.y += y.vy * b),
                (y.x <= -(y.size + i) || y.x >= u.width + i) && (y.vx *= -1),
                (y.y <= -(y.size + i) || y.y >= u.height + i) && (y.vy *= -1));
              var p = 0.2 + (Math.sin(g * y.blinkSpeed + y.phase) + 1) * 0.4;
              ((y.el.style.opacity = p.toFixed(3)),
                (y.el.style.transform =
                  "translate(" +
                  y.x.toFixed(2) +
                  "px," +
                  y.y.toFixed(2) +
                  "px)"));
            }
            o = window.requestAnimationFrame(f);
          }
        };
      var h = [],
        w = window.innerWidth <= 768 ? 36 : 56,
        c = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        s = 1.8,
        i = 28,
        r = 0,
        u = { width: 0, height: 0 },
        m = !1,
        o = null;
      if ((a(), !c)) {
        var e = new IntersectionObserver(
          function (l) {
            l.forEach(function (g) {
              ((m = g.isIntersecting),
                m
                  ? ((r = 0),
                    o && window.cancelAnimationFrame(o),
                    (o = window.requestAnimationFrame(f)))
                  : o && (window.cancelAnimationFrame(o), (o = null)));
            });
          },
          { rootMargin: "200px" },
        );
        e.observe(d);
      }
      window.addEventListener("resize", function () {
        ((w = window.innerWidth <= 768 ? 36 : 56), a());
      });
    }
  }
  function I() {
    var d = document.querySelectorAll("[data-dynamic-marquee]");
    d.forEach(function (n) {
      var h = Array.from(n.children);
      if (h.length === 0) return;
      h.forEach(function (s) {
        var i = s.cloneNode(!0);
        (i.id && i.removeAttribute("id"),
          i.setAttribute("aria-hidden", "true"),
          n.appendChild(i));
      });
      var w = parseFloat(n.getAttribute("data-marquee-speed")) || 80;
      function c() {
        var s = n.scrollWidth / 2,
          i = s / w;
        n.style.animationDuration = i + "s";
      }
      (window.requestAnimationFrame(c),
        window.addEventListener("resize", function () {
          window.requestAnimationFrame(c);
        }));
    });
  }
  (function () {
    function d() {
      (S(), q(), A(), M(), T(), I());
    }
    document.readyState === "loading"
      ? document.addEventListener("DOMContentLoaded", d)
      : d();
  })();
})();
