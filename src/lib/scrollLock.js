const LOCK_CLASS = "dp-scroll-lock";
let locks = 0;
let savedY = 0;

/** Lock page scroll (nested-safe). Call unlockScroll when the overlay closes. */
export function lockScroll() {
  if (typeof document === "undefined") return;
  locks += 1;
  if (locks > 1) return;

  savedY = window.scrollY || window.pageYOffset || 0;
  document.documentElement.classList.add(LOCK_CLASS);
  document.body.classList.add(LOCK_CLASS);
  document.body.style.position = "fixed";
  document.body.style.top = `-${savedY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
}

export function unlockScroll() {
  if (typeof document === "undefined") return;
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;

  document.documentElement.classList.remove(LOCK_CLASS);
  document.body.classList.remove(LOCK_CLASS);
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  window.scrollTo(0, savedY);
}
