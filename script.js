"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const BEZOK = {
    version: "2.0",
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };

  console.log("%c BEZOK BTP ENGINE v2.0 ", "background:#0879d1;color:white;padding:10px;font-weight:bold;");

  const style = document.createElement("style");
  style.textContent = `
    :root {
      --bezok-blue: #0879d1;
      --bezok-dark: #10243a;
      --bezok-orange: #ef9407;
      --bezok-white: #ffffff;
      --bezok-transition: .4s cubic-bezier(.2,.8,.2,1);
    }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: 100px;
    }

    body {
      overflow-x: clip;
    }

    #bezok-progress {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, var(--bezok-blue), var(--bezok-orange));
      transform: scaleX(0);
      transform-origin: left;
      z-index: 100000;
      pointer-events: none;
    }

    .perso-navbar-color {
      position: sticky;
      top: 0;
      z-index: 999;
      transition: background var(--bezok-transition), box-shadow var(--bezok-transition);
    }

    .perso-navbar-color.is-scrolled {
      background: rgba(255,255,255,.94) !important;
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: 0 8px 30px rgba(15,35,55,.10);
    }

    .perso-navbar-color .nav-link {
      position: relative;
      transition: color .3s ease;
    }

    .perso-navbar-color .nav-link::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 3px;
      background: var(--bezok-blue);
      transition: width .3s ease, left .3s ease;
    }

    .perso-navbar-color .nav-link:hover::after,
    .perso-navbar-color .nav-link.active::after {
      width: 80%;
      left: 10%;
    }

    [data-bezok-reveal] {
      opacity: 0;
      transform: translateY(35px);
      transition:
        opacity .8s ease,
        transform .8s cubic-bezier(.2,.8,.2,1);
      transition-delay: var(--bezok-delay, 0ms);
    }

    [data-bezok-reveal="left"] {
      transform: translateX(-40px);
    }

    [data-bezok-reveal="right"] {
      transform: translateX(40px);
    }

    [data-bezok-reveal].bezok-visible {
      opacity: 1;
      transform: translate(0,0);
    }

    .feature_section .box,
    .testimonial-card,
    .card,
    .value-card,
    .mission-card {
      transition:
        transform .4s cubic-bezier(.2,.8,.2,1),
        box-shadow .4s ease;
    }

    .feature_section .box:hover,
    .testimonial-card:hover,
    .card:hover,
    .value-card:hover,
    .mission-card:hover {
      transform: translateY(-7px);
      box-shadow: 0 18px 45px rgba(16,36,58,.12);
    }

    .hero-section {
      position: relative;
      overflow: hidden;
    }

    .hero-section h1,
    .hero-section p {
      animation: bezokHeroEntry 1s both;
    }

    .hero-section p {
      animation-delay: .2s;
    }

    @keyframes bezokHeroEntry {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    #bezok-top {
      position: fixed;
      right: 28px;
      bottom: 28px;
      width: 52px;
      height: 52px;
      border: 1px solid rgba(255,255,255,.4);
      border-radius: 50%;
      background: var(--bezok-blue);
      color: white;
      font-size: 23px;
      cursor: pointer;
      z-index: 9999;
      opacity: 0;
      visibility: hidden;
      transform: translateY(15px);
      transition: all .35s ease;
      box-shadow: 0 8px 25px rgba(8,121,209,.3);
    }

    #bezok-top.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    #bezok-top:hover {
      background: var(--bezok-dark);
      transform: translateY(-5px);
    }

    img.bezok-image-error {
      display: none !important;
    }

    :focus-visible {
      outline: 3px solid var(--bezok-orange);
      outline-offset: 4px;
    }

    @media(max-width:768px) {
      #bezok-top {
        width: 45px;
        height: 45px;
        right: 17px;
        bottom: 17px;
      }

      .perso-navbar-color .nav-link::after {
        left: 0;
      }

      .perso-navbar-color .nav-link:hover::after,
      .perso-navbar-color .nav-link.active::after {
        left: 0;
        width: 35px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      *,
      *::before,
      *::after {
        animation-duration: .01ms !important;
        transition-duration: .01ms !important;
        scroll-behavior: auto !important;
      }

      [data-bezok-reveal] {
        opacity: 1;
        transform: none;
      }
    }
  `;
  document.head.appendChild(style);

  const progress = document.createElement("div");
  progress.id = "bezok-progress";
  document.body.appendChild(progress);

  const topButton = document.createElement("button");
  topButton.id = "bezok-top";
  topButton.innerHTML = "&uarr;";
  topButton.type = "button";
  topButton.title = "Retour en haut";
  topButton.setAttribute("aria-label", "Retour en haut");
  document.body.appendChild(topButton);

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: BEZOK.reducedMotion ? "auto" : "smooth"
    });
  });

  const navbar = document.querySelector(".perso-navbar-color");

  function updateActiveLink() {
    if (!navbar) return;

    const currentPage = location.pathname.split("/").pop() || "index.html";

    navbar.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      const linkPage = href.split("#")[0];
      const active = linkPage === currentPage;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  updateActiveLink();

  const revealSelectors = [
    ".feature_section .box",
    ".about_section .detail-box",
    ".about_section .img-box",
    ".testimonial-card",
    ".mission-card",
    ".value-card",
    ".card",
    ".footer-col"
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(","));

  if ("IntersectionObserver" in window && !BEZOK.reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("bezok-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach((element, index) => {
      element.setAttribute("data-bezok-reveal", "");
      element.style.setProperty("--bezok-delay", `${(index % 4) * 90}ms`);
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("bezok-visible");
    });
  }

  let ticking = false;

  function updateScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = maxScroll > 0 ? scrollY / maxScroll : 0;

    progress.style.transform = `scaleX(${Math.min(percentage, 1)})`;
    topButton.classList.toggle("visible", scrollY > 350);

    if (navbar) {
      navbar.classList.toggle("is-scrolled", scrollY > 60);
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });

  updateScroll();

  document.querySelectorAll(".navbar-collapse .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.querySelector("#navbarNavDropdown");

      if (menu && menu.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  document.querySelectorAll("img").forEach((img) => {
    img.decoding = "async";

    if (!img.hasAttribute("loading") && !img.closest(".hero-section")) {
      img.loading = "lazy";
    }

    img.addEventListener("error", () => {
      img.classList.add("bezok-image-error");
    }, { once: true });

    if (img.complete && img.naturalWidth === 0) {
      img.classList.add("bezok-image-error");
    }
  });

  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    const rel = new Set((link.rel || "").split(/\s+/).filter(Boolean));
    rel.add("noopener");
    rel.add("noreferrer");
    link.rel = [...rel].join(" ");
  });

  window.BEZOK_ENGINE = {
    version: BEZOK.version,
    refreshNavigation: updateActiveLink,
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: BEZOK.reducedMotion ? "auto" : "smooth"
      });
    }
  };

  // =====================================================
  // 11 - PAGE TRANSITIONS
  // =====================================================

  const bezokPages = [
    "index.html",
    "qui_sommes_nous.html",
    "pourquoi_nous_choisir.html",
    "nos_services.html",
    "nos_realisations.html",
    "contact.html",
    "partenaires.html"
  ];

  if (!BEZOK.reducedMotion) {
    document.documentElement.classList.add("bezok-page-ready");

    const transitionStyle = document.createElement("style");
    transitionStyle.textContent = `
      @keyframes bezokPageEnter {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      body { animation: bezokPageEnter .55s cubic-bezier(.2,.8,.2,1) both; }

      html.bezok-page-leaving body {
        opacity: 0;
        transform: translateY(-5px);
        transition: opacity .25s ease, transform .25s ease;
      }

      @media (prefers-reduced-motion: reduce) {
        body { animation: none; }
      }
    `;
    document.head.appendChild(transitionStyle);

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest("a[href]");
      if (!link || link.target === "_blank") return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      const fileName = destination.pathname.split("/").pop();
      if (!bezokPages.includes(fileName) && !destination.hash) return;

      if (destination.href === window.location.href) return;

      event.preventDefault();
      document.documentElement.classList.add("bezok-page-leaving");

      window.setTimeout(() => {
        window.location.href = destination.href;
      }, 220);
    });

    bezokPages.forEach((page) => {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = page;
      link.as = "document";
      document.head.appendChild(link);
    });
  }

  // =====================================================
  // 12 - REALISATIONS FILTERS
  // =====================================================

  const portfolioFilters = document.querySelectorAll(".portfolio-filter");
  const projectCards = document.querySelectorAll(".project-card");

  portfolioFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const category = filter.dataset.filter;

      portfolioFilters.forEach((item) => item.classList.remove("active"));
      filter.classList.add("active");

      projectCards.forEach((card) => {
        const visible = category === "all" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // =====================================================
  // 13 - WHATSAPP CONTACT FORM
  // =====================================================

  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    const requestedProject = new URLSearchParams(window.location.search).get("service");
    const projectSelect = contactForm.querySelector('select[name="project"]');

    if (requestedProject && projectSelect) {
      const matchingOption = Array.from(projectSelect.options).find(
        (option) => option.value === requestedProject
      );

      if (matchingOption) projectSelect.value = matchingOption.value;
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const project = String(formData.get("project") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !phone || !message) {
        const status = contactForm.querySelector(".form-status");
        if (status) status.textContent = "Veuillez renseigner votre nom, téléphone et message.";
        return;
      }

      const text = [
        "Bonjour BEZOK BTP SARL,",
        "",
        `Nom : ${name}`,
        `Téléphone : ${phone}`,
        email ? `Email : ${email}` : null,
        `Projet : ${project}`,
        `Message : ${message}`
      ].filter(Boolean).join("\n");

      window.open(
        `https://wa.me/22589185555?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );

      const status = contactForm.querySelector(".form-status");
      if (status) status.textContent = "Votre demande est prête dans WhatsApp.";
    });
  }

  console.log("✓ Page navigation initialized");
  console.log("✓ Intelligent prefetch initialized");
  console.log("✓ Portfolio filters initialized");
  console.log("✓ WhatsApp contact initialized");
  console.log("%c BEZOK BTP - SYSTEM READY ", "background:#10243a;color:#fff;padding:10px;");
});