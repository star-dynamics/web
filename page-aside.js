(function () {
  var article = document.querySelector("article.compare-wrap.has-aside");
  if (!article) return;
  var aside = article.querySelector(".page-aside");
  var list = article.querySelector(".page-toc-list");
  if (!aside || !list) return;

  var headings = Array.prototype.filter.call(article.children, function (el) {
    return el.tagName === "H2";
  });

  function slug(text) {
    var base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return base || "section";
  }

  headings.forEach(function (heading) {
    if (!heading.id) {
      var id = slug(heading.textContent);
      var n = 2;
      while (document.getElementById(id)) id = slug(heading.textContent) + "-" + n++;
      heading.id = id;
    }
    var link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent.replace(/\s+/g, " ").trim();
    var item = document.createElement("li");
    item.appendChild(link);
    list.appendChild(item);
  });

  if (!headings.length) {
    var nav = aside.querySelector(".page-toc");
    if (nav) nav.hidden = true;
  }

  var wide = article.querySelector(".compare-table-wrap, .programme-grid, .compare-hub-grid, .also-range");
  var span = 0;
  var el = aside.nextElementSibling;
  while (el && el !== wide) {
    span += 1;
    el = el.nextElementSibling;
  }
  if (span < 1) span = 1;
  aside.style.gridRow = "1 / span " + span;

  if (!headings.length) return;
  var links = list.querySelectorAll("a");

  function mark() {
    var line = Math.min(160, window.innerHeight * 0.28);
    var current = headings[0];
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top <= line) current = heading;
    });
    links.forEach(function (link) {
      link.classList.toggle("is-current", link.getAttribute("href") === "#" + current.id);
    });
  }

  window.addEventListener("scroll", mark, { passive: true });
  window.addEventListener("resize", mark);
  mark();
})();
