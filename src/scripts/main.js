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

  // 6. Tabbed In-Site PDF Preview Modal (EN default + KO, Summary 5p / Profile 8p / Detailed 10p)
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
  let currentPdfEdition = "profile";
  let currentPdfLang = "en";
  let dossierQuarter = "2026-Q4";

  const PDF_EDITIONS = {
    summary: {
      pages: 5,
      badge: "EXECUTIVE SUMMARY · 5P",
      files: {
        en: {
          href: "../assets/docs/KISTS_Executive_Summary_2026_EN.pdf",
          filename: "KISTS_Executive_Summary_2026_EN.pdf",
          size: "374 KB"
        },
        ko: {
          href: "../assets/docs/과학기술전략연구원(KISTS)_기관소개서_요약본_2026.pdf",
          filename: "과학기술전략연구원(KISTS)_기관소개서_요약본_2026.pdf",
          size: "415 KB"
        }
      },
      label: {
        en: "Summary · 5p",
        ko: "요약본 · 5p"
      },
      title: {
        en: "KISTS Executive Summary (2026 · 5 pages)",
        ko: "과학기술전략연구원(KISTS) 기관소개서 요약본 (2026 · 5p)"
      },
      desc: {
        en: "Self-contained 5-page executive brief covering governance, 6 methodologies, 5-stage workflow, 7+2 domains, 2 benchmark charts, and 9 national R&D tracks.",
        ko: "거버넌스, 6대 연구방법론, 5단계 프로세스, 7+2 전략 영역, 벤치마크 차트 2종 및 국가 R&D 9대 트랙을 5페이지로 담은 요약본입니다."
      }
    },
    profile: {
      pages: 8,
      badge: "INSTITUTE PROFILE · 8P",
      files: {
        en: {
          href: "../assets/docs/KISTS_Institute_Profile_2026_EN.pdf",
          filename: "KISTS_Institute_Profile_2026_EN.pdf",
          size: "443 KB"
        },
        ko: {
          href: "../assets/docs/과학기술전략연구원(KISTS)_기관소개서_2026.pdf",
          filename: "과학기술전략연구원(KISTS)_기관소개서_2026.pdf",
          size: "488 KB"
        }
      },
      label: {
        en: "Profile · 8p",
        ko: "기본 소개서 · 8p"
      },
      title: {
        en: "KISTS Institute Profile (2026 · 8 pages)",
        ko: "과학기술전략연구원(KISTS) 기관소개서 기본본 (2026 · 8p)"
      },
      desc: {
        en: "Standard 8-page institute profile with council governance, 6 methodologies, client deliverable matrix, 3×3 domain grid, 3 charts, 6 insight briefs, and 9 R&D tracks.",
        ko: "연구협의회 거버넌스, 6대 연구방법론, 고객군별 산출물 매트릭스, 3×3 전략 영역, 3종 시각화 차트, 6대 인사이트 및 국가 R&D 9대 트랙을 담은 표준 소개서입니다."
      }
    },
    detailed: {
      pages: 10,
      badge: "COMPREHENSIVE DOSSIER · 10P",
      files: {
        en: {
          href: "../assets/docs/KISTS_Comprehensive_Dossier_2026_EN.pdf",
          filename: "KISTS_Comprehensive_Dossier_2026_EN.pdf",
          size: "457 KB"
        },
        ko: {
          href: "../assets/docs/과학기술전략연구원(KISTS)_기관소개서_상세본_2026.pdf",
          filename: "과학기술전략연구원(KISTS)_기관소개서_상세본_2026.pdf",
          size: "505 KB"
        }
      },
      label: {
        en: "Detailed · 10p",
        ko: "상세본 · 10p"
      },
      title: {
        en: "KISTS Comprehensive Dossier (2026 · 10 pages)",
        ko: "과학기술전략연구원(KISTS) 기관소개서 상세본 (2026 · 10p)"
      },
      desc: {
        en: "Full 10-page dossier including quarterly automation rules, 4 councils, deep profiles (01–09), 3 charts, 9 insight briefs, 9 R&D tracks, and 32 partner tracks.",
        ko: "분기별 자동 현행화 규칙, 4개 본부·위원회, 01–09 심층 프로파일, 3종 차트, 글로벌 9대 인사이트 전문, 국가 R&D 9대 트랙 및 32대 협력 디렉토리를 완비한 상세본입니다."
      }
    }
  };

  fetch("../assets/docs/dossier-manifest.json")
    .then((res) => (res.ok ? res.json() : null))
    .then((manifest) => {
      if (!manifest) return;
      if (manifest.activeQuarter) dossierQuarter = manifest.activeQuarter;
      if (manifest.editions) {
        Object.keys(PDF_EDITIONS).forEach((k) => {
          const m = manifest.editions[k];
          if (!m) return;
          if (m.pages) PDF_EDITIONS[k].pages = m.pages;
          ["en", "ko"].forEach((l) => {
            if (m[l]?.href) PDF_EDITIONS[k].files[l].href = m[l].href;
            if (m[l]?.filename) PDF_EDITIONS[k].files[l].filename = m[l].filename;
          });
        });
      }
      if (pdfModal && !pdfModal.hidden) renderPdfModal();
    })
    .catch(() => {});

  const getEditionFromHref = (href = "") => {
    const decoded = (() => { try { return decodeURIComponent(href); } catch (_) { return href; } })();
    if (decoded.includes("Executive_Summary") || decoded.includes("요약본")) return "summary";
    if (decoded.includes("Comprehensive_Dossier") || decoded.includes("상세본")) return "detailed";
    return "profile";
  };

  const getLangFromHref = (href = "") => {
    const decoded = (() => { try { return decodeURIComponent(href); } catch (_) { return href; } })();
    if (decoded.includes("과학기술전략연구원") || decoded.includes("_KO")) return "ko";
    return "en";
  };

  const renderPdfModal = () => {
    const ed = PDF_EDITIONS[currentPdfEdition] || PDF_EDITIONS.profile;
    const lang = currentPdfLang === "ko" ? "ko" : "en";
    const file = ed.files[lang] || ed.files.en;
    const isKo = lang === "ko";

    if (pdfModalTitle) pdfModalTitle.textContent = ed.title[lang] || ed.title.en;
    if (pdfModalEyebrow) pdfModalEyebrow.textContent = `KISTS · ${ed.badge} · ${lang.toUpperCase()}`;
    if (pdfModalMeta) {
      pdfModalMeta.textContent = isKo
        ? `${dossierQuarter} · 한국어 · ${ed.pages}p · ${file.size} · 분기별 자동 현행화`
        : `${dossierQuarter} · EN · ${ed.pages}p · ${file.size} · Quarterly Sync`;
    }
    if (pdfModalOpen) {
      pdfModalOpen.href = file.href;
      pdfModalOpen.textContent = isKo ? "새 탭 열기 ↗" : "Open in Tab ↗";
    }
    if (pdfModalDownload) {
      pdfModalDownload.href = file.href;
      pdfModalDownload.setAttribute("download", file.filename);
      pdfModalDownload.textContent = isKo ? "PDF 다운로드 ↓" : "Download PDF ↓";
    }
    if (pdfMobileBadge) pdfMobileBadge.textContent = `${ed.badge} · ${lang.toUpperCase()}`;
    if (pdfMobileTitle) pdfMobileTitle.textContent = ed.title[lang] || ed.title.en;
    if (pdfMobileDesc) pdfMobileDesc.textContent = ed.desc[lang] || ed.desc.en;
    if (pdfMobileOpen) {
      pdfMobileOpen.href = file.href;
      pdfMobileOpen.textContent = isKo ? "전체 PDF 보기 ↗" : "View Full PDF ↗";
    }
    if (pdfMobileDownload) {
      pdfMobileDownload.href = file.href;
      pdfMobileDownload.setAttribute("download", file.filename);
      pdfMobileDownload.textContent = isKo ? "PDF 다운로드 ↓" : "Download PDF ↓";
    }
    pdfModal?.querySelectorAll("[data-pdf-edition]").forEach((tab) => {
      const k = tab.dataset.pdfEdition;
      const isOn = k === currentPdfEdition;
      tab.classList.toggle("is-active", isOn);
      tab.setAttribute("aria-selected", String(isOn));
      if (PDF_EDITIONS[k]) {
        tab.textContent = PDF_EDITIONS[k].label[lang] || PDF_EDITIONS[k].label.en;
      }
    });
    pdfModal?.querySelectorAll("[data-pdf-lang]").forEach((btn) => {
      const isOn = btn.dataset.pdfLang === lang;
      btn.classList.toggle("is-active", isOn);
      btn.setAttribute("aria-pressed", String(isOn));
    });
    const isDesktop = !window.matchMedia || !window.matchMedia("(max-width: 780px)").matches;
    if (isDesktop && pdfModalIframe) {
      if (pdfLoading) {
        pdfLoading.hidden = false;
        pdfLoading.textContent = isKo ? "PDF 미리보기를 불러오는 중…" : "Loading PDF preview…";
      }
      pdfModalIframe.src = `${file.href}#view=FitH&toolbar=0&navpanes=0`;
    }
  };

  pdfModalIframe?.addEventListener("load", () => {
    if (pdfLoading) pdfLoading.hidden = true;
  });

  const openPdfModal = (editionKey = "profile", langKey = "en", triggerEl = null) => {
    if (!pdfModal) return;
    pdfLastFocusedEl = triggerEl || document.activeElement;
    currentPdfEdition = PDF_EDITIONS[editionKey] ? editionKey : "profile";
    currentPdfLang = langKey === "ko" ? "ko" : "en";
    renderPdfModal();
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
    tab.addEventListener("click", () => {
      currentPdfEdition = tab.dataset.pdfEdition || "profile";
      renderPdfModal();
    });
  });
  pdfModal?.querySelectorAll("[data-pdf-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPdfLang = btn.dataset.pdfLang === "ko" ? "ko" : "en";
      renderPdfModal();
    });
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
        openPdfModal(getEditionFromHref(href), getLangFromHref(href), link);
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
