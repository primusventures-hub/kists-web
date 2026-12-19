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

  document.querySelectorAll("[data-modal-title]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.modalTitle || "", trigger.dataset.modalBody || "", trigger);
    });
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

  // 6. Brochure PDF availability check & localized missing-file guidance
  document.querySelectorAll("[data-brochure-link]").forEach((link) => {
    link.addEventListener("click", async (e) => {
      const href = link.getAttribute("href");
      const fileName = link.dataset.brochureName || "Institute Profile PDF";
      if (!href) return;
      e.preventDefault();
      try {
        let res = await fetch(href, { method: "HEAD", cache: "no-store" });
        if (res.status === 405) {
          res = await fetch(href, { method: "GET", cache: "no-store" });
        }
        if (res.ok) {
          window.open(href, "_blank", "noopener");
          return;
        }
      } catch (_) {
        // Fallback to localized modal guidance below
      }
      openModal(
        tr("pdf.missing.title", {}, "Institute Profile PDF Unavailable"),
        tr(
          "pdf.missing.body",
          { fileName },
          `${fileName} is not yet available at this deployment path. Please request the latest copy via the contact email or advisory inquiry form below.`
        ),
        link
      );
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
          "The /api/contact endpoint is inactive on a local static server. It activates automatically after Vercel deployment with RESEND_API_KEY configured."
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
