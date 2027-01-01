(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "horixon",
      title: "Project horiXon",
      category: "uav-ai",
      categoryLabel: "UAV & AI",
      period: "Feb – Sep 2025",
      award: "1st Place & UNESCO",
      featured: true,
      image: "./assets/projects/horixon-drone.jpg",
      imageAlt: "Project horiXon custom quadcopter outdoor hardware photo",
      gallery: [
        {
          type: "image",
          src: "./assets/projects/horixon-drone.jpg",
          alt: "Project horiXon quadcopter outdoor hardware photo",
          portrait: false
        },
        {
          type: "image",
          src: "./assets/projects/horixon-cover.svg",
          alt: "Project horiXon system architecture schematic",
          portrait: false
        }
      ],
      repoUrl: "https://github.com/dassiw",
      demoUrl: null,
      demoLabel: null,
      shortDesc:
        "Custom X-frame autonomous AI rescue & monitoring quadcopter with Raspberry Pi 5, Pixhawk 6C Mini, TFmini-S LiDAR, under-slung sensor payload, and outdoor motor spin-up field tests.",
      summary:
        "Co-founded and led engineering for a custom X-frame autonomous quadcopter built for search-and-rescue and environmental monitoring in collaboration with a Nazarbayev University PhD lab. Built with high-clearance landing gear, a top-mounted avionics/GPS stack, an under-slung camera/sensor payload mount, and 3D-printed modular components, validated through outdoor motor arming and propeller spin-up testing.",
      highlights: [
        "Won 1st Place at Republican \"Daryn\" Scientific Projects Competition (school stage).",
        "Received UNESCO Special Nomination for Most Socially Impactful Project (23 teams, 15 schools, 4 countries).",
        "Built a custom X-frame quadcopter with high-clearance landing gear, top-mounted GPS & avionics stack, and an under-slung camera/sensor payload mount.",
        "Conducted outdoor motor arming and propeller spin-up field tests to verify propulsion stability, vibration balance, and payload clearance.",
        "Integrated Raspberry Pi 5 companion computer with Pixhawk 6C Mini (ArduPilot/PX4), TFmini-S LiDAR ranging, real-time CV/AI inference, and ArUco marker navigation.",
        "Designed and iterated 3D-printed modular airframe components alongside a Nazarbayev University PhD lab."
      ],
      tags: ["Raspberry Pi 5", "Pixhawk 6C Mini", "ArduPilot / PX4", "TFmini-S LiDAR", "Computer Vision", "ArUco", "3D Printing"]
    },
    {
      id: "hanflow",
      title: "HanFlow TOPIK",
      category: "web-mobile",
      categoryLabel: "Web & Mobile",
      period: "2025 – Present",
      award: "Google Play Ready",
      featured: false,
      image: "./assets/projects/hanflow-cover.png",
      imageFit: "contain",
      imageAlt: "HanFlow TOPIK Google Play feature graphic",
      gallery: [
        { src: "./assets/projects/hanflow-cover.png", alt: "HanFlow TOPIK overview", portrait: false },
        { src: "./assets/projects/hanflow-exams.png", alt: "HanFlow TOPIK practice exams screen", portrait: true },
        { src: "./assets/projects/hanflow-flashcards.png", alt: "HanFlow TOPIK SM-2 flashcards screen", portrait: true },
        { src: "./assets/projects/hanflow-ai.png", alt: "HanFlow TOPIK AI explanation screen", portrait: true }
      ],
      repoUrl: "https://github.com/dassiw/preparefortopik",
      demoUrl: "https://dassiw.github.io/hanflow-topik-privacy/",
      demoLabel: "App Info",
      shortDesc:
        "Offline-first Korean exam-prep app featuring 20 full mock exams (529 questions) and 8,700+ SM-2 spaced-repetition flashcards built for Android and Web.",
      summary:
        "Independently designed, built, and packaged a comprehensive offline Korean language study application for TOPIK preparation using React, TypeScript, and Capacitor.",
      highlights: [
        "Includes 20 structured mock exams covering 529 practice questions with offline reliability.",
        "Ships 8,700+ flashcards powered by the SM-2 spaced-repetition scheduling algorithm.",
        "Built once with React + TypeScript and packaged via Capacitor for both Android and Web."
      ],
      tags: ["React", "TypeScript", "Capacitor", "Android / Web", "SM-2 SRS", "Offline-First"]
    },
    {
      id: "purikura",
      title: "Purikura Online Photobooth",
      category: "web-mobile",
      categoryLabel: "Web & Mobile",
      period: "2025 – Present",
      award: null,
      featured: false,
      image: "./assets/projects/purikura-cover.png",
      imageAlt: "Purikura Online Photobooth live interface screenshot",
      gallery: [],
      repoUrl: "https://github.com/dassiw/online-photobooth",
      demoUrl: null,
      demoLabel: null,
      shortDesc:
        "Real-time remote split-screen photobooth using WebRTC/PeerJS and HTML5 Canvas with 24 customizable templates and instant PNG/GIF export.",
      summary:
        "Peer-to-peer web application allowing friends in different locations to take synchronized split-screen photo strips directly inside the browser.",
      highlights: [
        "Peer-to-peer real-time split-screen sync powered by WebRTC / PeerJS.",
        "Client-side image composition with HTML5 Canvas across 24 custom photobooth templates.",
        "Supports instant local export in both PNG and animated GIF formats."
      ],
      tags: ["React 18", "WebRTC / PeerJS", "HTML5 Canvas", "PNG / GIF Export"]
    },
    {
      id: "perform",
      title: "Perform — Focus & Timelapse App",
      category: "web-mobile",
      categoryLabel: "Web & Mobile",
      period: "Dec 2026 – Present",
      award: "React Native / Expo",
      featured: false,
      image: "./assets/projects/perform-cover.svg",
      imageAlt: "Perform mobile focus camera, timelapse editor, and 13-week analytics heatmap preview",
      gallery: [],
      repoUrl: "https://github.com/dassiw/perform",
      demoUrl: null,
      demoLabel: null,
      shortDesc:
        "Cross-platform social focus and timelapse accountability app with adaptive camera sampling, OLED blackout power-saving, crash-safe checkpointing, analytics heatmaps, and Supabase sync.",
      summary:
        "Built a full-featured React Native & Expo mobile app for distraction-free studying and work accountability—combining an adaptive timelapse focus camera, flexible timers, post-session editing, analytics heatmaps, and optional social study groups backed by Supabase.",
      highlights: [
        "Engineered adaptive timelapse sampling (3s → 8s → 18s → 32s) with pure-black OLED blackout mode, display dimming, and 15-second crash-safe AsyncStorage session checkpointing.",
        "Built Stopwatch, Goal Timer (gold SVG ring), and Pomodoro modes with smart leave-to-pause grace windows, local alerts, and Spotify-safe expo-audio mixing.",
        "Created a post-session timelapse editor supporting 0.5×–4× playback speed, trimming, rotation, expo-blur privacy boxes, stickers, and 6 telemetry stat overlay presets.",
        "Implemented a 13-week focus heatmap, sage-green weekly bar chart, 25m × 3d consistency streaks, Zen solo mode, study group leaderboards, and direct/group messaging via Supabase."
      ],
      tags: ["React Native", "Expo Router", "TypeScript", "Supabase", "expo-camera", "AsyncStorage"]
    },
    {
      id: "yt-subtitles",
      title: "YouTube Dual Subtitles + Flashcards",
      category: "web-mobile",
      categoryLabel: "Web & Mobile",
      period: "2025 – Present",
      award: null,
      featured: false,
      image: "./assets/projects/yt-subtitles-cover.svg",
      imageAlt: "YouTube Dual Subtitles and Flashcards Chrome extension preview",
      gallery: [],
      repoUrl: "https://github.com/dassiw",
      demoUrl: null,
      demoLabel: null,
      shortDesc:
        "Chrome Manifest V3 extension enabling dual-subtitle playback on YouTube and seamless flashcard capture for language learners.",
      summary:
        "Lightweight browser extension designed to turn everyday YouTube videos into interactive bilingual study sessions.",
      highlights: [
        "Built on Chrome Extension Manifest V3 architecture.",
        "Displays synchronized dual subtitles directly over YouTube playback.",
        "Supports capturing vocabulary into flashcards for active recall."
      ],
      tags: ["Chrome Extensions (MV3)", "JavaScript", "Browser APIs", "EdTech"]
    },
    {
      id: "sye2066",
      title: "Startup Process Modeling & Redesign",
      category: "systems",
      categoryLabel: "Systems & Research",
      period: "2026 (CityUHK)",
      award: "SYE2066",
      featured: false,
      image: "./assets/projects/sye2066-cover.svg",
      imageAlt: "SYE2066 baseline to redesigned startup workflow diagram",
      gallery: [],
      repoUrl: "https://github.com/dassiw",
      demoUrl: null,
      demoLabel: null,
      shortDesc:
        "Academic systems engineering study modeling startup operational workflows and applying heuristic redesign methods to streamline execution.",
      summary:
        "Completed as part of CityUHK's Process Management course (SYE2066) in the BEng Intelligent Manufacturing Engineering programme.",
      highlights: [
        "Mapped and analyzed real-world startup workflow structures and bottlenecks.",
        "Applied structured heuristic redesign techniques to improve flow and reliability.",
        "Grounded in Intelligent Manufacturing and Engineering Systems Design coursework."
      ],
      tags: ["Process Modeling", "Heuristic Redesign", "Systems Engineering", "SYE2066"]
    }
  ];

  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme toggle with localStorage persistence
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Mobile nav menu
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Hero spec card JSON <-> Summary toggle
  const specToggle = document.getElementById("spec-toggle");
  const specJson = document.getElementById("spec-json");
  const specSummary = document.getElementById("spec-summary");
  specToggle?.addEventListener("click", () => {
    const showingJson = !specJson.classList.contains("hidden");
    specJson.classList.toggle("hidden", showingJson);
    specSummary.classList.toggle("hidden", !showingJson);
    specToggle.textContent = showingJson ? "SPECS" : "JSON";
  });

  // Render projects grid
  const grid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function renderProjects(filter = "all") {
    if (!grid) return;
    const filtered =
      filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    grid.innerHTML = "";
    filtered.forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card" + (p.featured && filter === "all" ? " featured" : "");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open details for ${p.title}`);

      const awardBadge = p.award
        ? `<span class="badge badge-award">${escapeHtml(p.award)}</span>`
        : "";
      const tagsHtml = p.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
      const demoLinkHtml = p.demoUrl
        ? `<a class="card-link-pill pill-demo" href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.demoLabel || "Live")} &nearr;</a>`
        : "";

      const videoBadgeHtml = p.hasVideo
        ? `<span class="thumb-video-badge"><span>&#9654;</span> Test Video</span>`
        : "";

      card.innerHTML = `
        <div class="project-thumb">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.title)}" class="${p.imageFit === "contain" ? "is-contain" : ""}" loading="lazy" />
          ${videoBadgeHtml}
        </div>
        <div class="project-card-body">
          <div class="card-top">
            <span class="badge badge-accent">${escapeHtml(p.categoryLabel)}</span>
            ${awardBadge}
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.shortDesc)}</p>
          <ul class="tag-list">${tagsHtml}</ul>
          <div class="card-foot">
            <span class="card-period">${escapeHtml(p.period)}</span>
            <div class="card-links">
              ${demoLinkHtml}
              <a class="card-link-pill" href="${escapeHtml(p.repoUrl || "https://github.com/dassiw")}" target="_blank" rel="noopener noreferrer">Code &nearr;</a>
            </div>
          </div>
        </div>
      `;

      card.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", (e) => e.stopPropagation());
      });

      card.addEventListener("click", () => openModal(p));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(p);
        }
      });

      grid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  renderProjects("all");

  // Modal logic
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");
  const modalCategory = document.getElementById("modal-category");
  const modalPeriod = document.getElementById("modal-period");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalPreview = document.getElementById("modal-preview");
  const modalVideo = document.getElementById("modal-video");
  const modalPreviewFrame = document.getElementById("modal-preview-frame");
  const modalGallery = document.getElementById("modal-gallery");
  const modalRepoLink = document.getElementById("modal-repo-link");
  const modalDemoLink = document.getElementById("modal-demo-link");
  let lastFocused = null;

  function stopModalVideo() {
    if (!modalVideo) return;
    modalVideo.pause();
    modalVideo.currentTime = 0;
    modalVideo.removeAttribute("src");
    modalVideo.removeAttribute("poster");
    modalVideo.load();
  }

  function setModalMedia(item, fallbackIsContain) {
    if (item.type === "video" && modalVideo) {
      modalPreview?.classList.add("hidden");
      modalPreviewFrame?.classList.remove("is-portrait-frame");
      modalVideo.classList.remove("hidden");
      if (item.poster) modalVideo.poster = item.poster;
      modalVideo.src = item.src;
      modalVideo.setAttribute("aria-label", item.alt || "Project video");
      modalVideo.load();
    } else if (modalPreview) {
      stopModalVideo();
      modalVideo?.classList.add("hidden");
      modalPreview.classList.remove("hidden");
      modalPreview.src = item.src;
      modalPreview.alt = item.alt || "";
      modalPreview.classList.toggle("is-portrait", Boolean(item.portrait));
      modalPreview.classList.toggle("is-contain", Boolean(fallbackIsContain));
      modalPreviewFrame?.classList.toggle("is-portrait-frame", Boolean(item.portrait));
    }
  }

  function openModal(project) {
    lastFocused = document.activeElement;
    modalCategory.textContent = project.categoryLabel;
    modalPeriod.textContent = project.period;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    const firstItem =
      Array.isArray(project.gallery) && project.gallery.length > 0
        ? project.gallery[0]
        : { type: "image", src: project.image, alt: project.imageAlt || project.title, portrait: false };

    setModalMedia(firstItem, firstItem.type !== "video" && project.imageFit === "contain");

    if (modalGallery) {
      if (Array.isArray(project.gallery) && project.gallery.length > 1) {
        modalGallery.innerHTML = "";
        project.gallery.forEach((item, idx) => {
          const thumbBtn = document.createElement("button");
          thumbBtn.type = "button";
          thumbBtn.className = "gallery-thumb" + (idx === 0 ? " active" : "");
          thumbBtn.setAttribute("aria-label", item.alt);
          const thumbSrc = item.type === "video" ? item.poster || project.image : item.src;
          const playOverlay = item.type === "video"
            ? `<span class="gallery-thumb-play" aria-hidden="true">&#9654;</span>`
            : "";
          thumbBtn.innerHTML = `<img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(item.alt)}" />${playOverlay}`;
          thumbBtn.addEventListener("click", () => {
            modalGallery.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("active"));
            thumbBtn.classList.add("active");
            setModalMedia(item, idx === 0 && item.type !== "video" && project.imageFit === "contain");
          });
          modalGallery.appendChild(thumbBtn);
        });
        modalGallery.classList.remove("hidden");
      } else {
        modalGallery.innerHTML = "";
        modalGallery.classList.add("hidden");
      }
    }

    if (modalRepoLink) {
      modalRepoLink.href = project.repoUrl || "https://github.com/dassiw";
      modalRepoLink.innerHTML =
        project.repoUrl && project.repoUrl !== "https://github.com/dassiw"
          ? "View Repository &rarr;"
          : "View GitHub Profile &rarr;";
    }

    if (modalDemoLink) {
      if (project.demoUrl) {
        modalDemoLink.href = project.demoUrl;
        modalDemoLink.innerHTML = `${escapeHtml(project.demoLabel || "Live Demo")} &rarr;`;
        modalDemoLink.classList.remove("hidden");
      } else {
        modalDemoLink.classList.add("hidden");
      }
    }

    modalHighlights.innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    modalTags.innerHTML = project.tags
      .map((t) => `<li>${escapeHtml(t)}</li>`)
      .join("");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (modal.classList.contains("hidden")) return;
    stopModalVideo();
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  modalClose?.addEventListener("click", closeModal);
  modalDismiss?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Click-to-copy email with toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
