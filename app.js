(function () {
  "use strict";

  /* 1. Verified PLP College Data (Crisp Copy, Official Emails & Mother Orgs) */
  const COLLEGES = {
    coed: {
      img: "assets/college-coed.webp",
      code: "Teacher Education",
      title: "College of Education",
      summary: "Prepares licensed elementary and secondary teachers grounded in pedagogical research and Pasig City public school practicum.",
      highlight: "Sept 2026 LET: 95.00% Secondary (133 passers), 88.46% Elementary (46 passers), 4 national topnotchers.",
      mission: "To prepare future teachers imbued with Philippine ideals, pedagogical mastery, research competence, and community service.",
      email: "inquiry@plpasig.edu.ph",
      org: "PLP Educators Circle & League of Generalists",
      links: [
        { label: "Find PLP Education on Facebook", href: "https://www.facebook.com/search/pages/?q=PLP+College+of+Education" },
        { label: "PLP Official Facebook", href: "https://www.facebook.com/pamantasannglungsodngpasig" }
      ],
      degrees: [
        { name: "Bachelor in Elementary Education (BEEd)", detail: "Elementary and early childhood pedagogy, assessment, and practicum." },
        { name: "Bachelor in Secondary Education (BSEd)", detail: "Majors in English, Filipino, and Mathematics." }
      ]
    },
    cba: {
      img: "assets/college-cba.webp",
      code: "Accounting and Enterprise",
      title: "College of Business & Accountancy",
      summary: "Equips future CPAs, marketers, and entrepreneurs with ethical leadership for Pasig City enterprise growth.",
      highlight: "Oct 2026 CPALE: Six newly licensed Certified Public Accountants (including 4 first-time examinees).",
      mission: "To offer inclusive, interdisciplinary business and accountancy programs shaping ethical and civic-minded professionals.",
      email: "cba@plpasig.edu.ph",
      org: "JPIA PLP Local Chapter & CBA Student Council",
      links: [
        { label: "Find PLP JPIA on Facebook", href: "https://www.facebook.com/search/pages/?q=JPIA+Pamantasan+ng+Lungsod+ng+Pasig" },
        { label: "PLP Official Facebook", href: "https://www.facebook.com/pamantasannglungsodngpasig" }
      ],
      degrees: [
        { name: "Bachelor of Science in Accountancy (BSA)", detail: "Financial accounting, auditing, taxation, and CPA board preparation." },
        { name: "Bachelor of Science in Business Administration (BSBA)", detail: "Majors in Marketing Management and Entrepreneurship." }
      ]
    },
    con: {
      img: "assets/college-con.webp",
      code: "Healthcare and Clinical Practice",
      title: "College of Nursing",
      summary: "Delivers evidence-based clinical training and community health immersion for future Registered Nurses.",
      highlight: "Rank 1 Performing School in the Philippine Nurses Licensure Exam with 120 out of 120 passers (100%).",
      mission: "To deliver a responsive, evidence-based nursing curriculum in a culturally sensitive learning environment.",
      email: "con@plpasig.edu.ph",
      org: "PLP Student Nurses' Council",
      links: [
        { label: "Find PLP Nursing on Facebook", href: "https://www.facebook.com/search/pages/?q=PLP+College+of+Nursing" },
        { label: "PLP Official Facebook", href: "https://www.facebook.com/pamantasannglungsodngpasig" }
      ],
      degrees: [
        { name: "Bachelor of Science in Nursing (BSN)", detail: "Clinical nursing competencies, RLE hospital rotations, and public health." },
        { name: "Master of Arts in Nursing (MAN)", detail: "Graduate track in clinical specialization, administration, and health education." }
      ]
    },
    cas: {
      img: "assets/college-cas.webp",
      code: "Behavioral Sciences and General Education",
      title: "College of Arts & Science",
      summary: "Houses AB Psychology alongside the university General Education curriculum serving every undergraduate degree.",
      highlight: "Sept 2026 Boards: Pioneer Psychometricians batch posted a 94.12% passing rate (32 of 34 passers).",
      mission: "To cultivate critical inquiry, human understanding, and foundational scholarship across behavioral sciences and liberal arts.",
      email: "cas@plpasig.edu.ph",
      org: "PLP Psychological Society & CAS Student Council",
      links: [
        { label: "Find PLP CAS on Facebook", href: "https://www.facebook.com/search/pages/?q=PLP+College+of+Arts+and+Science" },
        { label: "PLP Official Facebook", href: "https://www.facebook.com/pamantasannglungsodngpasig" }
      ],
      degrees: [
        { name: "Bachelor of Arts in Psychology (AB Psychology)", detail: "Psychological assessment, behavioral research, and psychometrician preparation." },
        { name: "General Education Core", detail: "Foundational liberal arts, communication, social sciences, and mathematics." }
      ]
    },
    chm: {
      img: "assets/college-chm.webp",
      code: "Hospitality and Tourism Operations",
      title: "College of Hospitality Management",
      summary: "Trains Pasigueño scholars in hotel lodging operations, culinary production, events, and service leadership.",
      highlight: "Hands-on culinary laboratory training, hotel practicum partnerships, and events management.",
      mission: "To provide practical, industry-ready instruction and technical mastery for hotel, culinary, and tourism leadership.",
      email: "inquiry@plpasig.edu.ph",
      org: "CHM Student Council & Hospitality Society",
      links: [
        { label: "Find PLP Hospitality on Facebook", href: "https://www.facebook.com/search/pages/?q=PLP+College+of+Hospitality+Management" },
        { label: "PLP Official Facebook", href: "https://www.facebook.com/pamantasannglungsodngpasig" }
      ],
      degrees: [
        { name: "Bachelor of Science in Hospitality Management (BSHM)", detail: "Front office operations, culinary production, events, and tourism service." }
      ]
    },
    ccs: {
      img: "assets/college-ccs.webp",
      code: "Computing and ICT",
      title: "College of Computer Studies",
      summary: "Develops software engineers, systems analysts, and technopreneurs for Pasig City and the technology sector.",
      highlight: "Capstone software engineering, web architecture, and supervised industry internships (6th Floor Main Bldg).",
      mission: "To deliver computing education focused on software engineering, ICT research, and technopreneurship.",
      email: "comsoc@plpcomputersociety.org",
      org: "PLP Computer Society (PLP COMSOC)",
      links: [
        { label: "PLP COMSOC Website", href: "https://plpcomputersociety.org" },
        { label: "PLP COMSOC Facebook", href: "https://www.facebook.com/PLPCOMSOC" }
      ],
      degrees: [
        { name: "Bachelor of Science in Computer Science (BSCS)", detail: "Software Technology track, algorithms, complex systems, and computing research." },
        { name: "Bachelor of Science in Information Technology (BSIT)", detail: "Technopreneurship track, enterprise IT systems, and industry practicum." }
      ]
    },
    coe: {
      img: "assets/college-coe.webp",
      code: "Electronics Engineering",
      title: "College of Engineering",
      summary: "Trains licensed Electronics Engineers and Technicians for telecommunications, microelectronics, and automation.",
      highlight: "Oct 2026 Boards: Ranked 1st Nationwide ECTLE (100% first-timers, 28/28; Top 2 Albert M. Suson) & Rank 3 EELE (80%).",
      mission: "To equip engineering scholars with technical rigor and integrity to advance Pasig City and national industry.",
      email: "inquiry@plpasig.edu.ph",
      org: "IECEP PLP Student Chapter & Engineering Student Council",
      links: [
        { label: "Find IECEP PLP on Facebook", href: "https://www.facebook.com/search/pages/?q=IECEP+Pamantasan+ng+Lungsod+ng+Pasig" },
        { label: "PLP Official Facebook", href: "https://www.facebook.com/pamantasannglungsodngpasig" }
      ],
      degrees: [
        { name: "Bachelor of Science in Electronics Engineering (BSECE)", detail: "Microelectronics, Telecommunications, Computer, Power, and Instrumentation." }
      ]
    }
  };

  /* 2. Verified Real PLP News Stories (Self-Contained Reader, Zero External Redirect) */
  const STORIES = {
    let: {
      badge: "Education",
      date: "November 26, 2026",
      title: "Congratulations, New PLP Teachers!",
      img: "assets/news-let.webp",
      alt: "PLP September 2026 Licensure Examination for Teachers results and topnotchers banner",
      lead: "Pamantasan ng Lungsod ng Pasig celebrates 179 newly licensed professional teachers from the September 2026 Licensure Examination for Teachers (LET), led by four national board topnotchers.",
      stats: [
        { num: "95.00%", lbl: "Secondary Passing Rate (133 passers)" },
        { num: "88.46%", lbl: "Elementary Passing Rate (46 passers)" },
        { num: "4 Topnotchers", lbl: "National Board Placers" }
      ],
      bullets: [
        "Secondary Level Top 9: Dariane Myza G. Hermosura",
        "Secondary Level Top 10: Krisha Lyn V. Pagsolingan",
        "Elementary Level Top 10: Lei Ann Zdrew R. Ilidan and Esther Anne T. Ningas",
        "PLP Secondary passing rate (95.00%) beat the 75.90% national average, supported by the City Government of Pasig led by Mayor Vico Sotto and the Angat Pangarap Project with SEAOIL."
      ],
      collegeHref: "academics.html?college=coed",
      collegeLabel: "Explore College of Education"
    },
    cpa: {
      badge: "Accountancy",
      date: "November 5, 2026",
      title: "Six Newly Licensed Certified Public Accountants",
      img: "assets/news-cpa.webp",
      alt: "PLP College of Business and Accountancy October 2026 CPALE results banner",
      lead: "The College of Business and Accountancy honors six Pasigueño graduates who earned their licenses in the October 2026 Certified Public Accountant Licensure Examination (CPALE).",
      stats: [
        { num: "6 / 27", lbl: "Newly Licensed PLP CPAs" },
        { num: "4", lbl: "First-Time Exam Passers" },
        { num: "22.22%", lbl: "Overall Institutional Rate" }
      ],
      bullets: [
        "Six graduates from the BS Accountancy program passed the rigorous October 2026 national CPA boards.",
        "Four of the six passers cleared the licensure examination on their first attempt.",
        "The College of Business and Accountancy continues strengthening pre-board review and curriculum readiness for incoming BSA cohorts."
      ],
      collegeHref: "academics.html?college=cba",
      collegeLabel: "Explore Business and Accountancy"
    },
    ece: {
      badge: "Engineering",
      date: "October 24, 2026",
      title: "Tanglaw ng Tagumpay, Inhinyerong Pasigueño!",
      img: "assets/news-ece.webp",
      alt: "PLP College of Engineering October 2026 EELE Rank 3 and ECTLE Rank 1 Nationwide banner",
      lead: "PLP College of Engineering earned top national rankings in both the October 2026 Electronics Technician (ECTLE) and Electronics Engineer (EELE) Licensure Examinations.",
      stats: [
        { num: "Rank 1", lbl: "Nationwide in ECTLE (100% first-timers, 28/28)" },
        { num: "Rank 3", lbl: "Nationwide in EELE (80% overall, 24/30)" },
        { num: "2nd Place", lbl: "National Topnotcher: Albert M. Suson" }
      ],
      bullets: [
        "Ranked 1st among Top Performing Schools nationwide in the October 2026 Electronics Technician Licensure Exam with 100% first-time passers (28 out of 28) and 96% overall passing rate.",
        "Albert M. Suson placed 2nd nationwide in the October 2026 Electronics Technician Licensure Examination.",
        "Ranked 3rd among Top Performing Schools nationwide in the October 2026 Electronics Engineer Licensure Exam with 24 passers out of 30 examinees (80%)."
      ],
      collegeHref: "academics.html?college=coe",
      collegeLabel: "Explore College of Engineering"
    }
  };

  /* 3. Verified PLP Heritage Tabs (About Page) */
  const ABOUT_TABS = {
    history: {
      title: "Founded March 15, 1999 (Ordinance No. 11)",
      body: "On March 15, 1999, the Sangguniang Panlungsod ng Pasig enacted Ordinance No. 11, Series of 1999 establishing Pamantasan ng Lungsod ng Pasig under Article III, Sections 447, 458, and 468 of the Local Government Code of 1991 (R.A. 7160). Conceived under former Mayor Vicente P. Eusebio on the vision that the city serves as the campus, PLP received CHED authority and formally opened classes on June 14, 2000."
    },
    mission: {
      title: "University Mission",
      body: "To provide an inclusive and transformative education that empowers students to succeed in an ever-changing world. Through community engagement, PLP fosters a culturally diverse and globally aware learning environment equipping students with the knowledge, skills, and values needed for total human development."
    },
    vision: {
      title: "University Vision",
      body: "An empowered Pasig Community through excellent education focused on future-proofed student success and improved quality of life anchored on the common good in a multicultural world."
    },
    values: {
      title: "Core Values",
      body: "Academic Excellence, Cultural Identity, Peace Education, Sustainable Development, Social Equity and Responsibility, and Global Competitiveness."
    }
  };

  const SEARCH_INDEX = [
    { type: "Academics", title: "College of Computer Studies (CCS) & PLP COMSOC", detail: "BSCS, BSIT, comsoc@plpcomputersociety.org, plpcomputersociety.org", href: "academics.html?college=ccs" },
    { type: "Academics", title: "College of Engineering (COE) & IECEP PLP", detail: "BSECE, Rank 1 ECTLE and Rank 3 EELE Nationwide", href: "academics.html?college=coe" },
    { type: "Academics", title: "College of Education (COED)", detail: "BEEd, BSEd English, Filipino, Math (95% LET Secondary)", href: "academics.html?college=coed" },
    { type: "Academics", title: "College of Business & Accountancy (CBA) & JPIA", detail: "BSA, BSBA, cba@plpasig.edu.ph", href: "academics.html?college=cba" },
    { type: "Academics", title: "College of Nursing (CON)", detail: "BSN Rank 1 Performing School (120/120), MAN, con@plpasig.edu.ph", href: "academics.html?college=con" },
    { type: "Academics", title: "College of Arts & Science (CAS)", detail: "AB Psychology (94.12% Psychometricians), cas@plpasig.edu.ph", href: "academics.html?college=cas" },
    { type: "Academics", title: "College of Hospitality Management (CHM)", detail: "BS Hospitality Management (BSHM)", href: "academics.html?college=chm" },
    { type: "Organizations", title: "PLP Supreme Student Council (PSSC) & Lundayan", detail: "pssc@plpasig.edu.ph, Official Student Publication & Campus Governance", href: "academics.html#campus-orgs" },
    { type: "Downloads", title: "Freshman Admission Checklist (PDF)", detail: "Printable 5-year Pasig residency and Form 138/PSA checklist", href: "downloads/PLP-Freshman-Admission-Checklist.pdf" },
    { type: "Downloads", title: "Academic Programs & Organizations Catalog (PDF)", detail: "All 7 colleges, degrees, official emails, and mother orgs", href: "downloads/PLP-Academic-Programs-Catalog.pdf" },
    { type: "Downloads", title: "PLP Student Handbook Summary (PDF)", detail: "Conduct rules, COR policies, OSAS sas@plpasig.edu.ph, Library Facebook", href: "downloads/PLP-Student-Handbook-Summary.pdf" },
    { type: "Admissions", title: "Registrar Enrollment & Transferee Guide", detail: "registrar@plpasig.edu.ph, 4-step COR workflow, 36 units min, GWA 2.25+", href: "admissions.html#registrar" },
    { type: "Admissions", title: "CHED UniFAST & Student Support Offices", detail: "RA 10931 Free Tuition, OSAS, Library Facebook, Guidance, GAD, MIS, JPO", href: "admissions.html#campus-life" },
    { type: "News", title: "Congratulations, New PLP Teachers! (LET 2026)", detail: "179 new teachers, 95% Secondary, 4 national topnotchers", href: "news.html?story=let" },
    { type: "News", title: "Six Newly Licensed Certified Public Accountants", detail: "October 2026 CPALE passers from CBA", href: "news.html?story=cpa" },
    { type: "News", title: "Tanglaw ng Tagumpay, Inhinyerong Pasigueño!", detail: "Rank 1 ECTLE and Rank 3 EELE Nationwide", href: "news.html?story=ece" },
    { type: "About", title: "History, President's Message & Board of Regents", detail: "March 15, 1999 Charter, Mayor Vico Sotto, Dr. Glicerio Maningas", href: "about.html#governance" },
    { type: "About", title: "Data Privacy Notice (RA 10173) & Policies", detail: "NPC compliance, downloadable privacy notice & handbook PDF", href: "about.html#policies" },
    { type: "Contact", title: "Campus Map & Direct Inquiry Form", detail: "12-B Alcalde Jose, Pasig, (02) 8643-1014, inquiry@plpasig.edu.ph", href: "contact.html" }
  ];

  /* 4. Progressive Scroll Reveal */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && revealEls.length) {
    document.documentElement.classList.add("has-motion");
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "120px 0px 120px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* 4b. Gliding Category Pill Indicator & Orientation Sync */
  const glideSyncers = [];
  let glideTimer = null;
  function syncAllGlides() {
    glideSyncers.forEach(function (fn) { fn(); });
  }
  function scheduleGlideSync() {
    clearTimeout(glideTimer);
    glideTimer = setTimeout(syncAllGlides, 90);
  }
  window.addEventListener("resize", scheduleGlideSync, { passive: true });
  window.addEventListener("orientationchange", scheduleGlideSync, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllGlides).catch(function () {});
  }

  function initGlidingBar(container, btnSelector, activeCheck) {
    if (!container) return { sync: function () {} };
    const glide = document.createElement("span");
    glide.className = "tab-glide is-instant";
    glide.setAttribute("aria-hidden", "true");
    container.prepend(glide);
    container.classList.add("has-glide");

    function sync(instant, revealActive) {
      const btns = Array.from(container.querySelectorAll(btnSelector));
      const active = btns.find(activeCheck);
      if (!active || active.offsetWidth === 0) return;
      if (instant) {
        glide.classList.add("is-instant");
      } else {
        glide.classList.remove("is-instant");
      }
      glide.style.width = active.offsetWidth + "px";
      glide.style.height = active.offsetHeight + "px";
      glide.style.transform = "translate3d(" + active.offsetLeft + "px, " + active.offsetTop + "px, 0)";
      if (instant) {
        void glide.offsetWidth;
        glide.classList.remove("is-instant");
      }
      if (revealActive && container.scrollWidth > container.clientWidth) {
        const targetLeft = Math.max(0, active.offsetLeft - (container.clientWidth - active.offsetWidth) / 2);
        container.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
    }

    sync(true, false);
    glideSyncers.push(function () { sync(true, false); });
    return { sync: sync };
  }

  /* 5. Right-Edge Slide-Out Utility Dock + Header Scroll Elevation */
  const siteHeader = document.getElementById("top");
  if (siteHeader) {
    function syncHeaderShadow() {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    syncHeaderShadow();
    window.addEventListener("scroll", syncHeaderShadow, { passive: true });
  }
  const sideDock = document.getElementById("side-dock");
  const sideDockTab = document.getElementById("side-dock-tab");
  if (sideDock && sideDockTab) {
    sideDockTab.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = sideDock.classList.toggle("is-open");
      sideDockTab.setAttribute("aria-expanded", String(open));
      if (!open) sideDockTab.blur();
    });
    document.addEventListener("click", function (e) {
      if (sideDock.classList.contains("is-open") && !sideDock.contains(e.target)) {
        sideDock.classList.remove("is-open");
        sideDockTab.setAttribute("aria-expanded", "false");
        if (document.activeElement && sideDock.contains(document.activeElement)) {
          document.activeElement.blur();
        }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sideDock.classList.contains("is-open")) {
        sideDock.classList.remove("is-open");
        sideDockTab.setAttribute("aria-expanded", "false");
        sideDockTab.blur();
      }
    });
  }

  /* 6. System-Aware Dark Mode + Persistent Manual Toggle */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-toggle-label");
  const mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getEffectiveTheme() {
    const saved = localStorage.getItem("plp-theme-v3");
    if (saved === "light" || saved === "dark") return saved;
    return mediaDark && mediaDark.matches ? "dark" : "light";
  }

  function syncThemeUI(theme, persist) {
    const isDark = theme === "dark";
    if (persist) {
      root.setAttribute("data-theme", theme);
      localStorage.setItem("plp-theme-v3", theme);
    } else if (localStorage.getItem("plp-theme-v3")) {
      root.setAttribute("data-theme", theme);
    }
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(isDark));
    if (themeLabel) themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
  }

  syncThemeUI(getEffectiveTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = getEffectiveTheme() === "dark" ? "light" : "dark";
      syncThemeUI(next, true);
    });
  }
  if (mediaDark && mediaDark.addEventListener) {
    mediaDark.addEventListener("change", function () {
      if (!localStorage.getItem("plp-theme-v3")) syncThemeUI(getEffectiveTheme(), false);
    });
  }

  /* 7. Live Philippine Standard Time */
  const clockEl = document.getElementById("pst-clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila",
      month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit"
    }).format(now);
    clockEl.setAttribute("datetime", now.toISOString());
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* 8. Mobile Navigation Drawer */
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const closeDrawerBtn = document.getElementById("drawer-close");
  function openDrawer() {
    if (!drawer || !backdrop || !menuBtn) return;
    drawer.hidden = false; backdrop.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    closeDrawerBtn && closeDrawerBtn.focus();
  }
  function closeDrawer(refocus) {
    if (!drawer || !backdrop || !menuBtn) return;
    drawer.hidden = true; backdrop.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    if (refocus) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener("click", openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", function () { closeDrawer(true); });
  if (backdrop) backdrop.addEventListener("click", function () { closeDrawer(true); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && !drawer.hidden) closeDrawer(true);
  });
  const desktopMq = window.matchMedia ? window.matchMedia("(min-width: 66rem)") : null;
  if (desktopMq && desktopMq.addEventListener) {
    desktopMq.addEventListener("change", function (e) {
      if (e.matches && drawer && !drawer.hidden) closeDrawer(false);
    });
  }

  /* 9. Auto-Playing Full HD Campus Video with Hover Mute / Unmute Icon (Home) */
  const heroVideo = document.getElementById("plp-hero-video");
  const muteBtn = document.getElementById("video-mute-btn");
  const muteIconOff = document.getElementById("icon-vol-off");
  const muteIconOn = document.getElementById("icon-vol-on");

  if (heroVideo) {
    heroVideo.muted = true;

    function startHeroVideo() {
      if (heroVideo.dataset.src && !heroVideo.getAttribute("src")) {
        heroVideo.src = heroVideo.dataset.src;
      }
      const p = heroVideo.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }

    function markVideoReady() {
      heroVideo.classList.add("is-playing");
    }
    heroVideo.addEventListener("canplay", markVideoReady, { once: true });
    heroVideo.addEventListener("playing", markVideoReady, { once: true });

    if (document.readyState === "complete") {
      setTimeout(startHeroVideo, 450);
    } else {
      window.addEventListener("load", function () {
        setTimeout(startHeroVideo, 450);
      }, { once: true });
    }

    function syncMuteUI() {
      const muted = heroVideo.muted;
      if (muteBtn) {
        muteBtn.setAttribute("aria-pressed", String(!muted));
        muteBtn.setAttribute("aria-label", muted ? "Unmute campus video" : "Mute campus video");
      }
      if (muteIconOff) muteIconOff.toggleAttribute("hidden", !muted);
      if (muteIconOn) muteIconOn.toggleAttribute("hidden", muted);
    }

    function toggleMute() {
      heroVideo.muted = !heroVideo.muted;
      if (!heroVideo.muted && heroVideo.paused) {
        heroVideo.play().catch(function () {});
      }
      syncMuteUI();
    }

    if (muteBtn) muteBtn.addEventListener("click", toggleMute);
    heroVideo.addEventListener("click", toggleMute);
    syncMuteUI();
  }

  /* 10. Auto-Playing Smooth Horizontal Sliding Highlights Carousel + Swipe (Home) */
  const track = document.getElementById("carousel-track");
  const carouselShell = document.getElementById("highlights-carousel");
  if (track && carouselShell) {
    const slides = Array.from(track.querySelectorAll(".carousel-slide"));
    const dotsWrap = carouselShell.querySelector(".carousel-dots");
    const dots = Array.from(carouselShell.querySelectorAll(".slide-dot"));
    const carouselGlide = initGlidingBar(dotsWrap, ".slide-dot", function (d) {
      return d.getAttribute("aria-selected") === "true";
    });
    let current = 0;
    let timer = null;
    let initialized = false;

    function goToSlide(idx, userTriggered) {
      current = (idx + slides.length) % slides.length;
      track.style.transform = "translateX(-" + (current * 100) + "%)";
      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === current);
      });
      dots.forEach(function (d, i) {
        d.setAttribute("aria-selected", String(i === current));
      });
      carouselGlide.sync(!initialized, initialized);
      initialized = true;
    }

    function startAuto() {
      carouselShell.classList.remove("is-paused");
      if (timer) return;
      timer = setInterval(function () { goToSlide(current + 1, false); }, 4200);
    }

    function stopAuto() {
      carouselShell.classList.add("is-paused");
      if (timer) { clearInterval(timer); timer = null; }
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        stopAuto();
        goToSlide(Number(dot.dataset.slide || 0), true);
        startAuto();
      });
    });

    let touchX = 0;
    let touchY = 0;
    carouselShell.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) return;
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }, { passive: true });
    carouselShell.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        stopAuto();
        goToSlide(dx < 0 ? current + 1 : current - 1, true);
        startAuto();
      }
    }, { passive: true });

    carouselShell.addEventListener("mouseenter", stopAuto);
    carouselShell.addEventListener("mouseleave", startAuto);
    carouselShell.addEventListener("focusin", stopAuto);
    carouselShell.addEventListener("focusout", startAuto);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopAuto(); else startAuto();
    });

    goToSlide(0, false);
    startAuto();
  }

  /* 11. Seven Colleges Interactive Crest Tabs + Deep Link ?college= (Academics) */
  const crestTabs = Array.from(document.querySelectorAll("button.crest-card[data-college]"));
  if (crestTabs.length) {
    const spotPanel = document.getElementById("college-spotlight");
    const spotImg = document.getElementById("spot-img");
    const spotCode = document.getElementById("spot-code");
    const spotTitle = document.getElementById("spot-title");
    const spotSummary = document.getElementById("spot-summary");
    const spotMission = document.getElementById("spot-mission");
    const spotMissionWrap = document.getElementById("spot-mission-wrap");
    const spotHighlight = document.getElementById("spot-highlight");
    const spotDegrees = document.getElementById("spot-degrees");
    const spotEmail = document.getElementById("spot-email");
    const spotOrg = document.getElementById("spot-org");
    const spotLinks = document.getElementById("spot-links");
    let currentCollegeIdx = Math.max(0, crestTabs.findIndex(function (t) {
      return t.getAttribute("aria-selected") === "true";
    }));

    function selectCollege(key, focusTab, animate) {
      const data = COLLEGES[key];
      if (!data) return;
      const nextIdx = crestTabs.findIndex(function (t) { return t.dataset.college === key; });
      const dir = nextIdx >= currentCollegeIdx ? 1 : -1;
      if (nextIdx >= 0) currentCollegeIdx = nextIdx;

      crestTabs.forEach(function (tab) {
        const active = tab.dataset.college === key;
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focusTab) tab.focus();
      });
      if (spotPanel) {
        spotPanel.setAttribute("aria-labelledby", "tab-" + key);
      }
      if (spotImg) { spotImg.src = data.img; spotImg.alt = "Official seal of the " + data.title; }
      if (spotCode) spotCode.textContent = data.code;
      if (spotTitle) spotTitle.textContent = data.title;
      if (spotSummary) spotSummary.textContent = data.summary;
      if (spotHighlight) spotHighlight.textContent = data.highlight;
      if (spotMission) spotMission.textContent = data.mission;
      if (spotMissionWrap) spotMissionWrap.open = false;

      if (spotEmail) {
        spotEmail.textContent = data.email;
        spotEmail.href = "mailto:" + data.email;
      }
      if (spotOrg) spotOrg.textContent = data.org;
      if (spotLinks) {
        spotLinks.innerHTML = "";
        data.links.forEach(function (lk) {
          const a = document.createElement("a");
          a.className = "org-pill";
          a.href = lk.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = lk.label;
          spotLinks.appendChild(a);
        });
      }

      if (spotDegrees) {
        spotDegrees.innerHTML = "";
        data.degrees.forEach(function (d) {
          const box = document.createElement("div");
          box.className = "degree-box";
          const h4 = document.createElement("h4"); h4.textContent = d.name;
          const p = document.createElement("p"); p.textContent = d.detail;
          box.appendChild(h4); box.appendChild(p);
          spotDegrees.appendChild(box);
        });
      }
      if (spotPanel && animate !== false) {
        spotPanel.style.setProperty("--switch-dir", String(dir));
        spotPanel.classList.remove("is-entering");
        void spotPanel.offsetWidth;
        spotPanel.classList.add("is-entering");
      }
    }

    crestTabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        const key = tab.dataset.college;
        selectCollege(key, false, true);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "academics.html?college=" + key);
        }
      });
      tab.addEventListener("keydown", function (e) {
        let next = idx;
        if (e.key === "ArrowRight") next = (idx + 1) % crestTabs.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + crestTabs.length) % crestTabs.length;
        else return;
        e.preventDefault();
        selectCollege(crestTabs[next].dataset.college, true, true);
      });
    });

    document.querySelectorAll("[data-jump-college]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.dataset.jumpCollege;
        selectCollege(key, false, true);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "academics.html?college=" + key);
        }
        const section = document.getElementById("colleges");
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const params = new URLSearchParams(window.location.search);
    const requested = params.get("college");
    if (requested && COLLEGES[requested]) selectCollege(requested, false, false);
  }

  /* 12. Self-Contained Article Reader Modal & News Filters (News Page) */
  const articleDialog = document.getElementById("article-dialog");
  if (articleDialog) {
    const artBadge = document.getElementById("art-badge");
    const artDate = document.getElementById("art-date");
    const artTitle = document.getElementById("art-title");
    const artImg = document.getElementById("art-img");
    const artLead = document.getElementById("art-lead");
    const artStats = document.getElementById("art-stats");
    const artList = document.getElementById("art-list");
    const artCollegeLink = document.getElementById("art-college-link");
    const artClose = document.getElementById("close-article-btn");
    let lastTrigger = null;

    function openStory(key, trigger) {
      const s = STORIES[key];
      if (!s) return;
      lastTrigger = trigger || null;
      if (artBadge) artBadge.textContent = s.badge;
      if (artDate) artDate.textContent = s.date;
      if (artTitle) artTitle.textContent = s.title;
      if (artImg) { artImg.src = s.img; artImg.alt = s.alt; }
      if (artLead) artLead.textContent = s.lead;
      if (artStats) {
        artStats.innerHTML = "";
        s.stats.forEach(function (st) {
          const card = document.createElement("div");
          card.className = "stat-card";
          const n = document.createElement("div"); n.className = "stat-card__num"; n.textContent = st.num;
          const l = document.createElement("div"); l.className = "stat-card__lbl"; l.textContent = st.lbl;
          card.appendChild(n); card.appendChild(l);
          artStats.appendChild(card);
        });
      }
      if (artList) {
        artList.innerHTML = "";
        s.bullets.forEach(function (b) {
          const li = document.createElement("li"); li.textContent = b;
          artList.appendChild(li);
        });
      }
      if (artCollegeLink) {
        artCollegeLink.href = s.collegeHref;
        artCollegeLink.textContent = s.collegeLabel;
      }
      articleDialog.showModal();
      artClose && artClose.focus();
    }

    document.querySelectorAll("[data-story]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openStory(btn.dataset.story, btn);
      });
    });

    if (artClose) {
      artClose.addEventListener("click", function () {
        articleDialog.close();
        lastTrigger && lastTrigger.focus();
      });
    }
    articleDialog.addEventListener("click", function (e) {
      if (e.target === articleDialog) articleDialog.close();
    });

    const params = new URLSearchParams(window.location.search);
    const reqStory = params.get("story");
    if (reqStory && STORIES[reqStory]) {
      openStory(reqStory, null);
    }
  }

  const newsFilterBar = document.querySelector(".news-filter-bar");
  const newsFilterBtns = document.querySelectorAll("[data-news-filter]");
  const newsCards = document.querySelectorAll(".news-card");
  const newsGlide = initGlidingBar(newsFilterBar, "[data-news-filter]", function (b) {
    return b.getAttribute("aria-pressed") === "true";
  });
  newsFilterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cat = btn.dataset.newsFilter;
      newsFilterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      newsGlide.sync(false, true);
      let visibleIdx = 0;
      newsCards.forEach(function (card) {
        const show = cat === "all" || card.dataset.newsCat === cat;
        card.hidden = !show;
        card.classList.remove("is-filtered-in");
        if (show) {
          card.style.setProperty("--stagger", String(visibleIdx++));
          void card.offsetWidth;
          card.classList.add("is-filtered-in");
        }
      });
    });
  });

  /* 13. Campus Advisories Filter + Honest Events Empty State (News Page) */
  const advFilterBar = document.querySelector(".filter-bar");
  const advBtns = document.querySelectorAll("[data-adv-filter]");
  if (advBtns.length) {
    const advCards = document.querySelectorAll(".notice-card");
    const advEmpty = document.getElementById("advisories-empty");
    const advCount = document.getElementById("advisories-count");
    const advReset = document.getElementById("reset-advisories-btn");
    const advGlide = initGlidingBar(advFilterBar, "[data-adv-filter]", function (b) {
      return b.getAttribute("aria-pressed") === "true";
    });

    function filterAdv(cat) {
      let shown = 0;
      advBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.advFilter === cat)); });
      advGlide.sync(false, true);
      advCards.forEach(function (c) {
        const ok = cat === "all" || c.dataset.advCat === cat;
        c.hidden = !ok;
        c.classList.remove("is-filtered-in");
        if (ok) {
          c.style.setProperty("--stagger", String(shown));
          shown += 1;
          void c.offsetWidth;
          c.classList.add("is-filtered-in");
        }
      });
      if (advEmpty) {
        advEmpty.hidden = shown > 0;
        advEmpty.classList.remove("is-filtered-in");
        if (shown === 0) {
          advEmpty.style.setProperty("--stagger", "0");
          void advEmpty.offsetWidth;
          advEmpty.classList.add("is-filtered-in");
        }
      }
      if (advCount) {
        advCount.textContent = shown === 0
          ? "No active notices in this category."
          : "Showing " + shown + " active " + (shown === 1 ? "notice." : "notices.");
      }
    }
    advBtns.forEach(function (b) { b.addEventListener("click", function () { filterAdv(b.dataset.advFilter); }); });
    if (advReset) advReset.addEventListener("click", function () { filterAdv("all"); });
  }

  /* 14. About PLP Tabs (About Page) */
  const aboutTabsWrap = document.querySelector(".about-tabs");
  const aboutBtns = Array.from(document.querySelectorAll(".about-tab"));
  if (aboutBtns.length) {
    const aboutPanel = document.getElementById("about-panel");
    const aboutTitle = document.getElementById("about-panel-title");
    const aboutBody = document.getElementById("about-panel-body");
    const aboutGlide = initGlidingBar(aboutTabsWrap, ".about-tab", function (b) {
      return b.getAttribute("aria-selected") === "true";
    });
    let currentAboutIdx = Math.max(0, aboutBtns.findIndex(function (b) {
      return b.getAttribute("aria-selected") === "true";
    }));
    aboutBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        const d = ABOUT_TABS[btn.dataset.about];
        if (!d) return;
        const dir = idx >= currentAboutIdx ? 1 : -1;
        currentAboutIdx = idx;
        aboutBtns.forEach(function (b) {
          const act = b === btn;
          b.setAttribute("aria-selected", String(act));
          b.setAttribute("tabindex", act ? "0" : "-1");
        });
        aboutGlide.sync(false, true);
        if (aboutTitle) aboutTitle.textContent = d.title;
        if (aboutBody) aboutBody.textContent = d.body;
        if (aboutPanel) {
          aboutPanel.style.setProperty("--switch-dir", String(dir));
          aboutPanel.classList.remove("is-entering");
          void aboutPanel.offsetWidth;
          aboutPanel.classList.add("is-entering");
        }
      });
      btn.addEventListener("keydown", function (e) {
        let next = idx;
        if (e.key === "ArrowRight") next = (idx + 1) % aboutBtns.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + aboutBtns.length) % aboutBtns.length;
        else return;
        e.preventDefault();
        aboutBtns[next].click();
        aboutBtns[next].focus();
      });
    });
  }

  /* 15. On-Demand Interactive Google Map (Contact Page) */
  const loadMapBtn = document.getElementById("load-map-btn");
  const mapFacade = document.getElementById("map-facade");
  if (loadMapBtn && mapFacade) {
    loadMapBtn.addEventListener("click", function () {
      const iframe = document.createElement("iframe");
      iframe.src = "https://maps.google.com/maps?q=Pamantasan+ng+Lungsod+ng+Pasig,12-B+Alcalde+Jose,Pasig&t=&z=17&ie=UTF8&iwloc=&output=embed";
      iframe.title = "Interactive Google Map of Pamantasan ng Lungsod ng Pasig Campus";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      mapFacade.innerHTML = "";
      mapFacade.appendChild(iframe);
    });
  }

  /* 16. Cross-Page Accessible Search Dialog */
  const openSearchBtn = document.getElementById("open-search-btn");
  const closeSearchBtn = document.getElementById("close-search-btn");
  const searchDialog = document.getElementById("search-dialog");
  const searchInput = document.getElementById("campus-search-input");
  const searchResults = document.getElementById("search-results");
  const searchStatus = document.getElementById("search-status");
  const searchEmpty = document.getElementById("search-empty");
  const resetSearchBtn = document.getElementById("reset-search-btn");

  function renderSearch(q) {
    if (!searchResults) return;
    const term = (q || "").trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(function (it) {
      return !term || (it.type + " " + it.title + " " + it.detail).toLowerCase().includes(term);
    });
    searchResults.innerHTML = "";
    matches.forEach(function (item) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.className = "search-result-link";
      a.href = item.href;
      if (item.href.endsWith(".pdf")) a.setAttribute("download", "");
      a.addEventListener("click", function () {
        if (searchDialog && searchDialog.open) searchDialog.close();
      });
      a.innerHTML = '<span class="search-result-link__type"></span><span class="search-result-link__title"></span><span class="search-result-link__detail"></span>';
      a.querySelector(".search-result-link__type").textContent = item.type;
      a.querySelector(".search-result-link__title").textContent = item.title;
      a.querySelector(".search-result-link__detail").textContent = item.detail;
      li.appendChild(a);
      searchResults.appendChild(li);
    });
    if (searchEmpty) searchEmpty.hidden = matches.length > 0;
    if (searchStatus) {
      searchStatus.textContent = matches.length === 0
        ? "0 results for \"" + q.trim() + "\"."
        : "Showing " + matches.length + " matching campus " + (matches.length === 1 ? "page." : "pages.");
    }
  }
  if (openSearchBtn && searchDialog) {
    openSearchBtn.addEventListener("click", function () {
      renderSearch(searchInput ? searchInput.value : "");
      searchDialog.showModal();
      searchInput && searchInput.focus();
    });
  }
  if (closeSearchBtn && searchDialog) {
    closeSearchBtn.addEventListener("click", function () { searchDialog.close(); openSearchBtn && openSearchBtn.focus(); });
  }
  if (searchDialog) {
    searchDialog.addEventListener("click", function (e) { if (e.target === searchDialog) searchDialog.close(); });
  }
  if (searchInput) searchInput.addEventListener("input", function () { renderSearch(searchInput.value); });
  if (resetSearchBtn && searchInput) {
    resetSearchBtn.addEventListener("click", function () { searchInput.value = ""; renderSearch(""); searchInput.focus(); });
  }

  /* 17. Accessible Campus Inquiry Form + Pre-Select Office via ?office= (Contact Page) */
  const form = document.getElementById("inquiry-form");
  if (form) {
    const nameIn = document.getElementById("inq-name");
    const emailIn = document.getElementById("inq-email");
    const officeIn = document.getElementById("inq-office");
    const msgIn = document.getElementById("inq-message");
    const submitBtn = document.getElementById("inq-submit-btn");
    const statusBox = document.getElementById("inq-status");

    const params = new URLSearchParams(window.location.search);
    const reqOffice = params.get("office");
    if (reqOffice && officeIn) {
      Array.from(officeIn.options).forEach(function (opt) {
        if (opt.value.toLowerCase().includes(reqOffice.toLowerCase())) officeIn.value = opt.value;
      });
    }

    function setErr(el, id, msg) {
      const err = document.getElementById(id);
      if (!el || !err) return;
      if (msg) { el.setAttribute("aria-invalid", "true"); err.textContent = msg; err.hidden = false; }
      else { el.removeAttribute("aria-invalid"); err.textContent = ""; err.hidden = true; }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let bad = null;
      const n = nameIn.value.trim(), em = emailIn.value.trim(), m = msgIn.value.trim();
      if (!n) { setErr(nameIn, "inq-name-error", "Enter your full name."); bad = bad || nameIn; } else setErr(nameIn, "inq-name-error", "");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { setErr(emailIn, "inq-email-error", "Enter a valid email address (e.g. name@example.com)."); bad = bad || emailIn; } else setErr(emailIn, "inq-email-error", "");
      if (m.length < 10) { setErr(msgIn, "inq-message-error", "Write at least 10 characters for your inquiry."); bad = bad || msgIn; } else setErr(msgIn, "inq-message-error", "");
      if (bad) { bad.focus(); return; }

      submitBtn.disabled = true; submitBtn.textContent = "Preparing message...";
      statusBox.hidden = false; statusBox.textContent = "Preparing your message for " + officeIn.value + "...";

      setTimeout(function () {
        const officeEmails = {
          "Office of Admission": "admissions@plpasig.edu.ph",
          "University Registrar": "registrar@plpasig.edu.ph"
        };
        const toEmail = officeEmails[officeIn.value] || "inquiry@plpasig.edu.ph";
        const sub = encodeURIComponent("[PLP Inquiry - " + officeIn.value + "] from " + n);
        const bod = encodeURIComponent("Name: " + n + "\nEmail: " + em + "\nOffice: " + officeIn.value + "\n\nMessage:\n" + m);
        submitBtn.disabled = false; submitBtn.textContent = "Prepare Inquiry Email";
        statusBox.innerHTML = "";
        const st = document.createElement("strong"); st.textContent = "Ready for " + officeIn.value + ". ";
        const lk = document.createElement("a"); lk.href = "mailto:" + toEmail + "?subject=" + sub + "&body=" + bod;
        lk.textContent = "Open prefilled email to " + toEmail;
        statusBox.appendChild(st); statusBox.appendChild(lk);
      }, 220);
    });
  }
})();
