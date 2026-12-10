(function () {
  var article = document.querySelector("article.compare-wrap.has-aside");
  if (!article) return;
  var aside = article.querySelector(".page-aside");
  var list = aside && aside.querySelector(".page-toc-list");
  if (!aside || !list) return;
  if (article.querySelector(".page-with-aside")) return;

  var stop = ".compare-table-wrap, .programme-grid, .compare-hub-grid, .also-range, .cta-row";
  var headings = Array.prototype.filter.call(article.querySelectorAll("h2"), function (heading) {
    return !heading.closest(".also-range") && !heading.closest(".compare-hub-card") && !heading.closest(".page-aside");
  });

  function slug(text) {
    var base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return base || "section";
  }

  var seen = {};
  Array.prototype.forEach.call(list.querySelectorAll("a[href^='#']"), function (link) {
    seen[link.getAttribute("href")] = true;
  });

  headings.forEach(function (heading) {
    if (!heading.id) {
      var id = slug(heading.textContent);
      var n = 2;
      while (document.getElementById(id)) id = slug(heading.textContent) + "-" + n++;
      heading.id = id;
    }
    var href = "#" + heading.id;
    if (seen[href]) return;
    seen[href] = true;
    var link = document.createElement("a");
    link.href = href;
    link.textContent = heading.textContent.replace(/\s+/g, " ").trim();
    var item = document.createElement("li");
    item.appendChild(link);
    list.appendChild(item);
  });

  if (!headings.length) {
    var nav = aside.querySelector(".page-toc");
    if (nav) nav.hidden = true;
  }

  var node = article.firstChild;
  while (node) {
    if (node.nodeType !== 1 || node === aside) {
      node = node.nextSibling;
      continue;
    }
    if (node.matches(stop)) {
      node = node.nextSibling;
      continue;
    }
    var wrap = document.createElement("div");
    wrap.className = "page-with-aside";
    var main = document.createElement("div");
    main.className = "page-main";
    article.insertBefore(wrap, node);
    wrap.appendChild(main);
    while (node && !(node.nodeType === 1 && node.matches(stop))) {
      var next = node.nextSibling;
      if (node !== aside) main.appendChild(node);
      node = next;
    }
    if (!main.childElementCount) {
      wrap.remove();
      continue;
    }
    wrap.appendChild(aside);
    aside = aside.cloneNode(true);
  }
  if (aside.parentElement === article) aside.remove();

  if (!headings.length) return;
  var links = article.querySelectorAll(".page-toc a");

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
