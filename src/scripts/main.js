document.addEventListener("DOMContentLoaded", () => {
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

  // 6. Brochure PDF availability check & graceful missing-file guidance
  document.querySelectorAll("[data-brochure-link]").forEach((link) => {
    link.addEventListener("click", async (e) => {
      const href = link.getAttribute("href");
      const fileName = link.dataset.brochureName || "기관소개서 PDF";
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
        // Fallback to modal guidance below
      }
      openModal(
        "기관소개서 PDF 준비 중",
        `${fileName} 파일이 아직 배포 경로에 배치되지 않았습니다. 최신 기관소개서 사본은 하단 Contact 이메일 또는 문의 폼으로 요청하시거나, 관리자 배포 체크리스트(docs/LAUNCH_CHECKLIST.md)에 따라 assets/docs/ 폴더에 파일을 배치해 주세요.`,
        link
      );
    });
  });

  // 7. Contact form submission (Vercel Serverless /api/contact + Resend)
  const contactForm = document.getElementById("contact-form");
  const contactSubmit = document.getElementById("contact-submit");
  const contactStatus = document.getElementById("contact-status");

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
      privacyConsent: fd.get("privacyConsent") === "on"
    };

    if (!payload.name || !payload.organization || !payload.email || !payload.message) {
      contactStatus.textContent = "필수 항목(*)을 모두 입력해 주세요.";
      contactStatus.dataset.state = "error";
      return;
    }
    if (!payload.privacyConsent) {
      contactStatus.textContent = "개인정보 수집·이용에 동의해 주세요.";
      contactStatus.dataset.state = "error";
      return;
    }

    contactSubmit.disabled = true;
    contactStatus.textContent = "전송 중입니다...";
    contactStatus.dataset.state = "pending";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json") ? await res.json() : {};
      if (res.ok && data.ok) {
        contactStatus.textContent = "문의가 정상 접수되었습니다. 검토 후 회신드리겠습니다.";
        contactStatus.dataset.state = "success";
        contactForm.reset();
      } else if (res.status === 404 || res.status === 501) {
        contactStatus.textContent = "로컬 정적 서버에서는 /api/contact가 비활성 상태입니다. Vercel 배포 및 RESEND_API_KEY 설정 후 자동 활성화됩니다.";
        contactStatus.dataset.state = "error";
      } else {
        contactStatus.textContent = data.error || "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";
        contactStatus.dataset.state = "error";
      }
    } catch (_) {
      contactStatus.textContent = "네트워크 또는 배포 서버 연결을 확인해 주세요.";
      contactStatus.dataset.state = "error";
    } finally {
      contactSubmit.disabled = false;
    }
  });
});
