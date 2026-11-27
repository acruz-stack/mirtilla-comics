"use strict";

const stories = window.STORY_CATALOG;
const home = document.querySelector("#home");
const reader = document.querySelector("#reader");
const grid = document.querySelector("#story-grid");
const pageImage = document.querySelector("#page-image");
const pageError = document.querySelector("#image-error");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
let currentStory = null;
let pageIndex = 0;

function imageUrl(story, image) {
  return `output-stories/${encodeURIComponent(story.id)}/${encodeURIComponent(image)}`;
}

function storyUrl(story) {
  return `#storia=${encodeURIComponent(story.id)}`;
}

function pageLabel(count) {
  return `${count} ${count === 1 ? "pagina" : "pagine"}`;
}

function makeCover(story) {
  const image = document.createElement("img");
  image.src = imageUrl(story, story.pages[0]);
  image.alt = "";
  image.loading = "lazy";
  return image;
}

function renderLibrary() {
  document.querySelector("#story-count").textContent = `${stories.length} ${stories.length === 1 ? "storia" : "storie"}`;
  document.querySelector("#empty-library").hidden = stories.length !== 0;
  if (stories.length) {
    document.querySelector(".hero-image").style.backgroundImage = `url("${imageUrl(stories[0], stories[0].pages[0])}")`;
  }
  for (const story of stories) {
    const link = document.createElement("a");
    link.className = "story-card";
    link.href = storyUrl(story);
    link.setAttribute("aria-label", `Apri ${story.title}, ${pageLabel(story.pages.length)}`);
    const cover = document.createElement("div");
    cover.className = "cover";
    const coverText = document.createElement("div");
    coverText.className = "cover-text";
    const label = document.createElement("small");
    label.textContent = "UNA STORIA ILLUSTRATA";
    const title = document.createElement("strong");
    title.textContent = story.title;
    coverText.append(label, title);
    cover.append(makeCover(story), coverText);
    const info = document.createElement("div");
    info.className = "card-info";
    const heading = document.createElement("h3");
    heading.textContent = story.title;
    const count = document.createElement("p");
    count.textContent = `${pageLabel(story.pages.length)}  ·  Apri la storia ↗`;
    info.append(heading, count);
    link.append(cover, info);
    grid.append(link);
  }
}

function renderPage() {
  const page = currentStory.pages[pageIndex];
  pageError.hidden = true;
  pageImage.hidden = false;
  pageImage.alt = `${currentStory.title}, pagina ${pageIndex + 1} di ${currentStory.pages.length}`;
  pageImage.src = imageUrl(currentStory, page);
  document.querySelector("#page-count").textContent = `Pagina ${pageIndex + 1} di ${currentStory.pages.length}`;
  document.querySelector("#progress-fill").style.width = `${(pageIndex + 1) / currentStory.pages.length * 100}%`;
  previous.disabled = pageIndex === 0;
  next.disabled = pageIndex === currentStory.pages.length - 1;
}

function changePage(offset) {
  const newIndex = pageIndex + offset;
  if (!currentStory || newIndex < 0 || newIndex >= currentStory.pages.length) return;
  pageIndex = newIndex;
  renderPage();
  const book = document.querySelector("#book-page");
  book.classList.remove("turning");
  void book.offsetWidth;
  book.classList.add("turning");
}

function renderOtherStories() {
  const list = document.querySelector("#other-list");
  list.replaceChildren();
  const others = stories.filter(story => story.id !== currentStory.id);
  document.querySelector("#no-other-stories").hidden = others.length !== 0;
  for (const story of others) {
    const link = document.createElement("a");
    link.className = "other-link";
    link.href = storyUrl(story);
    const text = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = story.title;
    const count = document.createElement("small");
    count.textContent = pageLabel(story.pages.length);
    text.append(title, count);
    link.append(makeCover(story), text);
    list.append(link);
  }
}

function navigate() {
  const params = new URLSearchParams(location.hash.slice(1));
  const story = stories.find(item => item.id === params.get("storia"));
  currentStory = story || null;
  home.hidden = Boolean(story);
  reader.hidden = !story;
  if (story) {
    pageIndex = 0;
    document.querySelector("#reader-title").textContent = story.title;
    document.title = `${story.title} — Tra le pagine`;
    renderOtherStories();
    renderPage();
    window.scrollTo(0, 0);
  } else {
    document.title = "Tra le pagine — Storie illustrate";
    if (location.hash === "#libreria") document.querySelector("#libreria").scrollIntoView();
  }
}

if (!Array.isArray(stories)) {
  throw new Error("Catalogo delle storie non disponibile. Esegui node aggiorna-catalogo.js.");
}
pageImage.addEventListener("error", () => {
  pageImage.hidden = true;
  pageError.hidden = false;
});
previous.addEventListener("click", () => changePage(-1));
next.addEventListener("click", () => changePage(1));
document.addEventListener("keydown", event => {
  if (!currentStory || event.altKey || event.ctrlKey || event.metaKey || event.target.matches("input, textarea, select")) return;
  if (event.key === "ArrowLeft") changePage(-1);
  if (event.key === "ArrowRight") changePage(1);
});
window.addEventListener("hashchange", navigate);
renderLibrary();
navigate();
