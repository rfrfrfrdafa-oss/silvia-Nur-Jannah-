/* ============================================================================
   KONFIGURASI DATA PORTOFOLIO — SILVIA NUR JANNAH
   Edit bagian PORTFOLIO_CONFIG di bawah ini untuk mengisi:
   1. Email & tautan media sosial resmi (ketika link sudah siap)
   2. Daftar proyek asli (saat ini berisi 3 contoh siap ganti)
   3. Daftar sertifikat & lisensi asli
   ============================================================================ */

const PORTFOLIO_CONFIG = {
  emailAddress: "silvia.nurjannah@contoh.email", // Ganti dengan alamat email asli Silvia

  socialLinks: {
    instagram: {
      label: "Instagram",
      handle: "@si1vi4a_",
      url: "https://www.instagram.com/si1vi4a_?knvt=aWV5dXlqZzZubGpt",
    },
    tiktok: {
      label: "TikTok",
      handle: "@silv1iaa_",
      url: "https://www.tiktok.com/@silv1iaa_",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "Silvia Nur Jannah (Link menyusul)",
      url: "", // Contoh: "https://linkedin.com/in/username"
    },
    email: {
      label: "Email",
      handle: "silvia.nurjannah@contoh.email (Menyusul)",
      url: "", // Contoh: "mailto:silvia@email.com"
    },
    whatsapp: {
      label: "WhatsApp",
      handle: "Kontak WhatsApp (Link menyusul)",
      url: "", // Contoh: "https://wa.me/628xxxxxxxxxx"
    },
    github: {
      label: "GitHub",
      handle: "github.com/silvia (Link menyusul)",
      url: "", // Contoh: "https://github.com/username"
    },
  },

  focusPhrases: [
    "Pengembangan Antarmuka Web",
    "HTML, CSS, JavaScript & Python",
    "Desain UI/UX yang Rapi & Responsif",
  ],

  /* Daftar Proyek Nyata Silvia Nur Jannah */
  projects: [
    {
      id: "proj-1",
      title: "Desain Kemasan Makanan – Tugas KKD",
      category: "Desain",
      status: "Tugas KKD · Illustrator",
      year: "2026",
      image: "WhatsApp Image 2026-12-01 at 21.41.33 (2).jpeg",
      imageAlt: "Desain kemasan makanan bertema Good Food di Adobe Illustrator untuk tugas KKD",
      summary:
        "Tugas KKD pembuatan desain kemasan makanan bertema Good Food menggunakan Adobe Illustrator dengan tata letak, tipografi, dan palet warna terarah.",
      overview:
        "Proyek ini merupakan tugas KKD berupa pembuatan desain kemasan makanan bertema Good Food menggunakan Adobe Illustrator. Desain dibuat dengan memperhatikan tata letak, tipografi, dan ilustrasi makanan serta menggunakan warna sesuai palet yang telah ditentukan. Tugas ini melatih kreativitas dan keterampilan desain grafis.",
      highlights: [
        "Mengatur tata letak, hierarki tipografi, dan ilustrasi makanan bertema Good Food.",
        "Menggunakan kombinasi warna sesuai palet yang telah ditentukan.",
        "Melatih kreativitas dan keterampilan desain grafis di Adobe Illustrator.",
      ],
      tags: ["Adobe Illustrator", "Tugas KKD", "Desain Kemasan", "Palet Warna"],
      theme: "blush",
    },
    {
      id: "proj-2",
      title: "Desain Logo Bara Api – Tugas KKD",
      category: "Desain",
      status: "Tugas KKD · Illustrator",
      year: "2026",
      image: "WhatsApp Image 2026-12-01 at 21.41.33 (1).jpeg",
      imageAlt: "Desain logo Bara Api Pure Carbon menggunakan Adobe Illustrator untuk tugas KKD",
      summary:
        "Tugas KKD pembuatan desain logo Bara Api (Pure Carbon) yang memadukan tipografi dan ilustrasi api di Adobe Illustrator.",
      overview:
        "Proyek ini merupakan tugas KKD berupa pembuatan desain logo Bara Api (Pure Carbon) menggunakan Adobe Illustrator. Desain dibuat dengan menggabungkan tipografi dan ilustrasi api untuk menghasilkan logo yang menarik. Tugas ini melatih kreativitas, kemampuan desain grafis, serta penggunaan tools pada Adobe Illustrator.",
      highlights: [
        "Menggabungkan tipografi tegas dan ilustrasi api untuk logo Bara Api (Pure Carbon).",
        "Melatih penggunaan tools vektor dan garis wireframe pada Adobe Illustrator.",
        "Mengasah kreativitas dan kemampuan desain grafis.",
      ],
      tags: ["Adobe Illustrator", "Tugas KKD", "Desain Logo", "Tipografi"],
      theme: "rose",
    },
    {
      id: "proj-3",
      title: "Proyek Python – Sistem Pemesanan Makanan (Tugas PT)",
      category: "Python",
      status: "Tugas PT · Google Colab",
      year: "2026",
      image: "WhatsApp Image 2026-12-01 at 21.41.33.jpeg",
      imageAlt: "Program Python sistem pemesanan makanan di Google Colab untuk tugas PT",
      summary:
        "Tugas PT pembuatan program pemesanan makanan berbahasa Python di Google Colab yang menghitung total bayar dan menampilkan struk otomatis.",
      overview:
        "Proyek ini merupakan tugas PT berupa pembuatan program pemesanan makanan menggunakan bahasa Python di Google Colab. Program dapat memasukkan data pembeli, menu makanan, harga, dan jumlah pesanan, kemudian menghitung total pembayaran serta menampilkan struk secara otomatis.",
      highlights: [
        "Memasukkan data pembeli, menu makanan, harga, dan jumlah pesanan.",
        "Menghitung total pembayaran secara otomatis dari input pengguna.",
        "Menampilkan struk pemesanan secara otomatis di Google Colab.",
      ],
      tags: ["Python", "Google Colab", "Tugas PT", "Logika Program"],
      theme: "berry",
    },
  ],

  /* Daftar Piagam Penghargaan, Sertifikat & Slot Lisensi */
  certificates: [
    {
      id: "cert-1",
      type: "Piagam",
      title: "Juara 1 Pencak Silat Seni Kosong An",
      issuer: "Pemprov Jawa Timur · Dinas Pemuda dan Olahraga",
      date: "23 Juli 2023",
      credentialId: "Kejuaraan Pencak Silat Open \"Piala Bupati Sidoarjo\" 2023",
      image: "WhatsApp Image 2026-12-01 at 21.18.35.jpeg",
      imageAlt: "Piagam Penghargaan Juara 1 Pencak Silat Seni Kosong An Piala Bupati Sidoarjo Tahun 2023 atas nama Silvia Nur Jannah",
      summary:
        "Piagam Penghargaan atas prestasi sebagai Juara 1 Pencak Silat Seni Kosong An dalam Kejuaraan Pencak Silat Open \"Piala Bupati Sidoarjo\" Tahun 2023, ditandatangani oleh Gubernur Jawa Timur Khofifah Indar Parawansa.",
      topics: ["Juara 1", "Pencak Silat", "Piala Bupati Sidoarjo", "2023"],
      verifyUrl: "",
    },
    {
      id: "cert-2",
      type: "Piagam",
      title: "Juara 3 Lari 800 Meter Putri",
      issuer: "Panitia HUT RI ke-77 Kecamatan Prambon, Sidoarjo",
      date: "18 Agustus 2022",
      credentialId: "Lomba Olahraga & Seni Tingkat SD/MI se-Kecamatan Prambon",
      image: "WhatsApp Image 2026-12-01 at 21.18.56.jpeg",
      imageAlt: "Piagam Penghargaan Juara 3 Lari 800 Meter Putri HUT RI ke-77 Kecamatan Prambon atas nama Silvia Nur Jannah",
      summary:
        "Piagam Penghargaan sebagai Juara 3 Lari 800 Meter Putri pada Lomba Olahraga dan Seni Tingkat SD/MI se-Kecamatan Prambon dalam rangka peringatan HUT Kemerdekaan RI ke-77 (9–18 Agustus 2022), asal sekolah SDN Cangkringturi.",
      topics: ["Juara 3", "Lari 800 Meter", "HUT RI ke-77", "2022"],
      verifyUrl: "",
    },
    {
      id: "cert-3",
      type: "Lisensi",
      title: "Lisensi & Sertifikasi Kompetensi RPL",
      issuer: "Menunggu Pembaruan · Siap Ditambahkan",
      date: "Menyusul",
      credentialId: "Slot khusus sertifikat/lisensi kejuruan RPL",
      image: "",
      imageAlt: "",
      summary:
        "Slot ini disiapkan untuk menampilkan sertifikat kursus pemrograman maupun lisensi uji kompetensi Rekayasa Perangkat Lunak yang akan datang.",
      topics: ["Kompetensi RPL", "Web & Python", "Siap Diisi"],
      verifyUrl: "",
    },
  ],
};

