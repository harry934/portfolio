import { createRoot } from "react-dom/client";
import { PortfolioMeniscusDock } from "./PortfolioMeniscusDock";
import "./main.css";

const MOBILE_MAX = 992;

function shouldShowMobileDock() {
  return (
    window.matchMedia(`(max-width: ${MOBILE_MAX}px)`).matches ||
    window.innerWidth <= MOBILE_MAX
  );
}

function mount() {
  if (!shouldShowMobileDock()) return;
  if (document.querySelector(".dock-mobile-root[data-meniscus]")) return;

  const root = document.createElement("div");
  root.className = "dock-mobile-root";
  root.dataset.meniscus = "true";
  root.setAttribute("aria-label", "Mobile navigation");
  document.body.appendChild(root);

  createRoot(root).render(<PortfolioMeniscusDock />);
  if (typeof console !== "undefined") {
    console.info("[dock] Meniscus mobile navigation mounted");
  }
}

function unmount() {
  const root = document.querySelector(".dock-mobile-root[data-meniscus]");
  root?.remove();
}

function init() {
  mount();
  const mq = window.matchMedia(`(max-width: ${MOBILE_MAX}px)`);
  const onChange = () => {
    if (mq.matches) mount();
    else unmount();
  };
  mq.addEventListener("change", onChange);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}