/* Shared Tools row for every Accutemp tool page.
   One list builds the same six pills, in the same order, on all six pages, so the rows cannot drift apart.
   The pill for the current page is marked aria-current="page" and shown highlighted.
   Each page keeps its own static pills in the HTML as a fallback if this file does not load. */
(function () {
  var TOOLS = [
    { id: "home", label: "Tech Reference", path: "" },
    { id: "supplyfinder", label: "Supply Finder", path: "supplyfinder/" },
    { id: "estimator", label: "Pricebook", path: "estimator/" },
    { id: "serial", label: "Serial Decoder", path: "serial/" },
    { id: "faultcodes", label: "Fault Codes", path: "faultcodes/" },
    { id: "startup", label: "Start-up", path: "startup/" }
  ];
  var script = document.currentScript;
  if (!script || !script.src) return;
  var root = new URL("./", script.src);
  var rel = location.pathname.indexOf(root.pathname) === 0 ? location.pathname.slice(root.pathname.length) : "";
  var seg = rel.split("/")[0].replace(/index\.html$/, "");
  var current = TOOLS.some(function (t) { return t.id === seg; }) ? seg : "home";
  var navs = document.querySelectorAll("nav.toollinks");
  for (var n = 0; n < navs.length; n++) {
    var nav = navs[n];
    var keep = [].slice.call(nav.children).filter(function (el) { return el.tagName !== "A"; });
    var html = TOOLS.map(function (t) {
      var href = new URL(t.path || "./", root).pathname;
      var active = t.id === current;
      return '<a href="' + href + '"' + (active ? ' aria-current="page"' : "") + ">" + t.label + "</a>";
    }).join("");
    nav.innerHTML = html;
    keep.forEach(function (el) { nav.appendChild(el); });
    nav.setAttribute("data-tools-shared", "1");
  }
})();