/* ============================================================================
   UTILITAS UMUM
   ============================================================================ */

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    window.setTimeout(() => toast.remove(), 260);
  }, 3200);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Lanjut ke fallback textarea
    }
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.left = "-9999px";
  document.body.appendChild(helper);
  helper.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  helper.remove();
  return copied;
}

/* ============================================================================
   JAM LIVE WIB & ROTATOR FOKUS HERO
   ============================================================================ */

function initLiveClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;

  const update = () => {
    try {
      const formatted = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `${formatted} WIB`;
    } catch {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      clockEl.textContent = `${hh}.${mm} WIB`;
    }
  };

  update();
  window.setInterval(update, 30000);
}

function initFocusRotator() {
  const rotatorEl = document.getElementById("focus-rotator");
  const phrases = PORTFOLIO_CONFIG.focusPhrases;
  if (!rotatorEl || !phrases.length) return;

  let index = 0;
  window.setInterval(() => {
    index = (index + 1) % phrases.length;
    rotatorEl.style.opacity = "0";
    window.setTimeout(() => {
      rotatorEl.textContent = phrases[index];
      rotatorEl.style.opacity = "1";
    }, 220);
  }, 3400);
}

/* ============================================================================
   NAVIGASI STICKY, HAMBURGER DRAWER & SCROLL-SPY
   ============================================================================ */

function initNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link, .mobile-nav .mobile-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const setDrawerOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    mobileDrawer.hidden = !isOpen;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isCurrentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isCurrentlyOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (!mobileDrawer.hidden && !header.contains(event.target)) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  const updateActiveSection = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    const scrollPoint = window.scrollY + 140;
    let activeId = sections[0]?.id || "home";

    for (const section of sections) {
      if (scrollPoint >= section.offsetTop) {
        activeId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === activeId);
    });
  };

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  updateActiveSection();
}

/* ============================================================================
   ANIMASI REVEAL SAAT SCROLL
   ============================================================================ */

function initScrollReveal() {
  const items = Array.from(document.querySelectorAll(".reveal"));
  if (!items.length) return;

  const revealInViewport = () => {
    const triggerBottom = window.innerHeight * 0.98;
    items.forEach((el) => {
      if (!el.classList.contains("in-view") && el.getBoundingClientRect().top <= triggerBottom) {
        el.classList.add("in-view");
      }
    });
  };

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
  );

  items.forEach((el) => observer.observe(el));

  // Pastikan lompatan anchor atau scroll cepat tidak menunda visibilitas konten
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const targetId = anchor.getAttribute("href")?.slice(1);
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        targetEl.querySelectorAll(".reveal").forEach((el) => {
          el.classList.add("in-view");
          observer.unobserve(el);
        });
      }
      window.setTimeout(revealInViewport, 80);
    });
  });

  window.addEventListener("scroll", revealInViewport, { passive: true });
  revealInViewport();
}

/* ============================================================================
   RENDER & FILTER PROYEK
   ============================================================================ */

