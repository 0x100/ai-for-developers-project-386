import { listEventTypes } from "../generated/sdk";
import "./style.css";

async function showCatalog() {
  const catalog = document.querySelector<HTMLElement>("#catalog")!;
  catalog.textContent = "Загружаем типы встреч…";
  const { data } = await listEventTypes();
  if (!data) {
    catalog.textContent = "Не удалось загрузить типы встреч. Обновите страницу.";
    return;
  }

  catalog.replaceChildren();
  for (const type of data) {
    const button = document.createElement("button");
    button.value = type.id;
    button.ariaPressed = "false";
    const duration = document.createElement("span");
    duration.textContent = `${type.durationMinutes} мин`;
    const title = document.createElement("strong");
    title.textContent = type.title;
    const description = document.createElement("span");
    description.textContent = type.description;
    button.append(duration, title, description);
    button.onclick = () => {
      for (const option of catalog.querySelectorAll("button")) {
        option.ariaPressed = String(option === button);
      }
    };
    catalog.append(button);
  }
}

function navigate() {
  const sections = [...document.querySelectorAll("main > section")];
  const hash = location.hash.slice(1);
  const page = sections.some(section => section.id === hash) ? hash : "home";
  for (const section of sections) {
    section.toggleAttribute("hidden", section.id !== page);
  }
  if (page === "types") showCatalog();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", navigate);
navigate();
