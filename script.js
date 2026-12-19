
document.addEventListener("DOMContentLoaded", () => {

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // =================================
  // MOBILE MENU
  // =================================

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );

    });

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");

      });

    });

    window.addEventListener("resize", () => {

      if (window.innerWidth > 760) {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
      }

    });

  }

  // =================================
  // HERO SLIDER
  // =================================

  const slides = document.querySelectorAll(".hero-slide");

  if (slides.length > 1) {

    let currentSlide = 0;
    let sliderInterval;

    function showSlide(index) {

      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
      });

      currentSlide = index;

    }

    function startSlider() {

      sliderInterval = setInterval(() => {

        const nextSlide = (currentSlide + 1) % slides.length;
        showSlide(nextSlide);

      }, 5000);

    }

    showSlide(0);
    startSlider();

  }

});
