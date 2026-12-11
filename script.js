/**
 * Dhanush Adhithya M — Executive Portfolio Interactions
 * Lightweight vanilla JavaScript (GitHub Pages compatible)
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollEffects();
  initRevealAnimations();
  initSkillFilters();
  initCopyEmail();
  initContactForm();
  initFooterYear();
});

/**
 * Mobile menu toggle and automatic close on link click, outside click, or Escape.
 */
function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (!navToggle || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}

/**
 * Navbar scroll state, top reading progress line, active section links, and back-to-top button.
 */
function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 20);
    }

    if (scrollProgress && docHeight > 0) {
      const progress = Math.min((scrollTop / docHeight) * 100, 100);
      scrollProgress.style.width = `${progress}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 420);
    }

    const offset = scrollTop + 140;
    let activeId = "";
    sections.forEach((section) => {
      if (offset >= section.offsetTop) {
        activeId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === activeId);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/**
 * Subtle viewport reveal for content sections.
 */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -24px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Interactive category filtering for the four executive skill groups.
 */
function initSkillFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-group-card");
  if (!filterButtons.length || !skillCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      skillCards.forEach((card) => {
        const matches =
          selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/**
 * One-click copy for the email address with safe fallback.
 */
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  const setTempLabel = (label) => {
    copyBtn.textContent = label;
    window.setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 2000);
  };

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.copy;
    if (!email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        setTempLabel("Copied");
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      const helper = document.createElement("textarea");
      helper.value = email;
      helper.setAttribute("readonly", "");
      helper.style.position = "absolute";
      helper.style.left = "-9999px";
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(helper);
      setTempLabel(copied ? "Copied" : "Copy Email");
    }
  });
}

/**
 * Static mailto contact form validation and composition.
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !subject || !message) {
      feedback.textContent = "Please fill in your name, subject, and message.";
      feedback.classList.add("error");
      return;
    }

    feedback.classList.remove("error");
    feedback.textContent = "Opening your email client...";

    const recipient = "dhanushadhithyamuthukrishnan@gmail.com";
    const body = `Hello Dhanush,\n\n${message}\n\nBest regards,\n${name}`;
    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  });
}

/**
 * Keeps the copyright year current automatically.
 */
function initFooterYear() {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}