function buildProjectIllustration(theme) {
  const palettes = {
    rose: { bg1: "#FFE4EF", bg2: "#FDF2F8", bar: "#DB2777", accent: "#F472B6" },
    blush: { bg1: "#FCE7F3", bg2: "#FFF5F9", bar: "#EC4899", accent: "#F9A8D4" },
    berry: { bg1: "#FBCFE8", bg2: "#FFF1F7", bar: "#BE185D", accent: "#F472B6" },
  };
  const p = palettes[theme] || palettes.rose;

  return `
    <svg viewBox="0 0 400 250" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cardBg-${theme}" x1="0" y1="0" x2="400" y2="250" gradientUnits="userSpaceOnUse">
          <stop stop-color="${p.bg1}" />
          <stop offset="1" stop-color="${p.bg2}" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#cardBg-${theme})" />
      <circle cx="345" cy="48" r="46" fill="#FFFFFF" opacity="0.55" />
      <circle cx="52" cy="215" r="34" fill="${p.accent}" opacity="0.22" />
      <!-- Mockup kartu UI pastel -->
      <rect x="44" y="42" width="312" height="166" rx="18" fill="#FFFFFF" fill-opacity="0.92" />
      <rect x="64" y="64" width="94" height="12" rx="6" fill="${p.bar}" opacity="0.82" />
      <rect x="64" y="88" width="160" height="8" rx="4" fill="#E9D5E3" />
      <rect x="64" y="106" width="128" height="8" rx="4" fill="#F3E5EE" />
      <rect x="64" y="134" width="84" height="48" rx="12" fill="${p.bg1}" />
      <rect x="160" y="134" width="84" height="48" rx="12" fill="${p.bg2}" stroke="${p.accent}" stroke-opacity="0.45" />
      <rect x="256" y="134" width="80" height="48" rx="12" fill="${p.bg1}" />
      <path d="M312 62L314.2 68.8L321 71L314.2 73.2L312 80L309.8 73.2L303 71L309.8 68.8L312 62Z" fill="${p.bar}" opacity="0.7" />
    </svg>
  `;
}

function initProjects(openModalCallback) {
  const grid = document.getElementById("projects-grid");
  const emptyState = document.getElementById("projects-empty");
  const filterButtons = Array.from(document.querySelectorAll("#project-filters .filter-btn"));
  const searchInput = document.getElementById("project-search");
  const gridBtn = document.getElementById("view-grid-btn");
  const listBtn = document.getElementById("view-list-btn");
  const resetBtn = document.getElementById("reset-project-filter");

  if (!grid) return;

  const projects = PORTFOLIO_CONFIG.projects;
  let currentFilter = "all";
  let currentQuery = "";

  const updateCounts = () => {
    const countMap = {
      all: projects.length,
      Python: projects.filter((p) => p.category === "Python").length,
      Desain: projects.filter((p) => p.category === "Desain").length,
    };

    const setElText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setElText("count-all", countMap.all);
    setElText("count-python", countMap.Python);
    setElText("count-desain", countMap.Desain);
  };

  const renderProjects = () => {
    const query = currentQuery.trim().toLowerCase();
    const filtered = projects.filter((item) => {
      const matchesCat = currentFilter === "all" || item.category === currentFilter;
      if (!matchesCat) return false;
      if (!query) return true;

      const haystack = [item.title, item.summary, item.category, ...item.tags].join(" ").toLowerCase();
      return haystack.includes(query);
    });

    grid.innerHTML = "";

    if (!filtered.length) {
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    filtered.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "glass-card project-card";
      const thumbMedia = project.image
        ? `<img src="${escapeHtml(encodeURI(project.image))}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy" />`
        : buildProjectIllustration(project.theme);

      card.innerHTML = `
        <div class="project-thumb">
          ${thumbMedia}
          <div class="thumb-overlay-top">
            <span class="thumb-badge">${escapeHtml(project.status)}</span>
            <span class="thumb-badge">${escapeHtml(project.year)}</span>
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-category">${escapeHtml(project.category)}</span>
            <span class="project-index">${String(idx + 1).padStart(2, "0")}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button class="btn btn-soft btn-sm" type="button" data-open-project="${escapeHtml(project.id)}">
              <span>Lihat Detail</span>
            </button>
          </div>
        </div>
      `;

      card.querySelector("[data-open-project]")?.addEventListener("click", () => {
        openModalCallback(filtered, idx, "project");
      });

      grid.appendChild(card);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      currentQuery = searchInput.value;
      renderProjects();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      currentFilter = "all";
      currentQuery = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      renderProjects();
    });
  }

  const setViewMode = (mode) => {
    const isList = mode === "list";
    grid.classList.toggle("list-view", isList);
    if (gridBtn) {
      gridBtn.classList.toggle("active", !isList);
      gridBtn.setAttribute("aria-pressed", String(!isList));
    }
    if (listBtn) {
      listBtn.classList.toggle("active", isList);
      listBtn.setAttribute("aria-pressed", String(isList));
    }
  };

  gridBtn?.addEventListener("click", () => setViewMode("grid"));
  listBtn?.addEventListener("click", () => setViewMode("list"));

  updateCounts();
  renderProjects();
}

