const sliderTrack = document.getElementById("sliderTrack");
    const slides = document.querySelectorAll(".slide");
    const totalSlides = slides.length;
    let currentIndex = 0;

    function updateSlider() {
      const slideWidth = slides[0].offsetWidth;
      const offset = -(slideWidth * currentIndex);
      sliderTrack.style.transform = `translateX(${offset}px)`;
    }

    function nextSlide() {
      if (currentIndex < totalSlides - 2) {
        currentIndex += 2;
      } else {
        currentIndex = 0;
      }
      updateSlider();
    }

    function prevSlide() {
      if (currentIndex >= 2) {
        currentIndex -= 2;
      } else {
        currentIndex = totalSlides - 2;
      }
      updateSlider();
    }

    window.addEventListener("resize", updateSlider);

    function toggleMenu() {
      document.getElementById("navbar").classList.toggle("active");
    }
