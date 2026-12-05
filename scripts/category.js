function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

const categories = ["News", "Reviews", "Hardware", "Guides", "Games"];
const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("tipo");
const category = categories.find((item) => item.toLowerCase() === requestedCategory?.toLowerCase());
const title = document.querySelector("#category-title");
const count = document.querySelector("#category-count");
const list = document.querySelector("#category-articles");
const empty = document.querySelector("#category-empty");

if (category) {
  document.title = `${category} · the netgame`;
  if (title) title.textContent = category;

  const activeLink = document.querySelector(`[data-category="${category}"]`);
  if (activeLink) {
    activeLink.classList.add("active");
    activeLink.setAttribute("aria-current", "page");
  }

  const matchingArticles = articles.filter((article) => article.tags.includes(category));
  if (count) {
    count.textContent = `${matchingArticles.length} ${matchingArticles.length === 1 ? "artículo" : "artículos"}`;
  }

  if (matchingArticles.length === 0) {
    if (empty) empty.hidden = false;
  } else if (list) {
    list.innerHTML = matchingArticles.map((article) => `
      <article class="category-card">
        <a class="image-link" href="noticias.html?id=${encodeURIComponent(article.id)}">
          <div class="category-card-image image-frame">
            <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" />
          </div>
        </a>
        <div class="category-card-copy">
          <div class="article-tags">
            ${article.tags.map((tag) => `
              <a href="categoria.html?tipo=${encodeURIComponent(tag)}">${escapeHtml(tag)}</a>
            `).join("")}
          </div>
          <p class="metadata">${escapeHtml(article.minutesAgo)} <b>${escapeHtml(article.category)}</b></p>
          <h2><a href="noticias.html?id=${encodeURIComponent(article.id)}">${escapeHtml(article.title)}</a></h2>
          <p>${escapeHtml(article.summary)}</p>
          <span class="byline">${escapeHtml(article.author)} · ${calculateReadingTime(article.body)} min de lectura</span>
        </div>
      </article>
    `).join("");
  }
} else {
  document.title = "Sección no encontrada · the netgame";
  if (title) title.textContent = "Sección no encontrada";
  if (count) count.textContent = "";
  if (empty) {
    empty.textContent = "Elige News, Reviews, Hardware, Guides o Games para ver los artículos.";
    empty.hidden = false;
  }
}
