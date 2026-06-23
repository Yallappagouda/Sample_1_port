const placeholderImage = (label) => {
  const safeLabel = encodeURIComponent(label);
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="%230b1728"/><stop offset="1" stop-color="%2317263d"/></linearGradient></defs><rect width="960" height="640" fill="url(%23g)"/><circle cx="130" cy="120" r="58" fill="%2367e8f9" opacity="0.2"/><circle cx="810" cy="120" r="66" fill="%238b5cf6" opacity="0.22"/><rect x="140" y="210" width="680" height="180" rx="26" fill="%23ffffff" opacity="0.07"/><text x="480" y="305" text-anchor="middle" fill="%23e7eef9" font-family="Arial, sans-serif" font-size="32" font-weight="700">Portfolio Proof Placeholder</text><text x="480" y="355" text-anchor="middle" fill="%239eb0ca" font-family="Arial, sans-serif" font-size="22">${safeLabel}</text></svg>`;
};

const openLightbox = (src, caption) => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");

  if (!lightbox || !lightboxImage || !lightboxCaption) {
    return;
  }

  lightboxImage.src = src;
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const showToast = (type, text) => {
  const stack = document.getElementById("toastStack");
  if (!stack) {
    return;
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fas ${type === "success" ? "fa-circle-check" : "fa-circle-exclamation"}"></i>
    <span>${text}</span>
  `;

  stack.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3200);
};

const closeLightbox = () => {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) {
    return;
  }

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

const setupFallbackImages = () => {
  document.querySelectorAll("[data-fallback-label]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const container = img.closest(".proof-card, .project-shot, .hero-portrait");
        if (container) {
          container.classList.add("is-missing");
        }
        img.src = placeholderImage(img.dataset.fallbackLabel || img.alt || "Portfolio proof");
      },
      { once: true }
    );
  });
};

const setupLightbox = () => {
  document.querySelectorAll("[data-lightbox]").forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      if (!image) {
        return;
      }
      openLightbox(image.src, item.dataset.caption || image.alt);
    });
  });
};

const setupMobileNav = () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (!menuToggle || !mainNav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("is-open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
};

const setupSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      const target = href ? document.querySelector(href) : null;
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
};

const setupContactForm = () => {
  const form = document.querySelector("[data-contact-form]");
  const submitButton = form?.querySelector('button[type="submit"]');
  const endpoint = form?.dataset.formEndpoint;
  const nameField = form?.querySelector('input[name="name"]');
  const emailField = form?.querySelector('input[name="email"]');
  const messageField = form?.querySelector('textarea[name="message"]');

  if (!form || !submitButton || !nameField || !emailField || !messageField) {
    return;
  }

  const setError = (field, text = "") => {
    const target = document.querySelector(`[data-error-for="${field.name}"]`);
    if (target) {
      target.textContent = text;
    }
  };

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    setError(nameField);
    setError(emailField);
    setError(messageField);

    let hasError = false;

    if (!name) {
      setError(nameField, "Name is required.");
      hasError = true;
    }

    if (!email) {
      setError(emailField, "Email is required.");
      hasError = true;
    } else if (!validateEmail(email)) {
      setError(emailField, "Enter a valid email.");
      hasError = true;
    }

    if (!message) {
      setError(messageField, "Message is required.");
      hasError = true;
    }

    if (hasError) {
      showToast("error", "Something went wrong. Please try again.");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    if (!endpoint || endpoint.includes("your-form-id")) {
      showToast("error", "Add your Formspree endpoint to activate the contact form.");
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Portfolio message from ${name}`
        })
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      form.reset();
      showToast("success", "Message sent successfully!");
    } catch (error) {
      showToast("error", "Something went wrong. Please try again.");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  setupFallbackImages();
  setupLightbox();
  setupMobileNav();
  setupSmoothScroll();
  setupContactForm();

  const closeButton = document.getElementById("lightboxClose");
  const lightbox = document.getElementById("lightbox");

  if (closeButton) {
    closeButton.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
});
