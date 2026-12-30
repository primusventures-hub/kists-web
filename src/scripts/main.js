document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tr = (key, vars = {}, fallback = "") => {
    if (window.kistsI18n && typeof window.kistsI18n.t === "function") {
      const val = window.kistsI18n.t(key, vars);
      if (val && val !== key) return val;
    }
    return fallback || key;
  };

  // 0. Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    primaryNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 0-1. Scroll progress bar, sticky header depth & subtle hero parallax
  const siteHeader = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const heroSection = document.querySelector(".hero");
  const heroMedia = document.querySelector(".hero-media");
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  const scrollTopProgress = scrollTopBtn?.querySelector(".scroll-top-progress");
  const RING_CIRC = 2 * Math.PI * 21;
  if (scrollTopProgress) {
    scrollTopProgress.style.strokeDasharray = `${RING_CIRC}`;
    scrollTopProgress.style.strokeDashoffset = `${RING_CIRC}`;
  }

  let scrollTicking = false;
  const updateScrollEffects = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, (y / maxScroll) * 100)).toFixed(2)}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 24);
    }
    const ratio = Math.min(1, Math.max(0, y / maxScroll));
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", y > 260);
    }
    if (scrollTopProgress) {
      scrollTopProgress.style.strokeDashoffset = `${(RING_CIRC * (1 - ratio)).toFixed(2)}`;
    }
    if (!prefersReducedMotion && heroMedia && heroSection && y < heroSection.offsetHeight + 120) {
      heroMedia.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
    }
    scrollTicking = false;
  };
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });
  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
  updateScrollEffects();

  // 0-2. Interactive Research Network Canvas (Hero ambient constellation)
  const canvas = document.getElementById("hero-canvas");
  if (canvas && heroSection) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: null, y: null };
    const NODE_COUNT = 46;
    const LINK_DIST = 148;
    const POINTER_DIST = 175;
    let nodes = [];

    const resize = () => {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!nodes.length) {
        nodes = Array.from({ length: NODE_COUNT }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.36,
          r: 1.4 + Math.random() * 1.9
        }));
      }
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      // Inter-node links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.28;
            ctx.strokeStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // Pointer links
        if (pointer.x !== null && pointer.y !== null) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < POINTER_DIST) {
            const palpha = (1 - pdist / POINTER_DIST) * 0.55;
            ctx.strokeStyle = `rgba(56, 189, 248, ${palpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (const n of nodes) {
        ctx.fillStyle = "rgba(186, 230, 253, 0.72)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    heroSection.addEventListener("mouseleave", () => {
      pointer.x = null;
      pointer.y = null;
    });

    resize();
    window.addEventListener("resize", resize);

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      let heroVisible = true;
      const ho = new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      });
      ho.observe(heroSection);

      const loop = () => {
        if (heroVisible) drawFrame(true);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  // 0-3. Card mouse-tracking spotlight glow
  if (!prefersReducedMotion) {
    document.querySelectorAll(".card").forEach((card) => {
      if (card.classList.contains("card-static")) return;
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    });
  }

  // 1. Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => ro.observe(el));

  // 2. KPI counter animation
  const counters = document.querySelectorAll("[data-count]");
  const co = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        co.unobserve(el);
        return;
      }
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const t = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = `${target}${suffix}`;
          clearInterval(t);
        } else {
          el.textContent = `${current}${suffix}`;
        }
      }, 26);
      co.unobserve(el);
    });
  }, { threshold: 0.45 });
  counters.forEach((el) => co.observe(el));

  // 3. Research category filter
  const btns = document.querySelectorAll(".filter-btn[data-filter]");
  const items = document.querySelectorAll(".research-item");
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    const f = b.dataset.filter;
    items.forEach((c) => {
      c.style.display = (f === "all" || c.dataset.category === f) ? "block" : "none";
    });
  }));

  // 4. Media slots safe fallback
  const mediaImages = document.querySelectorAll("img[data-media-slot]");
  mediaImages.forEach((img) => {
    const slotKey = img.dataset.mediaSlot;
    const container = document.querySelector(`[data-media-container="${slotKey}"]`) || img.parentElement;
    const activateFallback = () => {
      img.hidden = true;
      container?.classList.add("is-fallback");
    };
    const clearFallback = () => {
      img.hidden = false;
      container?.classList.remove("is-fallback");
    };
    img.addEventListener("error", activateFallback);
    img.addEventListener("load", () => {
      if (img.naturalWidth === 0) activateFallback();
      else clearFallback();
    });
    if (img.complete && img.naturalWidth === 0) {
      activateFallback();
    }
  });

  // 5. Accessible Modal (role="dialog", aria-modal="true", ESC close, focus trap & return)
  const modal = document.getElementById("insight-modal");
  const modalBox = modal?.querySelector(".modal-box");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  let lastFocusedEl = null;

  const getFocusable = (root) => {
    if (!root) return [];
    return Array.from(
      root.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  };

  const openModal = (title, body, triggerEl = null) => {
    if (!modal || !modalTitle || !modalBody) return;
    lastFocusedEl = triggerEl || document.activeElement;
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modal.hidden = false;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    (modalClose || modalBox)?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest?.("[data-modal-title]");
    if (!trigger) return;
    openModal(trigger.dataset.modalTitle || "", trigger.dataset.modalBody || "", trigger);
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = getFocusable(modalBox);
      if (!focusable.length) {
        e.preventDefault();
        modalBox?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // 6. Tabbed In-Site PDF Preview Modal (Summary 2p / Profile 6p / Detailed 8p)
  const pdfModal = document.getElementById("pdf-preview-modal");
  const pdfModalBox = pdfModal?.querySelector(".pdf-modal-box");
  const pdfModalTitle = document.getElementById("pdf-modal-title");
  const pdfModalEyebrow = document.getElementById("pdf-modal-eyebrow");
  const pdfModalMeta = document.getElementById("pdf-modal-meta");
  const pdfModalIframe = document.getElementById("pdf-modal-iframe");
  const pdfLoading = document.getElementById("pdf-loading");
  const pdfModalOpen = document.getElementById("pdf-modal-open");
  const pdfModalDownload = document.getElementById("pdf-modal-download");
  const pdfModalClose = document.getElementById("pdf-modal-close");
  const pdfMobileBadge = document.getElementById("pdf-mobile-badge");
  const pdfMobileTitle = document.getElementById("pdf-mobile-title");
  const pdfMobileDesc = document.getElementById("pdf-mobile-desc");
  const pdfMobileOpen = document.getElementById("pdf-mobile-open");
  const pdfMobileDownload = document.getElementById("pdf-mobile-download");
  let pdfLastFocusedEl = null;

  const PDF_EDITIONS = {
    summary: {
      href: "../assets/docs/과학기술전략연구원(KISTS)_기관소개서_요약본_2026.pdf",
      pages: 2,
      size: "565 KB",
      badge: "EXECUTIVE SUMMARY · 2P",
      label: {
        ko: "요약본 · 2p", en: "Summary · 2p", ja: "要約版 · 2p", zh: "摘要版 · 2p", es: "Resumen · 2p", fr: "Synthèse · 2p"
      },
      title: {
        ko: "과학기술전략연구원(KISTS) 기관소개서 요약본 (2026)",
        en: "KISTS Executive Summary (2026 · 2 pages)",
        ja: "KISTS 機関紹介 要約版 (2026 · 2ページ)",
        zh: "KISTS 机构简介摘要版 (2026 · 2页)",
        es: "Resumen Ejecutivo KISTS (2026 · 2 páginas)",
        fr: "Synthèse Exécutive KISTS (2026 · 2 pages)"
      },
      desc: {
        ko: "4대 실행 표준, 7+2 전략 영역, 2026 글로벌 벤치마크 차트 2종 및 6개 부처·9대 국가 R&D 트랙을 2페이지로 압축한 요약본입니다.",
        en: "Self-contained 2-page executive brief covering 4 execution standards, 7+2 strategic tracks, 2 benchmark charts, and 9 national R&D tracks.",
        ja: "4大実行標準、7+2戦略領域、2種のベンチマークチャート、9大国家R&Dトラックを2ページに凝縮した要約版です。",
        zh: "2页精要版涵盖4大执行标准、7+2战略领域、2张基准图表及9大国家R&D轨道。",
        es: "Resumen ejecutivo de 2 páginas con 4 estándares, 7+2 áreas estratégicas, 2 gráficos y 9 líneas de I+D.",
        fr: "Synthèse de 2 pages couvrant 4 standards, 7+2 axes stratégiques, 2 graphiques et 9 programmes R&D."
      }
    },
    profile: {
      href: "../assets/docs/과학기술전략연구원(KISTS)_기관소개서_2026.pdf",
      pages: 6,
      size: "607 KB",
      badge: "INSTITUTE PROFILE · 6P",
      label: {
        ko: "기본 소개서 · 6p", en: "Profile · 6p", ja: "基本紹介 · 6p", zh: "标准简介 · 6p", es: "Perfil · 6p", fr: "Profil · 6p"
      },
      title: {
        ko: "과학기술전략연구원(KISTS) 기관소개서 (2026)",
        en: "KISTS Institute Profile (2026 · 6 pages)",
        ja: "KISTS 機関紹介書 (2026 · 6ページ)",
        zh: "KISTS 机构简介标准版 (2026 · 6页)",
        es: "Perfil Institucional KISTS (2026 · 6 páginas)",
        fr: "Profil Institutionnel KISTS (2026 · 6 pages)"
      },
      desc: {
        ko: "연구협의회 거버넌스, 6대 연구방법론, 7+2 전략 영역 3×3 매트릭스, 3종 시각화 차트 및 국가 R&D 9대 트랙을 담은 표준 기관소개서입니다.",
        en: "Complete 6-page institute profile with governance, 6 methodologies, 3×3 domain matrix, 3 benchmark charts, and 9 R&D tracks.",
        ja: "ガバナンス、6大研究手法、3×3戦略領域、3種のチャート、国家R&D 9トラックを収めた標準紹介書です。",
        zh: "6页标准版包含治理架构、6大研究方法、3×3战略领域矩阵、3张图表与9大国家R&D轨道。",
        es: "Perfil de 6 páginas con gobernanza, 6 metodologías, matriz 3×3, 3 gráficos y 9 líneas de I+D.",
        fr: "Profil de 6 pages avec gouvernance, 6 méthodologies, matrice 3×3, 3 graphiques et 9 axes R&D."
      }
    },
    detailed: {
      href: "../assets/docs/과학기술전략연구원(KISTS)_기관소개서_상세본_2026.pdf",
      pages: 8,
      size: "625 KB",
      badge: "COMPREHENSIVE DOSSIER · 8P",
      label: {
        ko: "상세본 · 8p", en: "Detailed · 8p", ja: "詳細版 · 8p", zh: "详版档案 · 8p", es: "Detallado · 8p", fr: "Détaillé · 8p"
      },
      title: {
        ko: "과학기술전략연구원(KISTS) 기관소개서 상세본 (2026)",
        en: "KISTS Comprehensive Dossier (2026 · 8 pages)",
        ja: "KISTS 機関紹介 詳細版 (2026 · 8ページ)",
        zh: "KISTS 机构综合详版档案 (2026 · 8页)",
        es: "Dossier Integral KISTS (2026 · 8 páginas)",
        fr: "Dossier Complet KISTS (2026 · 8 pages)"
      },
      desc: {
        ko: "4개 본부·위원회 역할, 01–09 심층 프로파일, 3종 시각화 차트, 글로벌 9대 인사이트 전문, 국가 R&D 9대 트랙 및 32대 협력 디렉토리를 모두 수록한 완결판입니다.",
        en: "Full 8-page self-contained dossier with 4 councils, deep profiles (01–09), 3 charts, 9 insight briefs, 9 R&D tracks, and 32 partner tracks.",
        ja: "4つの委員会、01–09詳細プロファイル、3種のチャート、9件のインサイト全文、32の連携トラックを網羅した詳細版です。",
        zh: "8页完整档案囊括4大委员会、01–09深度档案、3张图表、9篇洞察简报全文及32条合作轨道。",
        es: "Dossier de 8 páginas con 4 comités, perfiles 01–09, 3 gráficos, 9 informes y 32 líneas de cooperación.",
        fr: "Dossier de 8 pages avec 4 conseils, profils 01–09, 3 graphiques, 9 notes et 32 axes partenaires."
      }
    }
  };

  const getActiveLang = () =>
    (window.kistsI18n && typeof window.kistsI18n.getLang === "function")
      ? window.kistsI18n.getLang()
      : (document.documentElement.lang || "en");

  const getEditionFromHref = (href = "") => {
    const decoded = (() => { try { return decodeURIComponent(href); } catch (_) { return href; } })();
    if (decoded.includes("요약본")) return "summary";
    if (decoded.includes("상세본")) return "detailed";
    return "profile";
  };

  const selectPdfEdition = (editionKey) => {
    const ed = PDF_EDITIONS[editionKey] || PDF_EDITIONS.profile;
    const lang = getActiveLang();
    const isKo = lang === "ko";
    if (pdfModalTitle) pdfModalTitle.textContent = ed.title[lang] || ed.title.en;
    if (pdfModalEyebrow) pdfModalEyebrow.textContent = `KISTS · ${ed.badge}`;
    if (pdfModalMeta) {
      pdfModalMeta.textContent = isKo
        ? `자체 완결본 · 기준일 2026-12-29 · ${ed.pages}p · ${ed.size}`
        : `Self-contained · 2026-12-29 · ${ed.pages}p · ${ed.size}`;
    }
    if (pdfModalOpen) {
      pdfModalOpen.href = ed.href;
      pdfModalOpen.textContent = isKo ? "새 탭 열기 ↗" : "Open in Tab ↗";
    }
    if (pdfModalDownload) {
      pdfModalDownload.href = ed.href;
      pdfModalDownload.textContent = isKo ? "PDF 다운로드 ↓" : "Download PDF ↓";
    }
    if (pdfMobileBadge) pdfMobileBadge.textContent = ed.badge;
    if (pdfMobileTitle) pdfMobileTitle.textContent = ed.title[lang] || ed.title.en;
    if (pdfMobileDesc) pdfMobileDesc.textContent = ed.desc[lang] || ed.desc.en;
    if (pdfMobileOpen) {
      pdfMobileOpen.href = ed.href;
      pdfMobileOpen.textContent = isKo ? "전체 PDF 보기 ↗" : "View Full PDF ↗";
    }
    if (pdfMobileDownload) {
      pdfMobileDownload.href = ed.href;
      pdfMobileDownload.textContent = isKo ? "PDF 다운로드 ↓" : "Download PDF ↓";
    }
    pdfModal?.querySelectorAll("[data-pdf-edition]").forEach((tab) => {
      const k = tab.dataset.pdfEdition;
      const isOn = k === editionKey;
      tab.classList.toggle("is-active", isOn);
      tab.setAttribute("aria-selected", String(isOn));
      if (PDF_EDITIONS[k]) {
        tab.textContent = PDF_EDITIONS[k].label[lang] || PDF_EDITIONS[k].label.en;
      }
    });
    const isDesktop = !window.matchMedia || !window.matchMedia("(max-width: 780px)").matches;
    if (isDesktop && pdfModalIframe) {
      if (pdfLoading) {
        pdfLoading.hidden = false;
        pdfLoading.textContent = isKo ? "PDF 미리보기를 불러오는 중…" : "Loading PDF preview…";
      }
      pdfModalIframe.src = `${ed.href}#view=FitH&toolbar=0&navpanes=0`;
    }
  };

  pdfModalIframe?.addEventListener("load", () => {
    if (pdfLoading) pdfLoading.hidden = true;
  });

  const openPdfModal = (editionKey, triggerEl = null) => {
    if (!pdfModal) return;
    pdfLastFocusedEl = triggerEl || document.activeElement;
    selectPdfEdition(editionKey);
    pdfModal.hidden = false;
    pdfModal.classList.add("open");
    pdfModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    (pdfModalClose || pdfModalBox)?.focus();
  };

  const closePdfModal = () => {
    if (!pdfModal || pdfModal.hidden) return;
    pdfModal.classList.remove("open");
    pdfModal.setAttribute("aria-hidden", "true");
    pdfModal.hidden = true;
    document.body.style.overflow = "";
    if (pdfModalIframe) pdfModalIframe.src = "about:blank";
    if (pdfLastFocusedEl && typeof pdfLastFocusedEl.focus === "function") {
      pdfLastFocusedEl.focus();
    }
    pdfLastFocusedEl = null;
  };

  pdfModalClose?.addEventListener("click", closePdfModal);
  pdfModal?.addEventListener("click", (e) => {
    if (e.target === pdfModal) closePdfModal();
  });
  pdfModal?.querySelectorAll("[data-pdf-edition]").forEach((tab) => {
    tab.addEventListener("click", () => selectPdfEdition(tab.dataset.pdfEdition));
  });
  document.addEventListener("keydown", (e) => {
    if (!pdfModal || pdfModal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closePdfModal();
    }
  });

  document.querySelectorAll("[data-brochure-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href) return;
      if (pdfModal) {
        e.preventDefault();
        openPdfModal(getEditionFromHref(href), link);
      }
    });
  });

  // 7. Contact form submission (Vercel Serverless /api/contact + Resend) with full i18n status updates
  const contactForm = document.getElementById("contact-form");
  const contactSubmit = document.getElementById("contact-submit");
  const contactStatus = document.getElementById("contact-status");
  const contactTopicSelect = document.getElementById("contact-topic");

  const selectInquiryTopic = (topic) => {
    if (!contactTopicSelect || !topic) return;
    const match = Array.from(contactTopicSelect.options).find(
      (opt) => opt.value === topic || opt.value.toLowerCase().includes(String(topic).toLowerCase())
    );
    if (match) contactTopicSelect.value = match.value;
  };
  window.kistsSelectInquiryTopic = (topic, scroll = true) => {
    selectInquiryTopic(topic);
    if (scroll) {
      document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const initialTopicParam = new URLSearchParams(window.location.search).get("topic");
  if (initialTopicParam) {
    selectInquiryTopic(initialTopicParam);
  }

  const setStatus = (key, state, customText = "") => {
    if (!contactStatus) return;
    contactStatus.dataset.state = state;
    if (key) {
      contactStatus.dataset.msgKey = key;
      contactStatus.textContent = tr(key, {}, customText);
    } else {
      delete contactStatus.dataset.msgKey;
      contactStatus.textContent = customText;
    }
  };

  window.addEventListener("kists:langchange", () => {
    const key = contactStatus?.dataset.msgKey;
    if (key && contactStatus) {
      contactStatus.textContent = tr(key);
    }
  });

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!contactStatus || !contactSubmit) return;

    const fd = new FormData(contactForm);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      organization: String(fd.get("organization") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      topic: String(fd.get("topic") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      website: String(fd.get("website") || "").trim(),
      privacyConsent: fd.get("privacyConsent") === "on",
      lang: (window.kistsI18n && typeof window.kistsI18n.getLang === "function")
        ? window.kistsI18n.getLang()
        : (document.documentElement.lang || "en")
    };

    if (!payload.name || !payload.organization || !payload.email || !payload.message) {
      setStatus("form.required", "error", "Please complete all required fields (*).");
      return;
    }
    if (!payload.privacyConsent) {
      setStatus("form.consent", "error", "Please agree to the collection and use of personal information.");
      return;
    }

    contactSubmit.disabled = true;
    setStatus("form.sending", "pending", "Submitting your inquiry...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json") ? await res.json() : {};
      if (res.ok && data.ok) {
        setStatus("form.success", "success", "Your inquiry has been received. We will review and respond shortly.");
        contactForm.reset();
      } else if (res.status === 404 || res.status === 501) {
        setStatus(
          "form.offline",
          "error",
          "The online inquiry endpoint is currently unavailable. Please email research@kists.kr directly."
        );
      } else {
        setStatus("form.error", "error", data.error || "Submission failed. Please try again shortly.");
      }
    } catch (_) {
      setStatus("form.network", "error", "Please check your network connection or server status.");
    } finally {
      contactSubmit.disabled = false;
    }
  });

  // 8. Hidden Top-Header Backend Access (5 rapid clicks on K-prism emblem within 2.5s, or Ctrl+Shift+A / Cmd+Shift+.)
  const adminEmblem = document.querySelector(".brand-emblem");
  let adminClicks = [];
  const openHiddenAdmin = () => {
    window.location.href = "./admin.html";
  };
  adminEmblem?.addEventListener("click", (e) => {
    const now = Date.now();
    adminClicks = adminClicks.filter((t) => now - t < 2500);
    adminClicks.push(now);
    if (adminClicks.length >= 2) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (adminClicks.length >= 3 && adminClicks.length < 5) {
      adminEmblem.classList.add("admin-pulse");
      setTimeout(() => adminEmblem.classList.remove("admin-pulse"), 220);
    }
    if (adminClicks.length >= 5) {
      adminClicks = [];
      openHiddenAdmin();
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") || (e.metaKey && e.shiftKey && e.key === ".")) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      e.preventDefault();
      openHiddenAdmin();
    }
  });
});
