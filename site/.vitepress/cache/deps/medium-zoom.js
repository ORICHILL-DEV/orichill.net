// node_modules/medium-zoom/dist/medium-zoom.esm.js
function n() {
  return n = Object.assign ? Object.assign.bind() : function(n2) {
    for (var o2 = 1; o2 < arguments.length; o2++) {
      var t2 = arguments[o2];
      for (var e2 in t2) ({}).hasOwnProperty.call(t2, e2) && (n2[e2] = t2[e2]);
    }
    return n2;
  }, n.apply(null, arguments);
}
var o = function(n2) {
  return "IMG" === n2.tagName;
};
var t = function(n2) {
  return n2 && 1 === n2.nodeType;
};
var e = function(n2) {
  return ".svg" === (n2.currentSrc || n2.src).substr(-4).toLowerCase();
};
var i = function(n2) {
  try {
    return Array.isArray(n2) ? n2.filter(o) : function(n3) {
      return NodeList.prototype.isPrototypeOf(n3);
    }(n2) ? [].slice.call(n2).filter(o) : t(n2) ? [n2].filter(o) : "string" == typeof n2 ? [].slice.call(document.querySelectorAll(n2)).filter(o) : [];
  } catch (n3) {
    throw new TypeError("The provided selector is invalid.\nExpects a CSS selector, a Node element, a NodeList or an array.\nSee: https://github.com/francoischalifour/medium-zoom");
  }
};
var r = function(o2, u) {
  void 0 === u && (u = {});
  var c2 = window.Promise || function(n2) {
    function o3() {
    }
    n2(o3, o3);
  }, m = function(n2, o3) {
    return n2.dispatchEvent(function(n3, o4) {
      if ("function" == typeof window.CustomEvent) return new CustomEvent(n3, { detail: o4 });
      var t2 = document.createEvent("CustomEvent");
      return t2.initCustomEvent(n3, false, false, o4), t2;
    }("medium-zoom:" + o3, { zoom: C }));
  }, a = function(n2) {
    var o3 = n2.target;
    o3 !== k ? -1 !== M.indexOf(o3) && b({ target: o3 }) : y();
  }, d = function() {
    if (j.o) {
      var n2 = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (j.t || window.visualViewport && window.visualViewport.scale > j.i) return O = n2, clearTimeout(j.u), void (j.u = null);
      E || Math.abs(O - n2) > T.scrollOffset && !j.u && (j.u = setTimeout(y, 150));
    }
  }, f = function(n2) {
    n2.touches.length >= 2 && (j.t = true), j.t && d(), 0 === n2.touches.length && (j.t = false);
  }, s = function(n2) {
    var o3 = n2.key || n2.keyCode;
    "Escape" !== o3 && "Esc" !== o3 && 27 !== o3 || y();
  }, l = false, v = function() {
    var n2 = M.length > 0;
    l !== n2 && (document[n2 ? "addEventListener" : "removeEventListener"]("click", a), l = n2);
  }, p = function() {
    for (var n2 = arguments.length, o3 = new Array(n2), t2 = 0; t2 < n2; t2++) o3[t2] = arguments[t2];
    var e2 = o3.reduce(function(n3, o4) {
      return [].concat(n3, i(o4));
    }, []);
    return e2.filter(function(n3) {
      return -1 === M.indexOf(n3);
    }).forEach(function(n3) {
      M.push(n3), n3.classList.add("medium-zoom-image");
    }), x.forEach(function(n3) {
      var o4 = n3.type, t3 = n3.listener, i2 = n3.options;
      e2.forEach(function(n4) {
        n4.addEventListener(o4, t3, i2);
      });
    }), v(), C;
  }, w = false, h = function(n2) {
    if (w !== n2) {
      var o3 = n2 ? "addEventListener" : "removeEventListener";
      document[o3]("keyup", s), document[o3]("scroll", d);
      var t2 = { passive: true };
      ["touchstart", "touchend", "touchcancel"].forEach(function(n3) {
        return document[o3](n3, f, t2);
      }), window[o3]("resize", y), w = n2;
    }
  }, g = function(n2, o3) {
    var t2, e2, i2 = false, r2 = window.matchMedia("(prefers-reduced-motion)"), u2 = function(n3) {
      return Math.max.apply(Math, n3.split(",").map(parseFloat));
    }, c3 = function(n3) {
      i2 || n3 && "transform" !== n3.propertyName || (a2(), o3());
    }, m2 = function() {
      r2.matches && c3();
    }, a2 = function() {
      i2 = true, clearTimeout(t2), window.cancelAnimationFrame(e2), n2.removeEventListener("transitionend", c3), r2.removeListener(m2);
    };
    n2.addEventListener("transitionend", c3), r2.addListener(m2);
    var d2 = window.getComputedStyle(n2), f2 = 1e3 * (u2(d2.transitionDuration) + u2(d2.transitionDelay));
    return t2 = setTimeout(c3, Math.max(0, f2) + 50), f2 <= 0 && (e2 = window.requestAnimationFrame(function() {
      return c3();
    })), a2;
  }, z = function(o3) {
    var i2 = (void 0 === o3 ? {} : o3).target, r2 = {};
    return new c2(function(o4) {
      if (j.o || i2 && -1 === M.indexOf(i2)) o4(C);
      else {
        j = r2;
        var u2, c3 = function() {
        }, a2 = function() {
        }, d2 = function(n2) {
          r2.m && (c3(), a2(), window.cancelAnimationFrame(u2), r2.m = null, E = false, o4(C), n2 && (document.body.classList.add("medium-zoom--opened"), m(r2.o, "opened")));
        };
        if (r2.m = d2, r2.o = i2 || M[0], r2.o) {
          if (r2.i = window.visualViewport ? window.visualViewport.scale : 1, h(true), E = true, m(r2.o, "open"), !r2.l) {
            if (O = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0, r2.v = function(n2) {
              var o5 = n2.getBoundingClientRect(), t2 = o5.top, e2 = o5.left, i3 = o5.width, r3 = o5.height, u3 = n2.cloneNode(), c4 = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0, m2 = window.pageXOffset || document.documentElement.scrollLeft || document.body.scrollLeft || 0;
              return u3.removeAttribute("id"), u3.style.position = "absolute", u3.style.top = t2 + c4 + "px", u3.style.left = e2 + m2 + "px", u3.style.width = i3 + "px", u3.style.height = r3 + "px", u3.style.transform = "", u3;
            }(r2.o), document.body.appendChild(k), T.template) {
              var f2 = t(T.template) ? T.template : document.querySelector(T.template);
              r2.p = document.createElement("div"), r2.p.appendChild(f2.content.cloneNode(true)), document.body.appendChild(r2.p);
            }
            r2.o.parentElement && "PICTURE" === r2.o.parentElement.tagName && r2.o.currentSrc && (r2.v.src = r2.o.currentSrc), document.body.appendChild(r2.v), u2 = window.requestAnimationFrame(function() {
              document.body.classList.add("medium-zoom--opened");
            }), r2.o.classList.add("medium-zoom-image--hidden"), r2.v.classList.add("medium-zoom-image--opened"), r2.v.addEventListener("click", y);
            var s2 = function() {
              !function() {
                var o5, i3, u3 = { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight, left: 0, top: 0, right: 0, bottom: 0 };
                if (T.container) if (T.container instanceof Object) o5 = (u3 = n({}, u3, T.container)).width - u3.left - u3.right - 2 * T.margin, i3 = u3.height - u3.top - u3.bottom - 2 * T.margin;
                else {
                  var c4 = (t(T.container) ? T.container : document.querySelector(T.container)).getBoundingClientRect();
                  u3 = n({}, u3, { width: c4.width, height: c4.height, left: c4.left, top: c4.top });
                }
                o5 = o5 || u3.width - 2 * T.margin, i3 = i3 || u3.height - 2 * T.margin;
                var m2 = r2.h || r2.o, a3 = e(m2) ? o5 : m2.naturalWidth || o5, d3 = e(m2) ? i3 : m2.naturalHeight || i3, f3 = m2.getBoundingClientRect(), s3 = f3.top, l3 = f3.left, v3 = f3.width, p3 = f3.height;
                if (v3 && p3) {
                  var w2 = Math.min(Math.max(v3, a3), o5) / v3, h2 = Math.min(Math.max(p3, d3), i3) / p3, g2 = Math.min(w2, h2), z2 = "scale(" + g2 + ") translate3d(" + ((o5 - v3) / 2 - l3 + T.margin + u3.left) / g2 + "px, " + ((i3 - p3) / 2 - s3 + T.margin + u3.top) / g2 + "px, 0)";
                  r2.v.style.transform = z2, r2.h && (r2.h.style.transform = z2);
                }
              }(), c3 = g(r2.v, function() {
                return d2(true);
              });
            }, l2 = r2.o.getAttribute("data-zoom-src");
            if (l2 || r2.o.hasAttribute("srcset")) {
              var v2 = document.createElement("img");
              [].slice.call(r2.v.attributes).forEach(function(n2) {
                var o5 = n2.name, t2 = n2.value;
                /^(src|srcset|sizes|loading)$/.test(o5) || v2.setAttribute(o5, t2);
              }), r2.h = v2;
              var p2 = function() {
                a2(), r2.l || (v2.naturalWidth ? (v2.classList.add("medium-zoom-image--opened"), v2.addEventListener("click", y), document.body.appendChild(v2)) : (console.warn("Unable to reach the zoom image target " + (v2.currentSrc || v2.src)), r2.h = null), s2());
              };
              a2 = function() {
                v2.removeEventListener("load", p2), v2.removeEventListener("error", p2);
              }, v2.addEventListener("load", p2), v2.addEventListener("error", p2), l2 || (v2.srcset = r2.v.srcset), v2.src = l2 || r2.v.src;
            } else s2();
          }
        } else o4(C);
      }
    });
  }, y = function() {
    return new c2(function(n2) {
      var o3 = j;
      if (o3.o && !o3.l) {
        o3.l = true, o3.m && o3.m(), clearTimeout(o3.u), E = true;
        var t2 = function() {
          o3.o.classList.remove("medium-zoom-image--hidden"), [o3.v, o3.h, o3.p, k].forEach(function(n3) {
            n3 && (n3.removeEventListener("click", y), n3.parentNode && n3.parentNode.removeChild(n3));
          }), j = {}, E = false, h(false), n2(C), m(o3.o, "closed");
        };
        o3.v && g(o3.v, t2), document.body.classList.remove("medium-zoom--opened"), o3.v && (o3.v.style.transform = ""), o3.h && (o3.h.style.transform = ""), o3.p && (o3.p.style.transition = parseFloat(window.getComputedStyle(o3.v).transitionDuration) ? "opacity 150ms" : "none", o3.p.style.opacity = 0), m(o3.o, "close"), o3.v || t2();
      } else n2(C);
    });
  }, b = function(n2) {
    var o3 = (void 0 === n2 ? {} : n2).target;
    return j.o ? y() : z({ target: o3 });
  }, M = [], x = [], E = false, O = 0, T = u, j = {};
  "[object Object]" === Object.prototype.toString.call(o2) ? T = o2 : (o2 || "string" == typeof o2) && p(o2);
  var k = function(n2) {
    var o3 = document.createElement("div");
    return o3.classList.add("medium-zoom-overlay"), o3.style.background = n2, o3;
  }((T = n({ margin: 0, background: "#fff", scrollOffset: 40, container: null, template: null }, T)).background), C = { open: z, close: y, toggle: b, update: function(o3) {
    void 0 === o3 && (o3 = {});
    var e2 = o3;
    return o3.background && (k.style.background = o3.background), o3.container && o3.container instanceof Object && (e2.container = n({}, T.container, o3.container)), o3.template && (e2.template = t(o3.template) ? o3.template : document.querySelector(o3.template)), T = n({}, T, e2), M.forEach(function(n2) {
      m(n2, "update");
    }), C;
  }, clone: function(o3) {
    return r(n({}, T, o3));
  }, attach: p, detach: function() {
    j.v && y();
    for (var n2 = arguments.length, o3 = new Array(n2), t2 = 0; t2 < n2; t2++) o3[t2] = arguments[t2];
    var e2 = o3.length > 0 ? o3.reduce(function(n3, o4) {
      return [].concat(n3, i(o4));
    }, []) : M;
    return e2.forEach(function(n3) {
      n3.classList.remove("medium-zoom-image"), m(n3, "detach");
    }), M = M.filter(function(n3) {
      return -1 === e2.indexOf(n3);
    }), v(), C;
  }, on: function(n2, o3, t2) {
    void 0 === t2 && (t2 = {});
    var e2 = "medium-zoom:" + n2;
    return M.forEach(function(n3) {
      n3.addEventListener(e2, o3, t2);
    }), x.push({ type: e2, listener: o3, options: t2 }), C;
  }, off: function(n2, o3, t2) {
    void 0 === t2 && (t2 = {});
    var e2 = "medium-zoom:" + n2;
    return M.forEach(function(n3) {
      n3.removeEventListener(e2, o3, t2);
    }), x = x.filter(function(n3) {
      return !(n3.type === e2 && n3.listener.toString() === o3.toString());
    }), C;
  }, getOptions: function() {
    return T;
  }, getImages: function() {
    return M;
  }, getZoomedImage: function() {
    return j.o || null;
  } };
  return C;
};
if ("undefined" != typeof document) {
  u = document.createElement("style");
  u.textContent = ".medium-zoom-overlay{opacity:0;will-change:opacity;transition:opacity .3s;position:fixed;top:0;bottom:0;left:0;right:0}.medium-zoom--opened .medium-zoom-overlay{cursor:pointer;cursor:zoom-out;opacity:1}.medium-zoom-image{cursor:pointer;cursor:zoom-in;transition:transform .3s cubic-bezier(.2,0,.2,1)!important}.medium-zoom-image--hidden{visibility:hidden}.medium-zoom-image--opened{cursor:pointer;cursor:zoom-out;will-change:transform;position:relative}@media (prefers-reduced-motion:reduce){.medium-zoom-image,.medium-zoom-overlay{transition:none!important}}", document.head.appendChild(u);
}
var u;
var c = r;
export {
  c as default
};
/*! Bundled license information:

medium-zoom/dist/medium-zoom.esm.js:
  (*! medium-zoom 1.1.2 | MIT License | https://github.com/francoischalifour/medium-zoom *)
*/
//# sourceMappingURL=medium-zoom.js.map
