function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

const categories = ["News", "Reviews", "Hardware", "Guides", "Games", "Acción", "RPG", "Cooperativo", "PC", "Consola", "Periféricos"];
const i18n = window.netgameI18n;
const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("tipo");
const category = categories.find((item) => item.toLowerCase() === requestedCategory?.toLowerCase());
const title = document.querySelector("#category-title");
const count = document.querySelector("#category-count");
const list = document.querySelector("#category-articles");
const empty = document.querySelector("#category-empty");

if (category) {
  const localizedCategory = i18n.translateTag(category);
  document.title = `${localizedCategory} · the netgame`;
  if (title) title.textContent = localizedCategory;

  const activeLink = document.querySelector(`[data-category="${category}"]`);
  if (activeLink) {
    activeLink.classList.add("active");
    activeLink.setAttribute("aria-current", "page");
  }

  const matchingArticles = articles.filter((article) => article.tags.includes(category));
  if (count) {
    const countLabel = matchingArticles.length === 1 ? i18n.t("oneArticle") : i18n.t("manyArticles");
    count.textContent = `${matchingArticles.length} ${countLabel}`;
  }

  if (matchingArticles.length === 0) {
    if (empty) empty.hidden = false;
  } else if (list) {
    list.innerHTML = matchingArticles.map((article) => {
      const localized = i18n.localizeArticle(article);
      return `
        <article class="category-card">
          <a class="image-link" href="noticias.html?id=${encodeURIComponent(article.id)}">
            <div class="category-card-image image-frame">
              <img src="${escapeHtml(article.image)}" alt="${escapeHtml(localized.imageAlt)}" />
            </div>
          </a>
          <div class="category-card-copy">
            <div class="article-tags">
              ${article.tags.map((tag) => `
                <a href="categoria.html?tipo=${encodeURIComponent(tag)}">${escapeHtml(i18n.translateTag(tag))}</a>
              `).join("")}
            </div>
            <p class="metadata">${escapeHtml(article.minutesAgo)} <b>${escapeHtml(localized.category)}</b></p>
            <h2><a href="noticias.html?id=${encodeURIComponent(article.id)}">${escapeHtml(localized.title)}</a></h2>
            <p>${escapeHtml(localized.summary)}</p>
            <span class="byline">${escapeHtml(article.author)} · ${i18n.formatReadingTime(calculateReadingTime(localized.body))}</span>
          </div>
        </article>
      `;
    }).join("");
  }
} else {
  document.title = `${i18n.t("sectionNotFound")} · the netgame`;
  if (title) title.textContent = i18n.t("sectionNotFound");
  if (count) count.textContent = "";
  if (empty) {
    empty.textContent = i18n.t("chooseCategory");
    empty.hidden = false;
  }
}
