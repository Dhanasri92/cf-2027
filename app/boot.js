// Loads React 18 (jsDelivr, falling back to unpkg) and then the site, without blocking first paint.
// Scripts are inserted with async=false: they download in parallel and execute in order.
(function () {
  var V = "18.3.1";
  var LIBS = [
    ["react/umd/react.production.min.js", "sha384-DGyLxAyjq0f9SPpVevD6IgztCFlnMF6oW/XQGmfe+IsZ8TqEiDrcHkMLKI6fiB/Z"],
    ["react-dom/umd/react-dom.production.min.js", "sha384-gTGxhz21lVGYNMcdJOyq01Edg0jhn/c22nsx0kyqP0TxaV5WVdsSH1fSDUf5YJj1"],
  ];
  var HOSTS = ["https://cdn.jsdelivr.net/npm/", "https://unpkg.com/"];
  var failed = false;

  function add(src, integrity, onerror) {
    var s = document.createElement("script");
    s.src = src;
    s.async = false;
    if (integrity) {
      s.integrity = integrity;
      s.crossOrigin = "anonymous";
    }
    if (onerror) s.onerror = onerror;
    document.body.appendChild(s);
  }

  function load(host, onerror) {
    LIBS.forEach(function (l) {
      var parts = l[0].split("/");
      add(host + parts[0] + "@" + V + "/" + parts.slice(1).join("/"), l[1], onerror);
    });
    add("/app/app.js");
  }

  load(HOSTS[0], function () {
    if (failed) return;
    failed = true;
    load(HOSTS[1], function () {
      console.error("CyberFest: could not load React from either CDN.");
    });
  });
})();
