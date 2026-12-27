(() => {
  const data = window.JHAWAN_DATA;
  if (!data) return;

  // Brand & Hero
  document.getElementById("brandName").textContent = data.brandName;
  document.getElementById("heroEyebrow").textContent = data.hero.eyebrow;
  document.getElementById("heroTitle").innerHTML = data.hero.titleHtml;
  document.getElementById("heroLead").textContent = data.hero.lead;
  document.getElementById("heroCoreCount").textContent = data.team.length;
  document.getElementById("heroFocus").textContent = data.hero.focus;
  document.getElementById("heroAvailability").textContent = `${data.gallery.length} Photos`;
  document.getElementById("footerYear").textContent = new Date().getFullYear();

  function refreshIcons() {
    if (typeof window.lucide !== "undefined") window.lucide.createIcons();
  }

  function applyTilt(selector) {
    if (typeof window.VanillaTilt !== "undefined") {
      window.VanillaTilt.init(document.querySelectorAll(selector), {
        max: 7,
        speed: 380,
        glare: true,
        "max-glare": 0.16
      });
    }
  }

  // Stats
  const statsGrid = document.getElementById("statsGrid");
  statsGrid.innerHTML = data.stats
    .map(
      (s) => `
      <div class="stat-card gs-reveal">
        <div class="stat-ico ${s.tone}"><i data-lucide="${s.icon}"></i></div>
        <div class="stat-value" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
    )
    .join("");

  // About
  document.getElementById("aboutIntro").textContent = data.about.intro;
  document.getElementById("aboutStory1").textContent = data.about.story1;
  document.getElementById("aboutStory2").textContent = data.about.story2;
  document.getElementById("aboutPromise").textContent = data.about.promise;
  document.getElementById("valuesList").innerHTML = data.about.values
    .map((v) => `<span class="pill"><i data-lucide="check" style="width:13px;height:13px;color:#a8ff00"></i>${v}</span>`)
    .join("");

  // Milestones
  document.getElementById("timelineList").innerHTML = data.milestones
    .map(
      (m) => `
      <article class="milestone-card gs-reveal">
        <div class="milestone-top">
          <span class="milestone-year">${m.year}</span>
          <span class="milestone-ico ${m.tone}"><i data-lucide="${m.icon}"></i></span>
        </div>
        <h3>${m.title}</h3>
        <p>${m.description}</p>
      </article>`
    )
    .join("");

  // Projects
  const projCats = ["All", ...new Set(data.projects.map((p) => p.category))];
  const projFiltersEl = document.getElementById("projectFilters");
  const projectsGrid = document.getElementById("projectsGrid");

  function renderProjects(filter) {
    const list = filter === "All" ? data.projects : data.projects.filter((p) => p.category === filter);
    projectsGrid.innerHTML = list
      .map(
        (p) => `
        <button type="button" class="project-card" data-project-id="${p.id}">
          <div class="project-banner" style="background-image:url('${p.image}')">
            <div class="project-banner-top">
              <span class="project-cat">${p.category}</span>
              <span class="project-year">${p.year}</span>
            </div>
            <span class="project-status">${p.status}</span>
          </div>
          <div class="project-body">
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <div class="project-footer">
              <div class="project-progress-mini"><span style="width:${p.progress}%"></span></div>
              <span class="project-link">Details <i data-lucide="arrow-up-right"></i></span>
            </div>
          </div>
        </button>`
      )
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
    });
    refreshIcons();
    applyTilt(".project-card");
  }

  projFiltersEl.innerHTML = projCats
    .map(
      (cat) =>
        `<button type="button" class="filter-btn ${cat === "All" ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  projFiltersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      projFiltersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects(btn.dataset.cat);
    });
  });
  renderProjects("All");

  // Photo Archive Gallery + Lightbox
  const galCats = ["All", ...new Set(data.gallery.map((g) => g.cat))];
  const galFiltersEl = document.getElementById("galleryFilters");
  const galleryGrid = document.getElementById("galleryGrid");
  let visibleGallery = [...data.gallery];
  let currentLightboxIdx = 0;

  function renderGallery(filter) {
    visibleGallery = filter === "All" ? [...data.gallery] : data.gallery.filter((g) => g.cat === filter);
    galleryGrid.innerHTML = visibleGallery
      .map(
        (g, idx) => `
        <button type="button" class="gallery-item" data-gidx="${idx}">
          <img src="${g.src}" alt="${g.title}" loading="lazy" />
          <div class="gallery-overlay">
            <span>${g.cat}</span>
            <strong>${g.title}</strong>
          </div>
        </button>`
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.gidx)));
    });
  }

  galFiltersEl.innerHTML = galCats
    .map(
      (cat) =>
        `<button type="button" class="filter-btn ${cat === "All" ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  galFiltersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      galFiltersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderGallery(btn.dataset.cat);
    });
  });
  renderGallery("All");

  // Offerings
  document.getElementById("offeringsGrid").innerHTML = data.offerings
    .map(
      (o) => `
      <article class="card offering-card gs-reveal">
        <div class="offering-icon ${o.tone}"><i data-lucide="${o.icon}"></i></div>
        <h3>${o.title}</h3>
        <p>${o.description}</p>
        <ul class="offering-list">
          ${o.points.map((pt) => `<li><i data-lucide="check-circle-2"></i><span>${pt}</span></li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  // Team with real founder photos
  document.getElementById("teamGrid").innerHTML = data.team
    .map(
      (m) => `
      <article class="card team-card gs-reveal">
        <div class="avatar-ring" data-jersey="${m.jersey}">
          <img src="${m.photo}" alt="${m.name}" class="avatar-photo" />
        </div>
        <h3>${m.name}</h3>
        <span class="team-role">${m.role}</span>
        <p>${m.bio}</p>
        <div class="team-tags">
          ${(m.tags || []).map((t) => `<span class="pill">${t}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  // Contact cards
  document.getElementById("contactCards").innerHTML = data.contact
    .map(
      (c, i) => `
      <div class="contact-item">
        <div class="contact-item-left">
          <span class="mini-icon ${c.tone}"><i data-lucide="${c.icon}"></i></span>
          <div>
            <span>${c.label}</span>
            <strong>${c.value}</strong>
          </div>
        </div>
        <button type="button" class="copy-btn" data-copy-idx="${i}" title="Copy ${c.label}">
          <i data-lucide="copy"></i>
        </button>
      </div>`
    )
    .join("");

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = data.contact[Number(btn.dataset.copyIdx)]?.value || "";
      try {
        await navigator.clipboard.writeText(val);
        btn.innerHTML = '<i data-lucide="check"></i>';
        refreshIcons();
        setTimeout(() => {
          btn.innerHTML = '<i data-lucide="copy"></i>';
          refreshIcons();
        }, 1600);
      } catch {
        // ignore clipboard failure
      }
    });
  });

  refreshIcons();

  // Project Detail Modal
  const projectModal = document.getElementById("projectModal");
  function openProjectModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p) return;
    document.getElementById("modalBanner").style.backgroundImage = `url('${p.image}')`;
    document.getElementById("modalCategory").textContent = p.category;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalMeta").textContent = `${p.status} · ${p.year}`;
    document.getElementById("modalProgressVal").textContent = `${p.progress}%`;
    document.getElementById("modalProgressFill").style.width = `${p.progress}%`;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalOutcomes").innerHTML = p.outcomes.map((o) => `<li>${o}</li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="pill">${t}</span>`).join("");
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    refreshIcons();
  }
  function closeProjectModal() {
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("modalClose").addEventListener("click", closeProjectModal);
  document.getElementById("modalDoneBtn").addEventListener("click", closeProjectModal);
  document.getElementById("modalInquireBtn").addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // Fullscreen Lightbox
  const lightbox = document.getElementById("lightboxModal");
  function updateLightbox() {
    const item = visibleGallery[currentLightboxIdx];
    if (!item) return;
    document.getElementById("lightboxImg").src = item.src;
    document.getElementById("lightboxImg").alt = item.title;
    document.getElementById("lightboxCat").textContent = item.cat;
    document.getElementById("lightboxCaption").textContent = item.title;
    document.getElementById("lightboxCounter").textContent = `${currentLightboxIdx + 1} / ${visibleGallery.length}`;
  }
  function openLightbox(idx) {
    currentLightboxIdx = idx;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    refreshIcons();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
  function stepLightbox(dir) {
    currentLightboxIdx = (currentLightboxIdx + dir + visibleGallery.length) % visibleGallery.length;
    updateLightbox();
  }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      if (!projectModal.hidden) closeProjectModal();
    } else if (!lightbox.hidden && e.key === "ArrowRight") {
      stepLightbox(1);
    } else if (!lightbox.hidden && e.key === "ArrowLeft") {
      stepLightbox(-1);
    }
  });

  // Mobile nav
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll progress & active nav
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...navLinks.querySelectorAll("a[href^='#']")];
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    siteHeader.classList.toggle("scrolled", y > 24);
    let current = "";
    for (const sec of sections) {
      if (y >= sec.offsetTop - 130) current = sec.id;
    }
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Animated counters
  const animated = new WeakSet();
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(".stat-value").forEach((el) => {
          if (animated.has(el)) return;
          animated.add(el);
          const target = Number(el.dataset.target) || 0;
          const suffix = el.dataset.suffix || "";
          const start = performance.now();
          function step(now) {
            const p = Math.min(1, (now - start) / 850);
            el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  counterObserver.observe(statsGrid);

  // GSAP Animations
  if (typeof window.gsap !== "undefined") {
    gsap.from(".hero-anim", { y: 24, opacity: 0, duration: 0.78, stagger: 0.08, ease: "power3.out", clearProps: "transform" });
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray(".gs-reveal").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
    }
  }

  // Neon Green & Electric Blue tsParticles
  if (typeof window.tsParticles !== "undefined") {
    tsParticles.load({
      id: "tsparticles",
      options: {
        fullScreen: { enable: false },
        background: { color: "transparent" },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "grab" }, resize: { enable: true } },
          modes: { grab: { distance: 150, links: { opacity: 0.65 } } }
        },
        particles: {
          color: { value: ["#a8ff00", "#2563ff", "#22d3ee"] },
          links: { color: "#a8ff00", distance: 135, enable: true, opacity: 0.22, width: 1 },
          move: { enable: true, speed: 1, outModes: { default: "out" } },
          number: { value: 52, density: { enable: true, area: 900 } },
          opacity: { value: { min: 0.3, max: 0.8 } },
          size: { value: { min: 1.5, max: 3.8 } }
        },
        detectRetina: true
      }
    });
  }

  // Chart.js in Signature Neon Green + Electric Blue
  if (typeof window.Chart !== "undefined") {
    Chart.defaults.color = "#9eb0d4";
    Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

    const growthCanvas = document.getElementById("growthChart");
    if (growthCanvas) {
      const ctx = growthCanvas.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 0, 260);
      grad.addColorStop(0, "rgba(168, 255, 0, 0.45)");
      grad.addColorStop(0.55, "rgba(37, 99, 255, 0.22)");
      grad.addColorStop(1, "rgba(4, 8, 20, 0)");

      new Chart(ctx, {
        type: "line",
        data: {
          labels: data.charts.growth.labels,
          datasets: [
            {
              label: "Jhawan Group Index",
              data: data.charts.growth.values,
              borderColor: "#a8ff00",
              backgroundColor: grad,
              borderWidth: 3,
              fill: true,
              tension: 0.42,
              pointBackgroundColor: "#c5ff4d",
              pointBorderColor: "#040814",
              pointBorderWidth: 2,
              pointRadius: 5,
              pointHoverRadius: 8
            },
            {
              label: "Target Path",
              data: data.charts.growth.targetValues,
              borderColor: "#3b82ff",
              borderDash: [6, 5],
              borderWidth: 2.5,
              fill: false,
              tension: 0.42,
              pointRadius: 3.5,
              pointHoverRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: {
            legend: { position: "bottom", labels: { usePointStyle: true, padding: 16 } },
            tooltip: {
              backgroundColor: "rgba(6, 12, 34, 0.96)",
              borderColor: "#a8ff00",
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10
            }
          },
          scales: {
            x: { grid: { color: "rgba(59,130,246,0.12)" } },
            y: { beginAtZero: true, max: 110, grid: { color: "rgba(59,130,246,0.14)" } }
          }
        }
      });
    }

    const focusCanvas = document.getElementById("focusChart");
    if (focusCanvas) {
      new Chart(focusCanvas.getContext("2d"), {
        type: "doughnut",
        data: {
          labels: data.charts.focus.labels,
          datasets: [
            {
              data: data.charts.focus.values,
              backgroundColor: ["#a8ff00", "#2563ff", "#22d3ee", "#5cff78"],
              borderColor: "#070d24",
              borderWidth: 4,
              hoverOffset: 10
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "65%",
          plugins: {
            legend: { position: "bottom", labels: { usePointStyle: true, padding: 14 } },
            tooltip: {
              backgroundColor: "rgba(6, 12, 34, 0.96)",
              borderColor: "#2563ff",
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10,
              callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` }
            }
          }
        }
      });
    }
  }

  // Contact form
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const contact = form.contact.value.trim();
    const topic = form.topic.value;
    const message = form.message.value.trim();
    if (!name || !contact || !message) {
      formNote.className = "form-note error";
      formNote.textContent = "Please fill in your name, contact info, and message.";
      return;
    }
    formNote.className = "form-note";
    formNote.textContent = `Thanks, ${name}! Your "${topic}" message for Jhawan Group is ready. Connect Formspree or WhatsApp to receive live alerts.`;
    form.reset();
  });
})();
