
document.addEventListener("DOMContentLoaded", function () {

  // ELEMENT WEBSITE
  const header = document.getElementById("header");
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const year = document.getElementById("year");

  // TAHUN OTOMATIS
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MENU MOBILE
  function setMenu(open) {
    if (!toggle || !navLinks) return;

    navLinks.classList.toggle("open", open);
    toggle.classList.toggle("open", open);

    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Tutup menu" : "Buka menu"
    );
  }

  if (toggle && navLinks) {

    toggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.contains("open");
      setMenu(!isOpen);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
      }
    });

    document.addEventListener("click", function (event) {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        toggle.contains(event.target);

      if (!clickedInsideMenu) {
        setMenu(false);
      }
    });

  }

  // EFEK HEADER SAAT SCROLL
  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

  // ANIMASI REVEAL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });

  }

  // NAVIGASI AKTIF SESUAI BAGIAN HALAMAN
  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const navigationItems = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navigationItems.forEach(function (link) {

              const isActive =
                link.getAttribute("href") === "#" + currentId;

              link.classList.toggle("active", isActive);

            });

          }

        });

      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });

  }

});