/* ============================================================================
   RENDER & FILTER SERTIFIKAT & LISENSI
   ============================================================================ */

function initCertificates(openModalCallback) {
  const grid = document.getElementById("certificates-grid");
  const filterButtons = Array.from(document.querySelectorAll("#cert-filters .filter-btn"));
  if (!grid) return;

  const items = PORTFOLIO_CONFIG.certificates;
  let activeType = "all";

  const renderCerts = () => {
    const filtered = items.filter((item) => activeType === "all" || item.type === activeType);
    grid.innerHTML = "";

    filtered.forEach((cert, idx) => {
      const isLicense = cert.type === "Lisensi";
      const card = document.createElement("article");
      card.className = "glass-card cert-card";
      const certMedia = cert.image
        ? `<div class="cert-thumb"><img src="${escapeHtml(encodeURI(cert.image))}" alt="${escapeHtml(cert.imageAlt || cert.title)}" loading="lazy" /></div>`
        : `<div class="cert-thumb">${buildProjectIllustration("blush")}</div>`;

      card.innerHTML = `
        ${certMedia}
        <div class="cert-head">
          <span class="cert-type-badge ${isLicense ? "is-license" : ""}">${escapeHtml(cert.type)}</span>
          <span class="cert-date">${escapeHtml(cert.date)}</span>
        </div>
        <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
        <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
        <p class="cert-summary">${escapeHtml(cert.summary)}</p>
        <p class="cert-id-line">${escapeHtml(cert.credentialId)}</p>
        <div class="project-tags">
          ${cert.topics.map((topic) => `<span class="tag-chip">${escapeHtml(topic)}</span>`).join("")}
        </div>
        <div class="cert-actions">
          <button class="btn btn-soft btn-sm" type="button" data-open-cert="${escapeHtml(cert.id)}">
            Lihat Detail
          </button>
        </div>
      `;

      card.querySelector("[data-open-cert]")?.addEventListener("click", () => {
        openModalCallback(filtered, idx, "certificate");
      });

      grid.appendChild(card);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeType = btn.dataset.certFilter || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderCerts();
    });
  });

  renderCerts();
}

/* ============================================================================
   MODAL DETAIL BERSAMA (PROYEK & SERTIFIKAT/LISENSI)
   ============================================================================ */

