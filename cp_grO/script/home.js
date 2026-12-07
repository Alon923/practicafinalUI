function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function articleUrl(article) {
  return `noticias.html?id=${encodeURIComponent(article.id)}`;
}

const i18n = window.netgameI18n;
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterError = document.querySelector("#newsletter-error");

if (newsletterForm && newsletterError) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletterError.hidden = false;
  });
}

const featured = i18n.localizeArticle(articles.find((article) => article.featured) || articles[0]);
const remaining = articles.filter((article) => article.id !== featured.id);
const latestRailArticles = remaining
  .slice()
  .sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt))
  .slice(0, 7);

const latestArticle = articles.reduce((latest, article) =>
  Date.parse(article.createdAt) > Date.parse(latest.createdAt) ? article : latest
);
const localizedLatestArticle = i18n.localizeArticle(latestArticle);
const tickerTitle = document.querySelector("#ticker-title");
if (tickerTitle) {
  tickerTitle.textContent = localizedLatestArticle.title;
  tickerTitle.href = articleUrl(latestArticle);
}

const tickerUpdate = document.querySelector(".ticker-update");
if (tickerUpdate) {
  tickerUpdate.textContent = `${i18n.t("tickerPublished")} ${latestArticle.minutesAgo.toLowerCase()}`;
}

const featuredStory = document.querySelector("#featured-story");
if (featuredStory) {
  featuredStory.innerHTML = `
    <p class="section-label">${i18n.t("featuredLabel")}</p>
    <a class="image-link" href="${articleUrl(featured)}">
      <div class="hero-image image-frame">
        <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.imageAlt)}" />
        <span class="image-tag">${i18n.t("featuredBadge")}</span>
      </div>
    </a>
    <p class="section-label">${escapeHtml(featured.kicker)}</p>
    <h1>${escapeHtml(featured.title)}</h1>
    <p class="summary">${escapeHtml(featured.summary)}</p>
    <p class="byline">${i18n.t("by")} ${escapeHtml(featured.author)} · ${i18n.formatReadingTime(calculateReadingTime(featured.body))}</p>
  `;
}

const rail = document.querySelector("#news-rail");
if (rail) {
  rail.innerHTML = latestRailArticles.map((article) => {
    const localized = i18n.localizeArticle(article);
    return `
      <article class="rail-story">
        <a href="${articleUrl(article)}">
          <p class="metadata">${escapeHtml(article.minutesAgo)} <b>${escapeHtml(localized.category)}</b></p>
          <h3>${escapeHtml(localized.title)}</h3>
        </a>
      </article>
    `;
  }).join("");
}

const articleGrid = document.querySelector("#article-grid");
if (articleGrid) {
  const filters = document.querySelectorAll(".filters button[data-filter]");
  const emptyState = document.querySelector("#article-grid-empty");

  function renderArticleGrid(filter) {
    const isPlatformFilter = filter === "PC" || filter === "Consola";
    const filteredArticles = articles.filter((article) =>
      article.tags.includes(filter) && (!isPlatformFilter || article.tags.includes("Games"))
    );

    if (emptyState) emptyState.hidden = filteredArticles.length > 0;
    articleGrid.innerHTML = filteredArticles.map((article) => {
      const localized = i18n.localizeArticle(article);
      return `
        <article class="game-card">
          <a class="image-link" href="${articleUrl(article)}">
            <div class="card-image image-frame">
              <img src="${escapeHtml(article.image)}" alt="${escapeHtml(localized.imageAlt)}" />
            </div>
          </a>
          <p class="section-label">${escapeHtml(localized.category)}</p>
          <h3><a href="${articleUrl(article)}">${escapeHtml(localized.title)}</a></h3>
          <p>${escapeHtml(localized.summary)}</p>
          <span class="byline">${escapeHtml(article.author)} · ${i18n.formatReadingTime(calculateReadingTime(localized.body))}</span>
        </article>
      `;
    }).join("");
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      renderArticleGrid(button.dataset.filter);
    });
  });

  renderArticleGrid("Reviews");
}

const weekend = i18n.localizeArticle(articles.find((article) => article.weekend) || remaining[0]);
const weekendFeature = document.querySelector("#weekend-feature");
if (weekendFeature) {
  weekendFeature.innerHTML = `
    <div class="split-copy">
      <p class="section-label">${i18n.t("weekendFeature")}</p>
      <h2>${escapeHtml(weekend.title)}</h2>
      <p>${escapeHtml(weekend.summary)}</p>
      <span class="byline">${i18n.t("by")} ${escapeHtml(weekend.author)} · ${i18n.formatReadingTime(calculateReadingTime(weekend.body))}</span>
      <a class="more-link" href="${articleUrl(weekend)}">${i18n.t("readStory")}&nbsp; →</a>
    </div>
    <div class="split-image image-frame">
      <img src="${escapeHtml(weekend.image)}" alt="${escapeHtml(weekend.imageAlt)}" />
    </div>
  `;
}
