(() => {
  const data = window.JHAWAN_DATA;
  if (!data) return;

  // Populate hero & brand
  document.getElementById("brandName").textContent = data.brandName;
  document.getElementById("heroEyebrow").textContent = data.hero.eyebrow;
  document.getElementById("heroTitle").innerHTML = data.hero.titleHtml;
  document.getElementById("heroLead").textContent = data.hero.lead;
  document.getElementById("heroCoreCount").textContent = data.team.length;
  document.getElementById("heroFocus").textContent = data.hero.focus;
  document.getElementById("heroAvailability").textContent = data.hero.availability;
  document.getElementById("footerYear").textContent = new Date().getFullYear();

  // Populate stats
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

  // Populate about
  document.getElementById("aboutIntro").textContent = data.about.intro;
  document.getElementById("aboutStory1").textContent = data.about.story1;
  document.getElementById("aboutStory2").textContent = data.about.story2;
  document.getElementById("aboutVision").textContent = data.about.vision;
  document.getElementById("aboutMission").textContent = data.about.mission;
  document.getElementById("aboutPromise").textContent = data.about.promise;
  document.getElementById("valuesList").innerHTML = data.about.values
    .map((v) => `<span class="pill"><i data-lucide="check" style="width:13px;height:13px;color:#34d399"></i>${v}</span>`)
    .join("");

  // Populate milestones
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

  // Populate projects & filters
  const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
  const filtersEl = document.getElementById("projectFilters");
  const projectsGrid = document.getElementById("projectsGrid");
  let activeFilter = "All";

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

  function refreshIcons() {
    if (typeof window.lucide !== "undefined") {
      window.lucide.createIcons();
    }
  }

  function renderProjects(filter) {
    const list = filter === "All" ? data.projects : data.projects.filter((p) => p.category === filter);
    projectsGrid.innerHTML = list
      .map((p) => {
        const bgStyle = p.image ? `style="background-image:url('${p.image}')"` : "";
        return `
        <button type="button" class="project-card" data-project-id="${p.id}">
          <div class="project-banner" data-tone="${p.tone || "gold"}" ${bgStyle}>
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
              <div class="project-progress-mini" title="${p.progress}% complete">
                <span style="width:${p.progress}%"></span>
              </div>
              <span class="project-link">View details <i data-lucide="arrow-up-right"></i></span>
            </div>
          </div>
        </button>`;
      })
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId));
    });
    refreshIcons();
    applyTilt(".project-card");
  }

  filtersEl.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-btn ${cat === "All" ? "active" : ""}" role="tab" aria-selected="${
          cat === "All"
        }" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.cat;
      filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
        const isActive = b.dataset.cat === activeFilter;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderProjects(activeFilter);
    });
  });

  renderProjects(activeFilter);

  // Populate offerings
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

  // Populate team
  document.getElementById("teamGrid").innerHTML = data.team
    .map(
      (member) => `
      <article class="card team-card gs-reveal">
        <div class="avatar-ring">
          <div class="avatar">${member.initials}</div>
        </div>
        <h3>${member.name}</h3>
        <span class="team-role">${member.role}</span>
        <p>${member.bio}</p>
        <div class="team-tags">
          ${(member.tags || []).map((t) => `<span class="pill">${t}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  // Populate contact cards with copy button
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
        // Clipboard unavailable in restricted contexts
      }
    });
  });

  // Render all Lucide icons initially
  refreshIcons();

  // Apply 3D tilt to offering cards
  applyTilt(".offering-card");

  // Modal logic
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const modalInquireBtn = document.getElementById("modalInquireBtn");

  function openModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p) return;
    const banner = document.getElementById("modalBanner");
    if (p.image) {
      banner.style.backgroundImage = `url('${p.image}')`;
    } else if (p.tone === "emerald") {
      banner.style.backgroundImage =
        "radial-gradient(circle at 20% 20%, rgba(52,211,153,0.6), transparent 60%), linear-gradient(135deg,#0b1e20,#0d1629)";
    } else {
      banner.style.backgroundImage =
        "radial-gradient(circle at 25% 20%, rgba(167,139,250,0.6), transparent 60%), linear-gradient(135deg,#1b1330,#0e1424)";
    }
    document.getElementById("modalCategory").textContent = p.category;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalMeta").textContent = `${p.status} · ${p.year}`;
    document.getElementById("modalProgressVal").textContent = `${p.progress}%`;
    document.getElementById("modalProgressFill").style.width = `${p.progress}%`;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalOutcomes").innerHTML = p.outcomes.map((o) => `<li>${o}</li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="pill">${t}</span>`).join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    refreshIcons();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalDoneBtn.addEventListener("click", closeModal);
  modalInquireBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Mobile nav toggle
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

  // Scroll progress + header + active nav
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
  const animatedCounters = new WeakSet();
  function animateCounter(el) {
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);
    const target = Number(el.dataset.target) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 950;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(".stat-value").forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  counterObserver.observe(statsGrid);

  // GSAP Motion & ScrollTrigger Choreography
  if (typeof window.gsap !== "undefined") {
    gsap.from(".hero-anim", {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform"
    });

    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray(".gs-reveal").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true
          }
        });
      });
    }
  }

  // Interactive tsParticles constellation behind Hero
  if (typeof window.tsParticles !== "undefined") {
    tsParticles.load({
      id: "tsparticles",
      options: {
        fullScreen: { enable: false },
        background: { color: "transparent" },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
            resize: { enable: true }
          },
          modes: {
            grab: { distance: 145, links: { opacity: 0.55 } }
          }
        },
        particles: {
          color: { value: ["#f4be5e", "#34d399", "#38bdf8"] },
          links: {
            color: "#f4be5e",
            distance: 135,
            enable: true,
            opacity: 0.2,
            width: 1
          },
          move: {
            enable: true,
            speed: 0.9,
            outModes: { default: "out" }
          },
          number: {
            value: 52,
            density: { enable: true, area: 900 }
          },
          opacity: { value: { min: 0.25, max: 0.7 } },
          size: { value: { min: 1.5, max: 3.5 } }
        },
        detectRetina: true
      }
    });
  }

  // Interactive Chart.js Graphs
  if (typeof window.Chart !== "undefined") {
    Chart.defaults.color = "#a0abbe";
    Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

    const growthCanvas = document.getElementById("growthChart");
    if (growthCanvas) {
      const ctx = growthCanvas.getContext("2d");
      const gradient = ctx.createLinearGradient(0, 0, 0, 260);
      gradient.addColorStop(0, "rgba(244, 190, 94, 0.45)");
      gradient.addColorStop(0.55, "rgba(52, 211, 153, 0.16)");
      gradient.addColorStop(1, "rgba(6, 8, 14, 0)");

      new Chart(ctx, {
        type: "line",
        data: {
          labels: data.charts.growth.labels,
          datasets: [
            {
              label: "Jhawan Group Index",
              data: data.charts.growth.values,
              borderColor: "#f4be5e",
              backgroundColor: gradient,
              borderWidth: 3,
              fill: true,
              tension: 0.42,
              pointBackgroundColor: "#ffd686",
              pointBorderColor: "#06080e",
              pointBorderWidth: 2,
              pointRadius: 5,
              pointHoverRadius: 8
            },
            {
              label: "Planned Target",
              data: data.charts.growth.targetValues,
              borderColor: "#38bdf8",
              borderDash: [6, 5],
              borderWidth: 2,
              fill: false,
              tension: 0.42,
              pointRadius: 3,
              pointHoverRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: {
            legend: {
              position: "bottom",
              labels: { usePointStyle: true, padding: 16 }
            },
            tooltip: {
              backgroundColor: "rgba(13, 18, 31, 0.95)",
              borderColor: "rgba(244, 190, 94, 0.4)",
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10
            }
          },
          scales: {
            x: { grid: { color: "rgba(255,255,255,0.05)" } },
            y: {
              beginAtZero: true,
              max: 110,
              grid: { color: "rgba(255,255,255,0.06)" }
            }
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
              backgroundColor: ["#f4be5e", "#34d399", "#38bdf8", "#a78bfa"],
              borderColor: "#0d121f",
              borderWidth: 4,
              hoverOffset: 10
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "66%",
          plugins: {
            legend: {
              position: "bottom",
              labels: { usePointStyle: true, padding: 14 }
            },
            tooltip: {
              backgroundColor: "rgba(13, 18, 31, 0.95)",
              borderColor: "rgba(56, 189, 248, 0.4)",
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10,
              callbacks: {
                label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`
              }
            }
          }
        }
      });
    }
  }

  // Contact form handler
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
    formNote.textContent = `Thanks, ${name}! Your "${topic}" inquiry is ready. Connect Formspree or WhatsApp to receive live submissions.`;
    form.reset();
  });
})();
