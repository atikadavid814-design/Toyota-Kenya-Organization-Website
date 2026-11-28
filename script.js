document.addEventListener("DOMContentLoaded", function () {

  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  navToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = mainNav.querySelectorAll("a");

  window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const entries = document.querySelectorAll(".entry");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      const filter = button.dataset.filter;
      entries.forEach(function (entry) {
        const show = filter === "all" || entry.dataset.category === filter;
        entry.classList.toggle("hide", !show);
      });
    });
  });

  document.querySelectorAll(".like-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const countEl = btn.querySelector(".like-count");
      let count = parseInt(countEl.textContent, 10);
      const liked = btn.classList.toggle("liked");
      count = liked ? count + 1 : count - 1;
      countEl.textContent = count;
      btn.firstChild.textContent = liked ? "\u2665 " : "\u2661 ";
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxContent = document.getElementById("lightboxContent");
  const lightboxClose = document.getElementById("lightboxClose");

  let activeGalleryTrigger = null;
  document.querySelectorAll(".gallery-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const thumbnail = trigger.querySelector("img");
      const captionText = trigger.closest(".gallery-item").querySelector("figcaption").textContent;
      const image = document.createElement("img");
      image.src = thumbnail.src;
      image.alt = captionText;
      image.className = "lightbox-image";
      const caption = document.createElement("p");
      caption.className = "lightbox-caption";
      caption.textContent = captionText;
      lightboxContent.replaceChildren(image, caption);
      activeGalleryTrigger = trigger;
      lightbox.hidden = false;
      lightboxClose.focus();
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxContent.replaceChildren();
    if (activeGalleryTrigger) {
      activeGalleryTrigger.focus();
      activeGalleryTrigger = null;
    }
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  const form = document.getElementById("joinForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const formMessage = document.getElementById("formMessage");
  const memberCount = document.getElementById("memberCount");
  let members = 0;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    formMessage.textContent = "";
    nameInput.classList.remove("invalid");
    emailInput.classList.remove("invalid");

    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Please enter your full name.";
      nameInput.classList.add("invalid");
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      emailInput.classList.add("invalid");
      valid = false;
    }

    if (valid) {
      members++;
      memberCount.textContent = members;
      formMessage.textContent = "Welcome to the Toyota Club, " + nameInput.value.trim() + "!";
      form.reset();
    }
  });

  const revealTargets = document.querySelectorAll(".card, .entry, .gallery-item, .fact-box, .goals-list li");
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (items) {
      items.forEach(function (item) {
        if (item.isIntersecting) {
          item.target.classList.add("visible");
          observer.unobserve(item.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("visible"); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
});