function createModalController() {
  const backdrop = document.getElementById("detail-modal");
  const eyebrowEl = document.getElementById("modal-eyebrow");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");

  let activeList = [];
  let activeIndex = 0;
  let activeKind = "project";
  let lastFocusedElement = null;

  const renderModalContent = () => {
    const item = activeList[activeIndex];
    if (!item || !eyebrowEl || !titleEl || !bodyEl) return;

    const previewBlock = item.image
      ? `<div class="modal-preview-frame"><img src="${escapeHtml(encodeURI(item.image))}" alt="${escapeHtml(item.imageAlt || item.title)}" /></div>`
      : "";

    if (activeKind === "project") {
      eyebrowEl.textContent = `${item.category} · ${item.status}`;
      titleEl.textContent = item.title;
      bodyEl.innerHTML = `
        ${previewBlock}
        <div>
          <h4>Ringkasan</h4>
          <p>${escapeHtml(item.overview)}</p>
        </div>
        <div>
          <h4>Poin Utama</h4>
          <ul class="modal-list">
            ${item.highlights.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4>Teknologi &amp; Fokus</h4>
          <div class="tag-group">
            ${item.tags.map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </div>
      `;
    } else {
      eyebrowEl.textContent = `${item.type} · ${item.date}`;
      titleEl.textContent = item.title;
      const verifyAction = item.verifyUrl
        ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(item.verifyUrl)}" target="_blank" rel="noopener noreferrer">Verifikasi Kredensial</a>`
        : `<span class="soft-pill soft-pill-outline">Tautan verifikasi siap ditambahkan nanti</span>`;

      bodyEl.innerHTML = `
        ${previewBlock}
        <div>
          <h4>Penerbit &amp; Kredensial</h4>
          <p><strong>${escapeHtml(item.issuer)}</strong> — ${escapeHtml(item.credentialId)}</p>
        </div>
        <div>
          <h4>Deskripsi</h4>
          <p>${escapeHtml(item.summary)}</p>
        </div>
        <div>
          <h4>Materi yang Dipelajari</h4>
          <div class="tag-group">
            ${item.topics.map((topic) => `<span class="tag-chip">${escapeHtml(topic)}</span>`).join("")}
          </div>
        </div>
        <div>${verifyAction}</div>
      `;
    }

    const hasMultiple = activeList.length > 1;
    if (prevBtn) prevBtn.disabled = !hasMultiple;
    if (nextBtn) nextBtn.disabled = !hasMultiple;
  };

  const closeModal = () => {
    if (!backdrop) return;
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
  };

  const openModal = (list, index, kind) => {
    if (!backdrop || !list.length) return;
    lastFocusedElement = document.activeElement;
    activeList = list;
    activeIndex = index;
    activeKind = kind;
    renderModalContent();
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });

  prevBtn?.addEventListener("click", () => {
    if (!activeList.length) return;
    activeIndex = (activeIndex - 1 + activeList.length) % activeList.length;
    renderModalContent();
  });

  nextBtn?.addEventListener("click", () => {
    if (!activeList.length) return;
    activeIndex = (activeIndex + 1) % activeList.length;
    renderModalContent();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop && !backdrop.hidden) {
      closeModal();
    }
  });

  return openModal;
}

/* ============================================================================
   MEDIA SOSIAL (LINK MENYUSUL) & FORMULIR KONTAK
   ============================================================================ */

