/* Icons: Lucide (ISC) for UI strokes; Simple Icons (CC0) for GitHub and LinkedIn. */
(function () {
  var ICONS = {
    github:
      '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>'
  };

  var navQuery = window.matchMedia("(max-width: 800px)");
  var revealObserver = null;
  var revealed = typeof WeakSet === "function" ? new WeakSet() : null;

  function icon(name) {
    var tpl = document.createElement("template");
    tpl.innerHTML = ICONS[name];
    return tpl.content.firstElementChild;
  }

  function el(tag, className, children) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    (children || []).forEach(function (child) {
      if (child == null || child === false) return;
      node.append(child.nodeType ? child : document.createTextNode(String(child)));
    });
    return node;
  }

  function safeUrl(href) {
    if (typeof href !== "string") return "";
    var value = href.trim();
    if (value.charAt(0) === "#") {
      return /^#[A-Za-z][A-Za-z0-9_-]*$/.test(value) ? value : "";
    }
    try {
      var url = new URL(value);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch (e) {
      return "";
    }
    return "";
  }

  function safeAssetPath(value) {
    if (typeof value !== "string") return "";
    var path = value.trim();
    if (!/^[A-Za-z0-9._/-]+$/.test(path)) return "";
    if (path.charAt(0) === "/" || path.indexOf("..") !== -1) return "";
    return path;
  }

  function safeEmail(value) {
    if (typeof value !== "string") return "";
    var email = value.trim();
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) return "";
    return email;
  }

  function safeId(value) {
    return typeof value === "string" && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value) ? value : "";
  }

  function isLinkedIn(href) {
    try {
      var host = new URL(href).hostname.toLowerCase();
      return host === "linkedin.com" || host.slice(-13) === ".linkedin.com";
    } catch (e) {
      return false;
    }
  }

  function sr(text) {
    return el("span", "sr-only", [text]);
  }

  function setupTheme() {
    var btn = document.getElementById("theme-toggle");
    var meta = document.getElementById("theme-color");
    var colors = { dark: "#0c1e30", light: "#e7eef3" };

    function apply(theme, persist) {
      var next = theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      if (meta) meta.setAttribute("content", colors[next]);
      if (persist) {
        try {
          localStorage.setItem("theme", next);
        } catch (e) {
          /* storage can be blocked; the choice still applies for this view */
        }
      }
      if (btn) {
        var going = next === "dark" ? "light" : "dark";
        btn.setAttribute("aria-label", "Switch to " + going + " theme");
      }
    }

    apply(document.documentElement.getAttribute("data-theme") || "light", false);

    if (btn) {
      btn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        apply(current === "dark" ? "light" : "dark", true);
      });
    }

    var scheme = window.matchMedia("(prefers-color-scheme: dark)");
    var onScheme = function (event) {
      var stored = null;
      try {
        stored = localStorage.getItem("theme");
      } catch (e) {
        stored = "set";
      }
      if (stored === "light" || stored === "dark") return;
      apply(event.matches ? "dark" : "light", false);
    };
    if (scheme.addEventListener) scheme.addEventListener("change", onScheme);
  }

  function setupNav() {
    var nav = document.getElementById("site-nav");
    var toggle = document.getElementById("nav-toggle");
    if (!nav || !toggle) return;

    function label(text) {
      var node = toggle.querySelector(".sr-only");
      if (node) node.textContent = text;
    }

    function closeMenu(focusToggle) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      label("Menu");
      if (navQuery.matches) nav.setAttribute("inert", "");
      else nav.removeAttribute("inert");
      if (focusToggle) toggle.focus();
    }

    function openMenu(moveFocus) {
      nav.classList.add("is-open");
      nav.removeAttribute("inert");
      toggle.setAttribute("aria-expanded", "true");
      label("Close menu");
      var first = nav.querySelector("a");
      if (moveFocus && first) first.focus();
    }

    function sync() {
      if (!navQuery.matches) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        nav.removeAttribute("inert");
        label("Menu");
      } else if (toggle.getAttribute("aria-expanded") !== "true") {
        nav.setAttribute("inert", "");
      }
    }

    toggle.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu(false);
      else openMenu(event.detail === 0);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });

    if (navQuery.addEventListener) navQuery.addEventListener("change", sync);
    sync();
  }

  function setupReveal() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("motion");
      Array.prototype.forEach.call(nodes, function (node) {
        node.classList.add("is-in");
      });
      return;
    }
    document.documentElement.classList.add("motion");
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0, rootMargin: "0px 0px -32px 0px" }
      );
    }
    Array.prototype.forEach.call(nodes, function (node) {
      if (revealed && revealed.has(node)) return;
      if (revealed) revealed.add(node);
      revealObserver.observe(node);
    });
  }

  function setupSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
    var sections = links
      .map(function (link) {
        return document.getElementById(link.getAttribute("href").slice(1));
      })
      .filter(Boolean);
    if (!sections.length) return;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY + 130;
      var current = null;
      sections.forEach(function (section) {
        if (section.offsetTop <= y) current = section;
      });
      links.forEach(function (link) {
        var on = current && link.getAttribute("href") === "#" + current.id;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  function contactLink(href, label, iconName, rel) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = href;
    if (href.indexOf("mailto:") !== 0) {
      a.target = "_blank";
      a.rel = rel || "noopener noreferrer";
    }
    var name = el("span", "contact-label", [icon(iconName), label]);
    a.append(name);
    if (href.indexOf("mailto:") !== 0) {
      a.append(icon("arrow"));
      a.append(sr(" (opens in a new tab)"));
    }
    li.append(a);
    return li;
  }

  function contactNote(label, aside, iconName) {
    var row = el("div", "contact-row", [
      el("span", "contact-label", [icon(iconName), label]),
      el("span", "contact-aside", [aside])
    ]);
    return el("li", null, [row]);
  }

  function updateJsonLd(email, linkedin) {
    var node = document.getElementById("person-jsonld");
    if (!node) return;
    try {
      var data = JSON.parse(node.textContent);
      if (linkedin) {
        data.sameAs = data.sameAs || [];
        if (data.sameAs.indexOf(linkedin) === -1) data.sameAs.push(linkedin);
      }
      if (email) data.email = email;
      node.textContent = JSON.stringify(data);
    } catch (e) {
      /* leave the static JSON-LD in place */
    }
  }

  async function loadSite() {
    var list = document.getElementById("contact-list");
    try {
      var res = await fetch("data/site.json");
      if (!res.ok) throw new Error("site");
      var site = await res.json();
      var github = safeUrl(site.github) || "https://github.com/TomPerry507";
      var linkedin = safeUrl(site.linkedin);
      var email = safeEmail(site.email);
      if (list) {
        var items = [contactLink(github, "GitHub", "github", "me noopener noreferrer")];
        if (linkedin) {
          items.push(contactLink(linkedin, isLinkedIn(linkedin) ? "LinkedIn" : "Profile", "linkedin"));
        }
        if (email) items.push(contactLink("mailto:" + email, "Email", "mail"));
        else items.push(contactNote("Email", "Available on request", "mail"));
        list.replaceChildren.apply(list, items);
      }
      updateJsonLd(email, linkedin);
      return site;
    } catch (e) {
      return null;
    }
  }

  function looksLikeFile(res) {
    if (!res || !res.ok) return false;
    var type = (res.headers.get("content-type") || "").toLowerCase();
    if (!type) return true;
    if (type.indexOf("text/html") !== -1) return false;
    if (type.indexOf("text/plain") !== -1) return false;
    if (type.indexOf("application/json") !== -1) return false;
    return true;
  }

  async function bindResume(site) {
    var slot = document.getElementById("resume-cta");
    if (!slot) return;
    var path = (site && safeAssetPath(site.resume)) || "assets/resume.pdf";
    var marker = "RESUME_PLACEHOLDER_NOT_A_RESUME";
    try {
      var res = await fetch(path);
      if (!looksLikeFile(res)) return;
      var text = await res.text();
      if (text.indexOf(marker) !== -1) return;
      var link = document.createElement("a");
      link.className = "btn btn-primary";
      link.href = path;
      link.setAttribute("download", "");
      link.append(icon("download"), document.createTextNode("Download resume"));
      slot.replaceChildren(link);
    } catch (e) {
      /* keep “Resume available on request.” */
    }
  }

  function disclaimerEl(text) {
    var p = document.createElement("p");
    p.className = "disclaimer";
    var prefix = "Not for clinical use.";
    if (text.indexOf(prefix) === 0) {
      var strong = document.createElement("strong");
      strong.textContent = prefix;
      p.append(strong, document.createTextNode(text.slice(prefix.length)));
    } else {
      p.textContent = text;
    }
    return p;
  }

  function figureEl(fig) {
    var src = safeAssetPath(fig.src);
    if (!src) return null;
    var figure = document.createElement("figure");
    if (fig.wide === true) figure.className = "wide";
    var img = document.createElement("img");
    img.src = src;
    var alt = typeof fig.alt === "string" ? fig.alt.trim() : "";
    img.alt = alt || (typeof fig.caption === "string" ? fig.caption : "Project figure");
    if (fig.width) img.width = Number(fig.width);
    if (fig.height) img.height = Number(fig.height);
    img.decoding = "async";
    figure.append(img);
    if (typeof fig.caption === "string" && fig.caption.trim()) {
      figure.append(el("figcaption", null, [fig.caption.trim()]));
    }
    return figure;
  }

  function attributionEl(project) {
    var credits = Array.isArray(project.credits) ? project.credits : [];
    var valid = [];
    credits.forEach(function (credit) {
      if (!credit) return;
      var href = safeUrl(credit.href);
      var label = typeof credit.label === "string" ? credit.label.trim() : "";
      if (href && label) valid.push({ href: href, label: label });
    });
    var text = typeof project.attribution === "string" ? project.attribution.trim() : "";
    if (!text && !valid.length) return null;
    var p = document.createElement("p");
    p.className = "attribution";
    if (text) {
      p.append(document.createTextNode(text));
      if (valid.length) p.append(document.createTextNode(" "));
    }
    valid.forEach(function (credit, index) {
      if (index) p.append(document.createTextNode(" · "));
      var a = document.createElement("a");
      a.href = credit.href;
      if (credit.href.charAt(0) !== "#") {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.append(document.createTextNode(credit.label));
      if (credit.href.charAt(0) !== "#") a.append(sr(" (opens in a new tab)"));
      p.append(a);
    });
    return p;
  }

  function actionLink(href, label, title, primary) {
    var a = document.createElement("a");
    a.className = primary ? "btn btn-primary" : "btn btn-ghost";
    a.href = href;
    if (href.charAt(0) !== "#") {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.append(document.createTextNode(label));
    a.append(icon("arrow"));
    var extra = title ? ": " + title : "";
    if (href.charAt(0) !== "#") a.append(sr(extra + " (opens in a new tab)"));
    return a;
  }

  function projectCard(project, isFeatured) {
    var soon = project.status === "coming-soon";
    var article = document.createElement("article");
    article.className = "project reveal" + (isFeatured ? " featured" : "") + (soon ? " soon" : "");
    var id = safeId(project.id);
    if (id) article.id = id;

    var figures = !soon && Array.isArray(project.figures) ? project.figures.slice() : [];
    if (isFeatured) {
      var leadIndex = -1;
      for (var i = 0; i < figures.length; i++) {
        var src = figures[i] && typeof figures[i].src === "string" ? figures[i].src : "";
        if (src.indexOf("gradcam_examples") !== -1) {
          leadIndex = i;
          break;
        }
      }
      if (leadIndex >= 0) {
        var lead = figureEl(figures[leadIndex]);
        if (lead) {
          lead.classList.remove("wide");
          lead.classList.add("lead-figure");
          article.append(lead);
          figures.splice(leadIndex, 1);
        }
      }
    }

    var body = document.createElement("div");
    body.className = "project-body";
    if (soon) body.append(el("p", "status", ["Coming soon"]));
    else if (isFeatured) body.append(el("p", "status", ["Featured"]));
    body.append(el("h3", null, [project.title.trim()]));

    if (!soon && typeof project.disclaimer === "string" && project.disclaimer.trim()) {
      body.append(disclaimerEl(project.disclaimer.trim()));
    }
    if (typeof project.summary === "string" && project.summary.trim()) {
      body.append(el("p", "summary", [project.summary.trim()]));
    }
    if (!soon && Array.isArray(project.features)) {
      var list = document.createElement("ul");
      list.className = "features";
      project.features.forEach(function (item) {
        if (typeof item === "string" && item.trim()) list.append(el("li", null, [item.trim()]));
      });
      if (list.childElementCount) body.append(list);
    }
    if (!soon && Array.isArray(project.metrics)) {
      var dl = document.createElement("dl");
      dl.className = "metrics";
      project.metrics.forEach(function (metric) {
        if (!metric || typeof metric.label !== "string" || metric.value == null) return;
        var value = String(metric.value).trim();
        if (!metric.label.trim() || !value) return;
        dl.append(el("div", null, [el("dt", null, [metric.label.trim()]), el("dd", null, [value])]));
      });
      if (dl.childElementCount) {
        body.append(dl);
        if (typeof project.testNote === "string" && project.testNote.trim()) {
          body.append(el("p", "metrics-note", [project.testNote.trim()]));
        }
      }
    }
    if (Array.isArray(project.links)) {
      var actions = document.createElement("div");
      actions.className = "actions";
      var usedPrimary = false;
      project.links.forEach(function (link) {
        if (!link) return;
        var href = safeUrl(link.href);
        var label = typeof link.label === "string" ? link.label.trim() : "";
        if (!href || !label) return;
        var primary = !usedPrimary;
        usedPrimary = true;
        actions.append(actionLink(href, label, project.title.trim(), primary));
      });
      if (actions.childElementCount) body.append(actions);
    }
    if (figures.length) {
      var grid = document.createElement("div");
      grid.className = "figure-grid";
      figures.forEach(function (fig) {
        var node = figureEl(fig || {});
        if (node) grid.append(node);
      });
      if (grid.childElementCount) body.append(grid);
    }
    var credit = attributionEl(project);
    if (credit) body.append(credit);
    article.append(body);
    return article;
  }

  async function renderProjects() {
    var list = document.getElementById("project-list");
    if (!list) return;
    try {
      var res = await fetch("data/projects.json");
      if (!res.ok) throw new Error("projects");
      var data = await res.json();
      var projects = Array.isArray(data) ? data : data.projects;
      if (!Array.isArray(projects)) throw new Error("shape");
      var frag = document.createDocumentFragment();
      var featuredUsed = false;
      var count = 0;
      projects.forEach(function (project) {
        if (!project || typeof project.title !== "string" || !project.title.trim()) return;
        var soon = project.status === "coming-soon";
        var isFeatured = project.featured === true && !soon && !featuredUsed;
        if (isFeatured) featuredUsed = true;
        var card = projectCard(project, isFeatured);
        card.style.setProperty("--delay", Math.min(count, 4) * 70 + "ms");
        frag.append(card);
        count += 1;
      });
      if (!count) {
        list.replaceChildren(el("p", "load-error", ["No projects listed yet."]));
      } else {
        list.replaceChildren(frag);
      }
    } catch (e) {
      var p = el("p", "load-error", ["Projects could not be loaded. "]);
      p.setAttribute("role", "alert");
      var a = document.createElement("a");
      a.href = "https://github.com/TomPerry507/chest-xray-pneumonia";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "Chest X-ray Pneumonia Classifier on GitHub";
      p.append(a, document.createTextNode("."));
      list.replaceChildren(p);
    } finally {
      list.setAttribute("aria-busy", "false");
    }
  }

  async function init() {
    setupTheme();
    setupNav();
    setupReveal();
    setupSpy();
    var site = await loadSite();
    await Promise.all([bindResume(site), renderProjects()]);
    setupReveal();
  }

  init();
})();
