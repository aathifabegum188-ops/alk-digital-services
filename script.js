/* ==========================================================================
   ALK Digital Services — Interactive Behavior
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "919445616415";
  const BUSINESS_EMAIL = "allathifulkabeer@gmail.com";

  // Portfolio items metadata for lightbox
  const PORTFOLIO_ITEMS = [
    {
      title: "ALK Digital Services Storefront & Signage",
      category: "Business Posters",
      image: "assets/alk-storefront.webp",
      alt: "ALK Digital Services branded storefront signboard and glass office mockup",
      desc: "Complete storefront signage and fascia concept featuring navy blue and gold brand colours, clear service highlights, Tamil Nadu identity, and prominent WhatsApp contact information."
    },
    {
      title: "Brand Poster & Print Identity Suite",
      category: "Business Posters",
      image: "assets/poster-mockup.webp",
      alt: "Navy blue, white, and gold business poster and brand stationery mockup",
      desc: "Refined corporate poster layout, promotional flyers, and matching business card designs built to establish strong offline and online credibility."
    },
    {
      title: "Online Services 4-Panel Social Ad",
      category: "Social Media Advertisements",
      image: "assets/alk-social-ad.webp",
      alt: "Four-panel social media advertisement campaign showcasing ALK Digital Services offerings",
      desc: "Multi-panel Instagram and Facebook advertisement graphic designed to clearly explain student exam registration services and business promotion solutions with a direct phone CTA."
    },
    {
      title: "Bilingual Festive Greeting Ad",
      category: "Social Media Advertisements",
      image: "assets/alk-christmas-ad.webp",
      alt: "Bilingual Tamil and English festive greeting social media poster for ALK Digital Services",
      desc: "Warm seasonal greeting creative tailored for local Tamil Nadu audiences on WhatsApp Status, Instagram, and Facebook to strengthen customer connection."
    },
    {
      title: "ALK Prime Properties Website",
      category: "Website Projects",
      image: "assets/website-mockup.webp",
      alt: "Preview of ALK Prime Properties bilingual real estate website project",
      desc: "A real bilingual Tamil & English real estate landing page built with a deep green and gold theme, custom SVG land-plot map illustration, responsive cards, and direct WhatsApp enquiry validation.",
      demoUrl: "portfolio/alk-prime-properties.html"
    },
    {
      title: "Responsive Business Web Layouts",
      category: "Website Projects",
      image: "assets/website-mockup.webp",
      alt: "Laptop and smartphone displaying a responsive navy blue, white, and gold corporate website design",
      desc: "Clean, fast-loading business websites crafted for mobile, tablet, and desktop — complete with SEO structure, service showcases, and WhatsApp lead generation."
    },
    {
      title: "ALK Creations Brand Emblem",
      category: "AI Creative Projects",
      image: "assets/alk-creations-logo.webp",
      alt: "ALK Creations gold and black circular brand emblem for AI videos, posters, and editing",
      desc: "Bold metallic gold circular emblem created for ALK Creations, highlighting AI video production, poster designing, video editing, and business promotion."
    },
    {
      title: "ALK Creations YouTube Banner",
      category: "AI Creative Projects",
      image: "assets/alk-creations-banner.webp",
      alt: "ALK Creations YouTube banner showcasing funny AI videos, short films, and business promotions",
      desc: "Widescreen YouTube channel art combining AI-generated characters, vibrant category badges, and clear subscriber messaging for engaging digital storytelling."
    },
    {
      title: "Brand Growth & Ad Campaign Planning",
      category: "Digital Marketing Campaigns",
      image: "assets/marketing-campaign.webp",
      alt: "Digital marketing strategist desk showing campaign performance charts and growth strategy briefs",
      desc: "End-to-end digital marketing support covering content calendars, local Tamil Nadu targeting, blog content writing, and practical enquiry growth tracking."
    }
  ];

  // ---------- Utility ----------
  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  // ---------- Sticky Header & Back-to-Top ----------
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", y > 480);
    }

    // Active navigation highlight
    const scrollPos = y + 140;
    let activeId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", match);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- Mobile Menu ----------
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenu(open) {
    if (!navToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    navToggle.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = mobileMenu.classList.contains("is-open");
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMobileMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (
        mobileMenu.classList.contains("is-open") &&
        !mobileMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        setMobileMenu(false);
      }
    });
  }

  // ---------- Services Filter ----------
  const serviceFilterBtns = Array.from(document.querySelectorAll("[data-service-filter]"));
  const serviceCards = Array.from(document.querySelectorAll("#services-grid .service-card"));

  serviceFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.serviceFilter;
      serviceFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });

  // ---------- Portfolio Filter ----------
  const portfolioFilterBtns = Array.from(document.querySelectorAll("[data-portfolio-filter]"));
  const portfolioCards = Array.from(document.querySelectorAll("#portfolio-grid .portfolio-card"));

  portfolioFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.portfolioFilter;
      portfolioFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      portfolioCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });

  // ---------- Portfolio Lightbox ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCat = document.getElementById("lightbox-cat");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxDemoBtn = document.getElementById("lightbox-demo-btn");
  const lightboxWaBtn = document.getElementById("lightbox-wa-btn");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let activeLightboxIndex = 0;
  let lastFocusedTrigger = null;

  function renderLightbox(index) {
    const item = PORTFOLIO_ITEMS[index];
    if (!item) return;
    activeLightboxIndex = index;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.alt;
    lightboxCat.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;

    if (item.demoUrl) {
      lightboxDemoBtn.hidden = false;
      lightboxDemoBtn.href = item.demoUrl;
    } else {
      lightboxDemoBtn.hidden = true;
      lightboxDemoBtn.href = "#";
    }

    const msg =
      "Hello ALK Digital Services! I saw \"" +
      item.title +
      "\" (" +
      item.category +
      ") in your portfolio and would like to enquire about a similar project.";
    lightboxWaBtn.href = buildWhatsAppUrl(msg);
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderLightbox(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-lightbox-index]").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = parseInt(el.dataset.lightboxIndex, 10);
      if (!Number.isNaN(idx)) openLightbox(idx, el);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      const next = (activeLightboxIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length;
      renderLightbox(next);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      const next = (activeLightboxIndex + 1) % PORTFOLIO_ITEMS.length;
      renderLightbox(next);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        renderLightbox((activeLightboxIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length);
      }
      if (e.key === "ArrowRight") {
        renderLightbox((activeLightboxIndex + 1) % PORTFOLIO_ITEMS.length);
      }
    });
  }

  // ---------- Contact Enquiry Form Validation ----------
  const form = document.getElementById("enquiry-form");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("mobile-number");
  const serviceInput = document.getElementById("service-required");
  const messageInput = document.getElementById("enquiry-message");

  const errName = document.getElementById("err-name");
  const errPhone = document.getElementById("err-phone");
  const errService = document.getElementById("err-service");
  const errMessage = document.getElementById("err-message");
  const charCount = document.getElementById("char-count");

  const successBox = document.getElementById("form-success");
  const enquiryPreview = document.getElementById("enquiry-preview");
  const sendWaLink = document.getElementById("send-wa-link");
  const sendEmailLink = document.getElementById("send-email-link");
  const copyBtn = document.getElementById("copy-enquiry-btn");
  const resetBtn = document.getElementById("reset-enquiry-btn");

  let latestMessageText = "";

  function normalizePhone(val) {
    const digits = val.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
    if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
    return digits;
  }

  function setFieldError(input, errorEl, msg) {
    if (!input || !errorEl) return;
    errorEl.textContent = msg;
    input.classList.toggle("is-invalid", Boolean(msg));
    input.setAttribute("aria-invalid", String(Boolean(msg)));
  }

  function validateName() {
    const val = nameInput.value.trim();
    if (!val) {
      setFieldError(nameInput, errName, "Please enter your name.");
      return false;
    }
    if (val.length < 2) {
      setFieldError(nameInput, errName, "Name must be at least 2 characters.");
      return false;
    }
    setFieldError(nameInput, errName, "");
    return true;
  }

  function validatePhone() {
    const cleaned = normalizePhone(phoneInput.value);
    if (!cleaned) {
      setFieldError(phoneInput, errPhone, "Please enter your 10-digit mobile number.");
      return false;
    }
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setFieldError(phoneInput, errPhone, "Enter a valid 10-digit Indian mobile number.");
      return false;
    }
    setFieldError(phoneInput, errPhone, "");
    return true;
  }

  function validateService() {
    if (!serviceInput.value) {
      setFieldError(serviceInput, errService, "Please select the service you need.");
      return false;
    }
    setFieldError(serviceInput, errService, "");
    return true;
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    if (!val) {
      setFieldError(messageInput, errMessage, "Please describe your enquiry.");
      return false;
    }
    if (val.length < 10) {
      setFieldError(messageInput, errMessage, "Please enter at least 10 characters.");
      return false;
    }
    setFieldError(messageInput, errMessage, "");
    return true;
  }

  if (form) {
    nameInput.addEventListener("blur", validateName);
    phoneInput.addEventListener("blur", validatePhone);
    serviceInput.addEventListener("change", validateService);
    messageInput.addEventListener("input", () => {
      charCount.textContent = messageInput.value.length + " / 600";
      if (messageInput.classList.contains("is-invalid")) validateMessage();
    });
    nameInput.addEventListener("input", () => {
      if (nameInput.classList.contains("is-invalid")) validateName();
    });
    phoneInput.addEventListener("input", () => {
      if (phoneInput.classList.contains("is-invalid")) validatePhone();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v1 = validateName();
      const v2 = validatePhone();
      const v3 = validateService();
      const v4 = validateMessage();

      if (!v1 || !v2 || !v3 || !v4) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = nameInput.value.trim();
      const phone = normalizePhone(phoneInput.value);
      const service = serviceInput.value;
      const msg = messageInput.value.trim();

      latestMessageText =
        "Hello ALK Digital Services!\n\n" +
        "Name: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Service Required: " + service + "\n" +
        "Message: " + msg;

      enquiryPreview.textContent = latestMessageText;
      sendWaLink.href = buildWhatsAppUrl(latestMessageText);
      sendEmailLink.href =
        "mailto:" +
        BUSINESS_EMAIL +
        "?subject=" +
        encodeURIComponent("Service Enquiry: " + service + " - " + name) +
        "&body=" +
        encodeURIComponent(latestMessageText);

      form.hidden = true;
      successBox.classList.add("is-visible");
      sendWaLink.focus();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!latestMessageText) return;
      try {
        await navigator.clipboard.writeText(latestMessageText);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2000);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = latestMessageText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy Message";
        }, 2000);
      }
    });
  }

  if (resetBtn && form && successBox) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      charCount.textContent = "0 / 600";
      [
        [nameInput, errName],
        [phoneInput, errPhone],
        [serviceInput, errService],
        [messageInput, errMessage]
      ].forEach(([inp, err]) => setFieldError(inp, err, ""));
      successBox.classList.remove("is-visible");
      form.hidden = false;
      nameInput.focus();
    });
  }

  // ---------- Subtle Scroll Reveal ----------
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
