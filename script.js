(function () {
  const site = window.SITE || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach((el) => {
      if (value != null) el.textContent = value;
    });
  }

  function fillContent() {
    document.title = (site.name || "个人主页") + " · 个人主页";
    setText("[data-field='name']", site.name);
    setText("[data-field='handle']", site.handle);
    setText("[data-field='role']", site.role);
    setText("[data-field='location']", site.location);
    setText("[data-field='status']", site.status);
    setText("[data-field='tagline']", site.tagline);
    setText("[data-field='bio']", site.bio);
    setText("[data-field='footer']", site.footer);

    const avatar = document.querySelector("[data-avatar]");
    if (avatar && site.avatar) {
      avatar.src = site.avatar;
      avatar.alt = (site.name || "站长") + "的头像";
    }

    const nav = document.getElementById("nav");
    if (nav && Array.isArray(site.nav)) {
      nav.innerHTML = site.nav
        .map((item) => `<a href="#${item.id}" data-nav="${item.id}">${item.label}</a>`)
        .join("");
    }

    const socials = document.querySelector("[data-socials]");
    if (socials && Array.isArray(site.socials)) {
      socials.innerHTML = site.socials
        .map((item) => {
          const href = String(item.href || "#");
          const external = href.startsWith("http");
          return `<a href="${href}" ${external ? 'target="_blank" rel="noreferrer"' : ""}>${item.label}</a>`;
        })
        .join("");
    }

    if (site.about) {
      setText("[data-about-title]", site.about.title);
      const copy = document.querySelector("[data-about-copy]");
      if (copy) {
        copy.innerHTML = (site.about.paragraphs || []).map((p) => `<p>${p}</p>`).join("");
      }
      const facts = document.querySelector("[data-facts]");
      if (facts) {
        facts.innerHTML = (site.about.facts || [])
          .map((fact) => `<div><dt>${fact.label}</dt><dd>${fact.value}</dd></div>`)
          .join("");
      }
    }

    if (site.works) {
      setText("[data-works-title]", site.works.title);
      const works = document.querySelector("[data-works]");
      if (works) {
        works.innerHTML = (site.works.items || [])
          .map(
            (item) =>
              `<article class="work"><div class="meta">${item.meta}</div><h3>${item.title}</h3><p>${item.desc}</p></article>`
          )
          .join("");
      }
    }

    if (site.contact) {
      setText("[data-contact-title]", site.contact.title);
      setText("[data-contact-text]", site.contact.text);
      const action = document.querySelector("[data-contact-action]");
      if (action) {
        action.textContent = site.contact.action || "写一封邮件";
        action.href = "mailto:" + (site.email || "");
      }
    }
  }

  function setupNav() {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");
    const links = () => Array.from(document.querySelectorAll("[data-nav]"));

    menuBtn?.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav?.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    });

    const sections = ["home", "about", "works", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function setActive(id) {
      links().forEach((link) => {
        link.classList.toggle("is-active", link.dataset.nav === id);
      });
    }

    function updateActiveFromScroll() {
      const marker = Math.max(180, window.innerHeight * 0.32);
      let current = sections[0]?.id || "home";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        current = sections[sections.length - 1]?.id || current;
      }
      setActive(current);
    }

    nav?.addEventListener("click", (event) => {
      const link = event.target.closest("[data-nav]");
      if (link) setActive(link.dataset.nav);
    });

    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll);
    updateActiveFromScroll();
  }

  function setupDrift() {
    const canvas = document.getElementById("drift");
    const toggle = document.getElementById("motionToggle");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const petals = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let paused = false;
    let running = false;

    function resize() {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }

    function makePetal(fromTop) {
      return {
        x: Math.random() * window.innerWidth,
        y: fromTop ? -20 - Math.random() * window.innerHeight : Math.random() * window.innerHeight,
        r: 8 + Math.random() * 10,
        speed: 0.45 + Math.random() * 0.85,
        drift: -0.55 + Math.random() * 1.1,
        swing: Math.random() * Math.PI * 2,
        spin: 0.012 + Math.random() * 0.025,
        rot: Math.random() * Math.PI,
        alpha: 0.7 + Math.random() * 0.28,
      };
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = "#ffb7cc";
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r, -p.r * 0.4, p.r * 0.7, p.r, 0, p.r * 0.7);
      ctx.bezierCurveTo(-p.r * 0.7, p.r, -p.r, -p.r * 0.4, 0, -p.r);
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      petals.forEach((p) => {
        p.swing += 0.02;
        p.x += p.drift + Math.sin(p.swing) * 0.45;
        p.y += p.speed;
        p.rot += p.spin;
        if (p.y > window.innerHeight + 20) {
          Object.assign(p, makePetal(true), { y: -16 });
        }
        drawPetal(p);
      });
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (reduceMotion.matches || paused) return;
      if (running) return;
      running = true;
      canvas.style.display = "block";
      tick();
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    function syncMotionPreference() {
      if (reduceMotion.matches) {
        stop();
        canvas.style.display = "none";
        if (toggle) toggle.hidden = true;
      } else {
        if (toggle) toggle.hidden = false;
        canvas.style.display = "block";
        if (!paused) start();
      }
    }

    resize();
    const count = window.innerWidth < 760 ? 26 : 42;
    for (let i = 0; i < count; i += 1) petals.push(makePetal(false));

    window.addEventListener("resize", resize);
    reduceMotion.addEventListener("change", syncMotionPreference);

    toggle?.addEventListener("click", () => {
      paused = !paused;
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.title = paused ? "继续飘落" : "暂停飘落";
      if (paused) stop();
      else start();
    });

    syncMotionPreference();
  }

  fillContent();
  setupNav();
  setupDrift();
})();
