function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const article = articles.find((item) => item.id === id);
const i18n = window.netgameI18n;

const articleContent = document.querySelector("#article-content");
const notFound = document.querySelector("#article-not-found");

if (!article) {
  if (articleContent) articleContent.hidden = true;
  if (notFound) notFound.hidden = false;
  document.title = `${i18n.t("articleNotFoundLabel")} · the netgame`;
} else {
  const localized = i18n.localizeArticle(article);
  document.title = `${localized.title} · the netgame`;

  const title = document.querySelector("#article-page-title");
  const category = document.querySelector("#article-category");
  const tags = document.querySelector("#article-tags");
  const summary = document.querySelector("#article-summary");
  const author = document.querySelector("#article-author");
  const readingTime = document.querySelector("#article-reading-time");
  const date = document.querySelector("#article-date");
  const image = document.querySelector("#article-image");
  const body = document.querySelector("#article-body");
  const related = document.querySelector("#related-articles");

  if (title) title.textContent = localized.title;
  if (category) category.textContent = localized.category;
  if (tags) {
    tags.innerHTML = article.tags.map((tag) => `
      <a href="categoria.html?tipo=${encodeURIComponent(tag)}">${escapeHtml(i18n.translateTag(tag))}</a>
    `).join("");
  }
  if (summary) summary.textContent = localized.summary;
  if (author) author.textContent = `${i18n.t("by")} ${article.author}`;
  if (readingTime) readingTime.textContent = i18n.formatReadingTime(calculateReadingTime(localized.body));
  if (date) date.textContent = i18n.formatDate(article.createdAt);
  if (image) {
    image.src = article.image;
    image.alt = localized.imageAlt;
  }

  if (body) {
    body.innerHTML = localized.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
  }

  if (related) {
    related.innerHTML = articles
      .filter((item) => item.id !== article.id)
      .slice(0, 3)
      .map((item) => {
        const relatedArticle = i18n.localizeArticle(item);
        return `
        <article class="game-card">
          <a class="image-link" href="noticias.html?id=${encodeURIComponent(item.id)}">
            <div class="card-image image-frame">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(relatedArticle.imageAlt)}" />
            </div>
          </a>
          <p class="section-label">${escapeHtml(relatedArticle.category)}</p>
          <h3><a href="noticias.html?id=${encodeURIComponent(item.id)}">${escapeHtml(relatedArticle.title)}</a></h3>
        </article>
        `;
      }).join("");
  }
}
