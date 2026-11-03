const t = React.createElement,
  e = {
    onclick: "onClick",
    onmouseenter: "onMouseEnter",
    onmouseleave: "onMouseLeave",
    onmousemove: "onMouseMove",
    onscroll: "onScroll",
    onfocus: "onFocus",
    onblur: "onBlur",
    onkeydown: "onKeyDown",
    ontouchstart: "onTouchStart",
    ontouchmove: "onTouchMove",
    ontouchend: "onTouchEnd",
    onwheel: "onWheel",
  },
  a = {
    class: "className",
    for: "htmlFor",
    tabindex: "tabIndex",
    fetchpriority: "fetchPriority",
    "stroke-width": "strokeWidth",
    "stroke-dasharray": "strokeDasharray",
    viewbox: "viewBox",
    crossorigin: "crossOrigin",
    draggable: "draggable",
    role: "role",
  },
  i = { img: 1, br: 1, input: 1, hr: 1, meta: 1, link: 1, path: 1, circle: 1 },
  s = {};
function o(t, e) {
  if ("true" === (t = t.trim())) return !0;
  if ("false" === t) return !1;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  let a = e;
  for (const e of t.split(".")) {
    if (null == a) return;
    a = a[e];
  }
  return a;
}
function n(t, e) {
  const a = /^\{\{([^}]+)\}\}$/.exec(t.trim());
  return a
    ? o(a[1], e)
    : t.replace(/\{\{([^}]+)\}\}/g, (t, a) => {
        const i = o(a, e);
        return null == i ? "" : String(i);
      });
}
function r(t) {
  const e = {};
  return (
    t.split(";").forEach((t) => {
      const a = t.indexOf(":");
      if (a < 0) return;
      let i = t.slice(0, a).trim();
      const s = t.slice(a + 1).trim();
      i &&
        (i.startsWith("--") ||
          (i = i
            .replace(/^-webkit-/, "Webkit-")
            .replace(/-([a-z])/g, (t, e) => e.toUpperCase())
            .replace(/^Webkit/, "Webkit")),
        (e[i] = s));
    }),
    e
  );
}
const l = {};
function p(e) {
  if (l[e]) return l[e];
  const a = window.__CLS[e];
  return (
    (a.prototype.render = function () {
      const a = this.renderVals(),
        i = c(
          (function (t) {
            if (s[t]) return s[t];
            const e = new DOMParser().parseFromString(
              "<body>" + window.__COMPS[t].tpl + "</body>",
              "text/html",
            );
            return (s[t] = e.body);
          })(e),
          a,
        );
      return 1 === i.length ? i[0] : t(React.Fragment, null, ...i);
    }),
    (l[e] = a)
  );
}
function c(s, o) {
  const l = [];
  return (
    s.childNodes.forEach((s) => {
      const d = (function (s, o) {
        if (3 === s.nodeType) {
          const t = s.nodeValue;
          return t.trim() ? (t.indexOf("{{") >= 0 ? n(t, o) : t) : null;
        }
        if (1 !== s.nodeType) return null;
        const l = s.tagName.toLowerCase();
        if ("sc-for" === l) {
          const t = n(s.getAttribute("list"), o) || [],
            e = s.getAttribute("as"),
            a = [];
          return (
            t.forEach((t, i) => {
              const n = Object.assign({}, o, { [e]: t, $index: i });
              c(s, n).forEach((t, e) =>
                a.push(t && t.$$typeof ? React.cloneElement(t, { key: i + "-" + e }) : t),
              );
            }),
            a
          );
        }
        if ("sc-if" === l) return n(s.getAttribute("value"), o) ? c(s, o) : null;
        if ("dc-import" === l) {
          const e = {};
          for (const t of s.attributes)
            "name" === t.name ||
              t.name.startsWith("hint-") ||
              (e[t.name.replace(/-([a-z])/g, (t, e) => e.toUpperCase())] = n(t.value, o));
          return t(p(s.getAttribute("name")), e);
        }
        const d = {};
        for (const t of s.attributes) {
          let i = t.name;
          const s = n(t.value, o);
          i.startsWith("on") && e[i]
            ? "function" == typeof s && (d[e[i]] = s)
            : "style" !== i
              ? "ref" !== i
                ? ((i = a[i] || i), (d[i] = s))
                : s && (d.ref = s)
              : (d.style = r(String(s)));
        }
        const h = i[l] ? [] : c(s, o);
        return t(l, d, ...h);
      })(s, o);
      null != d && (Array.isArray(d) ? d.forEach((t) => l.push(t)) : l.push(d));
    }),
    l.map((t, e) =>
      t && "object" == typeof t && t.$$typeof && null == t.key
        ? React.cloneElement(t, { key: "k" + e })
        : t,
    )
  );
}
(window.__mount = function () {
  const e = p("Main");
  ReactDOM.createRoot(document.getElementById("app")).render(t(e, window.__PROPS || {}));
}),
  window.__mount();