function initSocials() {
  const emailDisplay = document.getElementById("display-email");
  if (emailDisplay) {
    emailDisplay.textContent = PORTFOLIO_CONFIG.emailAddress;
  }

  const rows = Array.from(document.querySelectorAll("[data-social]"));
  rows.forEach((row) => {
    const key = row.dataset.social;
    const config = PORTFOLIO_CONFIG.socialLinks[key];
    if (!config) return;

    const handleEl = row.querySelector("[data-social-handle]");
    const badgeEl = row.querySelector("[data-social-badge]");
    const hasUrl = Boolean(config.url && config.url.trim());

    if (handleEl) handleEl.textContent = config.handle;

    if (hasUrl) {
      row.classList.remove("is-pending");
      row.classList.add("is-active");
      row.setAttribute("href", config.url.trim());
      if (!config.url.startsWith("mailto:")) {
        row.setAttribute("target", "_blank");
        row.setAttribute("rel", "noopener noreferrer");
      }
      if (badgeEl) badgeEl.textContent = "Buka ↗";
    } else {
      row.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`Tautan ${config.label} sedang disiapkan — akan menyusul.`);
      });
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");
  const counterEl = document.getElementById("char-counter");
  const draftEl = document.getElementById("draft-status");
  const feedbackEl = document.getElementById("form-feedback");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyMsgBtn = document.getElementById("copy-message-btn");
  const topicPills = Array.from(document.querySelectorAll(".topic-pill"));

  const DRAFT_KEY = "silvia_portfolio_contact_draft";

  const updateCounter = () => {
    if (!messageInput || !counterEl) return;
    counterEl.textContent = `${messageInput.value.length} / 800`;
  };

  const saveDraft = () => {
    if (!nameInput || !emailInput || !subjectInput || !messageInput) return;
    try {
      const payload = {
        name: nameInput.value,
        email: emailInput.value,
        subject: subjectInput.value,
        message: messageInput.value,
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
      if (draftEl) draftEl.textContent = "Draf tersimpan";
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi peramban
    }
  };

  const loadDraft = () => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (nameInput && saved.name) nameInput.value = saved.name;
      if (emailInput && saved.email) emailInput.value = saved.email;
      if (subjectInput && saved.subject) subjectInput.value = saved.subject;
      if (messageInput && saved.message) messageInput.value = saved.message;
      if (draftEl && (saved.name || saved.message)) {
        draftEl.textContent = "Draf dipulihkan";
      }
    } catch {
      // Abaikan JSON rusak
    }
  };

  loadDraft();
  updateCounter();

  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input?.addEventListener("input", () => {
      updateCounter();
      saveDraft();
      if (feedbackEl) {
        feedbackEl.textContent = "";
        feedbackEl.className = "form-feedback";
      }
    });
  });

  topicPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      topicPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      if (subjectInput) {
        subjectInput.value = pill.dataset.topic || "";
        saveDraft();
        subjectInput.focus();
      }
    });
  });

  copyEmailBtn?.addEventListener("click", async () => {
    const ok = await copyText(PORTFOLIO_CONFIG.emailAddress);
    showToast(
      ok
        ? `Alamat ${PORTFOLIO_CONFIG.emailAddress} disalin.`
        : "Gagal menyalin email secara otomatis."
    );
  });

  copyMsgBtn?.addEventListener("click", async () => {
    const formatted = [
      `Kepada: Silvia Nur Jannah`,
      `Dari: ${nameInput?.value.trim() || "(Belum diisi)"} (${emailInput?.value.trim() || "-"})`,
      `Subjek: ${subjectInput?.value.trim() || "(Belum diisi)"}`,
      "",
      messageInput?.value.trim() || "(Pesan kosong)",
    ].join("\n");

    const ok = await copyText(formatted);
    showToast(
      ok
        ? "Format pesan berhasil disalin ke papan klip."
        : "Tidak dapat menyalin pesan secara otomatis."
    );
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!nameInput || !emailInput || !subjectInput || !messageInput || !feedbackEl) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !subject || message.length < 5) {
      feedbackEl.textContent =
        "Mohon lengkapi nama, email yang valid, subjek, dan pesan minimal 5 karakter.";
      feedbackEl.className = "form-feedback is-error";
      return;
    }

    feedbackEl.textContent = `Terima kasih, ${name}! Pesan Anda tentang "${subject}" siap diteruskan. (Mode pratinjau lokal — sambungkan endpoint email atau Formspree saat publikasi.)`;
    feedbackEl.className = "form-feedback is-success";
    showToast("Pesan berhasil divalidasi dan dicatat.");

    form.reset();
    topicPills.forEach((p) => p.classList.remove("active"));
    updateCounter();
    if (draftEl) draftEl.textContent = "Terkirim";
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Abaikan
    }
  });
}

/* ============================================================================
   TOMBOL KEMBALI KE ATAS & CINCIN PROGRES SCROLL
   ============================================================================ */

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  const circle = document.getElementById("scroll-progress-circle");
  if (!btn || !circle) return;

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = `${circumference}`;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;

    circle.style.strokeDashoffset = String(circumference * (1 - ratio));
    btn.classList.toggle("visible", scrollTop > 280);
  };

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

/* ============================================================================
   INISIALISASI HALAMAN
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  const openModal = createModalController();
  initLiveClock();
  initFocusRotator();
  initNavigation();
  initScrollReveal();
  initProjects(openModal);
  initCertificates(openModal);
  initSocials();
  initContactForm();
  initBackToTop();
});
