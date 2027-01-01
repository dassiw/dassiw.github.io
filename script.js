(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "horixon",
      col: 1,
      title: "project horixon",
      period: "feb – sep 2025",
      award: "1st place & unesco special nomination",
      cover: "./assets/projects/horixon-drone.jpg",
      coverAlt: "Project horiXon custom quadcopter outdoor hardware photo",
      gallery: [
        {
          src: "./assets/projects/horixon-drone.jpg",
          alt: "Project horiXon quadcopter outdoor hardware photo",
          portrait: false
        },
        {
          src: "./assets/projects/horixon-cover.svg",
          alt: "Project horiXon system architecture schematic",
          portrait: false
        }
      ],
      summary:
        "co-founded and led engineering for a custom x-frame autonomous quadcopter built for search-and-rescue and environmental monitoring in collaboration with a nazarbayev university phd lab.",
      details:
        "designed with high-clearance landing gear, a top-mounted avionics and gps stack, an under-slung camera/sensor payload mount, and 3d-printed modular components — validated through outdoor motor arming and propeller spin-up field tests.",
      highlights: [
        "1st place at republican \"daryn\" scientific projects competition (school stage).",
        "unesco special nomination for most socially impactful project (23 teams, 15 schools, 4 countries).",
        "integrated raspberry pi 5 companion computer with pixhawk 6c mini (ardupilot/px4), tfmini-s lidar ranging, real-time cv/ai inference, and aruco marker navigation.",
        "conducted outdoor motor arming and propeller spin-up tests to verify propulsion stability, vibration balance, and payload clearance.",
        "iterated 3d-printed modular airframe parts alongside a nazarbayev university phd lab."
      ],
      tags: ["raspberry pi 5", "pixhawk 6c mini", "ardupilot / px4", "tfmini-s lidar", "computer vision", "aruco", "3d printing"],
      links: [
        { label: "github profile", url: "https://github.com/dassiw" }
      ]
    },
    {
      id: "hanflow",
      col: 2,
      title: "hanflow topik",
      period: "2025 – present",
      award: "google play ready",
      cover: "./assets/projects/hanflow-cover.png",
      coverAlt: "HanFlow TOPIK Google Play feature graphic",
      gallery: [
        { src: "./assets/projects/hanflow-cover.png", alt: "HanFlow TOPIK overview", portrait: false },
        { src: "./assets/projects/hanflow-exams.png", alt: "HanFlow TOPIK practice exams screen", portrait: true },
        { src: "./assets/projects/hanflow-flashcards.png", alt: "HanFlow TOPIK SM-2 flashcards screen", portrait: true },
        { src: "./assets/projects/hanflow-ai.png", alt: "HanFlow TOPIK AI explanation screen", portrait: true }
      ],
      summary:
        "independently designed, built, and packaged a 100% offline-capable korean language and topik exam-prep app for android and web using react, typescript, and capacitor.",
      details:
        "combines real past topik papers, continuous official niied listening audio, anki spaced-repetition decks, grammar and writing guides, and an offline dictionary.",
      highlights: [
        "90 exam sets (2,364 unique official & curated questions) including 24 full-length combined mock simulators with omr answer sheets.",
        "8,762+ flashcards across 11 decks powered by spaced repetition (4 curated + 7 imported anki decks).",
        "52,000+ entry offline korean dictionary with automatic inflection resolution and task-aware offline explanations.",
        "built once with react + typescript + vite + tailwind css v4 and packaged via capacitor 8 for android and web."
      ],
      tags: ["react 19", "typescript", "capacitor 8", "vite 6", "android / web", "sm-2 srs", "offline-first"],
      links: [
        { label: "preparefortopik (public repo)", url: "https://github.com/dassiw/preparefortopik" },
        { label: "privacy policy / app info", url: "https://dassiw.github.io/hanflow-topik-privacy/" }
      ]
    },
    {
      id: "purikura",
      col: 1,
      title: "purikura online photobooth",
      period: "2025 – present",
      award: null,
      cover: "./assets/projects/purikura-cover.png",
      coverAlt: "Purikura Online Photobooth live interface screenshot",
      gallery: [
        { src: "./assets/projects/purikura-cover.png", alt: "Purikura Online Photobooth interface", portrait: false }
      ],
      summary:
        "peer-to-peer korean/japanese-style (purikura / life4cuts) collaborative web photobooth for in-person hangouts and remote split-screen sessions.",
      details:
        "send a ?room=XXXXXX invite link to shoot together across two devices with live multiplayer cursors, synchronized countdowns, and automatic side-by-side stitching — all in the browser.",
      highlights: [
        "together (single webcam) and remote split-screen (webrtc / peerjs) modes with hybrid solo/group toggle.",
        "classic 4-cut, 6-cut, and 2-cut polaroid layouts plus 24 customizable canva photobooth templates.",
        "6 photo filters, 14 draggable/resizable/rotatable svg stickers, captions, date stamps, and 16 illustrated pose prompts.",
        "client-side html5 canvas compositing with instant png, animated gif (gifenc), and clipboard export."
      ],
      tags: ["react 18", "typescript", "webrtc / peerjs", "html5 canvas", "gifenc", "png / gif export"],
      links: [
        { label: "live demo", url: "https://online-photobooth-alpha.vercel.app" },
        { label: "source code", url: "https://github.com/dassiw/online-photobooth" }
      ]
    },
    {
      id: "perform",
      col: 2,
      title: "perform — focus & timelapse",
      period: "dec 2026 – present",
      award: "react native / expo",
      cover: "./assets/projects/perform-cover.svg",
      coverAlt: "Perform mobile focus camera, timelapse editor, and 13-week analytics heatmap preview",
      gallery: [
        { src: "./assets/projects/perform-cover.svg", alt: "Perform app overview", portrait: false }
      ],
      summary:
        "cross-platform social focus and timelapse accountability app combining an adaptive camera, flexible timers, post-session editing, analytics heatmaps, and supabase study groups.",
      details:
        "engineered for distraction-free studying with pure-black oled blackout power saving and crash-safe checkpointing.",
      highlights: [
        "adaptive timelapse sampling (3s → 8s → 18s → 32s) with pure-black oled blackout mode, display dimming, and 15-second crash-safe asyncstorage checkpointing.",
        "stopwatch, goal timer (gold svg ring), and pomodoro modes with leave-to-pause grace windows, local alerts, and spotify-safe expo-audio mixing.",
        "post-session timelapse editor with 0.5×–4× speed, trimming, rotation, expo-blur privacy boxes, stickers, and 6 telemetry stat overlay presets.",
        "13-week focus heatmap, sage-green weekly bar chart, 25m × 3d consistency streaks, zen solo mode, leaderboards, and supabase messaging."
      ],
      tags: ["react native", "expo router", "typescript", "supabase", "expo-camera", "asyncstorage"],
      links: [
        { label: "repository", url: "https://github.com/dassiw/perform" }
      ]
    },
    {
      id: "yt-subtitles",
      col: 1,
      title: "youtube dual subtitles + flashcards",
      period: "2025 – present",
      award: "chrome mv3 · mit",
      cover: "./assets/projects/yt-subtitles-cover.svg",
      coverAlt: "YouTube Dual Subtitles and Flashcards Chrome extension preview",
      gallery: [
        { src: "./assets/projects/yt-subtitles-cover.svg", alt: "YouTube Dual Subtitles extension preview", portrait: false }
      ],
      summary:
        "chrome manifest v3 extension displaying simultaneous korean and english subtitles on youtube, with click-to-translate word cards, spaced-repetition review, and a new tab korean mini-lesson.",
      details:
        "all flashcards and folders stay local in chrome.storage.local with zero external accounts required.",
      highlights: [
        "dual-subtitle overlay on youtube.com/watch with fallback chain: real youtube track → youtube auto-translation → google translate web endpoint.",
        "click any word to auto-pause and view hangul, romanization, translation, context sentence, and save to a folder.",
        "20-word korean mini-lesson on every new tab with native pronunciation audio (keys 1/2) and quick save (key 3).",
        "dedicated review page with 4-level spaced repetition (45s / 3m / 10m / 1d → 1w → 1m) and folder management."
      ],
      tags: ["chrome mv3", "javascript", "browser apis", "spaced repetition", "edtech"],
      links: [
        { label: "source code (korean.me)", url: "https://github.com/dassiw/korean.me" }
      ]
    },
    {
      id: "sye2066",
      col: 2,
      title: "startup process modeling (sye2066)",
      period: "2026 · cityuhk",
      award: "systems engineering",
      cover: "./assets/projects/sye2066-cover.svg",
      coverAlt: "SYE2066 baseline to redesigned startup workflow diagram",
      gallery: [
        { src: "./assets/projects/sye2066-cover.svg", alt: "SYE2066 workflow redesign diagram", portrait: false }
      ],
      summary:
        "academic systems engineering study modeling startup operational workflows and applying heuristic redesign methods to streamline execution.",
      details:
        "completed as part of cityuhk's process management course (sye2066) in the beng intelligent manufacturing engineering programme.",
      highlights: [
        "mapped and analyzed real-world startup workflow structures and bottlenecks.",
        "applied structured heuristic redesign techniques to improve flow and reliability.",
        "grounded in intelligent manufacturing and engineering systems design coursework."
      ],
      tags: ["process modeling", "heuristic redesign", "systems engineering", "sye2066"],
      links: [
        { label: "github profile", url: "https://github.com/dassiw" }
      ]
    }
  ];

  const mainEl = document.getElementById("main");
  const navLinks = document.querySelectorAll(".aboutlinks[data-route]");

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setActiveNav(routeKey) {
    navLinks.forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-route") === routeKey);
    });
  }

  function renderWork() {
    setActiveNav("work");
    const col1 = PROJECTS.filter((p) => p.col === 1);
    const col2 = PROJECTS.filter((p) => p.col === 2);

    const cardHtml = (p) => `
      <a class="bbox" href="#/${esc(p.id)}" aria-label="${esc(p.title)}">
        <figure>
          <img src="${esc(p.cover)}" alt="${esc(p.coverAlt)}" loading="lazy" />
          <figcaption>
            <p><span class="arrow" aria-hidden="true">↖ </span>${esc(p.title)}</p>
          </figcaption>
        </figure>
      </a>
    `;

    mainEl.innerHTML = `
      <div id="work-stuff">
        <div id="col1">${col1.map(cardHtml).join("")}</div>
        <div id="col2">${col2.map(cardHtml).join("")}</div>
      </div>
    `;
  }

  function renderProject(project) {
    setActiveNav("work");

    const landscape = project.gallery.filter((g) => !g.portrait);
    const portraits = project.gallery.filter((g) => g.portrait);

    const galleryHtml = [
      ...landscape.map(
        (g) => `<img class="detail-img" src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" />`
      ),
      portraits.length
        ? `<div class="portrait-row">${portraits
            .map(
              (g) =>
                `<img class="detail-img is-portrait" src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" />`
            )
            .join("")}</div>`
        : ""
    ].join("");

    const linksHtml = project.links
      .map(
        (l) =>
          `<a class="extlink" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
      )
      .join("");

    const highlightsHtml = project.highlights
      .map((h) => `<p class="bullet">${esc(h)}</p>`)
      .join("");

    const stamp = project.award
      ? `~ ${project.period} · ${project.award}`
      : `~ ${project.period}`;

    mainEl.innerHTML = `
      <section id="content">
        <h3>${esc(project.title)}</h3>
        <div class="prose-block">${esc(project.summary)}</div>
        <div class="prose-block">${esc(project.details)}</div>

        ${galleryHtml}

        <ul class="plain-list">
          <li>key highlights</li>
        </ul>
        <div class="sub-body">${highlightsHtml}</div>

        <ul class="plain-list">
          <li>tech stack</li>
        </ul>
        <div class="tag-inline">${esc(project.tags.join(" · "))}</div>

        <ul class="plain-list">
          <li>links</li>
        </ul>
        <div class="ext-row" style="margin-top: 4px;">${linksHtml}</div>

        <div class="detail-footer">
          <span class="metadata">${esc(stamp)}</span>
          <a class="back-link" href="#/">← back to work</a>
        </div>
      </section>
    `;
  }

  function renderInfo() {
    setActiveNav("info");
    mainEl.innerHTML = `
      <section class="inner">
        <h3>info</h3>
        <h2>
          daniil (daniel) yugai is a year 1 beng intelligent manufacturing engineering student at
          city university of hong kong (cityuhk), awarded a full-tuition entrance scholarship.
          originally from astana, kazakhstan, he builds practical hardware and software — from an
          autonomous lidar-guided quadcopter to offline edtech apps and real-time webrtc tools.
        </h2>
        <h2>
          always happy to talk about autonomous robotics, edge ai, software engineering, or
          internship collaborations in hong kong and beyond.
        </h2>

        <div class="ext-row">
          <a class="extlink" href="./CV_YUGAI_Daniil.pdf" download="CV_YUGAI_Daniil.pdf">cv (pdf) ↗</a>
          <a class="extlink" href="https://github.com/dassiw" target="_blank" rel="noopener noreferrer">github ↗</a>
        </div>
        <div class="ext-row" style="margin-top: 10px;">
          <button class="copy-btn" type="button" data-copy="dyugai2-c@my.cityu.edu.hk">dyugai2-c@my.cityu.edu.hk</button>
          <button class="copy-btn" type="button" data-copy="daniil.yugai111@gmail.com">daniil.yugai111@gmail.com</button>
          <span class="copy-note" id="copy-note" aria-live="polite"></span>
        </div>

        <ul class="plain-list">
          <li>hardware &amp; robotics</li>
        </ul>
        <div class="tag-inline">raspberry pi 5 · pixhawk 6c mini · ardupilot / px4 · tfmini-s lidar · aruco navigation · 3d printing</div>

        <ul class="plain-list">
          <li>software &amp; web</li>
        </ul>
        <div class="tag-inline">python · react 18 / 19 · react native / expo · typescript · webrtc / peerjs · html5 canvas · capacitor · chrome extensions (mv3)</div>

        <ul class="plain-list">
          <li>ai &amp; tools</li>
        </ul>
        <div class="tag-inline">computer vision &amp; ml (colab) · supabase · telegram bots · google apps script · git / github · microsoft office</div>

        <ul class="plain-list">
          <li>languages</li>
        </ul>
        <div class="sub-body">
          <div class="lang-row"><span>russian</span><span class="metadata" style="margin:0;">native</span></div>
          <div class="lang-row"><span>english</span><span class="metadata" style="margin:0;">ielts 7.5 (c1)</span></div>
          <div class="lang-row"><span>kazakh</span><span class="metadata" style="margin:0;">conversational</span></div>
          <div class="lang-row"><span>korean</span><span class="metadata" style="margin:0;">topik ii lv. 3</span></div>
        </div>

        <ul class="plain-list">
          <li>interests</li>
        </ul>
        <div class="tag-inline">autonomous uavs &amp; robotics · hiking · dragon boat · boxing · language learning · dombra · korean cuisine &amp; photography</div>

        <ul class="plain-list">
          <li>about the site</li>
        </ul>
        <div class="sub-body">
          <p>
            static html, css, and vanilla javascript hosted on github pages. typeset in
            ibm plex sans, courier prime, and pixelify sans. zero tracking, zero build step.
          </p>
          <span class="metadata">~ © ${new Date().getFullYear()} daniil (daniel) yugai · hong kong</span>
        </div>
      </section>
    `;

    mainEl.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        const note = document.getElementById("copy-note");
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = value;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        if (note) {
          note.textContent = `copied: ${value}`;
          setTimeout(() => {
            if (note.textContent === `copied: ${value}`) note.textContent = "";
          }, 2200);
        }
      });
    });
  }

  function renderExperience() {
    setActiveNav("experience");
    mainEl.innerHTML = `
      <section class="inner">
        <h3>experience</h3>

        <ul class="plain-list">
          <li class="first-sub">cityuhk — sustainability frontiers conference</li>
        </ul>
        <div class="sub-body">
          <span class="metadata" style="margin-bottom:8px;">nov 2026 · hong kong (kerry hotel) · student helper (stage)</span>
          <p class="bullet">managed stage operations for a 2-day international summit featuring 29 talks across 14 universities.</p>
          <p class="bullet">coordinated speaker standby, time-keeping cue cards, microphone and slide checks with av teams, certificate handovers, and gala dinner stage logistics.</p>
        </div>

        <ul class="plain-list">
          <li>independent software developer</li>
        </ul>
        <div class="sub-body">
          <span class="metadata" style="margin-bottom:8px;">2025 – present · hong kong / virtual · mobile, web &amp; edtech</span>
          <p class="bullet">built <strong>hanflow topik</strong> (react, typescript, capacitor android/web), an offline korean exam-prep app with 90 exam sets and 8,762+ flashcards.</p>
          <p class="bullet">developed <strong>purikura online photobooth</strong> (react 18, webrtc/peerjs, html5 canvas) with remote split-screen sync, 24 templates, and png/gif export, plus a chrome mv3 youtube dual-subtitle flashcard extension.</p>
        </div>

        <ul class="plain-list">
          <li>project horixon (autonomous ai rescue drone)</li>
        </ul>
        <div class="sub-body">
          <span class="metadata" style="margin-bottom:8px;">feb – sep 2025 · astana, kazakhstan · co-founder &amp; lead engineer</span>
          <p class="bullet">won 1st place at republican "daryn" scientific projects competition (school stage) and unesco special nomination for most socially impactful project (23 teams, 15 schools, 4 countries).</p>
          <p class="bullet">built an autonomous quadcopter integrating raspberry pi 5, pixhawk 6c mini (ardupilot/px4), tfmini-s lidar, real-time cv/ai, aruco navigation, and a 3d-printed modular frame with a nazarbayev university phd lab.</p>
        </div>

        <ul class="plain-list">
          <li>schoolhouse.world (founded by khan academy)</li>
        </ul>
        <div class="sub-body">
          <span class="metadata" style="margin-bottom:8px;">mar 2024 – present · virtual · certified peer tutor</span>
          <p class="bullet">tutored 19 learners across 11 countries (top 10% global reach) across 10 live sat prep sessions totaling 12+ hours.</p>
          <p class="bullet">earned 31 positive peer ratings (9 "super helpful" commendations) and authored an 8-week sat math curriculum with desmos guides.</p>
        </div>

        <ul class="plain-list">
          <li>new york academy of sciences (the junior academy)</li>
        </ul>
        <div class="sub-body">
          <span class="metadata" style="margin-bottom:8px;">aug 2024 – jun 2025 · virtual · international research member</span>
          <p class="bullet">collaborated with global peers on the ethical ai challenge researching algorithmic bias and responsible ai deployment.</p>
          <p class="bullet">integrated an interactive ai chatbot on telegram and coordinated agile task allocation across international time zones.</p>
        </div>
      </section>
    `;
  }

  function renderCredentials() {
    setActiveNav("credentials");
    mainEl.innerHTML = `
      <section class="inner">
        <h3>credentials</h3>

        <ul class="plain-list">
          <li class="first-sub">education</li>
        </ul>
        <div class="sub-body">
          <p><strong>city university of hong kong</strong> — beng in intelligent manufacturing engineering (year 1)</p>
          <span class="metadata" style="margin-bottom:6px;">sep 2026 – jun 2030 · full-tuition entrance scholarship · college of engineering (sye)</span>
          <p class="bullet">relevant coursework: process management (sye2066 — startup workflow modeling &amp; heuristic redesign); engineering systems design.</p>

          <p style="margin-top:20px;"><strong>nazarbayev intellectual school (nis)</strong> — grade 12 certificate (uk naric gce a-level eq.)</p>
          <span class="metadata" style="margin-bottom:6px;">sep 2020 – jun 2026 · astana, kazakhstan · cgpa 4.82 / 5.00</span>
          <p class="bullet">final external exams: a* physics · a mathematics · a computer science (top marks in programming &amp; economics).</p>
          <p class="bullet">standardized tests: sat 1510/1600 (superscore math 790, r&amp;w 720) · ielts academic 7.5 (l 9.0, r 8.5).</p>
        </div>

        <ul class="plain-list">
          <li>certifications &amp; training</li>
        </ul>
        <div class="sub-body">
          <p class="bullet"><strong>kaist it &amp; ai training course</strong> — kaist global leadership center (aug 2025)</p>
          <p class="bullet"><strong>the junior academy member</strong> — new york academy of sciences (2024–2025)</p>
          <p class="bullet"><strong>certified peer tutor</strong> — schoolhouse.world (2025)</p>
          <p class="bullet"><strong>k-hed online courses</strong> — niied &amp; kongju national university (2022)</p>
        </div>

        <ul class="plain-list">
          <li>hackathons, olympiads &amp; leadership</li>
        </ul>
        <div class="sub-body">
          <p class="bullet"><strong>decentrathon 4.0</strong> — ai indrive track (sep 2025)</p>
          <p class="bullet"><strong>kazakhstan economics olympiad</strong> — national round qualifier, top 198/1,322 (76 schools, 2025)</p>
          <p class="bullet"><strong>climatescience olympiad</strong> — semi-finalist (2024)</p>
          <p class="bullet"><strong>"ak bota" national olympiad</strong> — 3rd place (2024) · <strong>nis c++ olympiad</strong> — 2nd place (2022)</p>
          <p class="bullet"><strong>okfriends homecoming teens camp</strong> — 4× selected, south korea (2023–2025)</p>
        </div>
      </section>
    `;
  }

  function router() {
    const rawHash = window.location.hash || "#/";
    const route = rawHash.replace(/^#\/?/, "").replace(/\/+$/, "").toLowerCase();

    if (route === "" || route === "work") {
      renderWork();
    } else if (route === "info") {
      renderInfo();
    } else if (route === "experience") {
      renderExperience();
    } else if (route === "credentials") {
      renderCredentials();
    } else {
      const project = PROJECTS.find((p) => p.id === route);
      if (project) {
        renderProject(project);
      } else {
        renderWork();
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", router);
  router();
})();
