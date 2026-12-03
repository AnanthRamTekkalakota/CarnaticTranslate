const tour = document.querySelector("[data-tour]");

if (tour) {
  const stage = tour.querySelector(".tour-stage");
  const screen = tour.querySelector("[data-tour-screen]");
  const steps = Array.from(tour.querySelectorAll("[data-tour-step]"));
  const desktop = matchMedia("(min-width: 820px) and (min-height: 570px) and (prefers-reduced-motion: no-preference)");
  let images = [];
  let active = -1;
  let frame = 0;

  function showActiveStep() {
    frame = 0;
    const guide = window.innerHeight * 0.49;
    let current = 0;
    for (let index = 1; index < steps.length; index += 1) {
      if (steps[index].getBoundingClientRect().top > guide) break;
      current = index;
    }
    if (current === active) return;

    if (active >= 0) {
      steps[active].classList.remove("is-active");
      images[active].classList.remove("is-active");
    }
    steps[current].classList.add("is-active");
    images[current].classList.add("is-active");
    active = current;
  }

  function scheduleStep() {
    if (!frame) frame = requestAnimationFrame(showActiveStep);
  }

  function setTourLayout() {
    if (desktop.matches) {
      if (!images.length) {
        images = steps.map((step) => {
          const image = step.querySelector("img").cloneNode();
          image.alt = "";
          image.loading = "eager";
          screen.append(image);
          return image;
        });
      }
      stage.hidden = false;
      tour.classList.add("has-scroll-tour");
      window.addEventListener("scroll", scheduleStep, { passive: true });
      window.addEventListener("resize", scheduleStep);
      scheduleStep();
    } else {
      window.removeEventListener("scroll", scheduleStep);
      window.removeEventListener("resize", scheduleStep);
      cancelAnimationFrame(frame);
      frame = 0;
      stage.hidden = true;
      tour.classList.remove("has-scroll-tour");
    }
  }

  desktop.addEventListener("change", setTourLayout);
  setTourLayout();
}
