document.addEventListener("DOMContentLoaded", function () {
  initNavbar();
  initHeroSlider();
  initScrollAnimations();
  initCounters();
  initCardTilt();
  initTabs();
  initTestimonials();
  initGalleryLightbox();
  initSmoothScroll();
});

/* --- NAVBAR --- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = menu.querySelectorAll("a");

  window.addEventListener(
    "scroll",
    function () {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
      updateActiveLink();
    },
    { passive: true },
  );

  toggle.addEventListener("click", function () {
    toggle.classList.toggle("open");
    menu.classList.toggle("open");
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      toggle.classList.remove("open");
      menu.classList.remove("open");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (e) {
    if (!navbar.contains(e.target)) {
      toggle.classList.remove("open");
      menu.classList.remove("open");
    }
  });

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id], div[id="hero"]');
    let current = "";
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    links.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
}

/* --- HERO SLIDER --- */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  const prev = document.getElementById("heroPrev");
  const next = document.getElementById("heroNext");
  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function startTimer() {
    timer = setInterval(function () {
      goTo(current + 1);
    }, 4000);
  }
  function resetTimer() {
    clearInterval(timer);
    startTimer();
  }

  prev.addEventListener("click", function () {
    goTo(current - 1);
    resetTimer();
  });
  next.addEventListener("click", function () {
    goTo(current + 1);
    resetTimer();
  });
  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      goTo(parseInt(dot.dataset.index));
      resetTimer();
    });
  });
  startTimer();
}

/* --- SCROLL ANIMATIONS --- */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const idx = parseInt(el.dataset.stagger || 0);
          el.style.transitionDelay = idx * 80 + "ms";
          el.classList.add("visible");
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".animate, .animate-scale").forEach(function (el, i) {
    el.dataset.stagger = i % 6;
    observer.observe(el);
  });
}

/* --- COUNTER ANIMATION --- */
function initCounters() {
  const bubbles = document.querySelectorAll(".stat-bubble");
  const obs = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const numEl = entry.target.querySelector(".bubble-number");
        const target = parseInt(numEl.dataset.target);
        const start = performance.now();
        const dur = 1800;

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / dur, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          numEl.textContent = Math.round(ease * target).toLocaleString("id-ID");
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.3 },
  );
  bubbles.forEach(function (b) {
    obs.observe(b);
  });
}

/* --- 3D CARD TILT --- */
function initCardTilt() {
  if (window.innerWidth < 768) return;
  document.querySelectorAll(".program-card-colored").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = "translateY(-8px) rotateY(" + x * 10 + "deg) rotateX(" + -y * 10 + "deg)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
}

/* --- TABS --- */
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn-icon");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      const tabId = btn.dataset.tab;
      document.querySelectorAll(".tab-panel").forEach(function (panel) {
        panel.classList.remove("active");
      });
      const target = document.getElementById("tab-" + tabId);
      if (target) target.classList.add("active");
    });
  });
}

/* --- TESTIMONIAL CAROUSEL --- */
function initTestimonials() {
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".t-dot");
  let current = 0;
  let timer = null;

  function showSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function startAuto() {
    timer = setInterval(function () {
      showSlide(current + 1);
    }, 5000);
  }
  function stopAuto() {
    clearInterval(timer);
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      stopAuto();
      showSlide(parseInt(dot.dataset.index));
      startAuto();
    });
  });

  const carousel = document.getElementById("testiCarousel");
  if (carousel) {
    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
  }
  startAuto();
}

/* --- GALLERY LIGHTBOX --- */
function initGalleryLightbox() {
  const items = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");
  const gallery = [];
  let current = 0;

  items.forEach(function (item, i) {
    const img = item.querySelector("img");
    gallery.push({ src: img.src, title: item.dataset.title || img.alt });
    item.addEventListener("click", function () {
      openLb(i);
    });
  });

  function openLb(index) {
    current = index;
    lbImg.src = gallery[current].src;
    lbImg.alt = gallery[current].title;
    lbCaption.textContent = gallery[current].title;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  lbClose.addEventListener("click", closeLb);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLb();
  });
  lbPrev.addEventListener("click", function () {
    openLb((current - 1 + gallery.length) % gallery.length);
  });
  lbNext.addEventListener("click", function () {
    openLb((current + 1) % gallery.length);
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") lbPrev.click();
    if (e.key === "ArrowRight") lbNext.click();
  });
}

/* --- SMOOTH SCROLL --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = target.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    });
  });
}

/* --- FORM SUBMIT --- */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector(".form-submit");
  btn.textContent = "Pesan Terkirim ✅";
  btn.style.background = "#2e7d32";
  setTimeout(function () {
    btn.textContent = "Kirim Pesan 🚀";
    btn.style.background = "";
    e.target.reset();
  }, 3000);
}
