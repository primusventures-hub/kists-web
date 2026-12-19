document.addEventListener("DOMContentLoaded", () => {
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
      }, 28);
      co.unobserve(el);
    });
  }, { threshold: 0.5 });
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
});
