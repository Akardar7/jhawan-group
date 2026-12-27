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
      <div class="stat-card reveal">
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
    .map((v) => `<span class="pill">${v}</span>`)
    .join("");

  // Populate milestones
  document.getElementById("timelineList").innerHTML = data.milestones
    .map(
      (m) => `
      <article class="milestone-card reveal">
        <span class="milestone-year">${m.year}</span>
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

  function renderProjects(filter) {
    const list = filter === "All" ? data.projects : data.projects.filter((p) => p.category === filter);
    projectsGrid.innerHTML = list
      .map(
        (p) => `
        <button type="button" class="project-card" data-project-id="${p.id}">
          <div class="project-banner" data-tone="${p.tone || "gold"}">
            <div class="project-banner-top">
              <span class="project-cat">${p.category}</span>
              <span class="project-year">${p.year}</span>
            </div>
            <span class="project-status">${p.status}</span>
          </div>
          <div class="project-body">
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
            <span class="project-link">View details &rarr;</span>
          </div>
        </button>`
      )
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.projectId));
    });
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
      <article class="card offering-card reveal">
        <div class="offering-icon" aria-hidden="true">${o.icon}</div>
        <h3>${o.title}</h3>
        <p>${o.description}</p>
        <ul class="offering-list">
          ${o.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  // Populate team
  document.getElementById("teamGrid").innerHTML = data.team
    .map(
      (member) => `
      <article class="card team-card reveal">
        <div class="avatar" aria-hidden="true">${member.initials}</div>
        <h3>${member.name}</h3>
        <span class="team-role">${member.role}</span>
        <p>${member.bio}</p>
      </article>`
    )
    .join("");

  // Populate contact cards
  document.getElementById("contactCards").innerHTML = data.contact
    .map(
      (c) => `
      <div class="contact-item">
        <span>${c.label}</span>
        <strong>${c.value}</strong>
      </div>`
    )
    .join("");

  // Modal logic
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const modalInquireBtn = document.getElementById("modalInquireBtn");

  function openModal(projectId) {
    const p = data.projects.find((item) => item.id === projectId);
    if (!p) return;
    document.getElementById("modalCategory").textContent = p.category;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalMeta").textContent = `${p.status} · ${p.year}`;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalOutcomes").innerHTML = p.outcomes.map((o) => `<li>${o}</li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="pill">${t}</span>`).join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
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

  // Reveal animations & stat counters
  const animatedCounters = new WeakSet();
  function animateCounter(el) {
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);
    const target = Number(el.dataset.target) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".stat-value").forEach(animateCounter);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Contact form handler (demo client-side confirmation)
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
    formNote.textContent = `Thanks, ${name}! Your "${topic}" inquiry is ready. Connect Formspree or WhatsApp to receive submissions live.`;
    form.reset();
  });
})();
