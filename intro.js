"use strict";

(() => {
  const intro = document.querySelector(".invitation-intro");
  // Direct links to a section should take guests straight to its content.
  if (location.hash || typeof intro.showModal !== "function") return;

  const envelope = intro.querySelector(".envelope");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let opening = false;
  let closeTimer;

  function finish() {
    clearTimeout(closeTimer);
    intro.close();
    document.documentElement.classList.remove("invitation-intro-active");
    const heading = document.querySelector("#names");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
      heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
    }
  }

  envelope.addEventListener("click", () => {
    if (opening) return;
    opening = true;
    if (reducedMotion.matches) return finish();
    intro.classList.add("is-opening");
    closeTimer = setTimeout(finish, 1700);
  });
  intro.addEventListener("cancel", event => {
    event.preventDefault();
    finish();
  });
  reducedMotion.addEventListener("change", () => {
    if (opening && reducedMotion.matches) finish();
  });

  intro.showModal();
  document.documentElement.classList.add("invitation-intro-active");
})();
