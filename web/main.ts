import "./style.css";

function navigate() {
  const page = location.hash.slice(1) || "home";
  for (const section of document.querySelectorAll("main > section")) {
    section.toggleAttribute("hidden", section.id !== page);
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", navigate);
navigate();
