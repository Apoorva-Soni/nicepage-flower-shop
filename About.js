 const slider = document.getElementById('slider');
    let slideIndex = 0;

    function updateSlide() {
      slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    }

    function nextSlide() {
      slideIndex = (slideIndex + 1) % slider.children.length;
      updateSlide();
    }

    function prevSlide() {
      slideIndex = (slideIndex - 1 + slider.children.length) % slider.children.length;
      updateSlide();
    }


    document.querySelectorAll(".faq-box").forEach(box => {
    box.addEventListener("click", () => {
      box.classList.toggle("active");
    });
  });


  function toggleMenu() {
      document.getElementById("navbar").classList.toggle("active");
    }
