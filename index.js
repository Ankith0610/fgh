document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;
    let advanceTimeout = null;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? "flex" : "none"; // Show only the current slide
            slide.style.opacity = i === index ? "1" : "0";
        });
    }

    function scheduleNextSlide() {
        clearTimeout(advanceTimeout);

        const activeSlide = slides[currentSlide];
        const activeVideo = activeSlide.querySelector("video");

        if (activeVideo) {
            activeVideo.currentTime = 0;

            const handleVideoEnd = () => {
                nextSlide();
            };

            activeVideo.addEventListener("ended", handleVideoEnd, { once: true });

            const playPromise = activeVideo.play();
            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(() => {
                    advanceTimeout = setTimeout(nextSlide, 4000);
                });
            }

            return;
        }

        advanceTimeout = setTimeout(nextSlide, 3000);
    }

    function nextSlide() {
        slides[currentSlide].style.opacity = "0";
        setTimeout(() => {
            slides[currentSlide].style.display = "none"; // Hide previous slide
            currentSlide++;

            if (currentSlide < slides.length) {
                slides[currentSlide].style.display = "flex";
                setTimeout(() => {
                    slides[currentSlide].style.opacity = "1";
                }, 100);
                scheduleNextSlide();
            } else {
                // After the last slide, redirect to login.HTML
                setTimeout(() => {
                    window.location.href = "instruction.html";
                }, 1000);
            }
        }, 1000);
    }

    showSlide(currentSlide);
    scheduleNextSlide();
});
